import { money, reserve, type AgentEvent, type AgentEventStatus, type Ledger, type Plan } from "./engine.ts";

export type PetPose = "idle" | "scan" | "connect" | "think" | "wait" | "success" | "alert";
export type CompanionFrame = {
  service: string;
  text: string;
  status: AgentEventStatus;
  pose: PetPose;
  source: "Simulation" | "Local engine" | "Live Gemini";
  detail?: string;
};

export type CompanionContext = {
  view: "home" | "flow" | "orders";
  step: number;
  plan: Plan;
  ledger: Ledger;
  loanNeedsConsent: boolean;
  orders: { number: string; done: boolean; stage: number; haltedAt?: number }[];
};

const frame = (
  service: string,
  text: string,
  pose: PetPose,
  status: AgentEventStatus = "processing",
  source: CompanionFrame["source"] = "Simulation",
): CompanionFrame => ({ service, text, pose, status, source });

export const initialCompanionFrame = frame(
  "Razorpay Payments", "Monitoring the simulated store.", "idle", "completed",
);

function guardrail(x: Plan): CompanionFrame | undefined {
  if (x.stale) return frame("Connected Commerce", "Stock is 48h stale. Verify it before ordering.", "alert", "blocked");
  if (x.ordered) return frame("Decision engine", "An order already exists. Duplicate ordering is blocked.", "wait", "blocked", "Local engine");
  if (x.hold) return frame("Decision engine", "This SKU is paused. Resume monitoring when ready.", "wait", "blocked", "Local engine");
  if (!x.risk) return frame("Forecast engine", "Stock and inbound supply cover demand. No reorder needed.", "success", "completed", "Local engine");
  return undefined;
}

export function pageFrames(ctx: CompanionContext, revisit = false): CompanionFrame[] {
  const { view, step, plan: x, ledger: l, loanNeedsConsent, orders } = ctx;
  const done = (svc: string, text: string, source: CompanionFrame["source"] = "Simulation") =>
    frame(svc, text, "success", "completed", source);
  const review = (svc: string, text: string, pose: PetPose = "scan") =>
    frame(svc, text, pose);
  const local = (svc: string, text: string, pose: PetPose = "think") =>
    frame(svc, text, pose, "processing", "Local engine");

  if (view === "home") {
    const result = done("RazorpayX + Settlements", money(Math.max(0, l.cash - reserve)) + " usable cash; " + money(l.settlement) + " scheduled settlement.");
    return revisit
      ? [frame("Store monitoring", "Latest simulated catalog and cash position are ready.", "idle", "completed")]
      : [
          review("Razorpay Payments + Magic Checkout", "Checking simulated sales and checkout signals."),
          review("Connected Commerce", "Reading stock, inbound orders and supplier data.", "connect"),
          result,
        ];
  }

  if (view === "orders") {
    const active = orders.find(o => !o.done);
    if (active?.haltedAt) return [frame("Order orchestration", "Execution is on hold. Open Orders to resolve the issue.", "alert", "pending")];
    if (active) return [frame("Order orchestration", "Tracking " + active.number + " through simulated execution.", "connect")];
    return [orders.length
      ? done("Forecast engine", "Delivered orders are ready for impact review.", "Local engine")
      : frame("Order monitoring", "No orders placed yet. I'll track them after approval.", "idle", "completed")];
  }

  const blocked = guardrail(x);
  if (blocked) return [blocked];

  if (step === 0) {
    const sign = x.uplift >= 0 ? "+" : "";
    const result = done("Forecast engine", sign + x.uplift + "% sales velocity; projected stockout in " + x.stockout.toFixed(1) + " days.", "Local engine");
    return revisit ? [result] : [
      review("Razorpay Payments + Magic Checkout", "Reading simulated checkout and payment history."),
      review("Connected Commerce", x.p.stock + " on hand; supplier lead time " + x.lead + " days.", "connect"),
      result,
    ];
  }
  if (step === 1) {
    const result = x.suggested > 0
      ? done("Replenishment engine", "Recommended " + x.suggested + " units against the 7-day coverage target.", "Local engine")
      : frame("Replenishment engine", "No valid quantity passes the funding and margin checks.", "alert", "blocked", "Local engine");
    return revisit ? [result] : [
      review("Connected Commerce", "Reviewing current stock, incoming POs and lead time.", "connect"),
      local("Forecast engine", "Sizing the replenishment against the demand forecast."),
      result,
    ];
  }
  if (step === 2) {
    const capital = x.options.find(o => o.name === "Cash advance");
    const selected = x.chosen?.name;
    const result = !x.valid
      ? frame("Funding guardrails", "This plan fails a funding or margin check. Adjust the order.", "alert", "blocked", "Local engine")
      : selected === "Business loan" && x.gap > 0 && loanNeedsConsent
        ? frame("Partner loan · Demo Lender A", "Loan route available. Your consent is required before sharing data.", "wait", "waiting for consent")
        : selected === "Business loan" && x.gap > 0
          ? done("Partner loan · Demo Lender A", "Indicative offer accepted. Ready for final approval.")
          : selected === "Cash advance"
            ? done("Razorpay Capital Advance", money(x.gap) + " gap fits the simulated advance limit.")
            : selected === "Instant settlement"
              ? done("Razorpay Instant Settlements", money(x.gap) + " gap covered by eligible simulated settlements.")
              : done("RazorpayX + Settlements", "Own funds cover the order. No borrowing needed.");
    if (revisit) return [result];
    return [
      review("RazorpayX Business Banking", money(x.cash) + " usable cash; ₹10,000 reserve protected.", "connect"),
      review("Razorpay Settlements", money(x.settlement) + " can be used before the order cutoff.", "connect"),
      ...(x.gap > 0 ? [
        local("Capital router", "Comparing options for the " + money(x.gap) + " funding gap."),
        review("Razorpay Capital Advance", money(capital?.limit ?? 0) + " simulated advance limit available.", "connect"),
      ] : []),
      result,
    ];
  }
  const result = !x.valid
    ? frame("Funding guardrails", "Order blocked. Review quantity, margin and funding.", "alert", "blocked", "Local engine")
    : loanNeedsConsent
      ? frame("Merchant consent", "Complete the partner loan consent and offer acceptance first.", "wait", "waiting for consent")
      : frame("Merchant authorization", x.q + " units for " + money(x.total) + ". Waiting for your approval.", "wait", "waiting for consent", "Local engine");
  return revisit ? [result] : [
    local("Decision engine", "Checking order, reserve and funding guardrails."),
    result,
  ];
}

export function eventFrame(ev: AgentEvent): CompanionFrame {
  const source = ev.sourceType === "Live Gemini" ? "Live Gemini" : ev.sourceType === "Simulated service" ? "Simulation" : "Local engine";
  const pose: PetPose =
    ev.status === "blocked" || ev.status === "failed" ? "alert" :
    ev.status === "waiting for consent" || ev.status === "pending" ? "wait" :
    ev.status === "processing" ? "connect" : "success";
  let text = ev.action;
  // Use the recorded result rather than inventing a live connection or a financial outcome.
  if (ev.action === "Consent granted & mock eligibility precheck")
    text = "Consent recorded. Simulated ACDS precheck and lender enquiry completed.";
  else if (ev.action === "Indicative loan offer received")
    text = "Indicative lender offer received. Waiting for your acceptance.";
  else if (ev.action === "Selected funding route" && ev.status === "waiting for consent")
    text = "Partner loan selected. Permission needed before sharing data.";
  else if (ev.action === "PO & funding authorized by Priya")
    text = "Merchant approval recorded. Simulated execution can begin.";
  else if (ev.action === "Generated plain-English summary")
    text = source === "Live Gemini" ? "Gemini explanation is ready." : "Local explanation is ready.";
  else if (ev.action === "Delivery confirmed & 7d outcome calibrated")
    text = "Delivery confirmed. Simulated 7-day outcome and forecast updated.";
  else if (ev.action === "Lender consent declined")
    text = "Consent declined. No lender data was shared.";
  else if (ev.action === "Recalculated order size & funding")
    text = ev.summary.split(" · ")[0] + ". Rechecking funding.";
  else if (ev.summary.length <= 83)
    text = ev.summary;
  return { ...frame(ev.sourceService, text, pose, ev.status, source), detail: ev.summary };
}

export function frameStatusLabel(status: AgentEventStatus) {
  switch (status) {
    case "processing": return "Working";
    case "completed": return "Ready";
    case "waiting for consent": return "Action needed";
    case "pending": return "Pending";
    case "blocked": return "Guardrail";
    case "failed": return "Needs attention";
  }
}

export function friendlyMessage(message: string) {
  const plain = message
    .replace(/simulated ACDS/gi, "ACDS-style")
    .replace(/mock eligibility/gi, "eligibility")
    .replace(/simulation advanced to/gi, "demo advanced to")
    .replace(/simulation complete/gi, "demo complete")
    .replace(/simulation/gi, "demo")
    .replace(/\bsimulated\s+/gi, "")
    .replace(/\blocal explanation/gi, "explanation")
    .replace(/\blocal engine/gi, "decision engine")
    .replace(/\s{2,}/g, " ")
    .trim();
  return plain ? plain[0].toUpperCase() + plain.slice(1) : plain;
}

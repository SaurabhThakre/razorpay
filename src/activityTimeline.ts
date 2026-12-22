import { money, outcome, reserve, type ExecutionFailureMode, type Ledger, type Plan } from "./engine.ts";

export type TimelineStatus = "complete" | "working" | "waiting" | "blocked" | "upcoming";
export type TimelineRow = {
  title: string;
  service: string;
  result: string;
  status: TimelineStatus;
};
export type ActivityOrder = {
  x: Plan;
  number: string;
  stage: number;
  done: boolean;
  haltedAt?: number;
  failureMode?: ExecutionFailureMode;
};
export type ActivityContext = {
  view: "home" | "flow" | "orders";
  step: number;
  plan: Plan;
  ledger: Ledger;
  catalogCount: number;
  staleCount: number;
  attentionCount: number;
  loanOfferStatus: "idle" | "received" | "pending" | "rejected" | "late" | "accepted" | "declined";
  consentStatus: "idle" | "requested" | "granted" | "declined";
  order?: ActivityOrder;
};
export type ActivityTimeline = {
  subtitle: string;
  rows: TimelineRow[];
  current: { title: string; detail: string; status: TimelineStatus };
};

const row = (title: string, service: string, result: string, status: TimelineStatus): TimelineRow =>
  ({ title, service, result, status });
const titleCase = (n: number) => (n > 0 ? "+" : "") + n + "%";
export function fundingService(route?: string) {
  switch (route) {
    case "Cash advance": return "Razorpay Capital Advance";
    case "Business loan": return "Demo Lender A";
    case "Instant settlement": return "Razorpay Instant Settlements";
    default: return "RazorpayX + Settlements";
  }
}
function currentFrom(rows: TimelineRow[], fallback = "Review ready") {
  const next = rows.find(r => r.status === "blocked") ||
    rows.find(r => r.status === "working") ||
    rows.find(r => r.status === "waiting") ||
    rows.filter(r => r.status === "complete").at(-1);
  return next ? { title: next.title, detail: next.result, status: next.status } :
    { title: fallback, detail: "No action taken yet.", status: "upcoming" as const };
}

// Scope all workflow claims to the visible plan or selected order. An upcoming
// step isn't marked complete merely because its numbers are already calculated.
export function buildActivityTimeline(ctx: ActivityContext): ActivityTimeline {
  const { view, step, plan: x, ledger: l } = ctx;
  if (view === "home") {
    const rows = [
      row("Sales signals reviewed", "Payments + Magic Checkout", ctx.attentionCount + " SKU" + (ctx.attentionCount === 1 ? "" : "s") + " need attention", "complete"),
      row("Inventory checked", "Connected Commerce", ctx.staleCount ? ctx.staleCount + " SKU requires stock verification" : ctx.catalogCount + " SKUs monitored", ctx.staleCount ? "blocked" : "complete"),
      row("Cash position checked", "RazorpayX + Settlements", money(Math.max(0, l.cash - reserve)) + " cash · " + money(l.settlement) + " scheduled", "complete"),
      row("Review replenishment", "Replenishment engine", "Select a SKU to review its plan", "upcoming"),
    ];
    return { subtitle: "Store monitoring · Dew Skincare", rows, current: ctx.staleCount
      ? { title: "Stock verification needed", detail: "Refresh stale inventory before ordering.", status: "blocked" }
      : { title: "Monitoring your store", detail: ctx.attentionCount ? ctx.attentionCount + " SKU" + (ctx.attentionCount === 1 ? "" : "s") + " need a review." : "No immediate restock alerts.", status: "complete" } };
  }

  if (view === "orders") {
    const o = ctx.order;
    if (!o) return { subtitle: "Orders & impact", rows: [
      row("Merchant approval", "Order authorization", "Awaiting first order", "upcoming"),
      row("Funds & supplier payout", "RazorpayX + funding route", "Starts after approval", "upcoming"),
      row("Delivery & outcome", "Connected Commerce", "Starts after payout", "upcoming"),
    ], current: { title: "No orders yet", detail: "Review and approve a restock plan first.", status: "upcoming" } };
    const a = o.x;
    const fundsConfirmed = o.done || o.stage >= 2;
    const payoutHeld = o.haltedAt === 3;
    const payoutFailed = payoutHeld && o.failureMode === "payout_failed";
    const payoutConfirmed = o.done || (o.stage >= 3 && !payoutHeld);
    const delivered = o.done;
    const deliveryHeld = o.haltedAt === 4;
    const y = o.done ? outcome(a) : undefined;
    const rows = [
      row("Demand & stock verified", "Payments + Connected Commerce", titleCase(a.uplift) + " sales velocity · " + a.p.stock + " on hand", "complete"),
      row("Merchant approved order", "Order authorization", a.q + " units · " + money(a.total), "complete"),
      row(fundsConfirmed ? "Funds confirmed" : "Confirming funds", fundingService(a.chosen?.name), a.gap ? money(a.gap) + " additional funding" : "Own funds cover the order", fundsConfirmed ? "complete" : "working"),
      row(payoutFailed ? "Supplier payout failed" : payoutHeld ? "Supplier payout pending" : payoutConfirmed ? "PO & payout confirmed" : "Supplier PO & payout", "RazorpayX Vendor Payments", payoutFailed ? "Resolve failed payment to continue" : payoutHeld ? "Awaiting bank confirmation" : payoutConfirmed ? money(a.total) + " supplier payment" : "After funds are confirmed", payoutHeld ? (payoutFailed ? "blocked" : "waiting") : payoutConfirmed ? "complete" : fundsConfirmed ? "working" : "upcoming"),
      row(delivered ? "Delivery confirmed" : deliveryHeld ? "Delivery delayed" : "Delivery & stock receipt", "Connected Commerce", delivered ? "Received on day " + a.lead : deliveryHeld ? "Awaiting confirmed delivery" : "Supplier lead time: " + a.lead + " days", delivered ? "complete" : deliveryHeld ? "waiting" : payoutConfirmed ? "working" : "upcoming"),
      row(delivered ? "Outcome measured" : "Measure outcome", "Forecast engine", y ? money(y.revenue) + " sales recovered" : "After confirmed delivery", delivered ? "complete" : "upcoming"),
    ];
    return { subtitle: o.number + " · " + a.p.name, rows, current: currentFrom(rows) };
  }

  const stockBlocked = x.stale || x.hold || x.ordered;
  const noAction = !x.risk;
  const rows: TimelineRow[] = [
    row("Sales trends analyzed", "Payments + Magic Checkout", titleCase(x.uplift) + " sales velocity", "complete"),
    row(x.stale ? "Stock verification needed" : "Inventory checked", "Connected Commerce", x.stale ? "Stock count is 48h old" : x.p.stock + " on hand · " + x.lead + "d supplier lead", x.stale ? "blocked" : "complete"),
  ];
  if (noAction) {
    rows.push(row(x.ordered ? "Order already placed" : x.hold ? "SKU monitoring paused" : x.stale ? "Replenishment on hold" : "No restock required", "Replenishment engine", x.ordered ? "Duplicate orders prevented" : x.hold ? "Resume alerts to recalculate" : x.stale ? "Verify inventory to continue" : "Stock and inbound supply cover demand", stockBlocked ? "blocked" : "complete"));
    return { subtitle: x.p.name + " · Replenishment", rows, current: currentFrom(rows) };
  }
  const qtyReady = step >= 1;
  const fundingReady = step >= 2;
  const invalidQty = !x.suggested || x.q <= 0 || x.q > x.need || !Number.isInteger(x.q);
  rows.push(row(qtyReady ? "Order quantity calculated" : "Order recommendation", "Replenishment engine",
    invalidQty ? "No valid quantity for this plan" : qtyReady ? x.q + " units · " + money(x.total) : x.suggested + " units recommended",
    invalidQty ? "blocked" : qtyReady ? "complete" : "upcoming"));
  rows.push(row("Cash & settlements checked", "RazorpayX + Settlements", money(x.cash + x.settlement) + " usable before cutoff", "complete"));
  const route = x.chosen?.name;
  const svc = route ? fundingService(route) : "Capital router";
  let fundingStatus: TimelineStatus = fundingReady ? "complete" : "upcoming";
  let fundingResult = fundingReady ? (x.gap ? money(x.gap) + " funding option found" : "No borrowing required") : "Compare funding options";
  let fundingTitle = fundingReady ? "Funding option identified" : "Funding comparison";
  if (fundingReady && !x.valid) {
    fundingStatus = "blocked"; fundingTitle = "Funding guardrail active"; fundingResult = "Adjust quantity or review funding and margin";
  } else if (fundingReady && route === "Business loan" && x.gap > 0) {
    if (ctx.consentStatus === "declined" || ["rejected", "late", "declined"].includes(ctx.loanOfferStatus)) {
      fundingStatus = "blocked"; fundingTitle = "Partner loan unavailable";
      fundingResult = ctx.loanOfferStatus === "late" ? "Disbursal misses cutoff" : "Review cash-only alternative";
    } else if (ctx.loanOfferStatus === "accepted") {
      fundingTitle = "Loan offer accepted"; fundingResult = money(x.gap) + " · Ready for order approval";
    } else if (ctx.loanOfferStatus === "pending") {
      fundingStatus = "waiting"; fundingTitle = "Awaiting lender decision"; fundingResult = "No confirmed funds yet";
    } else if (ctx.loanOfferStatus === "received") {
      fundingStatus = "waiting"; fundingTitle = "Loan offer received"; fundingResult = "Merchant acceptance required";
    } else {
      fundingStatus = "waiting"; fundingTitle = "Permission required"; fundingResult = "Consent before ACDS / lender enquiry";
    }
  }
  rows.push(row(fundingTitle, fundingReady ? svc : "Capital router", fundingResult, fundingStatus));
  const approvalAllowed = x.valid && fundingStatus === "complete";
  rows.push(row(step >= 3 && approvalAllowed ? "Awaiting merchant approval" : "Merchant approval", "Order authorization",
    fundingStatus === "blocked" ? "Resolve funding guardrails first" : step >= 3 && approvalAllowed ? x.q + " units · " + money(x.total) : "Required before placing order",
    fundingStatus === "blocked" ? "blocked" : step >= 3 && approvalAllowed ? "waiting" : "upcoming"));
  const current = currentFrom(rows);
  // Highlight the relevant review step if no genuine hold is in effect.
  if (current.status === "complete" && step === 0) {
    return { subtitle: x.p.name + " · Replenishment", rows, current: { title: "Demand signal identified", detail: "Review the recommended replenishment plan.", status: "complete" } };
  }
  if (current.status === "complete" && step === 1) {
    return { subtitle: x.p.name + " · Replenishment", rows, current: { title: "Order size calculated", detail: x.q + " units for " + money(x.total), status: "complete" } };
  }
  return { subtitle: x.p.name + " · Replenishment", rows, current };
}

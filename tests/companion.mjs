import test from "node:test";
import assert from "node:assert/strict";
import { initial, plan, money } from "../src/engine.ts";
import { pageFrames, eventFrame } from "../src/companionMessages.ts";

function context(s = 0, step = 0, overrides = {}) {
  const ledger = initial(s);
  const selectedPlan = plan(0, s, ledger);
  return { view: "flow", step, ledger, plan: selectedPlan, loanNeedsConsent: selectedPlan.chosen?.name === "Business loan" && selectedPlan.gap > 0, orders: [], ...overrides };
}
test("funding transitions use the actual plan's dynamic reserve, gap and limits", () => {
  const ctx = context(0, 2);
  const frames = pageFrames(ctx);
  assert(frames.some(f => f.service === "RazorpayX Business Banking" && f.text.includes(money(ctx.plan.cash))));
  assert(frames.some(f => f.service === "Razorpay Settlements" && f.text.includes(money(ctx.plan.settlement))));
  assert(frames.some(f => f.service === "Capital router" && f.text.includes(money(ctx.plan.gap))));
  assert.equal(frames.at(-1).service, "Razorpay Capital Advance");
  assert.equal(frames.at(-1).status, "completed");
  assert.equal(pageFrames(ctx, true).length, 1);
});
test("own funds avoid a needless claim of borrowing and partner loan waits for consent", () => {
  const own = pageFrames(context(1, 2));
  assert(!own.some(f => f.service === "Razorpay Capital Advance"));
  assert.match(own.at(-1).text, /No borrowing needed/);
  const ctx = context(2, 2);
  assert.equal(ctx.plan.chosen.name, "Business loan");
  const loan = pageFrames(ctx);
  assert.equal(loan.at(-1).status, "waiting for consent");
  assert.equal(loan.at(-1).pose, "wait");
  const accepted = pageFrames({ ...ctx, loanNeedsConsent: false }, true);
  assert.equal(accepted[0].status, "completed");
});
test("stale inventory, margin and approval are accurately represented", () => {
  assert.equal(pageFrames(context(6, 0))[0].status, "blocked");
  assert.equal(pageFrames(context(4, 2)).at(-1).status, "blocked");
  const approved = pageFrames(context(0, 3)).at(-1);
  assert.equal(approved.status, "waiting for consent");
  assert(approved.text.includes(money(context(0, 3).plan.total)));
});
test("event messages distinguish simulated services, consent, blocked and Gemini", () => {
  const e = { sourceService: "Demo Lender A", sourceType: "Simulated service", action: "Indicative loan offer received", status: "waiting for consent", summary: "Synthetic offer awaiting acceptance" };
  const waiting = eventFrame(e);
  assert.equal(waiting.source, "Simulation");
  assert.equal(waiting.pose, "wait");
  assert.match(waiting.text, /acceptance/);
  const failed = eventFrame({ ...e, sourceService: "RazorpayX Vendor Payments", status: "failed", action: "Supplier payout failed", summary: "Payout failed; delivery halted." });
  assert.equal(failed.pose, "alert");
  assert.match(failed.text, /halted/);
  const live = eventFrame({ ...e, sourceType: "Live Gemini", status: "completed", action: "Generated plain-English summary" });
  assert.equal(live.source, "Live Gemini");
  assert.match(live.text, /Gemini explanation/);
});

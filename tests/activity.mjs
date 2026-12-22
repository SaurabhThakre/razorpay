import test from "node:test";
import assert from "node:assert/strict";
import { initial, plan, money, outcome } from "../src/engine.ts";
import { buildActivityTimeline } from "../src/activityTimeline.ts";
import { friendlyMessage } from "../src/companionMessages.ts";

function ctx(s = 0, step = 0, override = {}) {
  const ledger = initial(s);
  return { view: "flow", step, plan: plan(0,s,ledger), ledger, catalogCount: 4, staleCount: 0, attentionCount: 2,
    loanOfferStatus: "idle", consentStatus: "idle", ...override };
}

test("overview is ordered and scoped to the selected plan rather than historical events", () => {
  const c = ctx(0, 0);
  const model = buildActivityTimeline(c);
  assert.equal(model.rows.length, 6);
  assert.match(model.subtitle, /Daily Sunscreen/);
  assert.equal(model.rows.at(-1).status, "upcoming");
  assert.equal(model.rows[2].status, "upcoming");
  assert.match(model.rows[0].result, /\+60%/);
  const funding = buildActivityTimeline(ctx(0, 2));
  assert.equal(funding.rows[4].service, "Razorpay Capital Advance");
  assert(funding.rows[4].result.includes(money(c.plan.gap)));
  assert.equal(funding.rows.at(-1).status, "upcoming");
  const own = buildActivityTimeline(ctx(1, 2));
  assert.match(own.rows[4].result, /No borrowing/);
});

test("approval and lender statuses follow actual consent and offer state", () => {
  const loan = ctx(2, 2);
  assert.equal(loan.plan.chosen.name, "Business loan");
  assert.equal(buildActivityTimeline(loan).rows[4].status, "waiting");
  const received = buildActivityTimeline({ ...loan, consentStatus: "granted", loanOfferStatus: "received" });
  assert.equal(received.rows[4].title, "Loan offer received");
  const late = buildActivityTimeline({ ...loan, consentStatus: "granted", loanOfferStatus: "late" });
  assert.equal(late.rows[4].status, "blocked");
  const accepted = buildActivityTimeline({ ...loan, step: 3, consentStatus: "granted", loanOfferStatus: "accepted" });
  assert.equal(accepted.rows[4].status, "complete");
  assert.equal(accepted.rows[5].title, "Awaiting merchant approval");
  assert.equal(accepted.rows[5].status, "waiting");
});

test("stale inventory and healthy stock never imply an approved replenishment", () => {
  const stale = buildActivityTimeline(ctx(6, 0));
  assert.equal(stale.rows[1].status, "blocked");
  assert(!stale.rows.some(r => r.title === "Awaiting merchant approval"));
  const c = ctx();
  const healthy = buildActivityTimeline({ ...c, plan: plan(2,0,c.ledger) });
  assert.equal(healthy.rows.at(-1).title, "No restock required");
});

test("order timeline respects payout and delivery failure gates", () => {
  const c = ctx();
  const o = { number: "DEW-1041", x: c.plan, stage: 2, done: false };
  const working = buildActivityTimeline({ ...c, view: "orders", order: o });
  assert.equal(working.rows[2].status, "complete");
  assert.equal(working.rows[3].status, "working");
  const failed = buildActivityTimeline({ ...c, view: "orders", order: { ...o, stage: 3, haltedAt: 3, failureMode: "payout_failed" } });
  assert.equal(failed.rows[3].status, "blocked");
  assert.equal(failed.rows[4].status, "upcoming");
  assert.equal(failed.rows[5].status, "upcoming");
  const delayed = buildActivityTimeline({ ...c, view: "orders", order: { ...o, stage: 3, haltedAt: 4, failureMode: "delivery_delayed" } });
  assert.equal(delayed.rows[4].status, "waiting");
  assert.equal(delayed.rows[5].status, "upcoming");
  const done = buildActivityTimeline({ ...c, view: "orders", order: { ...o, stage: 4, done: true } });
  assert(done.rows.every(r => r.status === "complete"));
  assert(done.rows.at(-1).result.includes(money(outcome(o.x).revenue)));
});

test("merchant-facing messages omit technical local and simulation qualifiers", () => {
  for (const raw of ["Checking simulated checkout history.", "Local explanation is ready.", "Consent recorded. Simulated ACDS precheck and lender enquiry completed.", "Simulation complete."]) {
    const message = friendlyMessage(raw);
    assert(!/\blocal\b|\bsimulat(?:ion|ed)\b/i.test(message));
  }
  assert.match(friendlyMessage("Simulated ACDS precheck"), /ACDS-style/);
});

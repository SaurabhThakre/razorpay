import { test } from "node:test";
import assert from "node:assert/strict";
import {
  initial,
  plan,
  products,
  outcome,
  names,
  planPortfolio,
  evaluateCandidate,
} from "../src/engine.ts";
import worker from "../worker/index.ts";
const sample = (s) => plan(0, s, initial(s));
test("baseline, delivery and recent sales", () => {
  const x = sample(0);
  assert.equal(x.uplift, 60);
  assert.equal(x.deadline, 14);
  assert.equal(x.q, 258);
  assert.equal(x.gain, 29656);
  assert.equal(x.chosen.name, "Cash advance");
  assert.equal(x.chart.at(-1).after, 0);
  assert.equal(x.error > 0, true);
});
test("cash reserve, full funds and credit selection", () => {
  assert.equal(sample(0).cash, 20000);
  assert.equal(sample(1).gap, 0);
  assert.equal(sample(2).chosen.name, "Business loan");
  assert.equal(sample(3).q, 132);
  assert.equal(sample(3).gap, 0);
  assert(!sample(4).valid);
  assert(sample(5).missed > 0);
  assert.equal(sample(5).settlement, 0);
});
test("stop on stale, paused, duplicate or covered demand", () => {
  assert(!sample(6).risk);
  assert(plan(0, 6, { ...initial(6), verified: true }).risk);
  for (const k of ["paused", "pending"])
    assert(!plan(0, 0, { ...initial(0), [k]: [0] }).risk);
  assert(!plan(2, 0, initial(0)).risk);
});
test("quantity bounds and manual funding override", () => {
  for (const q of [0, 1, 1.1, 259, NaN])
    assert(!plan(0, 0, initial(0), q).valid);
  assert.equal(
    plan(0, 0, initial(0), 200, "Business loan").chosen.name,
    "Business loan",
  );
});
test("cash timing across scenarios and edits", () => {
  for (let s in names)
    for (let p of products)
      for (let q of [undefined, 2, 50, 132, 250, 400]) {
        let x = plan(p.id, +s, initial(+s), q);
        if (x.valid) {
          assert(
            x.gain > 0 &&
              x.chosen.limit >= x.gap &&
              x.chosen.hours <= Math.max(0, x.deadline),
          );
          assert(x.total <= x.available + x.gap);
          assert(x.q <= x.need);
        }
      }
});
test("counterfactual revenue and forecast feedback", () => {
  const x = sample(0),
    o = outcome(x);
  assert(o.extra > 0 && o.extra < x.q);
  assert(o.next < o.original);
  assert.equal(o.revenue, 79100);
});
test("worker refuses arbitrary origins and rejects invalid model choices", async () => {
  const req = (origin = "https://saurabhthakre.github.io") =>
    new Request("https://demo.invalid/plan", {
      method: "POST",
      headers: { Origin: origin },
      body: JSON.stringify({
        id: 0,
        s: 0,
        l: initial(0),
        q: 258,
        pref: "cash",
      }),
    });
  const env = { GEMINI_API_KEY: "dummy" };
  assert.equal(
    (await worker.fetch(req("https://example.com"), env)).status,
    403,
  );
  const real = global.fetch;
  try {
    for (const name of ["wrong", "cash_order"]) {
      global.fetch = async () =>
        Response.json({
          steps: [
            {
              type: "function_call",
              name,
              arguments: { explanation: "Protect the cash reserve." },
            },
          ],
        });
      const r = await worker.fetch(req(), env);
      if (name === "wrong") assert.equal(r.status, 422);
      else assert.equal((await r.json()).q, 132);
    }
  } finally {
    global.fetch = real;
  }
});
test("worker routes natural-language what-if tools with server-verified math", async () => {
  const env = { GEMINI_API_KEY: "dummy" };
  const makeAsk = (question) =>
    new Request("https://demo.invalid/plan", {
      method: "POST",
      headers: { Origin: "https://saurabhthakre.github.io" },
      body: JSON.stringify({
        id: 0,
        s: 0,
        l: initial(0),
        q: 258,
        pref: "ask",
        question,
      }),
    });
  const real = global.fetch;
  try {
    // 1. resize_to_budget: ₹20,000 cap -> floor((20000-500)/200) = 97 units
    global.fetch = async () =>
      Response.json({
        steps: [
          {
            type: "function_call",
            name: "resize_to_budget",
            arguments: {
              max_spend_rupees: 20000,
              explanation: "Keeps spend within your budget while avoiding debt.",
            },
          },
        ],
      });
    const r1 = await worker.fetch(makeAsk("Spend max 20k"), env);
    assert.equal(r1.status, 200);
    const d1 = await r1.json();
    assert.equal(d1.q, 97);
    assert.equal(d1.tool, "resize_to_budget");
    assert.equal(d1.action, "resize");

    // 2. stress_test_delay: +1 extra day (3-day delivery) calculates lost units server-side
    global.fetch = async () =>
      Response.json({
        steps: [
          {
            type: "function_call",
            name: "stress_test_delay",
            arguments: {
              extra_days: 1,
              explanation: "Ordering early avoids empty shelves.",
            },
          },
        ],
      });
    const r2 = await worker.fetch(makeAsk("What if delivery takes 3 days?"), env);
    assert.equal(r2.status, 200);
    const d2 = await r2.json();
    assert.equal(d2.tool, "stress_test_delay");
    assert(d2.explanation.includes("3 days"));
  } finally {
    global.fetch = real;
  }
});

test("centralized 24h delay risk and remaining credit limits", () => {
  const x0 = sample(0);
  assert.equal(x0.missed24h, 16);
  assert.equal(x0.delayRisk24h, 5600);
  assert.equal(x0.revenue, 90300);
  assert.equal(x0.advanceRemaining, 50000);
  assert.equal(sample(2).advanceRemaining, 3000);
  assert.equal(sample(2).loanRemaining, 70000);
  assert.equal(sample(3).advanceRemaining, 0);
  assert.equal(sample(6).delayRisk24h, 0);
});

test("conditional instant settlement avoids double counting timely settlement", () => {
  // Default fixture: no eligible later settlement -> skipped cleanly
  const xDefault = sample(0);
  assert.equal(xDefault.laterSettlement, 0);
  assert.equal(
    xDefault.options.some((o) => o.name === "Instant settlement"),
    false,
  );
  // With ₹28,000 eligible T+2 settlement -> accelerates ₹25,100 gap at 0.75% without double-counting ₹7,000
  const xInstant = plan(0, 0, { ...initial(0), laterSettlement: 28000 });
  assert.equal(xInstant.available, 27000);
  assert.equal(xInstant.gap, 25100);
  assert.equal(xInstant.chosen.name, "Instant settlement");
  assert.equal(xInstant.chosen.fee, Math.ceil(25100 * 0.0075));
  assert.equal(xInstant.chosen.hours, 0.5);
});

test("shared-capital portfolio ranks by contribution and never double-counts funds", () => {
  const port = planPortfolio(0, initial(0));
  // Daily Sunscreen (id 0) outranks Gentle Cleanser (id 1) on net contribution & cutoff
  assert.equal(port.topId, 0);
  assert.equal(port.items[0].id, 0);
  assert.equal(port.items[0].status, "Top priority");
  assert.equal(port.items[1].id, 1);
  assert.equal(port.items[1].status, "Evaluate next");

  // Covered SKUs (Brightening Serum with +90 inbound, Moisture Cream) consume ₹0
  const covered = port.items.filter((i) => i.status === "Covered");
  assert.equal(covered.length, 2);
  for (const c of covered) assert.equal(c.bestCandidate.invoice, 0);

  // Remaining shared ledger after reserving top priority never double-counts ₹27k or ₹50k advance
  assert.equal(port.remainingLedger.cash, 10000); // ₹10,000 protected reserve untouched
  assert.equal(port.remainingLedger.settlement, 0);
  assert.equal(port.remainingLedger.advanceUsed, 25100);

  // Recomputing portfolio on remaining ledger after approving Daily Sunscreen promotes Gentle Cleanser
  const nextPort = planPortfolio(0, port.remainingLedger);
  assert.equal(nextPort.topId, 1);
  assert.equal(nextPort.items[0].status, "Top priority");
  // Stale stock scenario blocks top SKU and consumes ₹0
  const stalePort = planPortfolio(6, initial(6));
  const sunStale = stalePort.items.find((i) => i.id === 0);
  assert.equal(sunStale.status, "Data stale");
  assert.equal(sunStale.bestCandidate.invoice, 0);

  // Full vs no-new-credit contribution delta matches ₹29,656 - ₹15,340 = ₹14,316
  const fullC = evaluateCandidate(0, 0, initial(0), 258);
  const noCreditC = evaluateCandidate(0, 0, initial(0), 132);
  assert.equal(fullC.contribution, 29656);
  assert.equal(noCreditC.contribution, 15340);
  assert.equal(fullC.contribution - noCreditC.contribution, 14316);
});

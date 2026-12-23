// All amounts are in rupees. Day zero is the time of the demo snapshot.
export const money = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const names = [
  "Cash advance",
  "Own funds",
  "Business loan",
  "Limited cash",
  "Low margin",
  "Delayed delivery",
  "Outdated stock",
];
export const reasons = [
  "Part of the order needs an advance. A settlement is due in 6 hours.",
  "Enough cash is available to cover the full order.",
  "The advance limit is too low. A loan could arrive before the supplier cutoff.",
  "No credit is available. Try a smaller order using cash on hand.",
  "A promotion has cut the selling price below the total cost.",
  "The supplier needs four days. Regular delivery will miss some sales.",
  "The last stock count is two days old. Confirm it before ordering.",
];
function sales(base: number, recent: number, id: number) {
  const week = [0.91, 0.96, 1, 1.03, 1.09, 1.06, 0.95];
  return Array.from({ length: 90 }, (_, i) =>
    i >= 87
      ? recent + [-2, 0, 2][i - 87]
      : Math.round(
          base *
            week[i % 7] *
            (1 + 0.085 * Math.sin(i * 3.8 + id) + 0.04 * Math.cos(i * 0.5)),
        ),
  );
}
export const products = [
  {
    name: "Daily Sunscreen",
    size: "SPF 50+ · 50 ml",
    stock: 100,
    cost: 200,
    price: 350,
    lead: 2,
    base: 25,
    recent: 40,
    incoming: 0,
    due: 0,
  },
  {
    name: "Gentle Cleanser",
    size: "Hydrating · 150 ml",
    stock: 88,
    cost: 110,
    price: 260,
    lead: 2,
    base: 17,
    recent: 20,
    incoming: 0,
    due: 0,
  },
  {
    name: "Brightening Serum",
    size: "Vitamin C · 30 ml",
    stock: 80,
    cost: 270,
    price: 520,
    lead: 3,
    base: 12,
    recent: 14,
    incoming: 90,
    due: 3,
  },
  {
    name: "Moisture Cream",
    size: "Deep moisture · 60 ml",
    stock: 230,
    cost: 170,
    price: 310,
    lead: 3,
    base: 18,
    recent: 17,
    incoming: 0,
    due: 0,
  },
].map((p, id) => ({ ...p, id, history: sales(p.base, p.recent, id) }));
// Estimate the weekday effect on past observations. The three most recent days
// are held out so an abrupt change in level is not mistaken for seasonality.
function fit(history: number[]) {
  const train = history.slice(0, -3);
  const avg = sum(train) / train.length;
  const effects = Array.from({ length: 7 }, (_, i) => {
    const values = train.filter((_, j) => j % 7 === i);
    return (sum(values) + 7 * avg) / (values.length + 7) / avg;
  });
  const past = history.slice(-31, -3),
    mean = sum(past) / 28,
    recent = sum(history.slice(-3)) / 3;
  const uplift = Math.round(100 * (recent / mean - 1));
  const rate = uplift >= 25 ? recent : recent * 0.65 + mean * 0.35;
  return {
    uplift,
    dates: Array.from({ length: 14 }, (_, t) =>
      Math.round(rate * effects[(history.length + t) % 7]),
    ),
  };
}
export function forecast(history: number[]) {
  const errors = history
    .slice(-14)
    .map((n, i) =>
      Math.abs(n - fit(history.slice(0, history.length - 14 + i)).dates[0]),
    );
  return { ...fit(history), error: Math.ceil(sum(errors) / 14) };
}
export type AgentSourceType =
  | "Decision engine"
  | "Simulated service"
  | "Live Gemini"
  | "Fallback";

export type AgentEventStatus =
  | "processing"
  | "completed"
  | "waiting for consent"
  | "pending"
  | "blocked"
  | "failed";

export type AgentEvent = {
  eventId: string;
  scenarioId: number;
  orderId?: string;
  step: string;
  sourceService: string;
  sourceType: AgentSourceType;
  action: string;
  status: AgentEventStatus;
  simulatedTime: string;
  emittedAt: number;
  summary: string;
  details?: string;
  consentId?: string;
  parentEventId?: string;
};

export type LenderSimulationMode = "approved" | "pending" | "rejected" | "late";
export type ExecutionFailureMode =
  | "none"
  | "payout_pending"
  | "payout_failed"
  | "delivery_delayed";

export type Ledger = {
  advanceUsed?: number;
  loanUsed?: number;
  cash: number;
  settlement: number;
  laterSettlement?: number;
  paused: number[];
  pending: number[];
  verified: boolean;
};
export const initial = (s: number): Ledger => ({
  cash: s === 1 ? 105000 : 30000,
  settlement: 7000,
  laterSettlement: 0,
  paused: [],
  pending: [],
  verified: false,
});
export const reserve = 10000;
export function plan(
  id: number,
  s: number,
  l: Ledger,
  quantity?: number,
  route?: string,
) {
  const p = products[id],
    lead = s === 5 && id === 0 ? 4 : p.lead,
    price = s === 4 && id === 0 ? 217 : p.price;
  const { dates, uplift, error } = forecast(p.history);
  let left = p.stock,
    stockout = 14;
  for (const [i, d] of dates.entries()) {
    if (i === p.due) left += p.incoming;
    if (left <= d && !(left === d && p.due === i + 1 && p.incoming)) {
      stockout = i + left / d;
      break;
    }
    left -= d;
  }
  const deadline = Math.floor((stockout - lead) * 24 + 0.0001);
  const stale = s === 6 && id === 0 && !l.verified;
  const hold = l.paused.includes(id),
    ordered = l.pending.includes(id);
  const risk = deadline <= 72 && !stale && !hold && !ordered;
  const missed = Math.max(
    0,
    sum(dates.slice(0, lead)) - p.stock - (p.due < lead ? p.incoming : 0),
  );
  const missed24h = stale
    ? 0
    : Math.max(
        0,
        sum(dates.slice(0, lead + 1)) -
          p.stock -
          (p.due < lead + 1 ? p.incoming : 0) -
          missed,
      );
  const delayRisk24h = missed24h * price;
  const projected = Math.max(
    0,
    p.stock + (p.due < lead ? p.incoming : 0) - sum(dates.slice(0, lead)),
  );
  const target = Math.max(
    0,
    sum(dates.slice(lead, lead + 7)) -
      projected -
      (p.due >= lead && p.due < lead + 7 ? p.incoming : 0),
  );
  const need = risk ? target : 0;
  const cash = Math.max(0, l.cash - reserve),
    settlement = deadline >= 6 ? l.settlement : 0;
  const laterSettlement = Math.max(0, l.laterSettlement || 0);
  const available = cash + settlement;
  const affordable = Math.max(0, Math.floor((available - 500) / p.cost));
  const advance = Math.max(
    0,
    (s === 3 ? 0 : s === 2 ? 3000 : 50000) - (l.advanceUsed || 0),
  );
  const loan = Math.max(0, (s === 3 ? 0 : 70000) - (l.loanUsed || 0));
  const partial = Math.min(need, affordable);
  function check(q: number) {
    const total = q * p.cost + 500,
      gap = Math.max(0, total - available);
    const funded = gap > 0;
    const candidates = [
      { name: "Own funds", limit: 0, hours: 0, fee: 0 },
      ...(laterSettlement > 0
        ? [
            {
              name: "Instant settlement",
              limit: laterSettlement,
              hours: 0.5,
              fee: Math.ceil(gap * 0.0075),
            },
          ]
        : []),
      {
        name: "Cash advance",
        limit: advance,
        hours: 1,
        fee: Math.ceil(gap * 0.032),
      },
      {
        name: "Business loan",
        limit: loan,
        hours: 8,
        fee: Math.ceil(gap * 0.05),
      },
    ];
    const options = candidates.map((o, i) => {
      const problem =
        i === 0 && funded
          ? "Short by " + money(gap)
          : i > 0 && !funded
            ? "No borrowing needed"
            : gap > o.limit
              ? o.limit
                ? "Limit " + money(o.limit)
                : "Unavailable"
              : o.hours > Math.max(0, deadline)
                ? "Too late"
                : "";
      return { ...o, problem };
    });
    const best = options.find((o) => !o.problem);
    const chosen = options.find((o) => o.name === route && !o.problem) || best;
    const gain =
      Math.min(q, target) * (price - 30) - total - (chosen?.fee || 0);
    return {
      q,
      total,
      gap,
      options,
      chosen,
      gain,
      valid: !!chosen && gain > 0 && q > 0 && q <= need && Number.isInteger(q),
    };
  }
  const full = check(need),
    suggested = full.valid
      ? need
      : partial && check(partial).valid
        ? partial
        : 0;
  const result = check(quantity ?? (suggested || need));
  const chart = (add: number) => {
    let n = p.stock;
    return [
      n,
      ...dates.slice(0, lead + 7).map((d, i) => {
        n =
          Math.max(0, n - d) +
          (i + 1 === lead ? add : 0) +
          (i + 1 === p.due ? p.incoming : 0);
        return n;
      }),
    ];
  };
  const before = chart(0),
    after = chart(result.q);
  return {
    ...result,
    p,
    error,
    stockout,
    deadline,
    price,
    dates,
    uplift,
    lead,
    stale,
    ordered,
    hold,
    risk,
    missed,
    missed24h,
    delayRisk24h,
    target,
    need,
    suggested,
    cash,
    settlement,
    laterSettlement,
    advanceRemaining: advance,
    loanRemaining: loan,
    available,
    partial,
    revenue: Math.min(result.q, need) * price,
    chart: before.map((before, i) => ({
      day: i ? "D" + i : "Now",
      before,
      after: after[i],
    })),
  };
}
export type Plan = ReturnType<typeof plan>;
export function outcome(x: Plan) {
  const actual = x.dates
    .slice(0, x.lead + 7)
    .map((d, i) => Math.round(d * (0.91 + 0.1 * Math.sin(i * 2))));
  let sold = 0,
    without = 0;
  for (const [i, d] of actual.entries()) {
    const supply = x.p.stock + (i >= x.p.due ? x.p.incoming : 0);
    sold += Math.min(d, supply + (i >= x.lead ? x.q : 0) - sold);
    without += Math.min(d, supply - without);
  }
  const extra = sold - without;
  const bias = sum(actual) / sum(x.dates.slice(0, actual.length));
  return {
    extra,
    revenue: extra * x.price,
    remaining: x.p.stock + x.q + x.p.incoming - sold,
    change: Math.round((bias - 1) * 100),
    next: Math.round(sum(x.dates.slice(-7)) * bias),
    original: sum(x.dates.slice(-7)),
    net: extra * (x.price - 30) - x.total - (x.chosen?.fee || 0),
  };
}

export type PortfolioStatus =
  | "Top priority"
  | "Evaluate next"
  | "Covered"
  | "Blocked"
  | "Data stale"
  | "Paused"
  | "Ordered";

export type CandidateEvaluation = {
  id: number;
  q: number;
  invoice: number;
  potentialSales: number;
  contribution: number;
  fee: number;
  gap: number;
  debt: number;
  route: string;
  deadline: number;
  valid: boolean;
  cashUsed: number;
  settlementUsed: number;
  laterSettlementUsed: number;
  creditUsed: number;
};

export function evaluateCandidate(
  id: number,
  s: number,
  l: Ledger,
  q: number,
  route?: string,
): CandidateEvaluation {
  const x = plan(id, s, l, q, route);
  const cashUsed = q > 0 ? Math.min(x.total, x.cash) : 0;
  const settlementUsed =
    q > 0 ? Math.min(Math.max(0, x.total - cashUsed), x.settlement) : 0;
  const laterSettlementUsed =
    q > 0 && x.chosen?.name === "Instant settlement"
      ? Math.min(x.gap, x.laterSettlement)
      : 0;
  const isCredit =
    q > 0 &&
    (x.chosen?.name === "Cash advance" || x.chosen?.name === "Business loan");
  const creditUsed = isCredit ? x.gap : 0;
  return {
    id,
    q: x.q,
    invoice: q > 0 ? x.total : 0,
    potentialSales: q > 0 ? x.revenue : 0,
    contribution: q > 0 && x.valid ? x.gain : 0,
    fee: q > 0 && x.chosen ? x.chosen.fee : 0,
    gap: q > 0 ? x.gap : 0,
    debt: creditUsed,
    route: q > 0 && x.chosen ? x.chosen.name : "None",
    deadline: x.deadline,
    valid: q === 0 ? true : x.valid,
    cashUsed,
    settlementUsed,
    laterSettlementUsed,
    creditUsed,
  };
}

export type PortfolioItem = {
  id: number;
  plan: Plan;
  status: PortfolioStatus;
  rank: number;
  bestCandidate: CandidateEvaluation;
  reason: string;
};

export function planPortfolio(s: number, l: Ledger) {
  const plans = products.map((p) => plan(p.id, s, l));

  // Score each SKU's best feasible candidate on the current shared ledger
  const scored = plans.map((x) => {
    const qtySet = new Set<number>([0]);
    if (x.risk && x.need > 0) {
      qtySet.add(x.need);
      if (x.partial > 0 && x.partial < x.need) qtySet.add(x.partial);
      const mid = Math.round(x.need * 0.7);
      if (mid > 0 && mid < x.need) qtySet.add(mid);
    }
    const candidates = Array.from(qtySet)
      .map((q) => evaluateCandidate(x.p.id, s, l, q))
      .filter((c) => c.valid);
    // Pick highest net contribution, tie-broken by lower debt then smaller invoice
    candidates.sort(
      (a, b) =>
        b.contribution - a.contribution ||
        a.debt - b.debt ||
        a.invoice - b.invoice,
    );
    const best = candidates[0] || evaluateCandidate(x.p.id, s, l, 0);
    return { x, best };
  });

  // Actionable SKUs: feasible positive-contribution plans ranked by contribution,
  // tie-broken by earlier cutoff, lower debt, then higher forecast confidence (lower MAE)
  const actionable = scored
    .filter(({ x, best }) => x.risk && best.q > 0 && best.contribution > 0)
    .sort(
      (a, b) =>
        b.best.contribution - a.best.contribution ||
        a.x.deadline - b.x.deadline ||
        a.best.debt - b.best.debt ||
        a.x.error - b.x.error,
    );

  const topId = actionable.length > 0 ? actionable[0].x.p.id : null;

  // Compute remaining shared ledger capacity if topId is approved (no double counting)
  let remainingLedger: Ledger = { ...l };
  if (actionable.length > 0) {
    const top = actionable[0].best;
    remainingLedger = {
      ...l,
      cash: l.cash - top.cashUsed,
      settlement: l.settlement - top.settlementUsed,
      laterSettlement: Math.max(
        0,
        (l.laterSettlement || 0) - top.laterSettlementUsed,
      ),
      advanceUsed:
        (l.advanceUsed || 0) + (top.route === "Cash advance" ? top.creditUsed : 0),
      loanUsed:
        (l.loanUsed || 0) + (top.route === "Business loan" ? top.creditUsed : 0),
      pending: [...l.pending, top.id],
    };
  }

  // Bounded shared-capital allocation check (verifies combined feasible allocation never exceeds shared budget)
  const topAlloc = actionable[0]?.best || null;
  let nextAfterTop: CandidateEvaluation | null = null;
  if (actionable.length > 1) {
    const secondId = actionable[1].x.p.id;
    const remPlan = plan(secondId, s, remainingLedger);
    const remQty = remPlan.suggested;
    if (remPlan.risk && remQty > 0) {
      const cand = evaluateCandidate(secondId, s, remainingLedger, remQty);
      if (cand.valid && cand.contribution > 0) nextAfterTop = cand;
    }
  }

  const items: PortfolioItem[] = [];
  let rank = 1;
  for (const { x, best } of actionable) {
    const isTop = x.p.id === topId;
    items.push({
      id: x.p.id,
      plan: x,
      status: isTop ? "Top priority" : "Evaluate next",
      rank: rank++,
      bestCandidate: best,
      reason: isTop
        ? "Highest net contribution (" +
          money(best.contribution) +
          ") with " +
          (x.deadline <= 0 ? "immediate" : x.deadline + "h") +
          " cutoff"
        : "Re-evaluated on remaining shared liquidity after top priority",
    });
  }

  for (const { x, best } of scored) {
    if (actionable.some((a) => a.x.p.id === x.p.id)) continue;
    const status: PortfolioStatus = x.stale
      ? "Data stale"
      : x.hold
        ? "Paused"
        : x.ordered
          ? "Ordered"
          : x.risk && !x.suggested
            ? "Blocked"
            : "Covered";
    const reason =
      status === "Data stale"
        ? "48h old stock count; verify before allocating funds"
        : status === "Blocked"
          ? "Negative unit economics at current price"
          : status === "Ordered"
            ? "Replenishment PO already active"
            : status === "Paused"
              ? "Paused by merchant"
              : x.p.incoming > 0
                ? "+" + x.p.incoming + " units arriving in " + x.p.due + "d; no funds needed"
                : x.stockout.toFixed(1) + "d cover; no funds needed";
    items.push({
      id: x.p.id,
      plan: x,
      status,
      rank: rank++,
      bestCandidate: best,
      reason,
    });
  }

  return {
    items,
    topId,
    topAllocation: topAlloc,
    nextAfterTop,
    remainingLedger,
    sharedAvailableByCutoff:
      Math.max(0, l.cash - reserve) + (actionable[0]?.x.settlement || 0),
  };
}

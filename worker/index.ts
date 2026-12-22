import { plan, initial, products, names, money, sum } from "../src/engine.ts";

const headers = {
  "Access-Control-Allow-Origin": "https://saurabhthakre.github.io",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "no-store",
};

const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers });

let count = 0,
  start = 0;

function cleanNote(note: unknown) {
  return typeof note === "string" &&
    note.trim().length > 0 &&
    note.length < 220 &&
    !/[0-9₹$<>]/.test(note)
    ? " " + note.trim()
    : "";
}

export default {
  async fetch(request: Request, env: { GEMINI_API_KEY: string }) {
    if (request.method === "OPTIONS") return new Response(null, { headers });
    if (
      request.method !== "POST" ||
      request.headers.get("Origin") !==
        headers["Access-Control-Allow-Origin"] ||
      new URL(request.url).pathname != "/plan"
    )
      return reply({}, 403);
    if (!env.GEMINI_API_KEY) return reply({}, 503);

    try {
      if (Number(request.headers.get("content-length") || 0) > 1600)
        return reply({}, 400);

      const { id, s, q, route, pref, l, question } = (await request.json()) as any;
      const natural = (v: number, cap: number) =>
        Number.isInteger(v) && v >= 0 && v <= cap;

      if (
        !natural(id, products.length - 1) ||
        !natural(s, names.length - 1) ||
        !natural(q, 500) ||
        !["cash", "explain", "ask"].includes(pref) ||
        !natural(l?.cash, 105000) ||
        !natural(l.settlement, 7000) ||
        !natural(l.advanceUsed ?? 0, 50000) ||
        !natural(l.loanUsed ?? 0, 70000)
      )
        return reply({}, 400);

      const cleanQuestion =
        typeof question === "string" ? question.trim().slice(0, 180) : "";
      if (pref === "ask" && cleanQuestion.length < 3) return reply({}, 400);

      const ledger = {
        ...initial(s),
        cash: l.cash,
        settlement: l.settlement,
        advanceUsed: l.advanceUsed,
        loanUsed: l.loanUsed,
        verified: l.verified === true,
      };

      const x = plan(id, s, ledger, q, route);
      if (!x.risk || q > x.need || q < 1) return reply({}, 400);

      if (Date.now() - start > 60000) {
        start = Date.now();
        count = 0;
      }
      if (++count > 12) return reply({}, 429);

      const brief = {
        product: x.p.name,
        units: q,
        maxRecommendedUnits: x.need,
        unitCost: x.p.cost,
        shippingFee: 500,
        invoiceTotal: x.total,
        availableStoreFunds: x.available,
        shortfall: x.gap,
        cashOnlyUnits: x.partial,
        canOrder: x.valid,
        daysLeft: Number(x.stockout.toFixed(1)),
        deliveryDays: x.lead,
        orderWindowHours: x.deadline,
        chosenRoute: x.chosen?.name || "None",
      };

      /* ======================================================================
         MODE 1: NATURAL-LANGUAGE "WHAT-IF" INTENT ROUTING (pref === "ask")
         Gemini parses messy merchant intent into a structured tool call with
         parameters; our deterministic engine computes every rupee & guardrail.
         ====================================================================== */
      if (pref === "ask") {
        const askTools = [
          {
            type: "function",
            name: "resize_to_budget",
            description:
              "Use when the merchant specifies a maximum rupee budget or spend cap for the order (e.g., spend only 20k or cap at 30000).",
            parameters: {
              type: "object",
              properties: {
                max_spend_rupees: {
                  type: "number",
                  description: "Maximum total invoice spend in rupees.",
                },
                explanation: {
                  type: "string",
                  description:
                    "One short plain English sentence on the trade-off, no numbers or currency symbols.",
                },
              },
              required: ["max_spend_rupees", "explanation"],
            },
          },
          {
            type: "function",
            name: "resize_to_units",
            description:
              "Use when the merchant asks to change the order to a specific number of units.",
            parameters: {
              type: "object",
              properties: {
                units: {
                  type: "number",
                  description: "Requested integer unit quantity.",
                },
                explanation: {
                  type: "string",
                  description:
                    "One short plain English sentence on the trade-off, no numbers or currency symbols.",
                },
              },
              required: ["units", "explanation"],
            },
          },
          {
            type: "function",
            name: "use_cash_only",
            description:
              "Use when the merchant wants to avoid all borrowing, loans, or credit fees.",
            parameters: {
              type: "object",
              properties: {
                explanation: {
                  type: "string",
                  description:
                    "One short plain English sentence on avoiding credit, no numbers or currency symbols.",
                },
              },
              required: ["explanation"],
            },
          },
          {
            type: "function",
            name: "stress_test_delay",
            description:
              "Use when the merchant asks what happens if they wait or if supplier delivery is delayed by extra days.",
            parameters: {
              type: "object",
              properties: {
                extra_days: {
                  type: "number",
                  description: "Extra delay days to simulate (1, 2, or 3).",
                },
                explanation: {
                  type: "string",
                  description:
                    "One short plain English sentence about the timing risk, no numbers or currency symbols.",
                },
              },
              required: ["extra_days", "explanation"],
            },
          },
          {
            type: "function",
            name: "compare_routes",
            description:
              "Use when the merchant asks to compare funding options (cash advance vs business loan vs cash-only vs pausing) or asks a general explanation question.",
            parameters: {
              type: "object",
              properties: {
                explanation: {
                  type: "string",
                  description:
                    "One short plain English sentence on choosing between funding and cash-only, no numbers or currency symbols.",
                },
              },
              required: ["explanation"],
            },
          },
        ];

        const res = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/interactions",
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              "x-goog-api-key": env.GEMINI_API_KEY,
            },
            body: JSON.stringify({
              model: "gemini-helium",
              input:
                "You are a safe replenishment planning router for a fictional D2C skincare store. " +
                "Translate the merchant's what-if question into exactly one tool call. Never place an order. " +
                "Store context: " +
                JSON.stringify(brief) +
                " Merchant question: " +
                JSON.stringify(cleanQuestion),
              tools: askTools,
            }),
            signal: AbortSignal.timeout(11000),
          },
        );

        if (!res.ok) return reply({}, 503);
        const output: any = await res.json();
        const call = output.steps?.find((r: any) => r.type === "function_call");
        if (!call?.name) return reply({}, 422);

        const note = cleanNote(call.arguments?.explanation);

        if (call.name === "resize_to_budget") {
          const cap = Number(call.arguments?.max_spend_rupees);
          if (!Number.isFinite(cap) || cap < 500) return reply({}, 422);
          const boundedQ = Math.min(
            x.need,
            Math.max(0, Math.floor((cap - 500) / x.p.cost)),
          );
          if (boundedQ < 1) {
            return reply({
              q: x.q,
              tool: "resize_to_budget",
              action: "info",
              explanation:
                "A " +
                money(cap) +
                " budget cannot cover ₹500 shipping plus even 1 unit (" +
                money(x.p.cost) +
                "). Minimum viable order is " +
                money(x.p.cost + 500) +
                "." +
                note,
            });
          }
          const resized = plan(id, s, ledger, boundedQ);
          return reply({
            q: resized.q,
            tool: "resize_to_budget",
            action: "resize",
            explanation:
              "Resized to " +
              resized.q +
              " units (" +
              money(resized.total) +
              " invoice within " +
              money(cap) +
              " cap) · " +
              (resized.gap > 0
                ? money(resized.gap) + " funding gap"
                : "₹0 borrowing") +
              " · +" +
              money(resized.gain) +
              " est. net contribution." +
              note,
          });
        }

        if (call.name === "resize_to_units") {
          const reqUnits = Math.round(Number(call.arguments?.units));
          if (!Number.isFinite(reqUnits)) return reply({}, 422);
          const boundedQ = Math.min(x.need, Math.max(1, reqUnits));
          const resized = plan(id, s, ledger, boundedQ);
          return reply({
            q: resized.q,
            tool: "resize_to_units",
            action: "resize",
            explanation:
              "Updated to " +
              resized.q +
              " units" +
              (reqUnits > x.need ? " (capped at 7-day demand " + x.need + ")" : "") +
              " · " +
              money(resized.total) +
              " invoice · " +
              (resized.valid
                ? (resized.chosen?.name || "Covered") +
                  " · +" +
                  money(resized.gain) +
                  " net."
                : "Blocked by margin or funding guardrail.") +
              note,
          });
        }

        if (call.name === "use_cash_only") {
          if (x.partial < 1) {
            return reply({
              q: x.q,
              tool: "use_cash_only",
              action: "info",
              explanation:
                "Available cash after protecting your ₹10,000 reserve cannot cover shipping plus 1 unit." +
                note,
            });
          }
          const resized = plan(id, s, ledger, x.partial);
          return reply({
            q: resized.q,
            tool: "use_cash_only",
            action: "resize",
            explanation:
              "Resized to " +
              resized.q +
              " cash-only units (" +
              money(resized.total) +
              ") · ₹0 borrowing · +" +
              money(resized.gain) +
              " net contribution." +
              note,
          });
        }

        if (call.name === "stress_test_delay") {
          const extra = Math.min(
            3,
            Math.max(1, Math.round(Number(call.arguments?.extra_days) || 1)),
          );
          const testLead = x.lead + extra;
          const missedUnits = Math.max(
            0,
            sum(x.dates.slice(0, testLead)) -
              x.p.stock -
              (x.p.due < testLead ? x.p.incoming : 0),
          );
          const lostGross = missedUnits * x.price;
          const newCutoff = Math.floor((x.stockout - testLead) * 24);
          return reply({
            q: x.q,
            tool: "stress_test_delay",
            action: "info",
            explanation:
              "If delivery stretches to " +
              testLead +
              " days (+" +
              extra +
              "d), stockout hits before arrival, risking ~" +
              missedUnits +
              " lost units (" +
              money(lostGross) +
              " gross sales)" +
              (newCutoff < 6
                ? " and excluding the 6h ₹7,000 settlement from cutoff."
                : ".") +
              note,
          });
        }

        if (call.name === "compare_routes") {
          const adv = x.options.find((o) => o.name === "Cash advance");
          const cashPlan = x.partial > 0 ? plan(id, s, ledger, x.partial) : null;
          const parts: string[] = [];
          if (x.valid && x.chosen) {
            parts.push(
              x.chosen.name +
                " (" +
                x.q +
                " units): +" +
                money(x.gain) +
                " net" +
                (x.chosen.fee ? " after " + money(x.chosen.fee) + " fee" : " · ₹0 fee"),
            );
          }
          if (cashPlan && cashPlan.valid && x.gap > 0) {
            parts.push(
              "Cash-only (" +
                cashPlan.q +
                " units): +" +
                money(cashPlan.gain) +
                " net · ₹0 debt",
            );
          }
          if (!parts.length && adv?.problem) {
            parts.push("Order held by safety guardrails.");
          }
          return reply({
            q: x.q,
            tool: "compare_routes",
            action: "info",
            explanation: parts.join(" vs. ") + "." + note,
          });
        }

        return reply({}, 422);
      }

      /* ======================================================================
         MODE 2: EXPLICIT PLAN EXPLANATION / CASH-ONLY BUTTONS (Backwards-compat)
         ====================================================================== */
      const expected =
        pref === "cash"
          ? "cash_order"
          : !x.valid
            ? "hold_order"
            : x.gap
              ? "funded_order"
              : "own_funds";

      const tools = Object.entries({
        cash_order:
          "Resize to cash-only when the merchant asks to avoid borrowing.",
        hold_order: "Pause if the current order is not viable.",
        funded_order:
          "Explain the current viable order requiring outside funding.",
        own_funds: "Explain a viable order already covered by store funds.",
      }).map(([name, description]) => ({
        type: "function",
        name,
        description,
        parameters: {
          type: "object",
          properties: {
            explanation: {
              type: "string",
              description:
                "One short plain English sentence about the main trade-off, no numbers or guarantees.",
            },
          },
          required: ["explanation"],
        },
      }));

      const res = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY,
          },
          body: JSON.stringify({
            model: "gemini-helium",
            input:
              "Select exactly one planning tool for this fictional skincare store. Call it now. Do not place an order. " +
              JSON.stringify({
                ...brief,
                merchantGoal:
                  pref === "cash" ? "avoid borrowing" : "explain current plan",
              }),
            tools,
          }),
          signal: AbortSignal.timeout(11000),
        },
      );

      if (!res.ok) return reply({}, 503);
      const output: any = await res.json();
      const call = output.steps?.find((r: any) => r.type === "function_call");
      if (call?.name !== expected) return reply({}, 422);

      const selected =
        call.name === "cash_order" ? plan(id, s, ledger, x.partial) : x;
      if (pref === "cash" && (!selected.valid || selected.gap))
        return reply({}, 422);

      const summary = selected.valid
        ? selected.q +
          " units · " +
          (selected.gap
            ? money(selected.gap) + " funding gap."
            : "Covered by store funds.")
        : "Review this order before proceeding.";

      return reply({
        q: selected.q,
        tool: call.name,
        action: call.name === "cash_order" ? "resize" : "info",
        explanation: summary + cleanNote(call.arguments?.explanation),
      });
    } catch {
      return reply({}, 503);
    }
  },
};

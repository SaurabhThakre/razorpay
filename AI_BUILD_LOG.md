# AI Build Log — Growth Capital Optimizer Agent

**Razorpay AI Product Manager Assignment · Track 1: Recover and Grow with AI**  
**Saurabh Thakre · IIM Bangalore · 22–24 December 2026** *(assignment email received Dec 22, 12:00 AM IST; build sprint started Dec 22 morning)*  
**Public Repository:** [SaurabhThakre/razorpay](https://github.com/SaurabhThakre/razorpay)  
**Interactive Prototype:** [Growth Capital Optimizer Agent](https://saurabhthakre.github.io/razorpay/prototype/)  
**Submission Gallery:** [Growth Capital Optimizer Agent — Gallery](https://saurabhthakre.github.io/razorpay/)

---

## 1. About This Build Log & My Product Thesis

I chose **Track 1 (Recover and Grow with AI)** and made the final product decisions after exploring and refining possible directions with AI: **an AI agent inside Razorpay that helps D2C brands capture sudden demand spikes by combining SKU replenishment timing, reserve-protected liquidity, optional working capital, and approval-gated supplier execution** — framed through the illustrative case of **Priya**, founder of **Dew Skincare**.

This build log focuses on **how I used AI tools to execute, refine, stress-test, and ship** the working prototype and live submission gallery website. Earlier AI-assisted discussions explored candidate directions and feasibility; I made the final choice of problem, product thesis, and core boundaries. Exploratory ideation is outside the scope of this engineering build log.

It brings together:
- **ChatGPT (`CG-01` to `CG-25`):** product logic specifications, architecture reasoning, calculation reviews, UX critique, and handoff briefs.
- **Google Antigravity / Gemini (`AG-01` to `AG-13`):** comprehensive implementation, debugging, UX polish, state-machine safety, animated companion, curved 2D museum gallery, automated testing, and GitHub Pages deployment prompts.
- **Runtime Appendix 1 (`R-01` to `R-03`):** exact source-code prompts running *inside* the live Cloudflare Worker (`gemini-helium`).

**Consolidation & Redaction Policy:**
- Focused strictly on the **interactive prototype and live submission gallery website** (prompts for Product Note PDF, AI Build Log PDF, Pitch Deck, 90-second video, and Resume are excluded).
- Repetitive micro-fixes (e.g., incremental speed, padding, hair-silhouette, or z-index tweaks) are consolidated into cohesive engineering prompts that accurately reflect intent, trade-offs, and verification.
- **No secrets or private data:** API keys, credentials, local machine paths, private emails, real merchant data, and confidential campus briefs are omitted. All Dew Skincare metrics, Razorpay balances, and partner lender responses are synthetic and simulated.

---

## 2. AI Tools, Models & Division of Work

| Tool / Platform | Model / Engine | Role in Building the Prototype | What It Was NOT Used For |
|---|---|---|---|
| **ChatGPT** | GPT-family web/desktop chat (exact historical model versions not fully recorded) | Translating my product thesis into detailed logic specs, initial web scaffold, design-theme exploration, calculation review, UX critique, and continuation handoff briefs | I made the final problem choice; no live lending, payouts, or autonomous approvals |
| **Google Antigravity** | Agentic coding IDE (Gemini Helium & Flash subagents) | Full-stack TypeScript/React engineering, `engine.ts` forecast & `planPortfolio()`, Cloudflare Worker proxy, `AgentCompanion`, `AgentActivity`, curved 2D museum gallery, 20 Node unit tests, Chrome QA, and GitHub Pages deployment | Never permitted to override deterministic guardrails or auto-publish without my approval |
| **Gemini API (runtime)** | `gemini-helium` (Interactions API via Worker) | Translates bounded merchant natural-language what-if questions into declared planning tools and generates one short plain-English trade-off sentence | Not the forecasting engine, not financial math, not underwriting, not any authority to move money |
| **Nano Banana** | Image generation subagent | Original Dew Skincare packshots, brand logo mark, museum gallery concept mockups, and visual direction references | Not the source of economic data, real screenshots, or financial claims |
| **ChatGPT image generation** | Built-in image generator (exact model version not exposed) | Original watercolor thumbnail for the final pitch-deck exhibit | Not used to generate the actual pitch-deck content or financial data |
| **Cloudflare Workers** | Edge serverless runtime | Secret-holding Gemini proxy (`GEMINI_API_KEY` encrypted), strict `Origin` allowlist, payload/timeout/rate guards, server-side recalculation, and graceful fallback | Origin restriction is not production auth; no live payment or bank API connectivity |
| **React 18, TypeScript, Vite** | Frontend stack + Recharts, Lucide, Inter/Manrope | Lightweight dual-route SPA (`/` gallery, `/prototype/` merchant app) with deterministic client state and responsive styling | No database or production merchant backend |
| **Node.js Test Runner** | `node --experimental-strip-types --test` | 20 automated checks across demand math, reserve lock, funding routes, consent gates, portfolio ranking, Worker validation, and payout failure halts | Passing unit tests does not prove real-world commercial impact or compliance |
| **Google Chrome (Headless)** | Chromium rendering engine | Live DOM/UI QA across 5 merchant scenarios, viewport verification (`1440×820`, `1280×720`), and screenshot audits | Not a source of real merchant results |
| **Git, GitHub & GitHub Pages** | GitHub Actions CI/CD | Public read-only repository, automated test/build pipeline, and live static hosting | No secrets, `.env` files, or confidential campus briefs committed |

**Working-name evolution:** Initially started implementation under the working title **Replenishment Optimizer Agent / Restock** and reframed on Dec 23 morning to **Growth Capital Optimizer Agent** to emphasize capital allocation across profitable growth opportunities.

---

# A. Architecture, Specs & Deterministic Engine

## CG-01 — Validate financing routes, timing & fallback logic

**Phase:** Dec 22 (morning) · ChatGPT feasibility spec  
**Status:** Consolidated prompt with user excerpts

User excerpts:
> But it is also important to know how, within how much time we will get loan. If it takes so much time then our solution would not be feasible...

> So if Razorpay offers a cash advance facility, then we would not need a loan, right? ... So when do we require loan? And when would this advance cash option not work?

Consolidated prompt:
> Map the end-to-end money journey for the replenishment plan I defined. Merchants may have unsettled receivables, usable RazorpayX/store cash, an existing eligible cash advance, or access to partner lending. Define the exact conditions under which a cash advance is sufficient versus when a partner loan fallback is needed, and compare arrival timing against projected stockout and supplier lead time.
>
> Prefer merchant-owned funds first, then eligible timely acceleration of separate unsettled funds, then an existing feasible cash advance. Only if the advance limit is insufficient should the flow offer a separately consented partner-loan enquiry — and only if modeled funds arrive before the supplier cutoff. If no timely funding route is viable, recommend a no-new-credit partial order or pause. Do not invent official Razorpay or bank SLAs.

**Human decision:** Cash advance is preferred when available and timely; partner loan is strictly a conditional fallback gated by separate consent.

## CG-02 — Specify the end-to-end merchant workflow, data & AI boundaries

**Phase:** Dec 22 (morning) · ChatGPT workflow & AI-boundary spec  
**Status:** Consolidated prompt

> Specify the complete step-by-step workflow for Priya (Dew Skincare) across observe/detect, plan/qualify, explain/approve, execute/monitor, and learn. For every data field, identify where it originates, whether Razorpay already holds it, whether a connected commerce store/supplier feed is required, and what merchant consent applies.
>
> Explicitly separate what genuinely needs AI versus deterministic code. Statistical/ML forecasting adapts to changing demand velocity, and a language model handles messy natural-language merchant intent and concise plain-English explanations. All rupee math, inventory cover, `₹10,000` reserve protection, credit limits, cutoffs, margin checks, consent checks, and approvals must remain deterministic and verifiable.

**Result:** Established the strict **LLM-for-reasoning, rules-for-money** design enforced across `src/engine.ts` and `worker/index.ts`.

## CG-03 — Logical architecture, synthetic fixture & decision formulas

**Phase:** Dec 22 (morning) · ChatGPT architecture & formula spec  
**Status:** Consolidated prompt

> Draw two architectures: (1) the proposed production orchestration connecting Magic Checkout velocity, Settlements, Instant Settlements, Capital Advance, conceptual ACDS precheck, partner lending, Connected Store inventory/POs, and RazorpayX payouts; and (2) the prototype actually built in browser TypeScript + Cloudflare Worker + GitHub Pages. Use visually distinct labels for implemented code, simulated services, and proposed production connectors.
>
> Define a repeatable 4-SKU synthetic dataset with 90-day daily sales history, a `+60%` surge on Daily Sunscreen (`25 → 40` units/day), `100` units on hand, `2`-day lead time, `₹500` shipping, `₹30,000` cash (`₹10,000` reserve locked), and `₹7,000` settlement arriving in `6h` before the `14h` cutoff. Define formulas for depletion, 7-day post-delivery cover, funding gap (`₹25,100`), full order (`258u / ₹52,100`), no-new-credit partial order (`132u / ₹26,900`), and hard blocks (stale `>48h`, non-positive margin, late funding, duplicate pending orders).

## AG-01 — Codebase audit, implementation planning & local-first guardrails

**Phase:** Dec 22 (mid-day) · Google Antigravity  
**Status:** Consolidated engineering prompt

> Read the Track 1 project handoff brief and inspect the entire local `replenishment/` repository before editing any files. Map out: (1) the dual-route Vite setup (`/` gallery and `/prototype/` merchant app), (2) `src/engine.ts` forecast, reserve, and funding-route formulas, (3) `worker/index.ts` request/response contracts and secret handling, (4) existing CSS design tokens and responsive breakpoints, and (5) what the current Node test suite (`tests/*.mjs`) covers versus what is missing.
>
> Follow these standing constraints across every task: keep all changes strictly in the local workspace until I explicitly ask to publish to GitHub or GitHub Pages; never expose, print, or commit `GEMINI_API_KEY` or any confidential campus PDFs/handoff documents; verify every logic change with `npm test` and `tsc --noEmit && vite build`; and ask before making large structural changes that would overwrite working behavior.

**Result:** Established the baseline architecture map, protected secrets/confidential files from accidental commits, and enforced a verified local-first workflow across the sprint.

## AG-02 — Implement & validate the deterministic engine, Worker contract & unit tests

**Phase:** Dec 22 (mid-day) · Google Antigravity  
**Status:** Consolidated engineering prompt (source verified in `src/engine.ts`, `worker/index.ts`, `tests/decisions.mjs`)

> Ensure the TypeScript engine (`src/engine.ts`) computes every number deterministically with zero reliance on the LLM: regularized day-of-week demand forecasting over 90-day synthetic SKU series, 3-day vs. 28-day uplift detection (`≥25%` switch, `65/35` blend otherwise), rolling 1-day MAE without look-ahead, day-by-day stockout projection accounting for incoming stock, integer order sizing for 7-day post-delivery cover, reserve lock (`₹10,000`), timely settlement filtering (`w >= 6h`), shipping-adjusted partial orders, and hard stops for stale stock (`>48h`), below-cost promos (`₹217`), paused SKUs, and duplicate pending orders.
>
> Mirror the exact math inside `worker/index.ts` so browser inputs are always recomputed server-side before evaluating Gemini function calls. Enforce `Origin` allowlisting, payload limit (`≤ 1.6 KB`), per-isolate rate limiting, `11s` API timeout, digit/currency stripping on model text, and graceful HTTP `503`/`429`/`422` fallback. Extend `tests/decisions.mjs` to cover baseline/delivery math, reserve protection, manual quantity/route overrides, cash timing, counterfactual revenue, forecast feedback, Worker origin rejection, and natural-language tool routing.

**Result:** Verified `src/engine.ts`, `worker/index.ts`, and `20 / 20` passing automated tests across `tests/decisions.mjs`, `tests/activity.mjs`, and `tests/companion.mjs`.

## AG-03 — Audit & embed "Why AI, Not Rules" vs. "Why Rules, Not AI" inside the UI

**Phase:** Dec 22 · Google Antigravity  
**Status:** Consolidated prompt (merged from 3 iterative turns)

> I reviewed the hint explaining why Capital uses AI, and I think the decision described there could actually be handled by a rule-based system — explain in detail whether that step genuinely requires AI or deterministic rules. Do not force an AI label onto logic that works better as formulas.
>
> Once reconciled, update **Step 1** and **Step 3** directly in the prototype UI: instead of a bare `?` button with a redundant title inside the pop-up, match the inline pill format showing the heading right beside the `?` icon (removing the duplicate heading from the popover body). Label Step 1 **`Why AI, Not Rules`** (adaptive velocity-shift forecasting `1.3d` faster than a static 50-unit rule, plain-English trade-off explanation, and post-actual recalibration) and label Step 3 **`Why Rules, Not AI`** (reserve lock, cutoff timing, eligibility limits, fee math, and hard safety stops that must never be delegated to an LLM).

**Result:** Eliminated misleading AI overclaims directly inside the interactive workflow, making disciplined AI vs. rules judgment immediately visible to evaluators.

---

# B. Stack Selection, Scaffold & Live Gemini Integration

## CG-04 & CG-05 — Lightweight stack & dual-route website scaffold

**Phase:** Dec 22 (morning) · ChatGPT build planning & scaffold  
**Status:** Consolidated prompt

> Recommend the lightest stack that supports a polished interactive web app, demand/stock calculations, simulated financial scenarios, genuine AI interaction, and public sharing without paid OpenAI APIs or a backend database. Create the initial website scaffold with separate routes for the submission gallery (`/razorpay/`) and the merchant-facing prototype (`/razorpay/prototype/`), portable under a GitHub Pages subpath, using clean typography and responsive layout.

**Decision:** React 18 + TypeScript + Vite + Recharts + Lucide + thin Cloudflare Worker holding free-tier `GEMINI_API_KEY`.

## CG-06 & CG-07 — Constrained live Gemini proxy & merchant what-if routing

**Phase:** Dec 22 · ChatGPT AI interaction spec  
**Status:** Consolidated prompt

> Route browser what-if questions (*"What if I only spend ₹20,000?"*, *"Order 100 units"*, *"Can I do this without borrowing?"*, *"What if delivery takes 2 extra days?"*, *"Compare advance vs. loan"*) through a Cloudflare Worker proxy storing `GEMINI_API_KEY` only as an encrypted secret. Validate inputs, recompute the plan server-side, constrain Gemini to typed function declarations (`resize_to_budget`, `resize_to_units`, `use_cash_only`, `stress_test_delay`, `compare_routes`), strip fabricated numbers, handle timeouts gracefully, and label live model output versus deterministic fallback.

*(Exact live Worker prompts appear in **Runtime Appendix 1** below.)*

---

# C. Merchant Experience Design, Motion & Visual Craft

## CG-08 to CG-11 — Story-led redesign, Dew Skincare visuals & calm UX

**Phase:** Dec 22 · ChatGPT UI/product review & visual direction  
**Status:** Consolidated prompt

> Redesign the basic prototype into a light, narrative-driven Dew Skincare experience for Priya with store velocity, usable cash, upcoming settlement, and one proactive opportunity alert launching the guided 4-step workflow (`Identify → Size → Fund → Approve → Outcome`). Create cohesive product packshots and store visuals, keep layouts clean on desktop and smaller screens, prefer calm readable transitions over distracting marquees, and honor reduced-motion settings.

## AG-04 — Implement hero card deck, auto-cycling tabs, back navigation & calm motion

**Phase:** Dec 22 · Google Antigravity  
**Status:** Consolidated prompt (merged from 12+ iterative UI/motion turns)

> Refine the homepage opportunity hero and inner workflow navigation so reviewers can experience the entire story smoothly without getting stuck or fatigued:
> - **Homepage hero cards (`Daily Sunscreen` and `Gentle Cleanser`):** Move the pill toggles, play/pause button, and step labels (`Spot → Size → Fund → Approve`) **outside** the bordered card box so only the opportunity content sits inside the card itself. Transition the full box cleanly between both SKUs, cropping empty vertical space proportionally per card so both keep uniform height and full-size width. After testing a continuous Razorpay-style horizontal marquee that caused eye fatigue, replace it with a calm **Rest & Glide** deck (5.5s rest, 0.72s glide, pauses **only on click** — never on hover), render a slim white progress bar inside the active pill, and give product imagery a livelier subtle float animation (`2.8s`).
> - **Step 2 (`Size order`):** Auto-cycle the three tabs (`Full, 7-day`, `No new credit`, `Pause`) in a smooth loop with a pause/play button so I can stop on any option during review.
> - **Step 3 (`Pick a funding option`):** Ensure all funding options remain visible, add a clear `Choose a funding option` heading above the cards, and align card shapes cleanly with the left column.
> - **Fixed step footer:** Add a **Back** button on the left side alongside the forward button so merchants can move both backward and forward between `Identify`, `Size`, `Fund`, and `Approve`.
> - **Orders / Impact page:** Add the same auto-cycling loop with pause/play and cobalt progress hairline across `Impact → Learning → Ledger`.
> - **Browser tab branding:** Replace the default globe icon with our custom cobalt-prism lightning SVG favicon (`public/favicon.svg`).

**Human UX correction:** Rejected continuous horizontal marquee scrolling after live inspection caused eye fatigue; iterated to a calm pause-on-click deck with full accessibility and clear backward navigation.

## AG-05 — Relocate Store Catalog trigger & remove visual clutter

**Phase:** Dec 22 · Google Antigravity  
**Status:** Consolidated prompt (merged from 3 turns)

> The top-right rounded `Store catalog` dropdown pill feels out of place and competes with the main header. Remove the outer rectangular pill border and the `(4)` count bracket, relocate it neatly below the hero workflow row as a clean floating **`Store catalog ↓`** trigger with subtle vertical motion, and smoothly scroll downward to the catalog table when clicked.

**Result:** Cleaner top header and natural visual cue guiding merchants from the hero opportunity directly into the full SKU catalog.

---

# D. Correctness, Razorpay Ecosystem Integration & Execution Safety

## CG-12 — Correct "revenue at risk" from ₹90,300 to ₹5,600 (24h delay risk)

**Phase:** Dec 22 · ChatGPT calculation challenge  
**Status:** Consolidated prompt

> ₹90,300 is the potential revenue from the full 258-unit order, not the loss from delaying. Recalculate the incremental revenue actually lost by ordering 24 hours later (`16 missed units × ₹350 = ₹5,600`) and keep forecast-enabled sales, 24h delay risk, estimated net contribution, and post-delivery incremental revenue (`₹79,100`) clearly distinct across every screen.

## AG-06 — Centralize 24-hour delay risk calculation across engine, cards & hints

**Phase:** Dec 22 · Google Antigravity  
**Status:** Consolidated prompt

> Replace the misleading headline revenue-at-risk figure with a single centralized calculation in `src/engine.ts` (`missed24h`, `delayRisk24h`): compute the exact incremental units missed if ordering is delayed by 24 hours (`16` units × `₹350` = **`₹5,600`**, and `0` when inventory is stale). Display `₹5,600` consistently in the hero card, Step 1 details, and explanatory hint so there is zero drift between calculations and copy.

**Verification:** Covered by unit test `centralized 24h delay risk and remaining credit limits` in `tests/decisions.mjs`.

## CG-13 to CG-17 — Ecosystem integration handoff, ledger, consent & failure gates

**Phase:** Dec 22 · ChatGPT integration handoff  
**Status:** Consolidated handoff brief (`Razorpay_Integration_Handoff.docx`)

> Continue the existing prototype without replacing it. Make behind-the-scenes Razorpay ecosystem orchestration visible using typed mock adapters (`Magic Checkout`, `RazorpayX`, `Settlements`, conditional `Instant Settlements` strictly on separate T+2 receivables — **never double-counting ₹7,000 T+1 settlement**, `Razorpay Capital Advance`, conceptual `ACDS` precheck, and separately consented `Demo Lender A` enquiry/offer acceptance). Make execution state-driven with payout/delivery failure halts, idempotent recovery, and truthful simulation badges.

## AG-07 — Implement Razorpay ecosystem orchestration, remaining credit limits & Evaluator Controls

**Phase:** Dec 22 · Google Antigravity  
**Status:** Consolidated engineering prompt (merged from 7 turns)

> Read `Razorpay_Integration_Handoff.docx` end-to-end and implement balanced, merchant-friendly Razorpay integration across `src/engine.ts`, `src/activityTimeline.ts`, `src/AgentActivity.tsx`, and `src/main.tsx`:
> - **Balanced labeling (avoid jargon overload):** Keep Home KPIs human-readable (`Sales pace`, `Usable cash`, `Settlement · 6h`, `Inventory sync`). Surface official ecosystem labels inside Steps 3–4 and Orders: **`RazorpayX + Settlements`**, **`Razorpay Instant Settlements`**, **`Razorpay Capital Advance`**, **`Partner Loan (Demo Lender A)`**, **`Connected Commerce PO`**, and **`RazorpayX Vendor Payments`**.
> - **Conditional Instant Settlement (bug fix):** Never double-count the scheduled `₹7,000` T+1 settlement arriving before the cutoff. Model Instant Settlement strictly on separate later T+2 receivables (`0.75%` fee, `30m` ETA) controlled by an Evaluator toggle.
> - **Remaining credit limits (economic realism):** Display remaining limit on the Cash Advance card (`advanceRemaining`, `loanRemaining`) so merchants immediately see *why* a higher-fee partner loan would ever be selected once the advance limit is exhausted.
> - **Explicit consent & payout failure gates:** Enforce a multi-stage lender flow (`consent requested → granted/declined → conceptual ACDS precheck → indicative offer → separate acceptance → order`). Add Mock Lender A response and Execution failure selectors inside **Evaluator Controls**, halting cleanly on pending/failed payouts or delayed deliveries with idempotent recovery.
> - **Trimmed scenario selector:** After reviewing all 7 scenarios with me, remove scenarios 4 (`Limited cash`) and 6 (`Delayed delivery`) from the visible Evaluator selector so reviewers focus on the **5 clearest cases** (`Cash advance`, `Own funds`, `Business loan`, `Low margin`, `Outdated stock`), while keeping `engine.ts` scenario indices `0..6` intact for Worker/test parity.

**Verification:** `tests/decisions.mjs` and `tests/activity.mjs` verified conditional Instant Settlement, remaining limits, consent transitions, and failure gates (`20 / 20` pass).

---

# E. Expressive Agent Companion, Activity Drawer & Guided UX

## CG-18 to CG-20 — Companion restraint, simplified Activity & local-first workflow

**Phase:** Dec 22–23 · ChatGPT UX feedback  
**Status:** Consolidated prompt with user excerpts

> Keep the bottom-right robot compact and non-intrusive; tie messages strictly to real deterministic events without technical words like *"local"* or *"simulation"* inside merchant-facing pills (while keeping the overall disclosure badge honest). Simplify the expanded Activity drawer into a readable stage overview with opt-in details. Suppress companion pop-ups during Guide mode and resume afterward. Keep edits local until I authorize publishing to GitHub.

## AG-08 — Upgrade expressive `AgentPet`, fix SVG z-order & stabilize Activity drawer layout

**Phase:** Dec 22–23 · Google Antigravity  
**Status:** Consolidated engineering prompt (merged from 9 iterative turns)

> Upgrade the bottom-right robot companion (`src/AgentCompanion.tsx`, `src/companionMessages.ts`, `src/style.css`) so it feels genuinely alive yet compact and respectful of screen space:
> - **Live expressive animations:** Add smooth 60 FPS cursor eye-tracking (pupils follow the mouse), scroll-synced walking (legs and arms stride as the page scrolls up or down), smooth section-switch hover-hop with thruster puff, waving on hello/hover, double fist-pump on approval/success, and gliding + pointing (`pointLeft` / `pointUp`) during Guide walkthroughs.
> - **SVG z-order fix:** Move `<g className="petArmLeft">` and `<g className="petArmRight">` *after* the torso and `<g className="petHeadTrack">` so waving and pointing arms never clip behind the robot's head or body.
> - **Non-intrusive message pill:** Render the compact 1-line status pill strictly **above** the robot icon (even while expanding). Show concise service names (e.g., *Magic Checkout & Decision Engine*) in the collapsed line and keep full metrics strictly inside the **Activity** drawer. **Do not auto-expand** when switching tabs, and if the user closes it, keep it closed until explicitly clicked again.
> - **Activity drawer flexbox fix:** Fix squished/overlapping event cards inside the expanded drawer by setting `flex: 0 0 auto` on `.drawerEventCard` and `min-height: 0` on `.drawerEventList`, with clean scrolling and truthful `Simulated` badges.
> - **Jargon cleanup:** Clarify and remove confusing internal wording like *"local engine"* from merchant-facing copy while preserving clear simulation disclosures.

**Result:** Expressive, uncluttered companion and readable Activity drawer verified by `tests/companion.mjs` and `tests/activity.mjs` + visual inspection.

---

# F. Growth-Capital Reframing & Shared-Capital Portfolio Planning

## CG-21 & CG-22 — Growth-first enhancement handoff & reconciled option table

**Phase:** Dec 23 (morning) · ChatGPT enhancement handoff  
**Status:** Consolidated handoff brief (`Razorpay_Track1_Prototype_Enhancement_Handoff.docx`)

> Reframe the solution from a stockout alert to **Growth Capital Optimizer Agent**. Evaluate all 4 SKUs against one shared capital pool (`₹20k` usable cash + `₹7k` timely settlement after `₹10k` reserve lock), ranking `#1 Daily Sunscreen` ahead of `#2 Gentle Cleanser` and recomputing remaining capacity after the first allocation. Compare **Full (`258u / ₹52,100 / +₹29,656 est. net`)**, **No new credit (`132u / ₹26,900 / +₹15,340`)**, and **Pause (`0u / ₹0`)**, renaming `"Cash-only"` → `"No new credit"`.

## AG-09 — Implement `planPortfolio()`, merge duplicate sections & rename product

**Phase:** Dec 23 (morning) · Google Antigravity  
**Status:** Consolidated engineering prompt (merged from 5 turns)

> Review `Razorpay_Track1_Prototype_Enhancement_Handoff.docx`, list the required changes, and implement them cleanly without breaking existing scenarios or Worker contracts:
> - **Shared-capital portfolio engine:** Add `evaluateCandidate()` and `planPortfolio(s, l)` in `src/engine.ts` to evaluate feasible actions per SKU, rank opportunities by positive net contribution (with urgency, lower debt, and forecast confidence as tie-breakers), and reserve cash/settlement/credit capacity sequentially so funds are never double-counted across `#1 Daily Sunscreen` and `#2 Gentle Cleanser`.
> - **Growth-first reframing & rename:** Rename the app across headers, titles, footer, and copy from *Replenishment Optimizer Agent* to **Growth Capital Optimizer Agent**. Reframe the Home hero around **`Unlock ₹90,300 in 7-day sales.`** (`+₹29,656` est. net, `₹25,100` gap, `₹5,600` 24h delay risk, `14h cutoff`, `Review growth opportunity →`) and update workflow labels to `1. Identify opportunity → 2. Optimize capital → 3. Unlock liquidity → 4. Approve growth → Measure business impact`. Rename `"Cash-only"` → `"No new credit"`.
> - **Eliminate redundant UI sections:** Merge the duplicate *Growth opportunities* and *Store catalog* sections on Home into **one unified dynamically ranked `Store catalog`** showing `#1 Top priority`, `#2 Evaluate next`, `Covered`, shared funds pill, sparklines, and `+est. net`. In Step 3 (`3. Unlock liquidity`), remove the redundant 3 summary cards at the top and merge their deltas directly into the right-column option cards (`+₹14,316 vs no credit`, `No new credit (132 units)`, `Pause`).
> - **Portfolio back-link:** Add a clean **`Portfolio ↗`** link back to `https://saurabhthakre.github.io/`.

**Verification:** Added unit test `shared-capital portfolio ranks by contribution and never double-counts funds` in `tests/decisions.mjs` (`20 / 20` pass).

---

# G. Submission Gallery Website, Museum Visitor & Final Release QA

## CG-23 — Museum gallery UX principles & release checklist

**Phase:** Dec 23 · ChatGPT gallery handoff & QA checklist  
**Status:** Consolidated prompt

> Design a distinctive 2D museum submission gallery at `/razorpay/` showcasing all five artifacts with a friendly cursor-tracking visitor, accessible `View as list` mode, keyboard focus, reduced-motion support, and single-viewport desktop fit. Before publishing, verify default math, reserve protection, lender consent/failure states, responsive layouts, live Worker fallback, `npm test`, and `npm run build`. Publish only explicitly approved changes to `SaurabhThakre/razorpay`.

## AG-10 — Build articulated 4-directional museum visitor (replacing hopping sprite sheets)

**Phase:** Dec 23 · Google Antigravity  
**Status:** Consolidated engineering prompt (merged from 7 turns)

> Design a friendly 2D museum visitor (`src/MuseumVisitor.tsx`) styled after my uploaded reference character (neat layered dark wavy hair, dusty-blue bomber jacket, cream tee, cuffed navy trousers, white sneakers, crossbody bag) and provide a `?sheet=1` live directional transition tester before integrating him into the gallery.
> - **Initial state & interaction:** Start the visitor **seated naturally on the left museum bench** on page load. As soon as I move the mouse **anywhere below the top header** (not just inside the lower stage), stand up and walk smoothly across 4 directions (`left`, `right`, `up`, `down`) toward the cursor. On clicking an exhibit, walk/face the wall and perform a reach gesture with a cobalt touch ripple.
> - **Natural walking fix (PM override):** Slicing static AI-generated PNG walk frames looked like hopping/floating because both source frames had the same leg forward, and the hair tufts looked awkward. Replace the sliced PNGs with a clean **articulated 4-frame alternating SVG walking engine** synced to actual cursor travel distance (`18px` per frame), smooth out the layered dark hair silhouette, remove unused `public/visitor/` PNGs, and move `onPointerMove` up to `<main className="museumMain">` so tracking never stops near the `Submission gallery` heading.

**Result:** Natural 60 FPS stride-synced 4-directional SVG character integrated seamlessly with zero dead tracking zones.

## AG-11 — Build curved 2D museum gallery, perspective windows & hover-only spotlights

**Phase:** Dec 23 · Google Antigravity  
**Status:** Consolidated engineering prompt (merged from 10 turns)

> Redesign the Submission Gallery (`/razorpay/`) into a clean **2D flat-editorial architectural museum** matching our homepage palette (`#F8FBFF`, `#EEF4FF`, cobalt `#3366FF`, navy `#141F42`, warm honey-oak benches) — **not** photorealistic and **not** overly cartoonish:
> - **True 1-point perspective & curved rotunda wall:** Build a full-room SVG architectural backdrop (`MuseumRoomArchitecture`) with angled left/right side walls, perspective-slanted arched mullioned daylight windows, layered clouds/foliage, diagonal sunlight shafts, sculpted white ceramic potted plants, warm honey-oak benches with cast shadows, and a **clearly visible concave curved rotunda back wall** (curved ceiling cornice, curved baseboard, curved stone tile seams, vertical panel seams, and curved brushed-silver track rail) paired with subtle 3D `rotateY` wrap across the 5 frames.
> - **Thin mitered silver frames & clean single-viewport fit:** Lock desktop view to `height: 100dvh; overflow: hidden` (keeping `View as list` scrollable) and lift the bottom floating pill (`Move to explore · Click an exhibit to open | View as list`) cleanly over the stone floor so **zero scrolling** is required at `1440×820` and `1280×720`. Use thin `3.5px` sharp mitered silver picture borders and remove the permanent blue halo from the center frame.
> - **Original watercolor thumbnails fitted to frames:** Keep our real watercolor thumbnails instead of generic vector placeholders — seamlessly extending/fitting `demo-thumbnail.webp` (with a crisp bottom media scrubber strip), `product-note-preview.webp`, and `ai-build-log-preview.webp` to uniform `1.08:1` side frames while keeping `prototype-preview.webp` uncropped in the wider center hero (`1.56:1`).
> - **Hover-only dimmed spotlights & clickable cursor fix:** Keep all 5 track lamps **off at rest** so only the hovered exhibit lights up, dim the beam intensity by more than half for a soft gallery glow, remove `transform-style: preserve-3d` on `.exhibitCol` (which let outer frames slip behind the light cone), and lock `.spotlightRig` to `z-index: 1; pointer-events: none` behind `.exhibitWrap3d` (`z-index: 4`) so the pointer hand cursor displays reliably across every frame and plaque.

**Verification:** Verified visually via headless Chrome screenshots at both `1440×820` and `1280×720` with zero scroll, crisp framing, subtle lighting, and unobstructed click targets.

## AG-12 — Clean exhibit plaques, frameless demo lightbox & modal/download alignment

**Phase:** Dec 23 · Google Antigravity  
**Status:** Consolidated engineering prompt (merged from 6 turns)

> Polish the final gallery interactions and artifact destinations:
> - Remove `In prep` and `● Live` labels from the rectangular nameplates beneath the 5 exhibits so each plaque displays only the clean title (keep status indicators inside `View as list`).
> - Open **Interactive prototype** in a **new tab** (`target="_blank"`).
> - Embed the **90-second demo** (`https://youtu.be/Fxy4uxMmd0o`) inside a **frameless `16:9` zoom lightbox** (`VideoModal`) — zero white dialog box, no extra header or footer text, just the floating video, blurred dark backdrop, and a corner `×` button that unmounts the iframe to stop playback. Set `cc_load_policy=0&iv_load_policy=3` *(and advise on permanently disabling auto-generated subtitles in YouTube Studio so they never overlap built-in captions)*.
> - Sync the **Product Note** and **AI Build Log** gallery modals with direct downloads named **`Product Note.pdf`** and **`AI Build Log.pdf`**, and drop the redundant `"AI Build Log: "` prefix from the modal heading so it matches the Product Note (`Growth Capital Optimizer Agent`).

**Result:** Clean, cohesive gallery modal experience with zero extra chrome.

## AG-13 — Regression verification & controlled GitHub Pages deployment

**Phase:** Dec 22–23 · Google Antigravity  
**Status:** Consolidated engineering prompt

> Only after I explicitly authorize publishing, pull/rebase `origin/main` in the separate public repo clone, sync strictly `src/`, `public/`, and `tests/` (excluding `.DS_Store`, secrets, `.env` files, handoff `.docx`/`.pdf` briefs, and confidential campus documents), run `npm test` (`20/20` pass) and `tsc --noEmit && vite build`, commit with a clear message, push to `SaurabhThakre/razorpay`, watch the GitHub Actions Pages workflow (`Build and deploy Restock`) succeed, and confirm HTTP `200` responses across `/razorpay/`, `/razorpay/prototype/`, `/razorpay/Product%20Note.pdf`, and `/razorpay/AI%20Build%20Log.pdf`.

**Verified release:** Commit [`8e11a76`](https://github.com/SaurabhThakre/razorpay/commit/8e11a76a54f2f0776a566aac6a4ad9fc0f079e71) deployed cleanly via GitHub Actions workflow `51319277785`; all public URLs confirmed HTTP `200`.

# H. Final Submission Gallery & Presentation Experience

## CG-24 — Align build-log page with the final PDF and integrate the pitch deck

**Phase:** Dec 24 (early morning) · ChatGPT desktop coding session  
**Status:** Consolidated prompt

> Compare the existing AI build log gallery page against the complete six-page build log PDF. Keep the PDF intact, capture all the substantive tool, prompt, human-judgment, traceability, verification, and runtime sections in the web reader, and add the supplied final pitch deck PDF as a live gallery exhibit. Generate a thumbnail in the museum's established watercolor style. Keep changes local for review until explicitly authorized to publish.

**AI implementation:** Extracted the PDF content into structured data; added seven expandable prompt phases, section navigation, all tool descriptions, nine human judgment corrections, verification, and three runtime sections; included supplementary details from the Markdown build log. Created 13 optimized slide images from the original PDF, a watercolor thumbnail using image generation, and a keyboard-accessible slide-by-slide viewer.

**My decision / review:** Use the supplied final deck rather than inventing new slide content; retain the original PDF for evaluators to open/download and keep the gallery visually consistent. Verify both exhibits in the local browser before release.

## CG-25 — Add a presentation mode to the slide viewer

**Phase:** Dec 24 (early morning) · ChatGPT desktop coding session  
**Status:** Consolidated prompt

> Add a Present button so I can use the deck during an actual presentation, with full-screen slide viewing and simple previous/next navigation.

**AI implementation:** Added native fullscreen when the browser supports it and a full-viewport fallback when it does not. Preserved slide aspect ratio and the current slide when leaving presentation mode; included slide counter, previous/next buttons, keyboard controls (arrow keys, Space, Page Up/Down, Home/End, Escape) and adjacent-slide preloading.

**Verification:** The local browser confirmed the Present button, full-viewport fallback, next and keyboard navigation, landing on slide 13, and Escape returning to the same slide. TypeScript/Vite build and all 20 automated tests passed. Native OS-level fullscreen was not independently verified in the embedded browser.

---

# 3. Human Product Judgment: Key Rejected or Corrected AI Outputs

| AI-Assisted Starting Point / Bug | My Correction / Override | Verified Result |
|---|---|---|
| Unbounded loan option without timing/limit awareness | Challenged whether cash advance covers it and if a loan arrives in time; required remaining credit limit visibility | Timely advance preferred; separately consented fallback loan; no-new-credit partial option |
| AI suggested inside financial allocation & lending decisions | Asked why Capital needs AI; enforced hard split between forecasting/explanations/form pre-filling and deterministic rules | Reserve lock (`₹10k`), cutoffs, margins, and consent gates strictly code-enforced; inline `Why AI` / `Why Rules` hints |
| Headline `₹90,300` labeled "revenue at risk" | Distinguished full order-enabled sales (`₹90,300`) from incremental 1-day delay loss | Corrected **`₹5,600`** 24h delay risk (`16 × ₹350`) |
| Double-counted `₹7,000` T+1 settlement alongside Instant Settlement | Enforced one shared dated ledger; Instant Settlement applies only to separate T+2 funds | Zero phantom liquidity across single and multi-SKU plans |
| Independent SKU plans each assuming full `₹27k` cash | Reframed to shared-capital portfolio optimization (`planPortfolio()`) | `#1 Daily Sunscreen` allocated first; `#2 Gentle Cleanser` recomputed on remaining funds |
| Fatiguing continuous marquee scroll & hopping AI walk sprites | Stopped marquee after eye fatigue; replaced static PNG slices with articulated 4-frame SVG walker | Calm 5.5s card deck + smooth travel-synced visitor movement |
| Spotlight cone overlapping frame cursor & permanent hero glow | Removed `preserve-3d` parent trap; turned spotlights off at rest, dimmed beam 50%, locked behind frames | Soft gallery lighting + reliable hand cursor on all 5 frames |
| Technical jargon (`"local engine"`, raw event telemetry) | Rewrote into plain merchant copy; compact 1-line pill above robot; opt-in Activity drawer | Clear merchant-facing UX with honest simulation disclosure |
| Over-engineered gallery badges & white modal box around demo video | Removed status tags on museum plaques; built frameless `16:9` lightbox | Cohesive, distraction-free submission gallery |

---

# 4. Traceability: Aligned Milestones & Public Commits

| Stage | ChatGPT IDs | Antigravity IDs | Verified Repo Artifact / Commit |
|---|---|---|---|
| Feasibility specs, AI boundaries & engine/test setup | CG-01–03 | AG-01, AG-02, AG-03 | [src/engine.ts](https://github.com/SaurabhThakre/razorpay/blob/main/src/engine.ts), [3ca132b](https://github.com/SaurabhThakre/razorpay/commit/3ca132bde62250337bd60860ff07b6f70a19f2a3) |
| Stack scaffold, live Gemini Worker & what-if routing | CG-04–07 | AG-02 | [worker/index.ts](https://github.com/SaurabhThakre/razorpay/blob/main/worker/index.ts) |
| Story-led UI, calm hero deck, back button & catalog cue | CG-08–11 | AG-04, AG-05 | [01455b5](https://github.com/SaurabhThakre/razorpay/commit/01455b54a5ebcb677c5f532695a5368d4897cc8b), [a3014ab](https://github.com/SaurabhThakre/razorpay/commit/a3014ab399d1070c94a1986b98c6ae04d1a5dbf3) |
| Delay risk, ecosystem orchestration, limits, consent & guards | CG-12–17 | AG-06, AG-07 | [3f70212](https://github.com/SaurabhThakre/razorpay/commit/3f70212b3d029960cc406253da8b7937c8529d80) |
| Expressive companion, SVG z-order & Activity drawer | CG-18–20 | AG-08 | [2a19a99](https://github.com/SaurabhThakre/razorpay/commit/2a19a99dea47ec155e8690eb6bec47fb8fc27673) |
| Growth-capital reframing & shared-capital portfolio | CG-21–22 | AG-09 | [24d3a4d](https://github.com/SaurabhThakre/razorpay/commit/24d3a4d93718f328e247bb708023ff3ea677310b) |
| Curved 2D museum gallery, visitor, lightbox & release | CG-23 | AG-10–13 | [8e11a76](https://github.com/SaurabhThakre/razorpay/commit/8e11a76a54f2f0776a566aac6a4ad9fc0f079e71) |
| Final build log, deck viewer & presentation mode | CG-24–25 | — | [src/BuildLogModal.tsx](https://github.com/SaurabhThakre/razorpay/blob/main/src/BuildLogModal.tsx), [src/PitchDeckModal.tsx](https://github.com/SaurabhThakre/razorpay/blob/main/src/PitchDeckModal.tsx) |

---

# 5. Known Limitations, Risks & Verification Steps

### Known Limitations & Risks
- **Synthetic data & simulated integrations:** Dew Skincare sales, inventory, Razorpay balances, conceptual ACDS prechecks, and Demo Lender A offers are synthetic and simulated. Real payment data alone does not hold SKU inventory or generate supplier POs — connected store and supplier feeds are required in production.
- **No live lending, KYC, or money movement:** No real credit enquiry, underwriting, or RazorpayX vendor payout executes.
- **Prototype security boundaries:** The Cloudflare Worker's `Origin` check and isolate-local rate limit protect public demo usage but are **not** production authentication. Production requires merchant OAuth, shared distributed rate limiting, immutable audit logs, and idempotent payout keys.
- **LLM reliability & forecast error:** Gemini API calls have an `11s` timeout and free-tier quota constraints (mitigated by deterministic fallback). Demand surges can revert; hard stops block stale inventory (`>48h`) and non-positive margins.
- **YouTube auto-captions on embedded video:** `cc_load_policy=0` requests CC off, but permanently preventing auto-caption overlap requires deleting/unpublishing the auto-generated subtitle track in YouTube Studio.

### Verification Steps Executed
```bash
# 1. Automated unit & guardrail tests (20 / 20 passing)
npm test
# Covers: baseline/delivery math, reserve lock, manual overrides, 24h delay risk,
# conditional Instant Settlement, shared-capital portfolio ranking, Worker origin
# checks, tool-call validation, lender consent gates & payout failure halts.

# 2. Strict TypeScript check & Vite production bundle (0 errors)
npm run build   # tsc --noEmit && vite build

# 3. Headless Chrome visual QA
# Verified single-viewport fit (1440×820 & 1280×720), hover spotlight z-order
# and clickable pointer cursor on all 5 frames, live modals & video lightbox.

# 4. Public deployment health check (GitHub Pages)
# Confirmed HTTP 200 on /, /prototype/, Product Note.pdf & AI Build Log.pdf.
```

---

# Runtime Appendix 1 — Live Gemini Worker Prompts (In Prototype)

**Purpose:** Distinguish AI used *to build* the product from AI running *inside* the working product. These excerpts match the live `worker/index.ts` calling the Google Gemini Interactions API with model identifier `gemini-helium`.

## R-01. Natural-language what-if intent-routing prompt

```text
You are a safe replenishment planning router for a fictional D2C skincare store. Translate the merchant's what-if question into exactly one tool call. Never place an order. Store context: [JSON.stringify(brief)] Merchant question: [JSON.stringify(cleanQuestion)]
```

`brief` is a server-computed JSON snapshot containing product, current/max recommended units, unit cost, shipping, invoice, eligible available funds, shortfall, cash-funded units, feasibility, stockout horizon, lead time, cutoff window, and chosen route. Merchant input is bounded to 180 characters.

| Registered Tool | Parameters | Purpose |
|---|---|---|
| `resize_to_budget` | `max_spend_rupees`, `explanation` | Merchant sets a maximum total invoice spend |
| `resize_to_units` | `units`, `explanation` | Merchant requests a specific order quantity |
| `use_cash_only` | `explanation` | Merchant wants to avoid borrowing, loans, or credit fees |
| `stress_test_delay` | `extra_days`, `explanation` | Evaluates 1–3 extra supplier delivery days |
| `compare_routes` | `explanation` | Compares funding vs. no-new-credit alternatives |

All model-generated `explanation` strings are capped in length and stripped/rejected if they contain digits or currency symbols (`0-9`, `₹`, `$`, `<`, `>`). The Worker recalculates every rupee figure via deterministic `engine.ts` rules.

## R-02. Explicit explanation / no-borrow control prompt

```text
Select exactly one planning tool for this fictional skincare store. Call it now. Do not place an order.
```

Appended with server-computed context JSON and UI-authoritative goal (`avoid borrowing` or `explain current plan`). Registers `cash_order`, `hold_order`, `funded_order`, and `own_funds`; mismatched returned tool choices are rejected with HTTP `422`.

## R-03. Architectural guardrails constraining runtime prompts

- Only `POST /plan` from the allowlisted GitHub Pages `Origin` is accepted; payload size (`≤ 1.6 KB`), timeout (`11s`), and per-isolate rate limits apply.
- No tools exist for real money movement, lender enquiries, credit decisions, merchant identity, or PO submission.
- Output numbers are never trusted from the model; code computes and formats every value and enforces explicit approval/consent gates in the UI.
- Source: [worker/index.ts](https://github.com/SaurabhThakre/razorpay/blob/main/worker/index.ts) · [README.md](https://github.com/SaurabhThakre/razorpay/blob/main/README.md).

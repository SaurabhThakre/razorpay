# Restock · Growth Capital Optimizer Agent

Track 1, a simulated D2C skincare shop. The GitHub Pages gallery is served from /razorpay/ and the application from /razorpay/prototype/. This dedicated source repository builds and deploys dist/ to its GitHub Pages project site. The existing portfolio repository remains separate and unchanged.

## Run locally
Use Node 22.14 or later. Run npm ci, npm test, npm run build and npm run dev. Visit /prototype/ on the development server. sessionStorage keeps demo progress per tab. Reset demo or change the scenario to start over. The date stays fixed at the start of each simulation.

## Data and decisions
src/engine.ts creates four 90-day series. The model estimates regularized weekday factors, blends the recent level with the baseline and adjusts for spikes. A rolling one-day error check uses only information available before each prediction. Each plan accounts for confirmed inbound inventory, seven days of sales after delivery, a fixed shipping fee, a cash reserve, dated settlement and simulated funding offers. The supplier reserves stock on approval, allowing payment by cutoff. The API cannot execute orders. Stock refresh, settlement, purchase, repayment terms and delivery are synthetic. The outcome screen compares identical demand with and without an order and adjusts the next seven-day target by the observed forecast bias. This scenario assumes latent demand is known. In production, collect lost sales signals before fitting to stockout periods.

## AI and deployment
The public build calls the restricted Cloudflare Worker on explicit request. Local development uses the deterministic fallback. The browser sends only bounded scenario inputs to the Worker. The Worker recalculates options, calls Gemini Helium with constrained tool declarations, checks the call against eligibility and returns the server-calculated quantity. The merchant sees the source of the explanation. A request limit per isolate and the free-tier quota constrain usage. Origin checks alone do not authenticate clients. Use a shared rate limiter and authentication before production use.

Build worker/deploy.js with node_modules/.bin/esbuild worker/index.ts --bundle --format=esm --minify --outfile=worker/deploy.js. Store GEMINI_API_KEY in the encrypted production Worker secret. Never place that key in a Vite variable. VITE_AGENT_URL is only a public endpoint override. For another domain, change the Worker allowlist and frontend endpoint together.

## Public references
- https://razorpay.com/agent-studio/
- https://razorpay.com/blog/razorpay-agent-studio-principles-guardrails-and-merchant-control/
- https://ai.google.dev/gemini-api/docs/function-calling

All examples are illustrative. No payment, loan, supplier or live merchant API is connected. The submission gallery includes the 90-second demo, final 13-slide pitch deck (with presentation mode and PDF download), interactive prototype, product note, and AI build log. See [AI_BUILD_LOG.md](AI_BUILD_LOG.md) for the comprehensive, consolidated build prompts, human decisions, and verification detail.

## Project deployment
Push changes to the main branch to run the Pages workflow in .github/workflows/pages.yml. It installs the locked dependencies, tests the decision logic, builds both entrypoints, and publishes only dist/. The gallery is https://saurabhthakre.github.io/razorpay/ and the merchant app is https://saurabhthakre.github.io/razorpay/prototype/. The existing Cloudflare Worker remains independently deployed; no API key belongs in Git or GitHub Pages.

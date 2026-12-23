import { useRef } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Code2, Download } from "lucide-react";
import log from "./buildLog.json";

function ToolLogo({ id, className }: { id: string; className?: string }) {
  if (id === "chatgpt") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#10a37f" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5ZM3.6 18.3a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.95a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.86-5.84-3.37 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.67a.79.79 0 0 0-.4-.69Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.69ZM8.31 12.86 6.29 11.7a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.39.68Zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5Z" />
      </svg>
    );
  }
  if (id === "antigravity") {
    return <img src="./logos/antigravity.png" alt="Google Antigravity" className={className} />;
  }
  if (id === "chrome") {
    return <img src="./logos/chrome.png" alt="Google Chrome" className={className} />;
  }
  if (id === "gemini") {
    return (
      <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="blGemG" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="50%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z" fill="url(#blGemG)" />
      </svg>
    );
  }
  if (id === "banana") {
    return (
      <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect width="28" height="28" rx="7" fill="#FEF3C7" />
        <path d="M19.5 6.5C19.8 12.2 16.5 18.4 8.5 20.5C12.8 21.8 19.6 19.6 21.4 12.6C22 10.2 21.2 7.8 19.5 6.5Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M10 6L11 8.5L13.5 9.5L11 10.5L10 13L9 10.5L6.5 9.5L9 8.5L10 6Z" fill="#2563EB" />
      </svg>
    );
  }
  if (id === "cloudflare") {
    return (
      <svg className={className} viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M21.2 18.8H7.2C5.2 18.8 3.6 17.2 3.6 15.2C3.6 13.4 4.9 11.9 6.6 11.6C7.3 8.8 9.8 6.8 12.8 6.8C16.1 6.8 18.8 9.3 19.2 12.5C19.5 12.4 19.9 12.3 20.3 12.3C22.4 12.3 24.1 14 24.1 16C24.1 17.6 22.8 18.8 21.2 18.8Z" fill="#F38020" />
        <path d="M15.2 11.8L18.4 15.2L15.2 18.6H12.4L15.6 15.2L12.4 11.8H15.2Z" fill="#FFF7ED" />
      </svg>
    );
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#141f42" aria-hidden="true">
      <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.6 3 8.6 7.2 10 .5.1.7-.2.7-.5v-1.8c-2.9.6-3.5-1.4-3.5-1.4-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.6 1.1 1.6 1.1 1 1.6 2.5 1.2 3.1.9.1-.7.4-1.2.7-1.4-2.3-.3-4.8-1.2-4.8-5.2 0-1.2.4-2.1 1.1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a10 10 0 0 1 5.3 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1.1 1.7 1.1 2.8 0 4-2.5 4.9-4.8 5.2.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5 4.2-1.4 7.2-5.4 7.2-10C22.5 6.2 17.8 1.5 12 1.5Z" />
    </svg>
  );
}


function LogTable({ rows, label }: { rows: string[][]; label: string }) {
  const [headers, ...body] = rows;
  return (
    <div className="blTableWrap">
      <table className="blFullTable" aria-label={label}>
        <thead><tr>{headers.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{body.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, j) => j === 0
              ? <th scope="row" key={j} data-label={headers[j]}>{cell}</th>
              : <td key={j} data-label={headers[j]}>{cell}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

const toolIds = ["chatgpt", "antigravity", "gemini", "banana", "cloudflare", "chrome", "github", "stack"];
const anchorLabels = [
  ["blOverview", "Tools & scope"],
  ["blPrompts", "Build prompts"],
  ["blOverrides", "Human judgment"],
  ["blTrace", "Traceability"],
  ["blVerification", "Verification & risks"],
  ["blRuntime", "Live Gemini prompts"],
];

export function BuildLogContent() {
  const articleRef = useRef<HTMLElement>(null);
  const jump = (id: string) => {
    const target = articleRef.current?.querySelector<HTMLElement>("#" + id);
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView({ behavior: "auto", block: "start" });
  };
  const toggleAll = (open: boolean) => articleRef.current?.querySelectorAll<HTMLDetailsElement>(".blPromptPhase").forEach(d => { d.open = open; });

  return (
    <article className="pnDoc pnExecutive blFullDoc" ref={articleRef}>
      <header className="pnHero">
        <div className="pnHeroTop">
          <span className="limeBadge">{log.track}</span>
          <div className="blActionLinks">
            <a className="pnPrintBtn" href="./AI%20Build%20Log.pdf" target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight /></a>
            <a className="pnPrintBtn" href="./AI%20Build%20Log.pdf" download="AI Build Log.pdf"><Download /> Download PDF</a>
          </div>
        </div>
        <h2 className="pnTitle">{log.title}</h2>
        <p className="pnSubtitle">{log.subtitle}</p>
      </header>

      <div className="pnKpiStrip pnKpiStripFour">
        {log.proof.map((item, i) => (
          <div key={item.value} className={`pnKpi ${i % 2 ? "pnKpiLime" : "pnKpiBlue"}`}>
            <div><strong>{item.value}</strong><span>{item.label}</span></div>
          </div>
        ))}
      </div>

      <nav className="blSectionNav" aria-label="Build log sections">
        {anchorLabels.map(([id, title]) => <button key={id} type="button" onClick={() => jump(id)}>{title}</button>)}
      </nav>

      <section className="pnCard" id="blOverview">
        <div className="pnCardHead"><h3>{log.thesisTitle}</h3></div>
        <p>{log.thesis}</p>
        <div className="pnCardHead"><h3>AI tools, models & division of work</h3></div>
        <div className="blToolsGrid">
          {log.tools.slice(1).map(([name, model, role, boundary], i) => (
            <div className="blToolDetail" key={name}>
              <div className="blToolDetailHead">
                {toolIds[i] === "stack" ? <Code2 className="blToolLogo" /> : <ToolLogo id={toolIds[i]} className="blToolLogo" />}
                <div><strong>{name}</strong><span>{model}</span></div>
              </div>
              <p>{role}</p>
              <p className="blBoundary"><strong>Not used for:</strong> {boundary}</p>
            </div>
          ))}
        </div>
        <aside className="pnScope">{log.scope}</aside>
      </section>

      <section className="pnCard" id="blPrompts">
        <div className="pnCardHead blHeadRow">
          <h3>Consolidated build prompts</h3>
          <div className="blActionLinks">
            <button type="button" className="pnPrintBtn" onClick={() => toggleAll(true)}>Expand all</button>
            <button type="button" className="pnPrintBtn" onClick={() => toggleAll(false)}>Collapse all</button>
          </div>
        </div>
        <p className="blMuted">Explore each phase of the ChatGPT and Antigravity build record, including the prompts and their outcomes.</p>
        <div className="blPhases">
          {log.sections.map((section) => (
            <details key={section.id} id={"blPhase" + section.id} className="blPromptPhase" open={section.id === "A"}>
              <summary>
                <span className="blPhaseLetter">{section.id}</span>
                <div className="blPhaseHeading">
                  <strong>{section.title}</strong>
                  <span>{section.date} · {section.entries.length} consolidated entries</span>
                </div>
                <ChevronDown className="blPhaseChevron" />
              </summary>
              <div className="blPhaseEntries">
                {section.entries.map((entry) => (
                  <section key={entry.id} className="blPromptEntry">
                    <div className="blPromptEntryMeta"><span className="blStamp">{entry.id}</span><span>{entry.tool}</span></div>
                    <h4>{entry.title}</h4>
                    <p className="blPromptQuote">{entry.prompt}</p>
                    <p className={"blPromptOutcome" + (entry.outcome.startsWith("PM") ? " blHumanOutcome" : "")}>{entry.outcome}</p>
                  </section>
                ))}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="pnCard" id="blOverrides">
        <div className="pnCardHead"><h3>Human product judgment: rejected & corrected AI outputs</h3><span className="pnMetaChip">9 key overrides</span></div>
        <p>{log.overridesIntro}</p>
        <LogTable rows={log.overrides} label="Human judgment and verified results" />
      </section>

      <section className="pnCard" id="blTrace">
        <div className="pnCardHead"><h3>Traceability: aligned milestones & public commits</h3></div>
        <p>{log.traceIntro}</p>
        <LogTable rows={log.trace} label="Build milestones and commit traceability" />
        <div className="blInsight"><strong>{log.whyTitle}</strong><p>{log.why}</p></div>
      </section>

      <section className="pnCard" id="blVerification">
        <div className="pnCardHead"><h3>Known limitations, risks & verification steps</h3></div>
        <div className="blVerificationGrid">
          <div><h4>Known limitations & production risks</h4><ul className="pnBulletList">{log.limits.map(limit => <li key={limit}>{limit}</li>)}</ul></div>
          <div><h4>Verification steps executed</h4><pre className="blCode">{log.verification}</pre><p>{log.verificationText}</p></div>
        </div>
      </section>

      <section className="pnCard" id="blRuntime">
        <div className="pnCardHead"><h3>Runtime appendix: live Gemini Worker prompts</h3><span className="pnMetaChip">Actual prototype code</span></div>
        <p>{log.runtimeIntro}</p>
        <div className="blInsight"><strong>Bounded tool-calling architecture</strong><p>{log.runtimeFlow}</p></div>
        {log.runtime.map((entry, i) => (
          <div className="blRuntimeEntry" key={entry.id}>
            <div className="blPromptEntryMeta"><span className="blStamp">{entry.id}</span><span>{entry.meta}</span></div>
            <h4>{entry.title}</h4>
            <pre className="blCode blRuntimePrompt">{entry.prompt}</pre>
            {i === 0 ? (
              <><p>{log.runtimeSupplement[0]}</p><LogTable rows={log.runtimeTools} label="Registered Gemini tool declarations" /></>
            ) : <p>{log.runtimeGuardrail}</p>}
          </div>
        ))}
        <div className="blRuntimeEntry">
          <span className="blStamp">R-03</span>
          <h4>Architectural guardrails (full Markdown log)</h4>
          <ul className="pnBulletList">{log.runtimeSupplement.slice(1).map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <aside className="pnScope">{log.security}</aside>
      </section>

      <footer className="pnFoot">
        <span><strong>{log.author}</strong></span>
        <div className="blFootLinks">
          <a className="pnPrintBtn" href="https://github.com/SaurabhThakre/razorpay" target="_blank" rel="noopener noreferrer">GitHub repository <ArrowUpRight /></a>
          <a className="pnPrintBtn" href="https://github.com/SaurabhThakre/razorpay/blob/main/AI_BUILD_LOG.md" target="_blank" rel="noopener noreferrer">Full Markdown log <ArrowUpRight /></a>
          <a className="primary barBtn" href="./prototype/" target="_blank" rel="noopener noreferrer">Open prototype <ArrowRight /></a>
        </div>
      </footer>
    </article>
  );
}

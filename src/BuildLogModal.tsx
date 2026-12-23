import { ArrowRight, Download } from "lucide-react";
import log from "./buildLog.json";

const TOOL_LABELS: Record<string, string> = {
  chatgpt: "ChatGPT",
  antigravity: "Antigravity",
  gemini: "Gemini",
  banana: "Nano Banana",
  cloudflare: "Cloudflare",
  chrome: "Chrome QA",
  github: "GitHub",
};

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

const toneClass: Record<string, string> = {
  blue: "pnKpiBlue",
  lime: "pnKpiLime",
};

export function BuildLogContent() {
  return (
    <article className="pnDoc pnExecutive">
      <header className="pnHero">
        <div className="pnHeroTop">
          <span className="limeBadge">{log.track}</span>
          <a
            className="pnPrintBtn"
            href="./AI%20Build%20Log.pdf"
            download="AI Build Log.pdf"
          >
            <Download /> Download PDF
          </a>
        </div>
        <h2 className="pnTitle">{log.title}</h2>
        <p className="pnSubtitle">{log.subtitle}</p>
      </header>

      <section className="pnCard">
        <div className="blToolStrip">
          {log.tools.map((tool) => (
            <div className="blToolChip" key={tool.id}>
              <ToolLogo id={tool.id} className="blToolLogo" />
              <div>
                <strong>{tool.name}</strong>
                <span>{tool.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pnCard">
        <div className="pnCardHead blHeadRow">
          <h3>{log.logTitle}</h3>
          <div className="blLegend">
            <span><i className="blDot blDotAi" />AI accelerated</span>
            <span><i className="blDot blDotPm" />PM decision</span>
            <span><i className="blDot blDotFix" />PM override / fix</span>
          </div>
        </div>

        <ol className="blTimeline">
          {log.entries.map((entry) => (
            <li className="blEntry" key={entry.stamp}>
              <div className="blEntryTop">
                <div className="blEntryTitleWrap">
                  <span className="blStamp">{entry.stamp}</span>
                  <strong className="blEntryTitle">{entry.title}</strong>
                </div>
                <div className="blEntryTools">
                  {entry.tools.map((toolId) => (
                    <span className="blMiniBadge" key={toolId}>
                      <ToolLogo id={toolId} className="blMiniLogo" />
                      {TOOL_LABELS[toolId] ?? toolId}
                    </span>
                  ))}
                </div>
              </div>
              <div className="blEntryRows">
                <div className="blCell blCellAi">
                  <strong>AI accelerated:</strong> {entry.aiText}
                </div>
                <div className={`blCell ${entry.humanKind === "override" ? "blCellFix" : "blCellPm"}`}>
                  <strong>{entry.humanLabel}</strong> {entry.humanText}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="pnKpiStrip pnKpiStripFour">
        {log.proof.map((item) => (
          <div className={`pnKpi ${toneClass[item.tone] ?? "pnKpiBlue"}`} key={item.value}>
            <div>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          </div>
        ))}
      </div>

      <aside className="pnScope">{log.scope}</aside>

      <footer className="pnFoot">
        <span><strong>{log.author}</strong></span>
        <a className="primary barBtn" href="./prototype/" target="_blank" rel="noopener noreferrer">
          Open interactive prototype <ArrowRight />
        </a>
      </footer>
    </article>
  );
}

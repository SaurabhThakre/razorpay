import {
  ArrowRight, Download, Search, ListOrdered, Wallet, UserCheck, RefreshCw,
  TrendingUp, PackageCheck, ChartNoAxesCombined, ShieldCheck,
} from "lucide-react";
import note from "./productNote.json";

const flowIcons = [Search, ListOrdered, Wallet, UserCheck, RefreshCw];
const metricIcons = [TrendingUp, PackageCheck, ChartNoAxesCombined, ShieldCheck];

const kpiToneClass: Record<string, string> = {
  blue: "pnKpiBlue",
  peach: "pnKpiPeach",
  lime: "pnKpiLime",
  lav: "pnKpiLav",
};

export function ProductNoteContent() {
  return (
    <article className="pnDoc pnExecutive">
      <header className="pnHero">
        <div className="pnHeroTop">
          <span className="limeBadge">{note.track}</span>
          <a
            className="pnPrintBtn"
            href="./Product%20Note.pdf"
            download="Product Note.pdf"
          >
            <Download /> Download PDF
          </a>
        </div>
        <h2 className="pnTitle">{note.title}</h2>
        <p className="pnSubtitle">{note.subtitle}</p>
      </header>

      <section className="pnCard pnProblem">
        <div className="pnCardHead"><h3>{note.problem.title}</h3></div>
        {note.problem.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <span className="pnExampleLabel">{note.exampleLabel}</span>
        <div className="pnKpiStrip pnKpiStripFour">
          {note.kpis.map((kpi) => (
            <div className={`pnKpi ${kpiToneClass[kpi.tone] ?? "pnKpiBlue"}`} key={kpi.label}>
              <div>
                <strong>{kpi.value}</strong>
                <span>{kpi.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pnCard pnSolution">
        <div className="pnCardHead"><h3>{note.solution.title}</h3></div>
        {note.solution.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <h4 className="pnFlowHeading">{note.flowTitle}</h4>
        <ol className="pnFlow">
          {note.flow.map((step, i) => {
            const Icon = flowIcons[i];
            return (
              <li className="pnFlowStep" key={step.title}>
                <Icon aria-hidden="true" className="pnFlowIcon" />
                <strong>{step.title}</strong>
                <span>{step.description}</span>
                {i < note.flow.length - 1 && <ArrowRight className="pnFlowArrow" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
        <div className="pnOptionBar">
          {note.options.map((opt) => (
            <span key={opt.label}>
              <strong>{opt.label}</strong> {opt.value}
            </span>
          ))}
          <span className="pnOptionDelta">{note.optionDelta}</span>
        </div>
      </section>

      <div className="pnGrid">
        <section className="pnCard">
          <div className="pnCardHead"><h3>{note.ai.title}</h3></div>
          <div className="pnAiStack">
            {note.ai.blocks.map((block) => (
              <div
                className={`pnAiBox ${block.tone === "rule" ? "pnAiRule" : "pnAiTint"}`}
                key={block.heading}
              >
                <strong>{block.heading}</strong>
                <p>{block.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pnCard pnDecisionCol">
          <div className="pnCardHead"><h3>{note.decisions.title}</h3></div>
          <ul className="pnBulletList">
            {note.decisions.bullets.map((b) => (
              <li key={b.lead}>
                <strong>{b.lead}</strong> {b.text}
              </li>
            ))}
          </ul>
          <p className="pnExcludedBox">{note.exclusions}</p>
        </section>
      </div>

      <section className="pnCard pnSuccess">
        <div className="pnCardHead"><h3>{note.metricsTitle}</h3></div>
        <div className="pnMetricGrid">
          {note.metrics.map((metric, i) => {
            const Icon = metricIcons[i];
            const isPrimary = "primary" in metric && Boolean(metric.primary);
            return (
              <div className={`pnMetricItem ${isPrimary ? "pnPrimaryMetric" : ""}`} key={metric.title}>
                <Icon aria-hidden="true" />
                <div>
                  <div className="pnMetricTitleRow">
                    <strong>{metric.title}</strong>
                    {isPrimary && <span className="pnPrimaryBadge">Primary</span>}
                  </div>
                  <span>{metric.description}</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="pnRolloutGrid">
          {note.rollout.map((item) => (
            <div className={`pnRolloutCard pnRollout_${item.tone}`} key={item.phase}>
              <strong>{item.phase}</strong>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <aside className="pnScope">{note.scope}</aside>

      <footer className="pnFoot">
        <span><strong>{note.author}</strong></span>
        <a className="primary barBtn" href="./prototype/" target="_blank" rel="noopener noreferrer">
          Open interactive prototype <ArrowRight />
        </a>
      </footer>
    </article>
  );
}

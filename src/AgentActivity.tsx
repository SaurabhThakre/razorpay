import { useState } from "react";
import {
  Activity, CheckCircle2, Circle, Clock, LoaderCircle, TriangleAlert, X,
  ChevronDown, ChevronRight, ArrowLeft, Terminal, Check, XCircle,
} from "lucide-react";
import type { AgentEvent } from "./engine";
import { buildActivityTimeline, type ActivityContext, type TimelineStatus, type ActivityOrder } from "./activityTimeline";
import { frameStatusLabel, friendlyMessage, type CompanionFrame } from "./companionMessages";

const statusName: Record<TimelineStatus, string> = {
  complete: "Ready", working: "In progress", waiting: "Waiting",
  blocked: "Needs attention", upcoming: "Not yet reviewed",
};
function StatusMark({ status }: { status: TimelineStatus }) {
  const Icon = status === "complete" ? CheckCircle2 : status === "working" ? LoaderCircle :
    status === "waiting" ? Clock : status === "blocked" ? TriangleAlert : Circle;
  return <span className={"timelineStatus timelineStatus--" + status} role="img" aria-label={statusName[status]} title={statusName[status]}><Icon /></span>;
}

function TechnicalAudit({ events }: { events: AgentEvent[] }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  return (
    <div className="activityAuditList">
      <p className="activityAuditNote">Full event history for this demo scenario. Newest first.</p>
      {events.length === 0 && <p className="activityAuditNote">No recorded events yet.</p>}
      {events.map(ev => {
        const expanded = expandedId === ev.eventId;
        const statusClass = ev.status === "completed" ? "evOk" :
          ev.status === "waiting for consent" || ev.status === "pending" ? "evWarn" :
          ev.status === "blocked" || ev.status === "failed" ? "evErr" : "evInfo";
        return (
          <div key={ev.eventId} className="drawerEventCard">
            <button type="button" className="drawerEventBtn" aria-expanded={expanded} onClick={() => setExpandedId(expanded ? null : ev.eventId)}>
              <div className="evTopRow">
                <span className="evService">{ev.sourceService}</span>
                <span className={"evStatusPill " + statusClass}>
                  {ev.status === "completed" ? <Check /> : ev.status === "blocked" || ev.status === "failed" ? <XCircle /> : <Clock />}
                  {ev.status}
                </span>
              </div>
              <p className="evSummary">{ev.summary}</p>
              <div className="evMetaRow"><span className="evSourceTag">{ev.sourceType}</span><span className="evClock">{ev.simulatedTime}</span><ChevronDown className={"evChev" + (expanded ? " evChevOpen" : "")} /></div>
            </button>
            {expanded && (
              <div className="evDetailsBox">
                <div><strong>Action:</strong> {ev.action} ({ev.step})</div>
                {ev.orderId && <div><strong>Order:</strong> {ev.orderId}</div>}
                {ev.consentId && <div><strong>Consent ID:</strong> {ev.consentId}</div>}
                {ev.details && <div>{ev.details}</div>}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function AgentActivity({
  context, events, orders, frame, frameVisible, onClose,
}: {
  context: ActivityContext;
  events: AgentEvent[];
  orders: ActivityOrder[];
  frame: CompanionFrame;
  frameVisible: boolean;
  onClose: () => void;
}) {
  const [audit, setAudit] = useState(false);
  const [selectedNumber, setSelectedNumber] = useState<string>("");
  const selected = context.view === "orders" ? orders.find(o => o.number === selectedNumber) || orders[0] : undefined;
  const timeline = buildActivityTimeline({ ...context, order: selected });
  // The compact message is global agent activity. Its transient working state is
  // displayed in the current context only when no different order is selected.
  const useLive = frameVisible && frame.status === "processing" &&
    (context.view !== "orders" || selected === orders[0]);
  const current = useLive
    ? { title: "Currently working", detail: friendlyMessage(frame.text), status: "working" as const }
    : timeline.current;
  const currentHeading = current.status === "working" ? "Currently working" :
    current.status === "blocked" ? "Needs attention" :
    current.status === "waiting" ? "Waiting for action" :
    current.status === "upcoming" ? "What's next" : "Latest progress";

  return (
    <aside className="activityPopover activitySummaryPopover enter" aria-label="Agent Activity">
      <header className="activitySummaryHead">
        <div className="activitySummaryTitle">
          <Activity size={17} aria-hidden />
          <h3>Agent Activity</h3>
          <span className="activityDemoLabel">Demo</span>
        </div>
        <button type="button" className="drawerCloseBtn" aria-label="Close Agent Activity" onClick={onClose}><X /></button>
        <div className="activitySummarySubtitle">{audit ? "Full technical trace" : timeline.subtitle}</div>
      </header>

      {audit ? (
        <>
          <button className="activityAuditBack" type="button" onClick={() => setAudit(false)}><ArrowLeft /> Back to activity timeline</button>
          <TechnicalAudit events={events} />
        </>
      ) : (
        <>
          {context.view === "orders" && orders.length > 1 && (
            <label className="activityOrderSelector">
              <span className="sr-only">Select order</span>
              <select aria-label="Select order" value={selected?.number || ""} onChange={e => setSelectedNumber(e.target.value)}>
                {orders.map(o => <option key={o.number} value={o.number}>{o.number} · {o.x.p.name}</option>)}
              </select>
            </label>
          )}
          <div className="activityOverviewScroll">
            {(current.status !== "complete" || context.view === "home") && (
            <section className={"activityNow activityNow--" + current.status} aria-label="Current agent activity">
              <div className="activityNowLabel"><StatusMark status={current.status} />{currentHeading}</div>
              <strong>{current.title === currentHeading ? current.detail : current.title}</strong>
              {current.title !== currentHeading && <span>{current.detail}</span>}
              {useLive && <small>{friendlyMessage(frame.service)}</small>}
            </section>
            )}
            <ol className="activityTimeline" aria-label="Replenishment workflow">
              {timeline.rows.map((r, idx) => (
                <li className={"activityTimelineRow activityTimelineRow--" + r.status} key={idx}>
                  <StatusMark status={r.status} />
                  <div className="activityTimelineInfo">
                    <strong>{r.title}</strong>
                    <small>{r.service} <span>·</span> {r.result}</small>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <footer className="activitySummaryFoot">
            <button type="button" className="activityAuditLink" onClick={() => setAudit(true)}>
              <Terminal /><span>View technical audit log</span><ChevronRight />
            </button>
          </footer>
        </>
      )}
    </aside>
  );
}

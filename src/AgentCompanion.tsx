import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { AgentEvent } from "./engine";
import { eventFrame, frameStatusLabel, friendlyMessage, initialCompanionFrame, pageFrames, type CompanionContext, type CompanionFrame, type PetPose } from "./companionMessages";

export function useAgentCompanion(
  context: CompanionContext,
  pageKey: string,
  events: AgentEvent[],
  busy: boolean,
  liveGemini: boolean,
  suspended = false,
) {
  const [frames, setFrames] = useState<CompanionFrame[]>([initialCompanionFrame]);
  const [visible, setVisible] = useState(true);
  const previousKey = useRef("");
  const visited = useRef(new Set<string>());
  const seen = useRef(new Set(events.map(e => e.eventId)));
  const previousBusy = useRef(false);
  const previouslySuspended = useRef(suspended);
  const contextRef = useRef(context);
  contextRef.current = context;

  useEffect(() => {
    const changedPage = pageKey !== previousKey.current;
    const resumed = previouslySuspended.current && !suspended;
    previouslySuspended.current = suspended;
    const newEvents = events
      .filter(e => !seen.current.has(e.eventId) &&
        !e.eventId.startsWith("evt-init-") &&
        !e.action.startsWith("Opened replenishment plan"))
      .reverse();
    seen.current = new Set(events.map(e => e.eventId));
    const startedExplanation = busy && !previousBusy.current;
    previousBusy.current = busy;
    if (changedPage || resumed) {
      // Replay the current page's messages only once the guide is gone, rather
      // than letting the sequence expire while the user reads the walkthrough.
      const revisit = !resumed && visited.current.has(pageKey);
      visited.current.add(pageKey);
      previousKey.current = pageKey;
      if (newEvents.length) setFrames(newEvents.map(eventFrame));
      else setFrames(pageFrames(contextRef.current, revisit));
      setVisible(true);
    } else if (newEvents.length) {
      setFrames(newEvents.map(eventFrame));
      setVisible(true);
    } else if (startedExplanation) {
      setFrames([{
        service: liveGemini ? "Gemini Planner Worker" : "Decision engine",
        text: "Preparing an explanation from the verified plan.",
        status: "processing", pose: "think",
        source: liveGemini ? "Live Gemini" : "Local engine",
      }]);
      setVisible(true);
    }
  }, [pageKey, events, busy, liveGemini, suspended]);

  useEffect(() => {
    if (suspended || !frames.length) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Reduced motion presents the result directly rather than cycling intermediate messages.
    if (reduced && frames.length > 1) {
      setFrames(frames.slice(-1));
      return;
    }
    const next = window.setTimeout(() => {
      if (frames.length > 1) {
        setFrames(old => old.slice(1));
      } else if (!busy) {
        setVisible(false);
      }
    }, frames.length > 1 ? 1750 : 8000);
    return () => window.clearTimeout(next);
  }, [frames, busy, suspended]);

  return {
    frame: frames[0] || initialCompanionFrame,
    visible: visible && !suspended,
    dismiss: () => setVisible(false),
  };
}

// Original compact full-body vector mascot, with independently articulated limbs,
// live cursor eye-tracking, scroll-synced walking, Guide pointing, and hover-hop effects.
export function AgentPet({
  pose,
  pointDir = null,
  hopping = false,
  waving = false,
}: {
  pose: PetPose;
  pointDir?: "left" | "up" | null;
  hopping?: boolean;
  waving?: boolean;
}) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const eyesTrackRef = useRef<SVGGElement>(null);
  const headTrackRef = useRef<SVGGElement>(null);
  const [scrollWalk, setScrollWalk] = useState<"down" | "up" | null>(null);
  const [hovered, setHovered] = useState(false);

  // Live 60 FPS cursor eye-tracking (direct DOM transform, zero React re-renders)
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let raf = 0;
    let mx = 0;
    let my = 0;

    const updateGaze = () => {
      raf = 0;
      const el = wrapRef.current;
      const eyes = eyesTrackRef.current;
      const head = headTrackRef.current;
      if (!el || !eyes) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height * 0.4;
      const dx = mx - cx;
      const dy = my - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const factor = Math.min(1, dist / 260);
      const ex = (dx / dist) * 3.6 * factor;
      const ey = (dy / dist) * 2.4 * factor;
      eyes.style.transform = `translate3d(${ex.toFixed(2)}px, ${ey.toFixed(2)}px, 0)`;
      if (head) {
        const tilt = Math.max(-4.5, Math.min(4.5, (dx / 320) * 4.5));
        head.style.transform = `rotate(${tilt.toFixed(2)}deg)`;
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!raf) raf = requestAnimationFrame(updateGaze);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  // Scroll-synced walking action (walks down/up while scrolling, stops immediately on rest)
  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let lastY = window.scrollY || 0;
    let stopTimer = 0;

    const onScroll = () => {
      const y = window.scrollY || 0;
      const diff = y - lastY;
      if (Math.abs(diff) > 2) {
        setScrollWalk(diff > 0 ? "down" : "up");
        lastY = y;
        if (stopTimer) window.clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => setScrollWalk(null), 320);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (stopTimer) window.clearTimeout(stopTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isWorking = !pointDir && (pose === "scan" || pose === "connect" || pose === "think");
  const isAlert = !pointDir && pose === "alert";
  const isWait = !pointDir && pose === "wait";
  const isSuccess = !pointDir && pose === "success";
  const isWaving = !pointDir && !isWorking && (waving || hovered);
  const glow = isAlert ? "#fb7185" : isWait ? "#fbbf24" : isSuccess ? "#a3e635" : "#67e8f9";

  const classes = [
    "agentPet",
    "agentPet--" + pose,
    pointDir ? "agentPet--point-" + pointDir : "",
    scrollWalk ? "agentPet--walk-" + scrollWalk : "",
    hopping ? "agentPet--hop" : "",
    isWaving ? "agentPet--wave" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      ref={wrapRef}
      className={classes}
      aria-hidden="true"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg viewBox="0 0 104 108" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="petShell" x1="19" y1="21" x2="85" y2="91" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff"/><stop offset=".64" stopColor="#eaf0ff"/><stop offset="1" stopColor="#b6c7ed"/>
          </linearGradient>
          <linearGradient id="petBlue" x1="15" y1="26" x2="88" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="#78a4ff"/><stop offset=".52" stopColor="#4664dd"/><stop offset="1" stopColor="#233eac"/>
          </linearGradient>
          <linearGradient id="petVisor" x1="29" y1="30" x2="78" y2="53" gradientUnits="userSpaceOnUse">
            <stop stopColor="#263660"/><stop offset="1" stopColor="#0b1430"/>
          </linearGradient>
        </defs>
        <ellipse className="petGround" cx="52" cy="101" rx="29" ry="4" fill="#a2b4dc" opacity=".26"/>
        {hopping && (
          <ellipse className="petThruster" cx="52" cy="99" rx="18" ry="5" fill="#60a5fa" opacity=".55" />
        )}
        {isWorking && <g className="petOrbit" stroke="#55cde7" strokeWidth="1.15">
          <path d="M13 59C1 46 18 34 44 35M91 60C103 70 85 79 63 77" strokeDasharray="3 4" opacity=".8"/>
          <circle cx="12" cy="51" r="3" fill="#8aeeff"/><circle cx="91" cy="70" r="3" fill="#8aeeff"/>
        </g>}
        <g className="petBody">
          {/* Independently articulated legs for scroll-synced walking */}
          <g className="petLegLeft">
            <path d="M35 86L34 94Q34 100 42 100Q48 100 48 94L49 88Z" fill="url(#petBlue)" stroke="#4662a5" strokeWidth="1.2"/>
          </g>
          <g className="petLegRight">
            <path d="M55 88L56 95Q56 100 64 100Q70 100 70 94L68 85Z" fill="url(#petBlue)" stroke="#4662a5" strokeWidth="1.2"/>
          </g>

          <path d="M35 58Q25 70 29 82Q32 95 52 96Q72 95 76 82Q79 69 69 58Z" fill="url(#petShell)" stroke="#a0b3db" strokeWidth="1.25"/>
          <path d="M40 64Q52 69 64 64" stroke="#c0cdeb" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M54 73L45 84H51L49 91L59 80H53L54 73Z" fill="#4673f4"/>
          <g ref={headTrackRef} className="petHeadTrack">
            <g className="petHead">
              <path d="M52 20V11" stroke="#5275cc" strokeWidth="2.5" strokeLinecap="round"/>
              <circle className="petAntenna" cx="52" cy="9" r="4.5" fill={glow} stroke="#7cbbe4" strokeWidth="1"/>
              <circle cx="50.5" cy="7.5" r="1.2" fill="white"/>
              <ellipse cx="21" cy="42" rx="8" ry="13" fill="url(#petBlue)" stroke="#617dc9"/>
              <ellipse cx="83" cy="42" rx="8" ry="13" fill="url(#petBlue)" stroke="#617dc9"/>
              <rect x="22" y="18" width="60" height="47" rx="22" fill="url(#petShell)" stroke="#a0b3db" strokeWidth="1.4"/>
              <path d="M32 26Q45 18 61 22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              <rect x="29" y="29" width="46" height="27" rx="13" fill="url(#petVisor)"/>
              <path d="M35 34Q45 30 60 32" stroke="#6d8cc6" strokeWidth="1.25" opacity=".5" strokeLinecap="round"/>
              <g ref={eyesTrackRef} className="petEyesTrack">
                <g className="petEyes" fill={glow} stroke={glow} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  {isAlert ? <><path d="M38 39L46 43M58 43L66 39" fill="none"/><circle cx="42" cy="46" r="2" /><circle cx="62" cy="46" r="2"/></> :
                   isSuccess ? <><path d="M37 45Q42 37 47 45M57 45Q62 37 67 45" fill="none"/></> :
                   isWait ? <><rect x="38" y="41" width="8" height="5" rx="2.5"/><rect x="58" y="41" width="8" height="5" rx="2.5"/></> :
                   <><rect x="38" y="39" width="8" height="11" rx="4"/><rect x="58" y="39" width="8" height="11" rx="4"/></>}
                </g>
              </g>
              {isAlert ? <path d="M49 52Q52 49 55 52" stroke={glow} strokeWidth="1.4" strokeLinecap="round"/> :
                <path d="M49 51Q52 54 55 51" stroke={glow} strokeWidth="1.4" strokeLinecap="round"/>}
            </g>
          </g>
          {/* Rendered in front of torso & head so waving, pointing, and celebrating arms never clip behind */}
          <g className="petArmLeft">
            <path d="M33 56Q23 67 21 77Q22 85 29 84L40 74Z" fill="url(#petBlue)" stroke="#5575c4" strokeWidth="1.2"/>
            {pointDir === "left" && (
              <circle className="petPointerSpark" cx="18" cy="79" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
            )}
          </g>
          <g className="petArmRight">
            <path d="M71 56Q81 66 84 76Q85 82 79 85L67 75Z" fill="url(#petBlue)" stroke="#5575c4" strokeWidth="1.2"/>
            {pointDir === "up" && (
              <circle className="petPointerSpark" cx="85" cy="79" r="5" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />
            )}
          </g>
          {isWorking && <g className="petTablet">
            <path d="M27 68L73 70L68 88L32 85Z" fill="#bbf1ff" fillOpacity=".83" stroke="#35c0e7" strokeWidth="1.3" strokeLinejoin="round"/>
            <path d="M34 79L42 75L49 80L58 74L65 77" stroke="#248edc" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            <path className="petScanline" d="M33 73L68 75" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            <ellipse cx="28" cy="77" rx="5" ry="6" fill="url(#petBlue)"/><ellipse cx="75" cy="77" rx="5" ry="6" fill="url(#petBlue)"/>
          </g>}
          {isSuccess && (
            <g className="petConfetti" aria-hidden="true">
              <circle cx="16" cy="22" r="3" fill="#a3e635" />
              <circle cx="88" cy="20" r="3" fill="#38bdf8" />
              <circle cx="92" cy="36" r="2.2" fill="#facc15" />
            </g>
          )}
          {isSuccess && <g className="petStatusSpark"><circle cx="82" cy="66" r="9" fill="#ecfcca" stroke="#84bd40"/><path d="M78 66L81 69L86 63" stroke="#497a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></g>}
          {isWait && <g className="petStatusSpark"><circle cx="82" cy="66" r="9" fill="#fff2d2" stroke="#e5b055"/><path d="M82 61V66L85 68" stroke="#b77c1d" strokeWidth="1.8" strokeLinecap="round"/></g>}
          {isAlert && <g className="petStatusSpark"><circle cx="82" cy="66" r="9" fill="#ffe8eb" stroke="#ed8795"/><path d="M82 61V66M82 70V70.2" stroke="#cf425b" strokeWidth="2" strokeLinecap="round"/></g>}
        </g>
      </svg>
    </span>
  );
}

export function CompanionBubble({ frame, onOpen, onClose }: { frame: CompanionFrame; onOpen: () => void; onClose: () => void }) {
  return (
    <div className={"petBubble petBubble--" + frame.pose} role="status" aria-live="polite" aria-atomic="true" title={friendlyMessage(frame.text)}>
      <div className="petBubbleTop">
        <span className="petBubbleState"><i />{frameStatusLabel(frame.status)}</span>
        <button className="petBubbleIcon" type="button" title="Agent activity" aria-label="Expand Agent Activity" onClick={onOpen}><ArrowUpRight /></button>
        <button className="petBubbleIcon" type="button" title="Dismiss message" aria-label="Close message box" onClick={onClose}><X /></button>
      </div>
      <div className="petBubbleMessage" key={frame.text}>{friendlyMessage(frame.text)}</div>
      <div className="petBubbleService"><span className="petServiceMark">↗</span><span>{friendlyMessage(frame.service)}</span></div>
    </div>
  );
}

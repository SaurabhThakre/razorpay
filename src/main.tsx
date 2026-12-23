import { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  PackageOpen,
  Store,
  ChevronRight,
  Sparkles,
  Check,
  CheckCircle2,
  Plus,
  Minus,
  RotateCcw,
  FlaskConical,
  X,
  Pause,
  Play,
  TriangleAlert,
  Video,
  Presentation,
  FileText,
  NotebookPen,
  RefreshCw,
  LoaderCircle,
  Lock,
  HelpCircle,
  Wallet,
  SlidersHorizontal,
  Terminal,
  Cpu,
  Activity,
  ChevronDown,
  XCircle,
  Clock,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";
import "./style.css";
import { AgentPet, CompanionBubble, useAgentCompanion } from "./AgentCompanion";
import { AgentActivity } from "./AgentActivity";
import {
  initial,
  plan,
  products,
  names,
  money,
  sum,
  outcome,
  reserve,
  reasons,
  planPortfolio,
  type Plan,
  type Ledger,
  type AgentEvent,
  type AgentSourceType,
  type LenderSimulationMode,
  type ExecutionFailureMode,
} from "./engine";

const portal = !location.pathname.split("/").includes("prototype");
const base = portal ? "./" : "../";
const endpoint =
  import.meta.env.VITE_AGENT_URL ||
  (location.hostname === "saurabhthakre.github.io"
    ? "https://dew-restock-planner.saurabhthakre7038.workers.dev/plan"
    : "");

/* ============================================================================
   RAZORPAY-ALIGNED BRAND MARK & COLORFUL DUOTONE SVG ICONS
   ============================================================================ */
function RazorpayMark() {
  return (
    <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden>
      <path d="M16.8 3L7.2 16.4H13.5L10.4 25L21.5 11.2H14.8L16.8 3Z" fill="white" />
      <path d="M14.8 11.2H21.5L10.4 25L13.5 16.4" fill="#7dd3fc" fillOpacity="0.45" />
    </svg>
  );
}

function Brand() {
  return (
    <span className="brand">
      <i>
        <RazorpayMark />
      </i>
      <span className="brandName">Growth Capital Optimizer Agent</span>
    </span>
  );
}

function IconSurge({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="duotoneSvg" aria-hidden>
      <rect x="8" y="14" width="44" height="36" rx="9" fill="#eef4ff" stroke="#182349" strokeWidth="2.4" />
      <rect x="16" y="34" width="6" height="10" rx="2" fill="#a7b8ff" stroke="#182349" strokeWidth="2" />
      <rect x="26" y="28" width="6" height="16" rx="2" fill="#a7b8ff" stroke="#182349" strokeWidth="2" />
      <rect x="36" y="21" width="6" height="23" rx="2" fill="#ff8b6b" stroke="#182349" strokeWidth="2" />
      <circle cx="48" cy="18" r="10" fill="#d4f568" stroke="#182349" strokeWidth="2.3" />
      <path d="M44 21L48 15L52 21" stroke="#182349" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconSize({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="duotoneSvg" aria-hidden>
      <rect x="14" y="9" width="36" height="46" rx="10" fill="#ffffff" stroke="#182349" strokeWidth="2.4" />
      <path d="M22 22H42M22 32H42M22 42H42" stroke="#182349" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="28" cy="22" r="4.5" fill="#ff8b6b" stroke="#182349" strokeWidth="2.2" />
      <circle cx="37" cy="32" r="4.5" fill="#c4b2ff" stroke="#182349" strokeWidth="2.2" />
      <circle cx="26" cy="42" r="4.5" fill="#d4f568" stroke="#182349" strokeWidth="2.2" />
    </svg>
  );
}

function IconWallet({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="duotoneSvg" aria-hidden>
      <path d="M12 20C12 16.5 14.5 13.5 18 12.8L40 9.5C43 9 46 11.2 46 14.2V21H12V20Z" fill="#ffb39b" stroke="#182349" strokeWidth="2.3" />
      <rect x="10" y="19" width="42" height="33" rx="9" fill="#d4f568" stroke="#182349" strokeWidth="2.4" />
      <rect x="38" y="29" width="16" height="13" rx="6.5" fill="#ffffff" stroke="#182349" strokeWidth="2.3" />
      <circle cx="45" cy="35.5" r="2.5" fill="#182349" />
    </svg>
  );
}

function IconApprove({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className="duotoneSvg" aria-hidden>
      <path d="M12 18L24 13L38 18L50 13V45L38 50L24 45L12 50V18Z" fill="#e8e1ff" stroke="#182349" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 13V45M38 18V31" stroke="#182349" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 36C21 30 27 28 32 30" stroke="#182349" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3.5 4" />
      <circle cx="44" cy="40" r="12" fill="#d4f568" stroke="#182349" strokeWidth="2.4" />
      <path d="M39 40.5L42.5 44L49.5 36.5" stroke="#182349" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconSettlement({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="duotoneSvg" aria-hidden>
      <rect x="6" y="11" width="36" height="26" rx="7" fill="#e9e4ff" stroke="#182349" strokeWidth="2.2" />
      <path d="M6 19H42" stroke="#182349" strokeWidth="2.2" />
      <circle cx="34" cy="29" r="5" fill="#d4f568" stroke="#182349" strokeWidth="2" />
      <path d="M13 28H23" stroke="#182349" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function IconSync({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="duotoneSvg" aria-hidden>
      <rect x="8" y="10" width="32" height="28" rx="8" fill="#ffe7dd" stroke="#182349" strokeWidth="2.2" />
      <path d="M17 24L22 29L32 19" stroke="#182349" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BrushUnderline({ color = "#ff8a65" }: { color?: string }) {
  return (
    <svg className="brushUnderline" viewBox="0 0 220 14" fill="none" aria-hidden>
      <path
        d="M4 10.5C58 4.2 146 2.8 216 9.5"
        stroke={color}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ============================================================================
   ANIMATED HINT POPOVER (Supports top & bottom placement so header never clips)
   ============================================================================ */
function Hint({
  title,
  text,
  label,
  placement = "top",
}: {
  title?: string;
  text: string;
  label?: string;
  placement?: "top" | "bottom";
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <span
      ref={wrapRef}
      className="hintWrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={"hintBtn" + (label ? " hintPillBtn" : "")}
        aria-label={title || "More info"}
        aria-expanded={open}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
      >
        {label && <span>{label}</span>}
        <HelpCircle />
      </button>
      {open && (
        <span
          role="tooltip"
          className={
            "hintPopup " + (placement === "bottom" ? "hintBottom" : "hintTop")
          }
        >
          {title && <strong>{title}</strong>}
          <span>{text}</span>
        </span>
      )}
    </span>
  );
}

/* ============================================================================
   STREAMING AI TEXT REVEAL + ANIMATED COUNT-UP
   ============================================================================ */
function StreamingText({ text }: { text: string }) {
  const words = text.split(" ");
  const [shown, setShown] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ? words.length
      : 1,
  );

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(words.length);
      return;
    }
    setShown(1);
    const id = window.setInterval(() => {
      setShown((n) => {
        if (n >= words.length) {
          window.clearInterval(id);
          return words.length;
        }
        return n + 1;
      });
    }, 34);
    return () => window.clearInterval(id);
  }, [text]);

  return (
    <>
      {words.slice(0, shown).join(" ")}
      {shown < words.length && <span className="streamCursor" aria-hidden />}
    </>
  );
}

function CountUp({
  value,
  format = (n: number) => String(Math.round(n)),
}: {
  value: number;
  format?: (n: number) => string;
}) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    const startVal = prev.current;
    prev.current = value;
    if (
      startVal === value ||
      (typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
    ) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = 380;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(startVal + (value - startVal) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{format(display)}</>;
}

function Art({ compact = false }: { compact?: boolean }) {
  return (
    <div className={"art" + (compact ? " compactArt" : "")} aria-hidden>
      <span className="orbit" />
      <span className="orbit second" />
      <img src={base + "store.webp"} alt="" />
      <Sparkles className="star" />
      <Sparkles className="star two" />
    </div>
  );
}

function Pic({ id, large = false }: { id: number; large?: boolean }) {
  return (
    <span
      className={"pic" + (large ? " picLg" : "")}
      role="img"
      aria-label={products[id]?.name || "Product"}
      style={{
        backgroundPosition:
          (id % 2 ? "100%" : "0%") + " " + (id > 1 ? "100%" : "0%"),
        backgroundImage: "url(" + base + "products.webp)",
      }}
    />
  );
}

function Modal({
  title,
  wide = false,
  close,
  children,
}: {
  title: string;
  wide?: boolean;
  close: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!el.open) el.showModal();
    return () => {
      if (el.open) el.close();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={wide ? "wideDialog" : ""}
      onCancel={close}
      aria-label={title}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="pad">
        <header className="modalHeader">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

/* ============================================================================
   SUBMISSION GALLERY (/razorpay/) — Preserved 5-item portfolio portal
   ============================================================================ */
function Portal() {
  const [doc, show] = useState("");
  return (
    <div className="pageBg">
      <div className="top">
        <header className="wrap topBar">
          <Brand />
          <a
            className="portfolioLinkPill"
            href="https://saurabhthakre.github.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Saurabh Thakre · Portfolio</span>
            <ArrowUpRight />
          </a>
        </header>
      </div>
      <main className="wrap gallery">
        <section className="hero portalHero">
          <div className="portalHeroCopy">
            <span className="eyebrow">
              <Sparkles />
              Track 1 · Recover and Grow with AI
            </span>
            <h1>
              Growth Capital
              <br />
              Optimizer Agent
            </h1>
            <p>
              Turn sudden D2C demand spikes into prioritized, reserve-safe
              replenishment and liquidity decisions in under 60 seconds.
            </p>
            <a className="primary" href="./prototype/">
              Open merchant prototype <ArrowRight />
            </a>
          </div>
          <Art />
        </section>
        <h2 className="galleryHeading">Submission artifacts</h2>
        <div className="galleryGrid">
          {[
            "Interactive prototype",
            "90-second demo",
            "Pitch deck",
            "Product note",
            "AI build log",
          ].map((n, i) => {
            const Icon = [
              Boxes,
              Video,
              Presentation,
              FileText,
              NotebookPen,
            ][i];
            const inner = (
              <>
                <i className={"tint c" + i}>
                  <Icon />
                </i>
                <div>
                  <h3>{n}</h3>
                  <small>
                    {
                      [
                        "Try Dew Skincare’s Growth Capital Optimizer Agent",
                        "Video walkthrough in preparation",
                        "Presentation deck in preparation",
                        "Read the Track 1 product note draft",
                        "Review AI tools, tests & decisions",
                      ][i]
                    }
                  </small>
                </div>
                {i !== 1 && i !== 2 && <ArrowUpRight />}
              </>
            );
            return i === 0 ? (
              <a className="tile" key={n} href="./prototype/">
                {inner}
              </a>
            ) : (
              <button
                className="tile"
                disabled={i < 3}
                key={n}
                onClick={() => show(n)}
              >
                {inner}
              </button>
            );
          })}
        </div>
        {doc && (
          <Modal title={doc} close={() => show("")}>
            {doc === "Product note" ? (
              <div className="proseModal">
                <span className="limeBadge">Track 1 · Recover and Grow with AI</span>
                <h3>Keep bestsellers available without cash strain</h3>
                <p>
                  A D2C skincare founder sees orders jump +60% after a campaign.
                  Stock is running low, the supplier needs two days, and part of
                  her cash is awaiting T+1 settlement.
                </p>
                <h3>One proactive decision to review</h3>
                <p>
                  Growth Capital Optimizer Agent projects daily depletion against
                  inbound POs, sizes a 7-day order, protects a ₹10,000 cash
                  reserve, and compares own funds, cash advance, loan, and
                  debt-free partial ordering.
                </p>
                <h3>Why AI + rules beat a static threshold</h3>
                <p>
                  A static 50-unit alert triggers 1.3 days too late for a 2-day
                  supplier. Dynamic forecasting catches the surge early; Gemini
                  selects bounded explanation/resizing tools; server rules
                  enforce margin, cutoff, and reserve guardrails.
                </p>
              </div>
            ) : (
              <div className="proseModal">
                <h3>Problem framing & build log</h3>
                <p>
                  Saurabh scoped D2C replenishment tied to settlement timing and
                  optional working capital. AI coding and image tools
                  accelerated the TypeScript forecast engine, AI-native UI,
                  Cloudflare Worker guardrails, and Dew Skincare visuals. All 7
                  edge-case scenarios are verified by automated tests.
                </p>
              </div>
            )}
          </Modal>
        )}
      </main>
    </div>
  );
}

/* ============================================================================
   MERCHANT PRODUCT (/razorpay/prototype/) — AI-First Growth Capital Optimizer
   ============================================================================ */
function routeDisplayName(name: string): string {
  switch (name) {
    case "Own funds":
      return "RazorpayX + Settlements";
    case "Instant settlement":
      return "Razorpay Instant Settlements";
    case "Cash advance":
      return "Razorpay Capital Advance";
    case "Business loan":
      return "Partner Loan (Demo Lender A)";
    default:
      return name;
  }
}

type Order = {
  x: Plan;
  number: string;
  done: boolean;
  stage: number;
  failureMode?: ExecutionFailureMode;
  haltedAt?: number;
  consentId?: string;
};

type AgentReply = {
  source: "gemini" | "local";
  headline: string;
  points: { label: string; text: string }[];
  takeaway?: string;
};

type LenderState = {
  consentStatus: "idle" | "requested" | "granted" | "declined";
  consentId?: string;
  precheckStatus: "idle" | "passed" | "blocked";
  offerStatus:
    | "idle"
    | "received"
    | "pending"
    | "rejected"
    | "late"
    | "accepted"
    | "declined";
};

type State = {
  s: number;
  l: Ledger;
  orders: Order[];
  log: string[];
  events: AgentEvent[];
  lenderMode: LenderSimulationMode;
  execFailure: ExecutionFailureMode;
};

function initialEvents(s: number): AgentEvent[] {
  const baseCash = s === 1 ? 105000 : 30000;
  const usable = Math.max(0, baseCash - reserve);
  const now = Date.now();
  return [
    {
      eventId: "evt-init-3-" + s,
      scenarioId: s,
      step: "Home",
      sourceService: "RazorpayX Business Banking & Settlements",
      sourceType: "Simulated service",
      action: "Balance & settlement check",
      status: "completed",
      simulatedTime: "T-0h",
      emittedAt: now,
      summary:
        money(usable) +
        " usable cash (₹10,000 reserve locked) + ₹7,000 settlement due in 6h.",
      details:
        "Read-only balance and payout schedule check. Reserve rule enforced locally before any order sizing.",
    },
    {
      eventId: "evt-init-2-" + s,
      scenarioId: s,
      step: "Home",
      sourceService: "Connected Commerce / Inventory",
      sourceType: "Simulated service",
      action: "SKU stock & inbound sync",
      status: s === 6 ? "blocked" : "completed",
      simulatedTime: "T-0h",
      emittedAt: now - 1000,
      summary:
        s === 6
          ? "Daily Sunscreen stock count is 48h stale; ordering blocked until verified."
          : "Synced 4 SKUs (100 Sunscreen on hand, +90 Serum arriving in 3d).",
      details:
        "Warehouse inventory, inbound POs, and supplier lead time come from connected commerce, separate from Razorpay Payments.",
    },
    {
      eventId: "evt-init-1-" + s,
      scenarioId: s,
      step: "Home",
      sourceService: "Razorpay Magic Checkout & Payments",
      sourceType: "Simulated service",
      action: "90-day velocity & price scan",
      status: "completed",
      simulatedTime: "T-0h",
      emittedAt: now - 2000,
      summary:
        s === 4
          ? "Daily Sunscreen +60% surge detected, but active promo price (₹217) is below cost."
          : "Daily Sunscreen checkout velocity surged +60% (25 → 40 units/day).",
      details:
        "Transaction velocity and active checkout price read via simulated Magic Checkout stream.",
    },
  ];
}

function start(s: number): State {
  return {
    s,
    l: initial(s),
    orders: [],
    log: [
      "Verified ₹10,000 cash reserve rule and ₹7,000 T+1 settlement (due in 6h).",
      "Projected 14-day SKU depletion against supplier lead times and 1 inbound PO.",
      "Scanned 90-day order velocity across 4 Dew Skincare SKUs.",
    ],
    events: initialEvents(s),
    lenderMode: "approved",
    execFailure: "none",
  };
}

function snapshot(): State {
  try {
    const raw = JSON.parse(sessionStorage.getItem("dew-v4") || "null");
    if (raw && typeof raw.s === "number" && raw.l) {
      return {
        ...raw,
        l: { laterSettlement: 0, ...raw.l },
        events:
          Array.isArray(raw.events) && raw.events.length
            ? raw.events
            : initialEvents(raw.s),
        lenderMode: raw.lenderMode || "approved",
        execFailure: raw.execFailure || "none",
      };
    }
    return start(0);
  } catch {
    return start(0);
  }
}

const timeLabel = (x: Plan) =>
  x.deadline <= 0
    ? "Order now"
    : x.deadline < 24
      ? x.deadline + "h window"
      : Math.floor(x.deadline / 24) + "d window";

const coverLabel = (x: Plan) => x.stockout.toFixed(1) + "d left";

const statusLabel = (x: Plan) =>
  x.hold
    ? "Paused"
    : x.ordered
      ? "PO placed"
      : x.stale
        ? "Sync needed"
        : !x.risk
          ? x.p.incoming
            ? "+90 arriving"
            : "Healthy"
          : !x.suggested
            ? "Margin hold"
            : timeLabel(x);

const statusTone = (x: Plan) =>
  x.hold || x.ordered
    ? "gray"
    : x.stale || (x.risk && (!x.suggested || x.deadline < 24))
      ? "coral"
      : x.risk
        ? "amber"
        : "lime";

function App() {
  const [state, save] = useState<State>(snapshot);
  const { s, l, orders, log, events, lenderMode, execFailure } = state;

  const [view, setView] = useState<"home" | "flow" | "orders">("home");
  const [step, setStep] = useState<number>(0);
  const [id, select] = useState<number>(0);
  const [q, qty] = useState<string>("");
  const [route, pick] = useState<string>("");
  const [filter, choose] = useState<number>(0);
  const [outcomeTab, setOutcomeTab] = useState<"impact" | "learning" | "ledger">("impact");
  const [outcomeLoopPaused, setOutcomeLoopPaused] = useState<boolean>(false);
  const [sizeLoopPaused, setSizeLoopPaused] = useState<boolean>(false);
  const [sizePreviewIdx, setSizePreviewIdx] = useState<number>(0);
  const [heroSlideIdx, setHeroSlideIdx] = useState<number>(0);
  const [heroPrevIdx, setHeroPrevIdx] = useState<number | null>(null);
  const [heroPaused, setHeroPaused] = useState<boolean>(false);
  const [evaluatorOpen, setEvaluatorOpen] = useState<boolean>(false);
  const [activityOpen, setActivityOpen] = useState<boolean>(false);
  const [companionGeneration, setCompanionGeneration] = useState(0);
  const [petHopping, setPetHopping] = useState<boolean>(false);
  const [petWaving, setPetWaving] = useState<boolean>(true);
  const [lenderState, setLenderState] = useState<LenderState>({
    consentStatus: "idle",
    precheckStatus: "idle",
    offerStatus: "idle",
  });
  const eventSeqRef = useRef<number>(1);
  const [tourStep, setTourStep] = useState<number>(() => {
    try {
      return sessionStorage.getItem("dew-tour-seen") ? -1 : 0;
    } catch {
      return 0;
    }
  });
  const [tourRect, setTourRect] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [tourAnim, setTourAnim] = useState<"idle" | "opening" | "closing">("idle");
  const [guideBounce, setGuideBounce] = useState<boolean>(false);
  const guideBtnRef = useRef<HTMLButtonElement>(null);
  const tourCardRef = useRef<HTMLDivElement>(null);
  const [genieDelta, setGenieDelta] = useState<{ x: number; y: number }>({
    x: 420,
    y: -260,
  });
  const [agent, setAgent] = useState<AgentReply | null>(null);
  const [busy, pending] = useState<boolean>(false);
  const scrollFillRef = useRef<HTMLDivElement>(null);

  const revision = useRef(0);

  useEffect(() => {
    try {
      sessionStorage.setItem("dew-v4", JSON.stringify(state));
    } catch {}
  }, [state]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    clearAgent();
    if (scrollFillRef.current) {
      scrollFillRef.current.style.transform = "scaleX(0.3333)";
    }
    setPetHopping(true);
    const hopTimer = window.setTimeout(() => setPetHopping(false), 680);
    return () => window.clearTimeout(hopTimer);
  }, [view, step, id]);

  // Brief friendly wave hello on first load
  useEffect(() => {
    const waveTimer = window.setTimeout(() => setPetWaving(false), 2400);
    return () => window.clearTimeout(waveTimer);
  }, []);

  useEffect(() => {
    if (view !== "home") return;
    let raf = 0;
    const syncBar = () => {
      raf = 0;
      const el = scrollFillRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || document.body.scrollTop || 0;
      const max = Math.max(0, doc.scrollHeight - window.innerHeight);
      const ratio =
        max > 0
          ? 1 / 3 + Math.min(2 / 3, Math.max(0, (scrollTop / max) * (2 / 3)))
          : 1 / 3;
      el.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(syncBar);
    };
    syncBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [view, filter, orders.length, s]);

  function computeGenieVector() {
    const btn = guideBtnRef.current?.getBoundingClientRect();
    const card = tourCardRef.current?.getBoundingClientRect();
    if (!btn) return { x: 420, y: -260 };
    const bx = btn.left + btn.width / 2;
    const by = btn.top + btn.height / 2;
    if (card) {
      return {
        x: Math.round(bx - (card.left + card.width / 2)),
        y: Math.round(by - (card.top + card.height / 2)),
      };
    }
    return {
      x: Math.round(bx - Math.min(window.innerWidth - 210, 260)),
      y: Math.round(by - 320),
    };
  }

  function closeTour() {
    if (tourAnim === "closing" || tourStep < 0) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTourStep(-1);
      setTourRect(null);
      try {
        sessionStorage.setItem("dew-tour-seen", "1");
      } catch {}
      return;
    }
    setGenieDelta(computeGenieVector());
    setTourAnim("closing");
    window.setTimeout(() => {
      setTourStep(-1);
      setTourRect(null);
      setTourAnim("idle");
      setGuideBounce(true);
      window.setTimeout(() => setGuideBounce(false), 420);
      try {
        sessionStorage.setItem("dew-tour-seen", "1");
      } catch {}
    }, 620);
  }

  function startTour() {
    setEvaluatorOpen(false);
    setActivityOpen(false);
    setView("home");
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setTourStep(0);
    if (!reduced) {
      setGenieDelta(computeGenieVector());
      setTourAnim("opening");
      window.setTimeout(() => {
        setTourAnim("idle");
      }, 640);
    }
  }

  const tourItems = [
    {
      selector: '[data-tour="hero"]',
      title: "Follow the proactive AI alert",
      body: "Dew Skincare’s bestseller surged +60%. Click ‘Review replenishment’ to step through demand detection, quantity sizing, AI capital routing, and explicit approval.",
    },
    {
      selector: '[data-tour="steps"]',
      title: "Interactive flow & on-demand hints",
      body: "Jump to any decision step, adjust units or funding live, and hover any ? icon for reserve & forecast math. Approving triggers the simulated execution & 7-day learning loop.",
    },
    {
      selector: '[data-tour="evaluator"]',
      title: "Switch all 5 test scenarios here",
      body: "Open Evaluator Controls anytime to test Own funds, Business loan, Limited cash, Low margin block, Delayed delivery, and Outdated stock, plus inspect live AI status & audit logs.",
    },
  ];

  const guideActive = tourStep >= 0 && tourStep < tourItems.length;

  // Track spotlight target bounding box for the 3-step onboarding guide
  useEffect(() => {
    if (tourStep < 0 || tourStep >= tourItems.length) {
      setTourRect(null);
      return;
    }
    if (view !== "home") setView("home");

    const updateSpotlight = () => {
      const el = document.querySelector(tourItems[tourStep].selector) as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight - 80) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      window.setTimeout(() => {
        const next = el.getBoundingClientRect();
        setTourRect({
          top: next.top,
          left: next.left,
          width: next.width,
          height: next.height,
        });
      }, 120);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeTour();
      if (e.key === "ArrowRight") {
        setTourStep((s) => (s < tourItems.length - 1 ? s + 1 : -1));
      }
      if (e.key === "ArrowLeft") {
        setTourStep((s) => (s > 0 ? s - 1 : 0));
      }
    };

    updateSpotlight();
    window.addEventListener("resize", updateSpotlight);
    window.addEventListener("scroll", updateSpotlight, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", updateSpotlight);
      window.removeEventListener("scroll", updateSpotlight);
      window.removeEventListener("keydown", onKey);
    };
  }, [tourStep, view]);

  function resetLenderState() {
    setLenderState({
      consentStatus: "idle",
      precheckStatus: "idle",
      offerStatus: "idle",
    });
  }

  function pushEvent(
    ev: Omit<AgentEvent, "eventId" | "scenarioId" | "emittedAt">,
    scenarioOverride?: number,
  ) {
    const newEv: AgentEvent = {
      ...ev,
      eventId: "evt-" + Date.now() + "-" + eventSeqRef.current++,
      scenarioId: scenarioOverride ?? s,
      emittedAt: Date.now(),
    };

    save((curr) => ({
      ...curr,
      events: [newEv, ...curr.events].slice(0, 40),
    }));
  }

  // Slower simulated 4-stage execution timeline with dependency gates & optional failure simulation
  useEffect(() => {
    const active = orders.find((o) => !o.done && !o.haltedAt);
    if (!active) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const timer = window.setTimeout(
      () => {
        save((curr) => {
          const target = curr.orders.find((o) => o.number === active.number);
          if (!target || target.done || target.haltedAt) return curr;
          const failMode = target.failureMode || "none";
          const nextStage = reduced ? 4 : target.stage + 1;

          // Gate 3: RazorpayX Vendor Payout failure or pending state halts progression safely
          if (
            nextStage === 3 &&
            (failMode === "payout_pending" || failMode === "payout_failed")
          ) {
            const isFailed = failMode === "payout_failed";
            const ev: AgentEvent = {
              eventId: "evt-exec-" + Date.now() + "-" + eventSeqRef.current++,
              scenarioId: curr.s,
              orderId: target.number,
              step: "Orders",
              sourceService: "RazorpayX Vendor Payments",
              sourceType: "Simulated service",
              action: isFailed ? "Supplier payout failed" : "Supplier payout pending",
              status: isFailed ? "failed" : "pending",
              simulatedTime: "T+1h",
              emittedAt: Date.now(),
              summary: isFailed
                ? target.number +
                  " payout to Dew Supply Co. failed. Delivery halted until resolved."
                : target.number +
                  " payout awaiting bank confirmation. Delivery gated until payout settles.",
              details:
                "No inventory update or recovered sales are reported while supplier payout is unconfirmed.",
            };

            return {
              ...curr,
              orders: curr.orders.map((o) =>
                o.number === target.number
                  ? { ...o, stage: 3, haltedAt: 3 }
                  : o,
              ),
              events: [ev, ...curr.events].slice(0, 40),
              log: [ev.summary, ...curr.log],
            };
          }

          // Gate 4: Supplier delivery delay halts before outcome measurement
          if (nextStage >= 4 && failMode === "delivery_delayed") {
            const ev: AgentEvent = {
              eventId: "evt-exec-" + Date.now() + "-" + eventSeqRef.current++,
              scenarioId: curr.s,
              orderId: target.number,
              step: "Orders",
              sourceService: "Connected Commerce / Supplier",
              sourceType: "Simulated service",
              action: "Delivery delayed in transit",
              status: "pending",
              simulatedTime: "Day " + target.x.lead,
              emittedAt: Date.now(),
              summary:
                target.number +
                " shipment delayed by 24h. Inventory & outcome held until confirmed delivery.",
              details:
                "Outcome measurement only runs after verified warehouse receipt.",
            };

            return {
              ...curr,
              orders: curr.orders.map((o) =>
                o.number === target.number
                  ? { ...o, stage: 3, haltedAt: 4 }
                  : o,
              ),
              events: [ev, ...curr.events].slice(0, 40),
              log: [ev.summary, ...curr.log],
            };
          }

          if (reduced || target.stage >= 3) {
            const y = outcome(target.x);
            const ev: AgentEvent = {
              eventId: "evt-done-" + Date.now() + "-" + eventSeqRef.current++,
              scenarioId: curr.s,
              orderId: target.number,
              step: "Orders",
              sourceService: "Connected Commerce & Forecast Engine",
              sourceType: "Decision engine",
              action: "Delivery confirmed & 7d outcome calibrated",
              status: "completed",
              simulatedTime: "Day " + (target.x.lead + 7),
              emittedAt: Date.now(),
              summary:
                target.number +
                " delivered · +" +
                money(y.revenue) +
                " recovered · next 7d target " +
                y.original +
                " → " +
                y.next +
                " units.",
              details:
                "Inventory updated on simulated delivery; counterfactual demand verified.",
            };

            return {
              ...curr,
              orders: curr.orders.map((o) =>
                o.number === target.number
                  ? { ...o, stage: 4, done: true, haltedAt: undefined }
                  : o,
              ),
              events: [ev, ...curr.events].slice(0, 40),
              log: [
                target.number +
                  " · Delivered Day " +
                  target.x.lead +
                  " & tracked 7d sales: +" +
                  money(y.revenue) +
                  " recovered; next 7d forecast calibrated " +
                  y.original +
                  " → " +
                  y.next +
                  " units.",
                ...curr.log,
              ],
            };
          }

          const stageEv: AgentEvent =
            nextStage === 2
              ? {
                  eventId: "evt-s2-" + Date.now() + "-" + eventSeqRef.current++,
                  scenarioId: curr.s,
                  orderId: target.number,
                  step: "Orders",
                  sourceService:
                    target.x.gap > 0 && target.x.chosen
                      ? routeDisplayName(target.x.chosen.name)
                      : "RazorpayX Business Banking",
                  sourceType: "Simulated service",
                  action: "Funds confirmed before cutoff",
                  status: "completed",
                  simulatedTime:
                    target.x.gap > 0 && target.x.chosen
                      ? "T+" + target.x.chosen.hours + "h"
                      : "T+0h",
                  emittedAt: Date.now(),
                  summary:
                    target.x.gap > 0 && target.x.chosen
                      ? "Confirmed " +
                        money(target.x.gap) +
                        " via " +
                        routeDisplayName(target.x.chosen.name) +
                        " + " +
                        money(target.x.total - target.x.gap) +
                        " own funds."
                      : "Allocated " +
                        money(target.x.total) +
                        " strictly from RazorpayX + Settlements.",
                  details: "₹10,000 safety reserve remains untouched.",
                }
              : {
                  eventId: "evt-s3-" + Date.now() + "-" + eventSeqRef.current++,
                  scenarioId: curr.s,
                  orderId: target.number,
                  step: "Orders",
                  sourceService: "Connected Commerce PO + RazorpayX Vendor Payments",
                  sourceType: "Simulated service",
                  action: "PO submitted & supplier payout confirmed",
                  status: "completed",
                  simulatedTime: "T+1h",
                  emittedAt: Date.now(),
                  summary:
                    target.number +
                    " PO placed with Dew Supply Co. & " +
                    money(target.x.total) +
                    " payout settled via RazorpayX.",
                  details:
                    "PO generated in Connected Commerce; invoice payout executed via RazorpayX Vendor Payments.",
                };

          return {
            ...curr,
            orders: curr.orders.map((o) =>
              o.number === target.number ? { ...o, stage: nextStage } : o,
            ),
            events: [stageEv, ...curr.events].slice(0, 40),
          };
        });
      },
      reduced ? 80 : 1700,
    );

    return () => window.clearTimeout(timer);
  }, [orders]);

  function clearAgent() {
    revision.current++;
    setAgent(null);
    pending(false);
  }

  function resetDemo() {
    save(start(0));
    select(0);
    setStep(0);
    setView("home");
    qty("");
    pick("");
    resetLenderState();
    clearAgent();
    setEvaluatorOpen(false);
    setCompanionGeneration((n) => n + 1);
    setActivityOpen(false);
  }

  function openHome() {
    setView("home");
    qty("");
    pick("");
    resetLenderState();
    clearAgent();
  }

  function openProductFlow(productId: number, initialStep = 0) {
    const targetP = plan(productId, s, l);
    select(productId);
    setStep(initialStep);
    setView("flow");
    qty("");
    pick("");
    resetLenderState();
    clearAgent();
    pushEvent({
      step:
        initialStep === 0
          ? "1. Spot surge"
          : initialStep === 1
            ? "2. Size order"
            : initialStep === 2
              ? "3. Pick funding"
              : "4. Approve",
      sourceService:
        initialStep === 2
          ? "RazorpayX, Settlements & Capital"
          : "Razorpay Magic Checkout & Decision Engine",
      sourceType: initialStep === 2 ? "Simulated service" : "Decision engine",
      action: "Opened replenishment plan for " + targetP.p.name,
      status: targetP.stale || !targetP.valid ? "blocked" : "completed",
      simulatedTime: "T+0h",
      summary: targetP.stale
        ? targetP.p.name + " inventory is 48h stale; verify stock before ordering."
        : targetP.p.name +
          ": +" +
          targetP.uplift +
          "% velocity · " +
          targetP.suggested +
          " units (" +
          money(targetP.total) +
          ") · " +
          (targetP.chosen ? routeDisplayName(targetP.chosen.name) : "Guardrail active"),
      details:
        "24h delay risk: " +
        money(targetP.delayRisk24h) +
        " · Usable cash: " +
        money(targetP.cash) +
        " · Timely settlement: " +
        money(targetP.settlement),
    });
  }

  function openOrders() {
    setView("orders");
    clearAgent();
  }

  function update(changes: Partial<Ledger>, message: string, next = orders) {
    save({
      ...state,
      orders: next,
      l: { ...l, ...changes },
      log: [message, ...log],
    });
  }

  const list = products.map(({ id: pid }) => plan(pid, s, l));
  const portfolio = planPortfolio(s, l);
  const attention = list.filter((item) => item.risk || item.stale);
  const safeSlideIdx = attention.length > 0 ? heroSlideIdx % attention.length : 0;
  const heroAlert = attention[safeSlideIdx] || null;
  const prevHeroAlert =
    heroPrevIdx !== null && attention.length > 1
      ? attention[heroPrevIdx % attention.length]
      : null;

  // Calm "Rest & Glide" card deck: rests still for 5.5s, then smoothly glides to next attention SKU
  useEffect(() => {
    if (view !== "home" || heroPaused || attention.length < 2)
      return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setTimeout(() => {
      setHeroPrevIdx(safeSlideIdx);
      setHeroSlideIdx((safeSlideIdx + 1) % attention.length);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [view, heroPaused, safeSlideIdx, attention.length, s]);

  useEffect(() => {
    if (heroPrevIdx === null) return;
    const clear = window.setTimeout(() => setHeroPrevIdx(null), 740);
    return () => window.clearTimeout(clear);
  }, [heroPrevIdx, heroSlideIdx]);

  function goHeroSlide(targetIdx: number) {
    if (targetIdx === safeSlideIdx || attention.length < 2) return;
    setHeroPrevIdx(safeSlideIdx);
    setHeroSlideIdx(targetIdx);
  }

  const basePlan = plan(id, s, l, q === "" ? undefined : Number(q), route);
  const sizePresets: number[] = [];
  if (basePlan.need > 0) sizePresets.push(basePlan.need);
  if (basePlan.partial > 0 && basePlan.partial < basePlan.need) sizePresets.push(basePlan.partial);
  if (basePlan.need > 180 && !sizePresets.includes(180)) sizePresets.push(180);

  const activePreviewQ =
    view === "flow" && step === 1 && q === "" && !sizeLoopPaused && sizePresets.length >= 2
      ? sizePresets[sizePreviewIdx % sizePresets.length]
      : undefined;

  const x =
    activePreviewQ !== undefined
      ? plan(id, s, l, activePreviewQ, route)
      : basePlan;
  const p = x.p;
  const cashOnlyPlan = x.partial > 0 ? plan(id, s, l, x.partial) : null;
  const fee = x.chosen?.fee || 0;
  const companion = useAgentCompanion(
    {
      view, step, plan: basePlan, ledger: l, orders,
      loanNeedsConsent: basePlan.chosen?.name === "Business loan" &&
        basePlan.gap > 0 && lenderState.offerStatus !== "accepted",
    },
    [companionGeneration, s, view, view === "flow" ? id : "", view === "flow" ? step : "", l.verified].join(":"),
    events, busy, !!endpoint, guideActive,
  );
  const botThought = companion.frame;
  const botThinking = !guideActive && botThought.status === "processing";


  // Auto-cycle Orders & Impact tabs (Impact -> Learning -> Ledger) every 4.5s once delivered
  const hasDoneOrder = orders.some((o) => o.done);
  useEffect(() => {
    if (view !== "orders" || !hasDoneOrder || outcomeLoopPaused) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const order: ("impact" | "learning" | "ledger")[] = [
      "impact",
      "learning",
      "ledger",
    ];
    const timer = window.setTimeout(() => {
      setOutcomeTab((curr) => order[(order.indexOf(curr) + 1) % order.length]);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [view, hasDoneOrder, outcomeLoopPaused, outcomeTab]);

  // Auto-cycle the 2. Size order preset tabs every 1.5s without overwriting the merchant's committed quantity
  useEffect(() => {
    if (view !== "flow" || step !== 1 || q !== "" || sizeLoopPaused || !basePlan.risk || sizePresets.length < 2) {
      return;
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setTimeout(() => {
      setSizePreviewIdx((idx) => (idx + 1) % sizePresets.length);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [view, step, q, sizeLoopPaused, sizePreviewIdx, basePlan.risk, id, s]);

  const dailyUnitsNow = products.reduce(
    (acc, item) => acc + Math.round(sum(item.history.slice(-3)) / 3),
    0,
  );
  const dailyReceiptsNow = products.reduce(
    (acc, item) =>
      acc +
      Math.round(
        (sum(item.history.slice(-3)) / 3) *
          (s === 4 && item.id === 0 ? 217 : item.price),
      ),
    0,
  );
  const usableCashNow = Math.max(0, l.cash - reserve);
  const daily6 = Array.from({ length: 6 }, (_, i) =>
    products.reduce((acc, item) => acc + item.history[item.history.length - 6 + i], 0),
  );
  const maxDaily6 = Math.max(1, ...daily6);
  const priorDailyUnits = products.reduce(
    (acc, item) => acc + sum(item.history.slice(-31, -3)) / 28,
    0,
  );
  const storeUplift = Math.round(((dailyUnitsNow - priorDailyUnits) / Math.max(1, priorDailyUnits)) * 100);
  const usablePct = l.cash > 0 ? Math.round((usableCashNow / l.cash) * 100) : 0;
  const settlementTimely = l.settlement > 0 && (heroAlert ? heroAlert.deadline >= 6 : true);
  const missedIfDelay1d = heroAlert
    ? Math.max(
        0,
        sum(heroAlert.dates.slice(0, heroAlert.lead + 1)) -
          heroAlert.p.stock -
          (heroAlert.p.due < heroAlert.lead + 1 ? heroAlert.p.incoming : 0) -
          heroAlert.missed,
      )
    : 0;
  const delay1dRisk = missedIfDelay1d * (heroAlert?.price || 0);

  function editQuantity(val: string, fromAuto = false) {
    if (!fromAuto) setSizeLoopPaused(true);
    qty(val);
    pick("");
    resetLenderState();
    clearAgent();
    if (!fromAuto) {
      const nextP = plan(id, s, l, val === "" ? undefined : Number(val));
      pushEvent({
        step: "2. Size order",
        sourceService: "Decision Engine",
        sourceType: "Decision engine",
        action: "Recalculated order size & funding",
        status: nextP.valid ? "completed" : "blocked",
        simulatedTime: "T+0h",
        summary:
          "Updated to " +
          nextP.q +
          " units (" +
          money(nextP.total) +
          ") · " +
          (nextP.gap > 0
            ? money(nextP.gap) + " gap"
            : "Fully cash-covered"),
        details:
          "Prior lender consent/offers invalidated on quantity change.",
      });
    }
  }

  function togglePause(targetId = id) {
    const targetPlan = plan(targetId, s, l);
    const nextPaused = targetPlan.hold
      ? l.paused.filter((i) => i !== targetId)
      : [...l.paused, targetId];
    update(
      { paused: nextPaused },
      (targetPlan.hold ? "Resumed " : "Paused ") +
        targetPlan.p.name +
        " replenishment.",
    );
    pushEvent({
      step: "3. Pick funding",
      sourceService: "Decision Engine",
      sourceType: "Decision engine",
      action: targetPlan.hold ? "Resumed SKU monitoring" : "Paused SKU replenishment",
      status: targetPlan.hold ? "completed" : "blocked",
      simulatedTime: "T+0h",
      summary:
        (targetPlan.hold ? "Resumed " : "Paused ") +
        targetPlan.p.name +
        " (₹0 spent).",
      details: "Merchant chose to hold replenishment for this SKU.",
    });
    if (!targetPlan.hold) openHome();
  }

  function grantLoanConsent() {
    const cid = "CNS-" + (410 + (events.length % 90));
    pushEvent({
      step: "3. Pick funding",
      sourceService: "Merchant Consent & ACDS Precheck",
      sourceType: "Simulated service",
      action: "Consent granted & mock eligibility precheck",
      status: "completed",
      simulatedTime: "T+0h",
      consentId: cid,
      summary:
        "Consent " +
        cid +
        " recorded. Shared synthetic payment/settlement summary with Demo Lender A.",
      details:
        "Conceptual ACDS-style precheck passed. Final loan decision belongs to Demo Lender A.",
    });

    if (lenderMode === "approved") {
      setLenderState({
        consentStatus: "granted",
        consentId: cid,
        precheckStatus: "passed",
        offerStatus: "received",
      });
      pushEvent({
        step: "3. Pick funding",
        sourceService: "Demo Lender A",
        sourceType: "Simulated service",
        action: "Indicative loan offer received",
        status: "waiting for consent",
        simulatedTime: "T+0.5h",
        consentId: cid,
        summary:
          "Offer received: " +
          money(x.gap) +
          " at 5% fee (" +
          money(Math.ceil(x.gap * 0.05)) +
          ") · 8h disbursal ETA. Awaiting offer acceptance.",
        details:
          "Illustrative mock terms (~18% APR equivalent, 30-day repayment). Requires explicit acceptance before PO/payout.",
      });
    } else {
      setLenderState({
        consentStatus: "granted",
        consentId: cid,
        precheckStatus: "passed",
        offerStatus: lenderMode,
      });
      pushEvent({
        step: "3. Pick funding",
        sourceService: "Demo Lender A",
        sourceType: "Simulated service",
        action:
          lenderMode === "pending"
            ? "Loan decision pending"
            : lenderMode === "late"
              ? "Disbursal ETA misses cutoff"
              : "Loan enquiry declined",
        status: lenderMode === "pending" ? "pending" : "blocked",
        simulatedTime: "T+0.5h",
        consentId: cid,
        summary:
          lenderMode === "pending"
            ? "Demo Lender A review still pending. Full order blocked; cash-only (" +
              x.partial +
              " units) or hold recommended."
            : lenderMode === "late"
              ? "Demo Lender A disbursal (24h) misses " +
                x.deadline +
                "h cutoff. Full order blocked."
              : "Demo Lender A declined the enquiry. Full order blocked; use cash-only or pause.",
        details:
          "Agent never places a full PO on unconfirmed or late partner funds.",
      });
    }
  }

  function declineLoanConsent() {
    setLenderState({
      consentStatus: "declined",
      precheckStatus: "idle",
      offerStatus: "idle",
    });
    pushEvent({
      step: "3. Pick funding",
      sourceService: "Merchant Consent Gate",
      sourceType: "Decision engine",
      action: "Lender consent declined",
      status: "blocked",
      simulatedTime: "T+0h",
      summary:
        "Merchant declined data sharing. Zero data sent to Demo Lender A.",
      details:
        "Returned safely to cash-only (" +
        x.partial +
        " units) or pause option.",
    });
  }

  function acceptLoanOffer() {
    setLenderState((prev) => ({ ...prev, offerStatus: "accepted" }));
    pushEvent({
      step: "3. Pick funding",
      sourceService: "Demo Lender A",
      sourceType: "Simulated service",
      action: "Merchant accepted indicative loan offer",
      status: "completed",
      simulatedTime: "T+0.5h",
      consentId: lenderState.consentId,
      summary:
        "Accepted " +
        money(x.gap) +
        " Demo Lender A offer. Ready for final PO & RazorpayX payout approval.",
      details:
        "Offer acceptance logged separately from PO/payout authorization.",
    });
  }

  function declineLoanOffer() {
    setLenderState((prev) => ({ ...prev, offerStatus: "declined" }));
    pushEvent({
      step: "3. Pick funding",
      sourceService: "Demo Lender A",
      sourceType: "Simulated service",
      action: "Merchant declined loan offer",
      status: "blocked",
      simulatedTime: "T+0.5h",
      consentId: lenderState.consentId,
      summary:
        "Loan offer declined. No funds drawn; switch to cash-only or pause SKU.",
      details: "Execution halted cleanly after merchant declined offer.",
    });
  }

  function resolveOrderHalt(poNumber: string) {
    save((curr) => {
      const target = curr.orders.find((o) => o.number === poNumber);
      if (!target || !target.haltedAt) return curr;
      const ev: AgentEvent = {
        eventId: "evt-res-" + Date.now() + "-" + eventSeqRef.current++,
        scenarioId: curr.s,
        orderId: poNumber,
        step: "Orders",
        sourceService:
          target.haltedAt === 3
            ? "RazorpayX Vendor Payments"
            : "Connected Commerce / Supplier",
        sourceType: "Simulated service",
        action:
          target.haltedAt === 3
            ? "Retry payout succeeded"
            : "Delayed shipment confirmed delivered",
        status: "completed",
        simulatedTime: "T+2h",
        emittedAt: Date.now(),
        summary:
          target.haltedAt === 3
            ? poNumber + " RazorpayX supplier payout retried and confirmed."
            : poNumber + " delayed delivery arrived; resuming outcome tracking.",
        details: "Idempotent recovery: ledger balances were not duplicated.",
      };

      return {
        ...curr,
        orders: curr.orders.map((o) =>
          o.number === poNumber
            ? { ...o, failureMode: "none", haltedAt: undefined }
            : o,
        ),
        events: [ev, ...curr.events].slice(0, 40),
        log: [ev.summary, ...curr.log],
      };
    });
  }

  const loanNeedsConsent =
    x.chosen?.name === "Business loan" &&
    x.gap > 0 &&
    lenderState.offerStatus !== "accepted";

  function approveOrder() {
    if (!x.valid || !x.chosen || !x.risk || l.pending.includes(id)) return;
    if (loanNeedsConsent) return;
    const paidFromCash = Math.min(x.total, x.cash);
    const paidFromSettlement = Math.min(x.total - paidFromCash, x.settlement);
    const paidFromLater =
      x.chosen.name === "Instant settlement"
        ? Math.min(x.gap, l.laterSettlement || 0)
        : 0;
    const poNumber = "DEW-" + (1041 + orders.length);

    const authEv: AgentEvent = {
      eventId: "evt-auth-" + Date.now() + "-" + eventSeqRef.current++,
      scenarioId: s,
      orderId: poNumber,
      step: "4. Approve",
      sourceService: "Merchant Authorization",
      sourceType: "Decision engine",
      action: "PO & funding authorized by Priya",
      status: "completed",
      simulatedTime: "T+0h",
      emittedAt: Date.now(),
      consentId: lenderState.consentId,
      summary:
        poNumber +
        " approved: " +
        x.q +
        " units (" +
        money(x.total) +
        ") via " +
        routeDisplayName(x.chosen.name) +
        ".",
      details:
        "Explicit merchant sign-off recorded before funds draw, Commerce PO, or RazorpayX Vendor Payout.",
    };


    save((curr) => ({
      ...curr,
      l: {
        ...curr.l,
        advanceUsed:
          (curr.l.advanceUsed || 0) +
          (x.chosen!.name === "Cash advance" ? x.gap : 0),
        loanUsed:
          (curr.l.loanUsed || 0) +
          (x.chosen!.name === "Business loan" ? x.gap : 0),
        cash: curr.l.cash - paidFromCash,
        settlement: curr.l.settlement - paidFromSettlement,
        laterSettlement: Math.max(0, (curr.l.laterSettlement || 0) - paidFromLater),
        pending: [...curr.l.pending, id],
      },
      log: [
        poNumber +
          " · Approved " +
          x.q +
          " units of " +
          p.name +
          " via " +
          routeDisplayName(x.chosen!.name) +
          (x.gap ? " (" + money(x.gap) + ")" : "") +
          ".",
        ...curr.log,
      ],
      events: [authEv, ...curr.events].slice(0, 40),
      orders: [
        {
          x,
          number: poNumber,
          done: false,
          stage: 1,
          failureMode: curr.execFailure,
          consentId: lenderState.consentId,
        },
        ...curr.orders,
      ],
    }));
    resetLenderState();
    setOutcomeTab("impact");
    setView("orders");
  }

  function replayTimeline(poNumber: string) {
    save((curr) => ({
      ...curr,
      orders: curr.orders.map((o) =>
        o.number === poNumber
          ? { ...o, done: false, stage: 1, haltedAt: undefined }
          : o,
      ),
    }));
  }

  function finishTimelineNow(poNumber: string) {
    save((curr) => {
      const target = curr.orders.find((o) => o.number === poNumber);
      if (!target || target.done || target.haltedAt || (target.failureMode && target.failureMode !== "none")) return curr;
      const y = outcome(target.x);
      const ev: AgentEvent = {
        eventId: "evt-fast-" + Date.now() + "-" + eventSeqRef.current++,
        scenarioId: curr.s,
        orderId: poNumber,
        step: "Orders",
        sourceService: "Connected Commerce & Forecast Engine",
        sourceType: "Decision engine",
        action: "Delivery confirmed & 7d outcome calibrated",
        status: "completed",
        simulatedTime: "Day " + (target.x.lead + 7),
        emittedAt: Date.now(),
        summary: poNumber + " simulation advanced to confirmed delivery; " + money(y.revenue) + " projected recovered sales.",
      };
      return {
        ...curr,
        events: [ev, ...curr.events].slice(0, 40),
        orders: curr.orders.map((o) =>
          o.number === poNumber ? { ...o, stage: 4, done: true } : o,
        ),
        log: [
          poNumber +
            " · Delivered & tracked 7d sales: +" +
            money(y.revenue) +
            " recovered; next 7d target calibrated to " +
            y.next +
            " units.",
          ...curr.log,
        ],
      };
    });
  }

  function buildDetailedExplanation(
    targetPlan: Plan,
    pref: "explain" | "cash",
    geminiNote?: string,
  ): Omit<AgentReply, "source"> {
    const prod = targetPlan.p;
    const baseDaily = Math.round(sum(prod.history.slice(-31, -3)) / 28);
    const recDaily = Math.round(sum(prod.history.slice(-3)) / 3);
    const paidCash = Math.min(targetPlan.total, targetPlan.cash);
    const paidSettle = Math.min(
      Math.max(0, targetPlan.total - paidCash),
      targetPlan.settlement,
    );
    const planFee = targetPlan.chosen?.fee || 0;
    const cPlan = targetPlan.partial > 0 ? plan(id, s, l, targetPlan.partial) : null;

    if (!targetPlan.valid) {
      const points: { label: string; text: string }[] = [
        {
          label: "Demand signal",
          text:
            prod.name +
            " is selling at " +
            recDaily +
            " units/day (" +
            (targetPlan.uplift >= 0 ? "+" : "") +
            targetPlan.uplift +
            "% vs " +
            baseDaily +
            "/day baseline), so current stock runs out in " +
            targetPlan.stockout.toFixed(1) +
            " days.",
        },
      ];
      if (targetPlan.gain <= 0) {
        points.push({
          label: "Why ordering is blocked",
          text:
            "At the active selling price of " +
            money(targetPlan.price) +
            ", revenue after ₹30/unit fulfillment (" +
            money(targetPlan.price - 30) +
            ") is lower than procurement (" +
            money(prod.cost) +
            "/unit) plus ₹500 shipping. Placing this order would lose " +
            money(Math.abs(targetPlan.gain)) +
            ".",
        });
      } else if (!targetPlan.chosen) {
        points.push({
          label: "Funding shortfall",
          text:
            "This " +
            targetPlan.q +
            "-unit invoice (" +
            money(targetPlan.total) +
            ") exceeds timely store funds (" +
            money(targetPlan.available) +
            ") by " +
            money(targetPlan.gap) +
            ", and no eligible financing option arrives before the cutoff.",
        });
      }
      points.push({
        label: "Recommended next step",
        text:
          targetPlan.gain <= 0
            ? "Pause this product until pricing or supplier cost improves so you do not fund an unprofitable restock."
            : targetPlan.partial > 0
              ? "Resize to " +
                targetPlan.partial +
                " cash-only units (" +
                money(targetPlan.partial * prod.cost + 500) +
                ") or pause this SKU."
              : "Pause this product until more cash settles.",
      });
      return {
        headline: "Guardrail active: hold off on this order",
        points,
        takeaway: geminiNote,
      };
    }

    const points: { label: string; text: string }[] = [
      {
        label: "Why now",
        text:
          prod.name +
          " demand is " +
          recDaily +
          " units/day (" +
          (targetPlan.uplift >= 0 ? "+" : "") +
          targetPlan.uplift +
          "% vs your " +
          baseDaily +
          "/day average). Your " +
          prod.stock +
          " units on hand last " +
          targetPlan.stockout.toFixed(1) +
          " days while Dew Supply Co. needs " +
          targetPlan.lead +
          " days to deliver" +
          (targetPlan.deadline <= 0
            ? ", so the cutoff is immediate."
            : ", leaving " + targetPlan.deadline + " hours to order safely."),
      },
      {
        label: "Order & cash breakdown",
        text:
          "Ordering " +
          targetPlan.q +
          " units costs " +
          money(targetPlan.total) +
          " (" +
          money(prod.cost) +
          "/unit + ₹500 shipping). You cover " +
          money(paidCash + paidSettle) +
          " from store funds (" +
          money(paidCash) +
          " usable cash" +
          (paidSettle > 0
            ? " + " + money(paidSettle) + " settlement arriving in 6h"
            : "") +
          ") while keeping your ₹10,000 safety reserve untouched.",
      },
      {
        label: targetPlan.gap > 0 ? "Funding & expected profit" : "Expected profit (zero debt)",
        text:
          (targetPlan.gap > 0 && targetPlan.chosen
            ? targetPlan.chosen.name +
              " bridges the remaining " +
              money(targetPlan.gap) +
              " gap in " +
              targetPlan.chosen.hours +
              " hour" +
              (targetPlan.chosen.hours === 1 ? "" : "s") +
              " for a " +
              money(planFee) +
              " fee (" +
              money(targetPlan.gap + planFee) +
              " illustrative 30-day repayment). "
            : "Your store funds cover 100% of this invoice with ₹0 borrowing and ₹0 financing fees. ") +
          "This protects " +
          money(targetPlan.revenue) +
          " in gross sales and generates an estimated +" +
          money(targetPlan.gain) +
          " net contribution after all costs.",
      },
    ];

    if (targetPlan.gap > 0 && cPlan && cPlan.valid) {
      points.push({
        label: "Zero-borrowing option",
        text:
          "If you prefer not to borrow, choose Cash only to resize to " +
          cPlan.q +
          " units (" +
          money(cPlan.total) +
          " invoice, ₹0 fee, +" +
          money(cPlan.gain) +
          " net contribution).",
      });
    }

    return {
      headline:
        pref === "cash"
          ? "Resized to " + targetPlan.q + " cash-only units (zero borrowing)"
          : "Plain-English summary for " + targetPlan.q + " units of " + prod.name,
      points,
      takeaway: geminiNote,
    };
  }

  function recordAgent(
    source: "gemini" | "local",
    reply: Omit<AgentReply, "source">,
  ) {
    setAgent({ source, ...reply });
    const ev: AgentEvent = {
      eventId: "evt-ai-" + Date.now() + "-" + eventSeqRef.current++,
      scenarioId: s,
      step: "Explain",
      sourceService: source === "gemini" ? "Gemini Planner Worker" : "Decision Engine",
      sourceType: source === "gemini" ? "Live Gemini" : "Fallback",
      action: "Generated plain-English summary",
      status: "completed",
      simulatedTime: "T+0h",
      emittedAt: Date.now(),
      summary: reply.headline,
      details:
        source === "gemini"
          ? "Live Gemini summarized server-verified numbers; model never authorizes payment."
          : "Local deterministic fallback active; numbers verified in browser engine.",
    };

    save((old) => ({
      ...old,
      events: [ev, ...old.events].slice(0, 40),
      log: [
        p.name +
          " · [" +
          (source === "gemini" ? "Live Gemini" : "Fallback") +
          "] " +
          reply.headline,
        ...old.log,
      ],
    }));
  }

  async function ask(pref: "explain" | "cash") {
    const rev = ++revision.current;
    pending(true);
    setAgent(null);

    const waitMin = new Promise((r) => window.setTimeout(r, 380));

    const fallback = () => {
      if (pref === "cash" && x.partial > 0) {
        const resized = plan(id, s, l, x.partial);
        qty(String(resized.q));
        pick("");
        recordAgent("local", buildDetailedExplanation(resized, "cash"));
      } else {
        recordAgent("local", buildDetailedExplanation(x, "explain"));
      }
    };

    try {
      if (!endpoint) {
        await waitMin;
        if (rev === revision.current) fallback();
        return;
      }
      const [r] = await Promise.all([
        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id,
            s,
            q: x.q,
            route: x.chosen?.name,
            pref,
            l,
          }),
          signal: AbortSignal.timeout(16000),
        }),
        waitMin,
      ]);
      if (!r.ok) throw Error();
      const data = await r.json();
      if (rev !== revision.current) return;
      if (typeof data.explanation !== "string" || !data.explanation) throw Error();
      if (pref === "cash" && data.q !== x.partial) throw Error();
      const targetPlan = pref === "cash" ? plan(id, s, l, data.q) : x;
      if (pref === "cash") {
        qty(String(data.q));
        pick("");
      }
      recordAgent(
        "gemini",
        buildDetailedExplanation(targetPlan, pref, data.explanation),
      );
    } catch {
      if (rev === revision.current) fallback();
    } finally {
      if (rev === revision.current) pending(false);
    }
  }

  const baselineAvg = Math.round(sum(p.history.slice(-31, -3)) / 28);
  const recentAvg = Math.round(sum(p.history.slice(-3)) / 3);
  const demandHistoryData = p.history.slice(-18).map((units, idx) => ({
    label: idx === 17 ? "Today" : "D-" + (17 - idx),
    units,
    spike: idx >= 15,
  }));

  const cashUsed = Math.min(x.total, x.cash);
  const settlementUsed = Math.min(Math.max(0, x.total - cashUsed), x.settlement);
  const gapForOrder = Math.max(0, x.total - cashUsed - settlementUsed);
  const pctCash = x.total ? Math.round((cashUsed / x.total) * 100) : 0;
  const pctSettle = x.total ? Math.round((settlementUsed / x.total) * 100) : 0;
  const pctGap = Math.max(0, 100 - pctCash - pctSettle);

  const flowSteps = [
    { num: 1, title: "1. Identify opportunity", sub: "Signal & cutoff", icon: <IconSurge size={38} /> },
    { num: 2, title: "2. Optimize capital", sub: "Size & coverage", icon: <IconSize size={38} /> },
    { num: 3, title: "3. Unlock liquidity", sub: "Funds & consent", icon: <IconWallet size={38} /> },
    { num: 4, title: "4. Approve growth", sub: "Authorize action", icon: <IconApprove size={38} /> },
  ];

  function renderHeroSlide(slide: Plan, animClass: string) {
    const slideMissed1d = slide.missed24h;
    const slideDelayRisk = slide.delayRisk24h;
    const isUrgent = slide.stale || !slide.suggested || slide.deadline < 24;
    const isTopPriority = portfolio.topId === slide.p.id;

    return (
      <div
        className={
          "heroBand " +
          (isUrgent
            ? "heroBandWarn warnShimmerCard "
            : "heroBandAmber amberShimmerCard ") +
          animClass
        }
      >
        {!slide.stale && slide.valid && (
          <span
            className="heroCornerHint"
            onClick={(e) => e.stopPropagation()}
          >
            <Hint
              placement="bottom"
              title="Opportunity vs. 24h delay risk"
              text={
                slide.suggested +
                " units × " +
                money(slide.price) +
                " = " +
                money(slide.revenue) +
                " 7-day potential sales enabled (not guaranteed). Est. net contribution is +" +
                money(slide.gain) +
                " after invoice & " +
                money(slide.chosen?.fee || 0) +
                " mock fee. " +
                (slideDelayRisk > 0
                  ? "Waiting 24h past the " +
                    Math.max(0, slide.deadline) +
                    "h cutoff risks ~" +
                    slideMissed1d +
                    " unserved units (" +
                    money(slideDelayRisk) +
                    " 24h delay risk)."
                  : "Current cover leaves a " + slide.deadline + "h window.")
              }
            />
          </span>
        )}
        <div className="proactiveHero">
        <div className="heroProductStage">
          <div className="productGlow" />
          <Pic id={slide.p.id} large />
          <span className={"floatingTag " + statusTone(slide)}>
            {slide.stale
              ? "48h old sync"
              : !slide.suggested
                ? "Margin hold"
                : "+" + slide.uplift + "% demand"}
          </span>
        </div>

        <div className="heroCopy">
          <div className="heroMetaRow">
            <span className={"eyebrow " + (isUrgent ? "warnEyebrow" : "amberEyebrow")}>
              <span className={isUrgent ? "warnBeacon" : "amberBeacon"} />
              {slide.stale
                ? "Freshness guardrail · Verify stock"
                : !slide.suggested
                  ? "Margin guardrail · Order held"
                  : isTopPriority
                    ? "Top growth opportunity · " + slide.p.name
                    : "Next opportunity · " + slide.p.name}
            </span>
            <span className={"pill " + statusTone(slide)}>
              {statusLabel(slide)}
            </span>
          </div>

          <h2 className="heroHeadline">
            {slide.stale ? (
              <>Verify stock before allocating funds.</>
            ) : !slide.suggested ? (
              <>Order held to protect margin.</>
            ) : (
              <>
                Unlock{" "}
                <span className="underlineWord">
                  {money(slide.revenue)}
                  <BrushUnderline color={isUrgent ? "#ea580c" : "#f59e0b"} />
                </span>{" "}
                in 7-day sales.
              </>
            )}
          </h2>

          {(slide.stale || !slide.suggested) && (
            <p className="heroSubline">
              {slide.stale
                ? "Sales jumped +60%, but your stock count is 2 days old."
                : "Promo price (" +
                  money(slide.price) +
                  ") is below unit cost. Approval blocked."}
            </p>
          )}

          <div className="inlineStats">
            <div>
              <strong className="cobaltText">
                {slide.valid
                  ? "+" + money(slide.gain)
                  : slide.stale
                    ? "Blocked"
                    : money(slide.gain)}
              </strong>
              <span>Est. net contribution</span>
            </div>
            <div className="statDivider" />
            <div>
              <strong className={slide.gap > 0 ? "warnInk" : "limeInk"}>
                {slide.valid
                  ? slide.gap > 0
                    ? money(slide.gap)
                    : "₹0 gap"
                  : "Held"}
              </strong>
              <span>{slide.gap > 0 ? "Funding gap" : "Own funds cover"}</span>
            </div>
            <div className="statDivider" />
            <div>
              <strong className={isUrgent ? "warnInk" : "amberInk"}>
                {slide.stale
                  ? "Uncertain"
                  : slideDelayRisk > 0
                    ? money(slideDelayRisk)
                    : "₹0 (24h)"}
              </strong>
              <span>24h delay risk</span>
            </div>
          </div>

          <div className="heroCtaGroup">
            <button
              className="primary primaryLg"
              onClick={(e) => {
                e.stopPropagation();
                openProductFlow(slide.p.id, 0);
              }}
            >
              {slide.stale ? "Verify stock & review" : "Review growth opportunity"}
              <ArrowRight />
            </button>
          </div>
        </div>

        {/* Right Zone: Live Stockout Radar Gauge */}
        <div
          className={
            "heroGaugeCard " + (isUrgent ? "heroGaugeWarn" : "heroGaugeAmber")
          }
          aria-hidden
        >
          <div className="gaugeRingWrap">
            <svg viewBox="0 0 120 120" className="gaugeSvg">
              <circle
                cx="60"
                cy="60"
                r="48"
                fill="none"
                stroke={isUrgent ? "#fde4d6" : "#fdecc8"}
                strokeWidth="10"
              />
              <circle
                cx="60"
                cy="60"
                r="48"
                fill="none"
                stroke={isUrgent ? "#ea580c" : "#d97706"}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="301.6"
                strokeDashoffset={
                  slide.deadline <= 0
                    ? 255
                    : Math.max(
                        55,
                        Math.min(240, 301.6 - (slide.deadline / 72) * 240),
                      )
                }
                className="gaugeArc"
              />
            </svg>
            <div className="gaugeCenter">
              <strong className={isUrgent ? "warnInk" : "amberInk"}>
                {slide.stale
                  ? "48h"
                  : slide.deadline <= 0
                    ? "0h"
                    : slide.deadline + "h"}
              </strong>
              <span>{slide.stale ? "stale" : "cutoff"}</span>
            </div>
          </div>
          <div className="gaugeMeta">
            <div className="gaugeRow">
              <span>Stockout</span>
              <strong>{slide.stockout.toFixed(1)}d</strong>
            </div>
            <div className="gaugeRow">
              <span>Supplier</span>
              <strong>{slide.lead}.0d</strong>
            </div>
          </div>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pageBg">
      {/* Razorpay-Proportioned Clean Top Navbar */}
      <div className="top">
        <header className="wrap topBar">
          <button className="brandBtn" onClick={openHome}>
            <Brand />
          </button>

          <nav className="navTrack" aria-label="Merchant navigation">
            <button
              className={view === "home" ? "active" : ""}
              onClick={openHome}
            >
              Home
            </button>
            <button
              className={view === "flow" ? "active" : ""}
              onClick={() => openProductFlow(heroAlert ? heroAlert.p.id : id, step)}
            >
              Plan
              {attention.length > 0 && <b>{attention.length}</b>}
            </button>
            <button
              className={view === "orders" ? "active" : ""}
              onClick={openOrders}
            >
              Orders
              {orders.length > 0 && <b>{orders.length}</b>}
            </button>
          </nav>

          <div className="tools">
            {orders.length > 0 && (
              <button
                className="utilBtn utilReset enter"
                onClick={resetDemo}
                title="Reset simulated order and restore initial store state"
              >
                <RotateCcw />
                <span>Reset</span>
              </button>
            )}
            <button
              className={"utilBtn" + (activityOpen ? " utilActive" : "")}
              onClick={() => setActivityOpen((v) => !v)}
              title="Open Agent Activity orchestration log"
            >
              <span
                className={
                  "actStatusDot " +
                  (botThinking
                    ? "actDotPulse"
                    : botThought.status === "waiting for consent" ||
                        botThought.status === "pending"
                      ? "actDotAmber"
                      : botThought.status === "blocked" ||
                          botThought.status === "failed"
                        ? "actDotRed"
                        : "actDotGreen")
                }
              />
              <Activity />
              <span>Activity</span>
            </button>
            <button
              ref={guideBtnRef}
              className={"utilBtn" + (guideBounce ? " guideCatch" : "")}
              onClick={startTour}
              title="Open 3-step interactive walkthrough guide"
            >
              <HelpCircle />
              <span>Guide</span>
            </button>
            <button
              className="utilBtn"
              data-tour="evaluator"
              onClick={() => setEvaluatorOpen(true)}
              title="Evaluator controls & 5 test scenarios"
            >
              <SlidersHorizontal />
              <span>{names[s]}</span>
            </button>
            <span className="headerDivider" aria-hidden />
            <div className="merchantProfile" title="Priya · Dew Skincare (Simulated)">
              <span className="merchantAvatar">
                <img src={base + "dew-logo.jpg"} alt="Dew Skincare" />
              </span>
              <span>Dew Skincare</span>
            </div>
          </div>
        </header>
        {view === "home" && (
          <div className="scrollProgressTrack" aria-hidden>
            <div
              ref={scrollFillRef}
              className="scrollProgressFill"
              style={{ transform: "scaleX(0.3333)" }}
            />
          </div>
        )}
      </div>

      <main className="wrap appMain">
        <div key={view + "-" + s + "-" + id} className="enter">
          {/* ================================================================
              MOMENT 1 · STORE HOME (Clean White Surface, Animated Graphs & AI Pill)
              ================================================================ */}
          {view === "home" && (
            <>
              <div className="greetRow">
                <div>
                  <h1 className="greetTitle">Good afternoon, Priya</h1>
                </div>
                <div className="greetRight">
                  <Hint
                    placement="bottom"
                    label="Simulated store"
                    title="Synthetic D2C sandbox"
                    text="All sales, stock counts, settlements, credit offers, and purchase orders are simulated locally. No real money moves."
                  />
                </div>
              </div>

              {/* 4 Rich Visual Pastel Bento KPI Tiles */}
              <section className="bentoKpis" aria-label="Store metrics">
                {/* Card 1: Sales Pace + 6-Bar Mini Surge Histogram */}
                <div className="bentoTile tileBlue">
                  <div className="bentoTop">
                    <div className="bentoLead">
                      <span className="floatIcon">
                        <IconSurge size={26} />
                      </span>
                      <span className="bentoLabel">Sales pace</span>
                    </div>
                    <Hint
                      placement="bottom"
                      title="Recent sales pace"
                      text={
                        dailyUnitsNow +
                        " units/day across 4 SKUs over the last 3 days. Daily Sunscreen surged +60%."
                      }
                    />
                  </div>
                  <div className="bentoMid">
                    <div>
                      <strong>{money(dailyReceiptsNow)}/d</strong>
                      <span className="kpiTrendChip">
                        +{Math.max(0, storeUplift)}% vs 4-wk avg
                      </span>
                    </div>
                    <div className="miniHist" aria-hidden>
                      {daily6.map((val, idx) => (
                        <span
                          key={idx}
                          className={"miniBar" + (idx >= 3 ? " miniBarHot" : "")}
                          style={{
                            height: Math.max(24, Math.round((val / maxDaily6) * 100)) + "%",
                            animationDelay: idx * 70 + "ms",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card 2: Usable Cash + 2-Segment Protected Reserve Bar */}
                <div
                  className="bentoTile tileLime bentoClickable"
                  onClick={() => openProductFlow(heroAlert ? heroAlert.p.id : 0, 2)}
                >
                  <div className="bentoTop">
                    <div className="bentoLead">
                      <span className="floatIcon">
                        <IconWallet size={26} />
                      </span>
                      <span className="bentoLabel">Usable cash</span>
                    </div>
                    <Hint
                      placement="bottom"
                      title="Protected cash reserve"
                      text={
                        money(l.cash) +
                        " store cash minus your " +
                        money(reserve) +
                        " safety reserve that the agent never touches."
                      }
                    />
                  </div>
                  <div className="bentoMid">
                    <strong>{money(usableCashNow)}</strong>
                    <span className="reserveLockTag">
                      <Lock />
                      ₹10k locked
                    </span>
                  </div>
                  <div className="kpiBarTrack" aria-hidden>
                    <div
                      className="kpiBarEmerald"
                      style={{ width: usablePct + "%" }}
                    />
                    <div
                      className="kpiBarSlate"
                      style={{ width: Math.max(0, 100 - usablePct) + "%" }}
                    />
                  </div>
                </div>

                {/* Card 3: Settlement + Cutoff Timing Indicator */}
                <div
                  className="bentoTile tileLav bentoClickable"
                  onClick={() => openProductFlow(heroAlert ? heroAlert.p.id : 0, 2)}
                >
                  <div className="bentoTop">
                    <div className="bentoLead">
                      <span className="floatIcon">
                        <IconSettlement size={26} />
                      </span>
                      <span className="bentoLabel">Settlement · 6h</span>
                    </div>
                    <Hint
                      placement="bottom"
                      title="Razorpay T+1 settlement"
                      text={
                        l.settlement > 0
                          ? money(l.settlement) +
                            " confirmed arriving in 6 hours, counted automatically when order cutoff is ≥6h."
                          : "Your upcoming settlement is already allocated to an approved order."
                      }
                    />
                  </div>
                  <div className="bentoMid">
                    <strong>{l.settlement > 0 ? money(l.settlement) : "Allocated"}</strong>
                    <span
                      className={
                        "kpiMicroPill " +
                        (l.settlement === 0
                          ? "pillNeutral"
                          : settlementTimely
                            ? "pillGood"
                            : "pillWarn")
                      }
                    >
                      {l.settlement === 0
                        ? "Applied to PO"
                        : settlementTimely
                          ? "✓ Before cutoff"
                          : "After 0h cutoff"}
                    </span>
                  </div>
                  <div className="kpiBarTrack" aria-hidden>
                    <div
                      className="kpiBarCobalt"
                      style={{
                        width: l.settlement === 0 ? "100%" : settlementTimely ? "43%" : "100%",
                      }}
                    />
                  </div>
                </div>

                {/* Card 4: Inventory Sync + Stacked Mini Product Avatars */}
                <div
                  className="bentoTile tilePeach bentoClickable"
                  onClick={() =>
                    document
                      .getElementById("catalogSection")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  <div className="bentoTop">
                    <div className="bentoLead">
                      <span className="floatIcon">
                        <IconSync size={26} />
                      </span>
                      <span className="bentoLabel">Inventory sync</span>
                    </div>
                    <Hint
                      placement="bottom"
                      title="Commerce catalog sync"
                      text={
                        list[0].stale
                          ? "Daily Sunscreen stock count is 48 hours old. Refresh before ordering."
                          : "4 SKUs synced from store feed. Includes +90 Brightening Serum units arriving in 3 days."
                      }
                    />
                  </div>
                  <div className="bentoMid">
                    <div>
                      <strong>{list[0].stale ? "1 overdue" : "4 SKUs fresh"}</strong>
                      <span
                        className={
                          "kpiMicroPill " +
                          (list[0].stale ? "pillWarn" : "pillNeutral")
                        }
                      >
                        {list[0].stale ? "⚠ 48h old count" : "+90 inbound (3d)"}
                      </span>
                    </div>
                    <div className="avatarStack" aria-hidden>
                      {products.map((item) => (
                        <span
                          key={item.id}
                          className="miniSkuAvatar"
                          style={{
                            backgroundPosition:
                              (item.id % 2 ? "100%" : "0%") +
                              " " +
                              (item.id > 1 ? "100%" : "0%"),
                            backgroundImage: "url(" + base + "products.webp)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Calm "Rest & Glide" Hero Card Deck (rests 5.5s still, then smoothly glides) */}
              <section
                className="heroCarouselSection"
                data-tour="hero"
              >
                {heroAlert ? (
                  <>
                    <div
                      className="heroDeckViewport"
                      onClick={() => {
                        if (attention.length > 1) setHeroPaused(true);
                      }}
                    >
                      {prevHeroAlert && (
                        <div
                          key={"exit-" + prevHeroAlert.p.id + "-" + safeSlideIdx}
                          className="heroDeckLayer deckExitLeft"
                          aria-hidden
                        >
                          {renderHeroSlide(prevHeroAlert, "")}
                        </div>
                      )}
                      <div
                        key={"curr-" + heroAlert.p.id + "-" + safeSlideIdx}
                        className={
                          "heroDeckLayer " +
                          (prevHeroAlert ? "deckEnterRight" : "")
                        }
                      >
                        {renderHeroSlide(heroAlert, "")}
                      </div>
                    </div>

                    {attention.length > 1 && (
                      <div className="heroCarouselControls">
                        <button
                          type="button"
                          className="loopToggleBtn"
                          aria-label={
                            heroPaused ? "Resume auto-glide" : "Pause auto-glide"
                          }
                          title={
                            heroPaused ? "Resume auto-glide" : "Pause auto-glide"
                          }
                          onClick={() => setHeroPaused((v) => !v)}
                        >
                          {heroPaused ? <Play /> : <Pause />}
                        </button>
                        <div
                          className="carouselDots"
                          role="tablist"
                          aria-label="Attention products"
                        >
                          {attention.map((item, idx) => {
                            const urgent =
                              item.stale || !item.suggested || item.deadline < 24;
                            const isActive = idx === safeSlideIdx;
                            return (
                              <button
                                key={item.p.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                className={
                                  "carouselPill" +
                                  (isActive ? " carouselPillOn" : "")
                                }
                                onClick={() => {
                                  setHeroPaused(true);
                                  goHeroSlide(idx);
                                }}
                              >
                                <span
                                  className={
                                    "pillStatusDot " +
                                    (urgent ? "dotCoral" : "dotAmber")
                                  }
                                />
                                {item.p.name}
                                {isActive && (
                                  <span
                                    key={"pill-prog-" + safeSlideIdx + "-" + item.p.id}
                                    className={
                                      "carouselPillProgress" +
                                      (heroPaused ? " pillProgPaused" : "")
                                    }
                                    aria-hidden
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="heroBand aiShimmerCard">
                    <div className="proactiveHero calmProactive">
                      <div className="heroCopy">
                        <span className="limeBadge">All urgent SKUs handled</span>
                        <h2 className="heroHeadline">No urgent growth action.</h2>
                        <p className="heroSubline">
                          Surging SKUs are already covered or ordered. Measure
                          incremental impact and forecast calibration under Orders.
                        </p>
                        <button
                          className="primary primaryLg"
                          onClick={openOrders}
                        >
                          Measure business impact <ArrowRight />
                        </button>
                      </div>
                      <Art compact />
                    </div>
                  </div>
                )}
              </section>

              {/* Open 4-Step Strip Outside the Alert Card */}
              <section className="planzoSteps" data-tour="steps" aria-label="How growth orchestration works">
                {flowSteps.map((st, idx) => (
                  <div key={st.num} className="planzoStepWrap">
                    <button
                      className="planzoStepItem"
                      onClick={() =>
                        openProductFlow(heroAlert ? heroAlert.p.id : 0, idx)
                      }
                    >
                      <span className="planzoStepIcon">{st.icon}</span>
                      <span>
                        <strong>{st.title}</strong>
                        <small>{st.sub}</small>
                      </span>
                    </button>
                    {idx < flowSteps.length - 1 && (
                      <ChevronRight className="stepChev" aria-hidden />
                    )}
                  </div>
                ))}
              </section>

              <div className="catalogScrollCue">
                <button
                  type="button"
                  className="catalogScrollBtn"
                  onClick={() =>
                    document
                      .getElementById("catalogSection")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                >
                  <span>Store catalog</span>
                  <ChevronRight className="downChev cueArrow" />
                </button>
              </div>

              {/* Unified Ranked Store Catalog (Shared-Capital Priority + Animated Sparklines) */}
              <div className="sectionTitle" id="catalogSection">
                <div className="priorityTitleRow">
                  <h2>Store catalog</h2>
                  <span className="sharedCapPill">
                    Shared funds by cutoff: {money(portfolio.sharedAvailableByCutoff)}
                  </span>
                  <Hint
                    placement="bottom"
                    label="How priority works"
                    title="Shared-capital SKU ranking"
                    text="SKUs are ranked by expected net contribution under one shared cash, settlement, and eligible credit budget (urgency breaks ties). Individual SKU quotes are not simultaneous approvals: approving #1 automatically recomputes remaining capacity for #2."
                  />
                </div>
                <div className="tabs">
                  {["All", "Needs action", "Covered"].map((t, i) => (
                    <button
                      key={t}
                      className={i === filter ? "on" : ""}
                      onClick={() => choose(i)}
                    >
                      {t}{" "}
                      <b>
                        {
                          [
                            list.length,
                            attention.length,
                            list.filter((a) => !attention.includes(a)).length,
                          ][i]
                        }
                      </b>
                    </button>
                  ))}
                </div>
              </div>

              <div className="catalogCard">
                {portfolio.items
                  .filter(
                    (item) =>
                      !filter ||
                      (filter === 1
                        ? attention.some((att) => att.p.id === item.id)
                        : !attention.some((att) => att.p.id === item.id)),
                  )
                  .map((item) => {
                    const a = item.plan;
                    const sparkData = a.p.history.slice(-14).map((v, idx) => ({
                      v,
                      idx,
                    }));
                    const isSurge = a.uplift >= 25;
                    const strokeColor = isSurge
                      ? "#ff6b4a"
                      : a.uplift < 0
                        ? "#94a3b8"
                        : "#3455ff";
                    const isTop = item.status === "Top priority";
                    const isNext = item.status === "Evaluate next";
                    const badgeCls = isTop
                      ? "prioTop"
                      : isNext
                        ? "prioNext"
                        : item.status === "Covered"
                          ? "prioCovered"
                          : item.status === "Blocked" ||
                              item.status === "Data stale"
                            ? "prioBlocked"
                            : "prioMuted";
                    return (
                      <button
                        key={a.p.id}
                        className={"catalogRow" + (isTop ? " catalogRowTop" : "")}
                        onClick={() => openProductFlow(a.p.id, 0)}
                      >
                        <div className="identity">
                          <span className="prioRank">#{item.rank}</span>
                          <Pic id={a.p.id} />
                          <div>
                            <div className="prioNameLine">
                              <h3>{a.p.name}</h3>
                              <span className={"prioBadge " + badgeCls}>
                                {item.status}
                              </span>
                            </div>
                            <small>
                              {a.stale ? "48h old sync" : a.p.stock + " units"} ·{" "}
                              {a.p.incoming
                                ? "+" + a.p.incoming + " arriving"
                                : coverLabel(a)}
                            </small>
                          </div>
                        </div>

                        <div className="sparkWrap">
                          <LineChart width={104} height={36} data={sparkData}>
                            <YAxis
                              hide
                              domain={["dataMin - 4", "dataMax + 4"]}
                            />
                            <Line
                              dataKey="v"
                              stroke={strokeColor}
                              strokeWidth={2.3}
                              type="monotone"
                              isAnimationActive={true}
                              animationDuration={950}
                              animationEasing="ease-out"
                              dot={(props: any) => {
                                if (props.index !== sparkData.length - 1)
                                  return <g key={props.index} />;
                                return (
                                  <g key={props.index}>
                                    {isSurge && (
                                      <circle
                                        cx={props.cx}
                                        cy={props.cy}
                                        r={6.5}
                                        fill="rgba(255, 107, 74, 0.28)"
                                        className="radarRing"
                                      />
                                    )}
                                    <circle
                                      cx={props.cx}
                                      cy={props.cy}
                                      r={3.2}
                                      fill={strokeColor}
                                    />
                                  </g>
                                );
                              }}
                            />
                          </LineChart>
                          <small className={isSurge ? "coralText" : ""}>
                            {a.uplift >= 0 ? "+" + a.uplift : a.uplift}%
                          </small>
                        </div>

                        <div className="catalogOrder">
                          {item.bestCandidate.invoice > 0 ? (
                            <>
                              <strong>
                                {item.bestCandidate.q} units ·{" "}
                                {money(item.bestCandidate.invoice)}
                              </strong>
                              <small className="cobaltText">
                                +{money(item.bestCandidate.contribution)} est. net
                              </small>
                            </>
                          ) : (
                            <small>No order · ₹0</small>
                          )}
                        </div>

                        <span className={"pill " + statusTone(a)}>
                          {statusLabel(a)}
                        </span>
                        <ChevronRight className="arrow" />
                      </button>
                    );
                  })}
              </div>
            </>
          )}

          {/* ================================================================
              MOMENTS 2–5 · FOCUSED STORY FLOW + AI TOOL CHIPS + FLOATING BAR
              ================================================================ */}
          {view === "flow" && (
            <div className="storyShell">
              <div className="flowTopBar">
                <button className="backBtn" onClick={openHome}>
                  <ArrowLeft />
                  Home
                </button>
                <div className="skuSwitcher">
                  {list.map((item) => (
                    <button
                      key={item.p.id}
                      className={
                        "skuChip " + (item.p.id === id ? "skuChipActive" : "")
                      }
                      onClick={() => openProductFlow(item.p.id, 0)}
                    >
                      {item.p.name}
                      {(item.risk || item.stale) && (
                        <span className={"miniDot " + statusTone(item)} />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="compactSkuBar">
                <div className="identity">
                  <Pic id={id} />
                  <div>
                    <h2>{p.name}</h2>
                    <small>
                      {x.stale ? "Sync overdue" : p.stock + " on hand"} ·{" "}
                      {money(x.price)} retail · {x.lead}d supplier lead
                    </small>
                  </div>
                </div>
                <span className={"pill " + statusTone(x)}>
                  {statusLabel(x)}
                </span>
              </div>

              {!x.risk ? (
                <section className="guardrailCard">
                  <div className="guardrailIconBox">
                    {x.stale ? <IconSync size={46} /> : <IconApprove size={46} />}
                  </div>
                  <h3>
                    {x.stale
                      ? "Stock count is 2 days old"
                      : x.ordered
                        ? "Simulated PO already placed"
                        : x.hold
                          ? "Alerts paused for " + p.name
                          : p.incoming
                            ? "+90 inbound units cover demand"
                            : "Healthy stock (no order needed)"}
                  </h3>
                  <p>
                    {x.stale
                      ? "Verify current inventory before sizing an order."
                      : x.ordered
                        ? "Duplicate orders are blocked automatically."
                        : x.hold
                          ? "Resume anytime to recalculate."
                          : p.incoming
                            ? "Arrives in " + p.due + " days (" + coverLabel(x) + " total)."
                            : p.stock + " units cover " + coverLabel(x) + "."}
                  </p>
                  {x.stale ? (
                    <button
                      className="primary primaryLg"
                      onClick={() => {
                        update(
                          { verified: true },
                          "Verified simulated stock for Daily Sunscreen (100 units).",
                        );
                        pushEvent({
                          step: "1. Spot surge",
                          sourceService: "Connected Commerce / Inventory",
                          sourceType: "Simulated service",
                          action: "Stock freshness verified",
                          status: "completed",
                          simulatedTime: "T+0h",
                          summary: "Simulated inventory verified: 100 Daily Sunscreen units.",
                        });
                        setStep(0);
                      }}
                    >
                      <RefreshCw />
                      Sync stock now
                    </button>
                  ) : x.ordered ? (
                    <button className="primary primaryLg" onClick={openOrders}>
                      View order & impact <ArrowRight />
                    </button>
                  ) : x.hold ? (
                    <button
                      className="primary primaryLg"
                      onClick={() => togglePause(id)}
                    >
                      <Play />
                      Resume alerts
                    </button>
                  ) : (
                    <button className="soft" onClick={openHome}>
                      Back to Home
                    </button>
                  )}
                </section>
              ) : (
                <>
                  <div className="planzoSteps flowStepper" role="tablist">
                    {flowSteps.map((st, idx) => (
                      <div key={st.num} className="planzoStepWrap">
                        <button
                          role="tab"
                          aria-selected={step === idx}
                          className={
                            "planzoStepItem " +
                            (step === idx
                              ? "stepOn"
                              : step > idx
                                ? "stepPassed"
                                : "")
                          }
                          onClick={() => setStep(idx)}
                        >
                          <span className="planzoStepIcon">{st.icon}</span>
                          <span>
                            <strong>{st.title}</strong>
                            <small>{st.sub}</small>
                          </span>
                        </button>
                        {idx < flowSteps.length - 1 && (
                          <ChevronRight className="stepChev" aria-hidden />
                        )}
                      </div>
                    ))}
                  </div>

                  {x.gain <= 0 && (
                    <div className="guardrailBanner coralBanner">
                      <TriangleAlert />
                      <strong>
                        Margin guardrail: Order blocked ({money(x.gain)} net)
                      </strong>
                      <Hint
                        title="Why blocked?"
                        text={
                          "Promo price " +
                          money(x.price) +
                          " minus ₹30 fulfillment is below ₹" +
                          p.cost +
                          " unit cost + ₹500 shipping."
                        }
                      />
                    </div>
                  )}

                  {x.missed > 0 && (
                    <div className="guardrailBanner amberBanner">
                      <TriangleAlert />
                      <strong>
                        4-day supplier delay · ~{x.missed} missed sales · Resized
                        to {x.suggested} cash units
                      </strong>
                      <Hint
                        title="Cutoff timing rule"
                        text="Because the order cutoff is immediate, your 6h settlement and 1h–8h credit quotes arrive too late and are automatically excluded."
                      />
                    </div>
                  )}

                  {/* Clean Plain-English Loading State */}
                  {busy && (
                    <div className="toolThinkingBar enter" role="status">
                      <span className="toolThinkingLabel">
                        <LoaderCircle className="spin" />
                        Preparing a plain-English summary of this plan…
                      </span>
                    </div>
                  )}

                  {/* Detailed, Clean Plain-English Explanation Card (No Technical Tags) */}
                  {agent && (
                    <div role="status" className="aiBubble aiShimmerCard enter">
                      <div className="aiBubbleTop">
                        <span className="aiBubbleTag">
                          <Sparkles />
                          {agent.source === "gemini"
                            ? "Plan Explanation · Live Gemini"
                            : "Plan Explanation"}
                        </span>
                        <button
                          className="icon tinyClose"
                          aria-label="Dismiss"
                          onClick={() => setAgent(null)}
                        >
                          <X />
                        </button>
                      </div>
                      <div className="explainList">
                        {agent.points.map((pt) => (
                          <div key={pt.label} className="explainPoint">
                            <strong>{pt.label}:</strong> <span>{pt.text}</span>
                          </div>
                        ))}
                      </div>
                      {agent.takeaway && (
                        <p className="explainTakeaway">
                          <StreamingText text={agent.takeaway} />
                        </p>
                      )}
                    </div>
                  )}

                  {/* STEP 0 · OPPORTUNITY (Balanced 2-Column Split) */}
                  {step === 0 && (
                    <section className="storyCard enter">
                      <div className="cardHeadRow">
                        <div>
                          <h3>Why reorder now?</h3>
                          <p className="shortLead">
                            Sales jumped <strong>+{x.uplift}%</strong> (
                            {baselineAvg} → {recentAvg}/day). Stock runs out in{" "}
                            <strong>{x.stockout.toFixed(1)}d</strong>.
                          </p>
                        </div>
                        {id === 0 && (
                          <Hint
                            placement="bottom"
                            label="1.3d faster than static rule"
                            title="Why AI beats a 50-unit threshold"
                            text={
                              "A fixed 50-unit alert waits another " +
                              ((p.stock - 50) / p.recent).toFixed(1) +
                              " days, leaving only 1.3 days of stock for a 2-day supplier."
                            }
                          />
                        )}
                      </div>

                      <div className="stepTwoCol">
                        <div className="stepColLeft">
                          {/* Animated Signals -> AI Hub -> Action Flow with Corner AI-vs-Rule Hint */}
                          <div className="aiCardAnchor">
                            <span className="cornerHint">
                              <Hint
                                placement="bottom"
                                label="Why AI, not rules here?"
                                text="A static 50-unit reorder rule triggers 1.3 days too late when sales surge +60%, leaving less stock than the 2-day supplier lead time. Demand ML learns weekday patterns, catches regime shifts early, and self-calibrates after every delivery."
                              />
                            </span>
                            <div className="aiFlowDiagram" aria-label="How the agent calculates your plan">
                            <div className="flowInputs">
                              <div className="flowPill tiltNeg">
                                <span className="pillDot coralDot" />
                                <span>+{x.uplift}% surge</span>
                              </div>
                              <div className="flowPill">
                                <span className="pillDot blueDot" />
                                <span>{x.lead}d lead time</span>
                              </div>
                              <div className="flowPill tiltPos">
                                <span className="pillDot limeDot" />
                                <span>{money(x.available)} cash</span>
                              </div>
                            </div>

                            <div className="flowConnector" aria-hidden>
                              <span className="dashLine" />
                              <span className="travelDot d1" />
                              <span className="travelDot d2" />
                            </div>

                            <div className="aiHubNode">
                              <div className="hubHalo" />
                              <div className="hubCore">
                                <Sparkles className="hubSpark" />
                              </div>
                              <small>AI Engine</small>
                            </div>

                            <div className="flowConnector" aria-hidden>
                              <span className="dashLine" />
                              <span className="travelDot d3" />
                            </div>

                            <div className="flowOutputCard">
                              <span className="limeBadge">Target</span>
                              <strong>
                                {x.suggested ? x.suggested + " units" : "Hold"}
                              </strong>
                              <small>
                                {x.valid
                                  ? money(x.revenue) + " protected"
                                  : "Guardrail active"}
                              </small>
                            </div>
                          </div>
                          </div>

                          <div className="windowStrip">
                            <div className="windowTrack">
                              <div
                                className="windowOrderZone"
                                style={{
                                  width:
                                    Math.max(
                                      22,
                                      Math.min(
                                        58,
                                        Math.round(
                                          (Math.max(0, x.stockout - x.lead) /
                                            Math.max(x.stockout, x.lead)) *
                                            100,
                                        ),
                                      ),
                                    ) + "%",
                                }}
                              >
                                {x.deadline <= 0 ? "0h" : x.deadline + "h window"}
                              </div>
                              <div className="windowTransitZone">
                                {x.lead}d delivery transit
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="stepColRight">
                          <div className="chartTitleRow topZero">
                            <span>Last 18 days sales vs. {baselineAvg}/day baseline</span>
                            <Hint
                              title="Statistical forecast model"
                              text={
                                "Regularized weekday factors + 3-day spike detection. Rolling 14-day backtest MAE: ±" +
                                x.error +
                                " units/day."
                              }
                            />
                          </div>
                          <div className="cleanChart">
                            <ResponsiveContainer width="100%" height={248}>
                              <BarChart
                                data={demandHistoryData}
                                margin={{ left: -24, right: 8, top: 10, bottom: 0 }}
                              >
                                <CartesianGrid vertical={false} stroke="#edf1f8" />
                                <XAxis
                                  dataKey="label"
                                  tickLine={false}
                                  axisLine={false}
                                  fontSize={11}
                                />
                                <YAxis
                                  tickLine={false}
                                  axisLine={false}
                                  fontSize={11}
                                />
                                <Tooltip />
                                <ReferenceLine
                                  y={baselineAvg}
                                  stroke="#64748b"
                                  strokeDasharray="4 4"
                                />
                                <Bar
                                  dataKey="units"
                                  name="Units"
                                  radius={[6, 6, 0, 0]}
                                  isAnimationActive={true}
                                  animationDuration={850}
                                >
                                  {demandHistoryData.map((entry, index) => (
                                    <Cell
                                      key={index}
                                      fill={entry.spike ? "#3366ff" : "#cfdcf7"}
                                    />
                                  ))}
                                </Bar>
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* STEP 1 · QUANTITY (Live Controls Left, Taller Chart Right) */}
                  {step === 1 && (
                    <section className="storyCard enter">
                      <div className="stepTwoColSize">
                        <div className="stepColLeft">
                          <div className="cardHeadRow">
                            <div>
                              <h3>
                                Order{" "}
                                <span className="cobaltText">
                                  <CountUp value={x.q} format={(n) => Math.round(n) + " units"} />
                                </span>
                              </h3>
                              <p className="shortLead">
                                7-day coverage · {money(p.cost)}/unit + ₹500
                                shipping.
                              </p>
                            </div>

                            <div className="counter">
                              <button
                                aria-label="Decrease"
                                disabled={x.q <= 1}
                                onClick={() => editQuantity(String(x.q - 1))}
                              >
                                <Minus />
                              </button>
                              <input
                                aria-label="Order quantity"
                                inputMode="numeric"
                                value={q === "" ? x.q : q}
                                onChange={(e) =>
                                  editQuantity(
                                    e.target.value.replace(/\D/g, "").slice(0, 5) ||
                                      "0",
                                  )
                                }
                              />
                              <button
                                aria-label="Increase"
                                disabled={x.q >= x.need}
                                onClick={() => editQuantity(String(x.q + 1))}
                              >
                                <Plus />
                              </button>
                            </div>
                          </div>

                          <input
                            type="range"
                            className="qtySlider"
                            aria-label="Slide order quantity"
                            min={1}
                            max={Math.max(1, x.need)}
                            value={Math.min(Math.max(1, x.q), x.need)}
                            onChange={(e) => editQuantity(e.target.value)}
                          />

                          <div className="presetChips">
                            {sizePresets.length >= 2 && (
                              <button
                                type="button"
                                className="loopToggleBtn"
                                aria-label={sizeLoopPaused || q !== "" ? "Resume auto-preview" : "Pause auto-preview"}
                                title={sizeLoopPaused || q !== "" ? "Resume 1.5s auto-cycle" : "Pause 1.5s auto-cycle"}
                                onClick={() => {
                                  if (sizeLoopPaused || q !== "") {
                                    qty("");
                                    setSizeLoopPaused(false);
                                  } else {
                                    setSizeLoopPaused(true);
                                  }
                                }}
                              >
                                {sizeLoopPaused || q !== "" ? <Play /> : <Pause />}
                              </button>
                            )}
                            <button
                              className={
                                "chipBtn " +
                                (x.q === x.need ? "chipActive " : "") +
                                (!sizeLoopPaused && x.q === x.need && sizePresets.length >= 2
                                  ? "chipCycling"
                                  : "")
                              }
                              onClick={() => editQuantity(String(x.need))}
                            >
                              Full 7d ({x.need})
                            </button>
                            {x.partial > 0 && x.partial < x.need && (
                              <button
                                className={
                                  "chipBtn " +
                                  (x.q === x.partial ? "chipActive " : "") +
                                  (!sizeLoopPaused && x.q === x.partial && sizePresets.length >= 2
                                    ? "chipCycling"
                                    : "")
                                }
                                onClick={() => editQuantity(String(x.partial))}
                              >
                                No new credit ({x.partial})
                              </button>
                            )}
                            {x.need > 180 && (
                              <button
                                className={
                                  "chipBtn " +
                                  (x.q === 180 ? "chipActive " : "") +
                                  (!sizeLoopPaused && x.q === 180 && sizePresets.length >= 2
                                    ? "chipCycling"
                                    : "")
                                }
                                onClick={() => editQuantity("180")}
                              >
                                Light (180)
                              </button>
                            )}
                            {q !== "" && (
                              <button className="link" onClick={() => editQuantity("")}>
                                Reset
                              </button>
                            )}
                          </div>

                          {(x.q > x.need || x.q < 1) && (
                            <p className="warn">
                              Stay between 1 and {x.need} units to avoid overstock.
                            </p>
                          )}

                          {/* 3 Live Economics Tiles */}
                          <div className="liveEconGrid">
                            <div className="econTile tileBlue">
                              <span>Supplier invoice</span>
                              <strong>
                                <CountUp value={x.total} format={money} />
                              </strong>
                            </div>
                            <div className="econTile tileLav">
                              <span>Protected sales</span>
                              <strong>
                                <CountUp value={x.revenue} format={money} />
                              </strong>
                            </div>
                            <div className={"econTile " + (x.gain > 0 ? "tileLime" : "tilePeach")}>
                              <span>Net contribution</span>
                              <strong>
                                {x.gain > 0 ? "+" : ""}
                                <CountUp value={x.gain} format={money} />
                              </strong>
                            </div>
                          </div>
                        </div>

                        <div className="stepColRight">
                          <div className="chartTitleRow topZero">
                            <span>Before vs. after shelf stock</span>
                            <div className="legend">
                              <span>With order</span>
                              <span>Without order</span>
                            </div>
                          </div>
                          <div className="cleanChart">
                            <ResponsiveContainer width="100%" height={272}>
                              <AreaChart
                                data={x.chart}
                                margin={{ left: -24, right: 10, top: 12, bottom: 0 }}
                              >
                                <defs>
                                  <linearGradient id="stockFill" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3366ff" stopOpacity={0.22} />
                                    <stop offset="95%" stopColor="#3366ff" stopOpacity={0.01} />
                                  </linearGradient>
                                </defs>
                                <CartesianGrid vertical={false} stroke="#edf1f8" />
                                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={11} />
                                <YAxis tickLine={false} axisLine={false} fontSize={11} />
                                <Tooltip />
                                <ReferenceLine
                                  x={"D" + x.lead}
                                  stroke="#64748b"
                                  strokeDasharray="4 4"
                                />
                                <Area
                                  dataKey="after"
                                  name="With order"
                                  stroke="#3366ff"
                                  fill="url(#stockFill)"
                                  strokeWidth={3}
                                  type="monotone"
                                  isAnimationActive={true}
                                  animationDuration={750}
                                />
                                <Area
                                  dataKey="before"
                                  name="Without order"
                                  stroke="#ff6b4a"
                                  fill="none"
                                  strokeDasharray="5 4"
                                  dot={{ r: 3, fill: "#ff6b4a", strokeWidth: 0 }}
                                  strokeWidth={2.5}
                                  type="monotone"
                                  isAnimationActive={true}
                                  animationDuration={750}
                                />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* STEP 2 · FUNDING (NEW Animated AI Capital Router Left + Routes Right) */}
                  {step === 2 && (
                    <section className="storyCard enter">
                      <div className="cardHeadRow">
                        <div>
                          <h3>
                            {x.gap > 0 ? (
                              <>
                                Bridge{" "}
                                <span className="cobaltText">
                                  <CountUp value={x.gap} format={money} />
                                </span>{" "}
                                gap
                              </>
                            ) : (
                              "100% covered by store funds"
                            )}
                          </h3>
                          <p className="shortLead">
                            Your ₹10,000 reserve stays untouched. Borrowing is
                            optional.
                          </p>
                        </div>
                        <Hint
                          placement="bottom"
                          title="Funding priority"
                          text="Usable store cash first, then confirmed settlement arriving before cutoff. Credit is shown only for the remaining gap."
                        />
                      </div>

                      <div className="stepTwoCol stepTwoColFund">
                        <div className="aiCardAnchor">
                          <span className="cornerHint">
                            <Hint
                              placement="bottom"
                              label="Why rules, not AI here?"
                              text="AI forecasts demand, but deterministic rules protect your money. Your ₹10,000 reserve lock, T+1 settlement cutoff, credit limits, and fee math run on strict auditable rules so financial decisions are never hallucinated."
                            />
                          </span>
                          <div className="capitalRouterCard">
                          <div className="routerHeader">
                            <span className="eyebrow">
                              <Lock />
                              Funding Guardrails
                            </span>
                            <span className="limeBadge">
                              {x.chosen ? x.chosen.name : "Unfunded"}
                            </span>
                          </div>

                          <div className="routerFlow">
                            <div className="routerInputs">
                              <div className="flowPill">
                                <span className="pillDot limeDot" />
                                <span>{money(x.cash)} usable cash</span>
                              </div>
                              <div className="flowPill">
                                <span className="pillDot blueDot" />
                                <span>
                                  {x.settlement > 0
                                    ? money(x.settlement) + " settlement (6h)"
                                    : "Settlement excluded"}
                                </span>
                              </div>
                            </div>

                            <div className="routerWire" aria-hidden>
                              <span className="dashLine" />
                              <span className="travelDot d1" />
                              <span className="travelDot d3" />
                            </div>

                            <div className="aiHubNode">
                              <div className="hubHalo" />
                              <div className="hubCore">
                                <Cpu className="hubSpark" />
                              </div>
                              <small>Capital Router</small>
                            </div>
                          </div>

                          <div className="routerChecks">
                            <div className="routerCheckRow">
                              <CheckCircle2 />
                              <span>₹10,000 cash safety reserve locked</span>
                            </div>
                            <div className="routerCheckRow">
                              <CheckCircle2 />
                              <span>
                                {x.chosen
                                  ? "Disbursal ETA (" +
                                    x.chosen.hours +
                                    "h) clears " +
                                    Math.max(0, x.deadline) +
                                    "h cutoff"
                                  : "No credit option clears cutoff"}
                              </span>
                            </div>
                            <div className="routerCheckRow">
                              <CheckCircle2 />
                              <span>
                                {x.chosen
                                  ? "Net ROI: " +
                                    (x.gain > 0 ? "+" : "") +
                                    money(x.gain) +
                                    " after " +
                                    money(fee) +
                                    " fee"
                                  : "Resize to cash-only or pause"}
                              </span>
                            </div>
                          </div>

                          <div className="waterfallWrap compactWf">
                            <div className="waterfallBar">
                              {pctCash > 0 && (
                                <div className="wfSeg wfCash" style={{ width: pctCash + "%" }} />
                              )}
                              {pctSettle > 0 && (
                                <div className="wfSeg wfSettle" style={{ width: pctSettle + "%" }} />
                              )}
                              {pctGap > 0 && (
                                <div className="wfSeg wfGap" style={{ width: pctGap + "%" }} />
                              )}
                            </div>
                            <div className="waterfallPills">
                              <span>
                                <i className="dot dotCash" />
                                Cash <strong>{money(cashUsed)}</strong>
                              </span>
                              <span>
                                <i className="dot dotSettle" />
                                Settle <strong>{money(settlementUsed)}</strong>
                              </span>
                              <span>
                                <i className="dot dotGap" />
                                Gap <strong>{money(gapForOrder)}</strong>
                              </span>
                            </div>
                          </div>
                        </div>
                        </div>

                        {/* Right: Interactive Pastel Route Cards */}
                        <div className="routeColAnchor">
                          <h4 className="routeGridTitle">Choose a funding option</h4>
                          <div className="routeGrid">
                            {x.options.map((o, idx) => {
                            if (!x.gap && idx > 0) return null;
                            const selected = o === x.chosen;
                            const netVal =
                              Math.min(x.q, x.target) * (x.price - 30) -
                              x.total -
                              o.fee;
                            const isAdvance = o.name === "Cash advance";
                            const isLoan = o.name === "Business loan";
                            const isInstant = o.name === "Instant settlement";
                            const afterDraw =
                              isAdvance && !o.problem
                                ? Math.max(0, o.limit - x.gap)
                                : 0;
                            const cardTone =
                              o.name === "Own funds" || isInstant
                                ? "routeLime "
                                : isAdvance
                                  ? "routeBlue "
                                  : "routeLav ";
                            return (
                              <button
                                key={o.name}
                                disabled={!!o.problem}
                                className={
                                  "pastelRoute " +
                                  cardTone +
                                  (selected ? "routeActive" : "")
                                }
                                onClick={() => {
                                  pick(o.name);
                                  if (o.name !== "Business loan") {
                                    resetLenderState();
                                  }
                                  clearAgent();
                                  pushEvent({
                                    step: "3. Pick funding",
                                    sourceService: routeDisplayName(o.name),
                                    sourceType: "Simulated service",
                                    action: "Selected funding route",
                                    status:
                                      o.name === "Business loan"
                                        ? "waiting for consent"
                                        : "completed",
                                    simulatedTime: "T+0h",
                                    summary:
                                      o.name === "Business loan"
                                        ? "Partner Loan selected (" +
                                          money(x.gap) +
                                          "). Explicit consent required before contacting Demo Lender A."
                                        : "Selected " +
                                          routeDisplayName(o.name) +
                                          (x.gap
                                            ? " (" +
                                              money(x.gap) +
                                              " · " +
                                              money(o.fee) +
                                              " fee · " +
                                              o.hours +
                                              "h ETA)."
                                            : " (₹0 fee)."),
                                    details:
                                      isAdvance
                                        ? "Limit remaining: " +
                                          money(o.limit) +
                                          " · Remaining after draw: " +
                                          money(afterDraw)
                                        : isInstant
                                          ? "Accelerates eligible T+2 settlements only; ₹7,000 timely settlement is not double-counted."
                                          : "Merchant-controlled funding selection.",
                                  });
                                }}
                              >
                                <div>
                                  <div className="routeHead">
                                    <strong>{routeDisplayName(o.name)}</strong>
                                    {!o.problem &&
                                      x.gap > 0 &&
                                      ((isInstant) ||
                                        (isAdvance &&
                                          !x.options.some(
                                            (c) =>
                                              c.name === "Instant settlement" &&
                                              !c.problem,
                                          ))) && (
                                        <span className="limeBadge">
                                          {cashOnlyPlan &&
                                          cashOnlyPlan.valid &&
                                          netVal > cashOnlyPlan.gain
                                            ? "+" +
                                              money(netVal - cashOnlyPlan.gain) +
                                              " vs no credit"
                                            : "Best rate"}
                                        </span>
                                      )}
                                    {isLoan && !o.problem && x.gap > 0 && (
                                      <span className="consentMiniTag">
                                        Consent required
                                      </span>
                                    )}
                                  </div>
                                  <small>
                                    {o.problem
                                      ? isAdvance
                                        ? o.limit > 0
                                          ? "Limit left: " +
                                            money(o.limit) +
                                            " (short of " +
                                            money(x.gap) +
                                            " gap)"
                                          : "₹0 limit left · Unavailable"
                                        : o.problem
                                      : o.name === "Own funds"
                                        ? "₹0 fee · Zero borrowing"
                                        : isInstant
                                          ? "30m ETA · " +
                                            money(o.fee) +
                                            " fee (0.75%) · Eligible T+2 funds: " +
                                            money(o.limit)
                                          : o.hours +
                                            "h ETA · " +
                                            money(o.fee) +
                                            " fee · " +
                                            money(x.gap + o.fee) +
                                            " repay"}
                                  </small>
                                  {!o.problem && isAdvance && x.gap > 0 && (
                                    <span className="limitMetaLine">
                                      {x.q} units · {money(x.revenue)} potential
                                      sales · Limit left: {money(o.limit)} (
                                      {money(afterDraw)} after)
                                    </span>
                                  )}
                                  {!o.problem && isLoan && x.gap > 0 && (
                                    <span className="limitMetaLine">
                                      {x.q} units · {money(x.revenue)} potential
                                      sales · Up to {money(o.limit)} indicative
                                    </span>
                                  )}
                                </div>
                                <div className="routeRight">
                                  {!o.problem && (
                                    <span className="netChip">
                                      {netVal > 0 ? "+" + money(netVal) : money(netVal)}
                                    </span>
                                  )}
                                  {selected && <CheckCircle2 />}
                                </div>
                              </button>
                            );
                          })}

                          {/* Explicit Consent & Indicative Offer Panel for Partner Loan (Demo Lender A) */}
                          {x.chosen?.name === "Business loan" && x.gap > 0 && (
                            <div className="consentCard enter">
                              <div className="consentHead">
                                <span className="eyebrow">
                                  <Lock />
                                  Consented Lender Journey · Demo Lender A
                                </span>
                                <span className="simTagMicro">Simulated</span>
                              </div>

                              {lenderState.consentStatus === "idle" ||
                              lenderState.consentStatus === "requested" ? (
                                <>
                                  <p className="consentBody">
                                    {x.advanceRemaining < x.gap
                                      ? "Razorpay Capital Advance limit (" + money(x.advanceRemaining) + ") does not cover the " + money(x.gap) + " gap."
                                      : "You selected the partner loan for the " + money(x.gap) + " gap instead of the available advance."}{" "}
                                    Share synthetic 90-day
                                    payment & settlement summaries and requested
                                    amount ({money(x.gap)}) with{" "}
                                    <strong>Demo Lender A</strong> for an
                                    indicative offer?
                                  </p>
                                  <div className="consentActions">
                                    <button
                                      type="button"
                                      className="primary barBtn"
                                      onClick={grantLoanConsent}
                                    >
                                      Grant consent & check offer
                                    </button>
                                    <button
                                      type="button"
                                      className="soft barBtn"
                                      onClick={declineLoanConsent}
                                    >
                                      Decline (use cash-only)
                                    </button>
                                  </div>
                                </>
                              ) : lenderState.consentStatus === "declined" ? (
                                <p className="consentBody warnConsent">
                                  Consent declined. Zero data was sent to Demo
                                  Lender A. Choose{" "}
                                  <strong>Use only my cash ({x.partial} units)</strong>{" "}
                                  or pause this SKU below.
                                </p>
                              ) : lenderState.offerStatus === "received" ? (
                                <>
                                  <div className="offerTermsGrid">
                                    <div>
                                      <span>Indicative amount</span>
                                      <strong>{money(x.gap)}</strong>
                                    </div>
                                    <div>
                                      <span>Fee / APR (mock)</span>
                                      <strong>
                                        {money(x.chosen.fee)} (5% · ~18% APR)
                                      </strong>
                                    </div>
                                    <div>
                                      <span>Disbursal ETA</span>
                                      <strong>{x.chosen.hours}h (before {x.deadline}h cutoff)</strong>
                                    </div>
                                  </div>
                                  <small className="consentDisclaimer">
                                    Mock terms from Demo Lender A (Consent{" "}
                                    {lenderState.consentId}). Offer acceptance is
                                    separate from final PO & RazorpayX payout
                                    approval.
                                  </small>
                                  <div className="consentActions">
                                    <button
                                      type="button"
                                      className="primary barBtn"
                                      onClick={acceptLoanOffer}
                                    >
                                      <Check />
                                      Accept loan offer
                                    </button>
                                    <button
                                      type="button"
                                      className="soft barBtn"
                                      onClick={declineLoanOffer}
                                    >
                                      Decline offer
                                    </button>
                                  </div>
                                </>
                              ) : lenderState.offerStatus === "accepted" ? (
                                <p className="consentBody okConsent">
                                  <CheckCircle2 /> Offer accepted (Consent{" "}
                                  {lenderState.consentId}). Proceed to Step 4 to
                                  separately authorize PO & RazorpayX payout.
                                </p>
                              ) : (
                                <p className="consentBody warnConsent">
                                  {lenderState.offerStatus === "pending"
                                    ? "Demo Lender A review is pending. Full replenishment cannot be placed on unconfirmed funds."
                                    : lenderState.offerStatus === "late"
                                      ? "Demo Lender A disbursal misses your " +
                                        x.deadline +
                                        "h cutoff. Full order blocked."
                                      : lenderState.offerStatus === "declined"
                                        ? "You declined the loan offer. No funds drawn."
                                        : "Demo Lender A declined the enquiry. Full order blocked."}{" "}
                                  Use cash-only ({x.partial} units) or pause SKU.
                                </p>
                              )}
                            </div>
                          )}

                          {x.gap > 0 && cashOnlyPlan && cashOnlyPlan.valid && (
                            <button
                              className="pastelRoute routeLime"
                              disabled={busy}
                              onClick={() => ask("cash")}
                            >
                              <div>
                                <div className="routeHead">
                                  <strong>
                                    No new credit ({x.partial} units)
                                  </strong>
                                  <span className="limeBadge">Zero debt</span>
                                </div>
                                <small>
                                  {money(cashOnlyPlan.total)} invoice ·{" "}
                                  {money(cashOnlyPlan.revenue)} potential sales ·
                                  ₹0 fee (cash + timely settlement)
                                </small>
                              </div>
                              <div className="routeRight">
                                <span className="netChip">
                                  +{money(cashOnlyPlan.gain)}
                                </span>
                                <ArrowRight />
                              </div>
                            </button>
                          )}

                          <button
                            className="pastelRoute routePeach"
                            onClick={() => togglePause(id)}
                          >
                            <div>
                              <strong>Pause SKU · Spend ₹0</strong>
                              <small>
                                Retains capital · ₹0 incremental (
                                {money(x.delayRisk24h)} 24h delay risk remains)
                              </small>
                            </div>
                            <Pause />
                          </button>
                          </div>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* STEP 3 · APPROVAL (Balanced 2-Column Receipt + AI Safety Card) */}
                  {step === 3 && (
                    <section className="storyCard enter">
                      <div className="cardHeadRow">
                        <div>
                          <h3>Confirm simulated order</h3>
                          <p className="shortLead">
                            PO #{`DEW-${1041 + orders.length}`} · Dew Supply Co.
                            · {x.lead}d delivery
                          </p>
                        </div>
                        <Hint
                          placement="bottom"
                          label="Simulation only"
                          title="Zero real money moves"
                          text="Approving simulates stock reservation, optional credit confirmation, and 7-day delivery/sales tracking locally. No live payment or supplier API is called."
                        />
                      </div>

                      <div className="stepTwoColApprove">
                        <div className="ledgerCard">
                          <div className="ledgerRow">
                            <span>
                              {x.q} × {p.name} + ₹500 shipping
                            </span>
                            <strong>{money(x.total)}</strong>
                          </div>
                          <div className="ledgerRow">
                            <span>Store cash used now</span>
                            <strong>{money(cashUsed)}</strong>
                          </div>
                          {settlementUsed > 0 && (
                            <div className="ledgerRow">
                              <span>Incoming settlement (6h)</span>
                              <strong>{money(settlementUsed)}</strong>
                            </div>
                          )}
                          {x.gap > 0 && x.chosen && (
                            <>
                              <div className="ledgerRow">
                                <span>
                                  {routeDisplayName(x.chosen.name)} ({x.chosen.hours}h ETA)
                                </span>
                                <strong>{money(x.gap)}</strong>
                              </div>
                              <div className="ledgerRow">
                                <span>
                                  {x.chosen.name === "Instant settlement"
                                    ? "Instant settlement fee (0.75%)"
                                    : "30-day repayment (incl. " + money(fee) + " fee)"}
                                </span>
                                <strong>
                                  {x.chosen.name === "Instant settlement"
                                    ? money(fee)
                                    : money(x.gap + fee)}
                                </strong>
                              </div>
                            </>
                          )}
                          <div className="ledgerRow">
                            <span>Execution rails</span>
                            <strong>Commerce PO + RazorpayX Vendor Payout</strong>
                          </div>
                          <div className="ledgerRow ledgerHighlight">
                            <span>Safety cash reserve</span>
                            <span className="limeBadge">
                              {money(reserve)} untouched
                            </span>
                          </div>
                        </div>

                        <div className="preflightBox">
                          <span className="eyebrow">
                            <Lock />
                            Pre-Flight Guardrails
                          </span>
                          <div className="routerChecks">
                            <div className="routerCheckRow">
                              <CheckCircle2 />
                              <span>Connected inventory freshness verified</span>
                            </div>
                            <div className="routerCheckRow">
                              <CheckCircle2 />
                              <span>₹10,000 RazorpayX reserve protected</span>
                            </div>
                            <div className="routerCheckRow">
                              <CheckCircle2 />
                              <span>
                                {x.valid
                                  ? "Net contribution +" + money(x.gain)
                                  : "Blocked by margin/funding guardrail"}
                              </span>
                            </div>
                            <div className="routerCheckRow">
                              {loanNeedsConsent ? <TriangleAlert /> : <CheckCircle2 />}
                              <span>
                                {loanNeedsConsent
                                  ? "Demo Lender A consent & offer acceptance required"
                                  : "Zero silent execution (merchant signed)"}
                              </span>
                            </div>
                          </div>

                          <div className="approveStack">
                            {loanNeedsConsent ? (
                              <button
                                className="primary primaryLg full"
                                onClick={() => setStep(2)}
                              >
                                <Lock />
                                Complete Partner Loan consent first
                              </button>
                            ) : (
                              <button
                                className="primary primaryLg full"
                                disabled={!x.valid}
                                onClick={approveOrder}
                              >
                                <Check />
                                {x.gap
                                  ? "Approve funding, PO & RazorpayX payout"
                                  : "Approve PO & RazorpayX payout"}
                              </button>
                            )}
                            <div className="approveSubRow">
                              <button className="link" onClick={() => setStep(1)}>
                                Edit quantity
                              </button>
                              {x.gap > 0 && x.partial > 0 && (
                                <button
                                  className="link"
                                  disabled={busy}
                                  onClick={() => {
                                    ask("cash");
                                    setStep(2);
                                  }}
                                >
                                  No new credit ({x.partial})
                                </button>
                              )}
                              <button
                                className="link mutedLink"
                                onClick={() => togglePause(id)}
                              >
                                Pause SKU
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* Floating Bottom Action Bar (with Back + Forward Navigation) */}
                  <div className="floatingBar">
                    <div className="barLeftGroup">
                      {step > 0 && (
                        <button
                          className="soft barBtn"
                          onClick={() => setStep(step - 1)}
                        >
                          <ArrowLeft />
                          <span>
                            {step === 1
                              ? "Spot surge"
                              : step === 2
                                ? "Size order"
                                : "Funding"}
                          </span>
                        </button>
                      )}
                      <div className="barSummary">
                        <strong>
                          <CountUp value={x.q} format={(n) => Math.round(n) + " units"} />
                        </strong>
                        <span className="barSep">·</span>
                        <span>
                          <CountUp value={x.total} format={money} />
                        </span>
                        <span className="barSep">·</span>
                        <span className={x.gain > 0 ? "limeMini" : "coralMini"}>
                          {x.gain > 0 ? "+" : ""}
                          <CountUp value={x.gain} format={money} /> net
                        </span>
                      </div>
                    </div>

                    <div className="barActions">
                      <button
                        className="soft barBtn"
                        disabled={busy || x.q < 1 || x.q > x.need}
                        onClick={() => ask("explain")}
                      >
                        {busy ? <LoaderCircle className="spin" /> : <Sparkles />}
                        <span>Explain</span>
                      </button>

                      {x.gap > 0 && x.partial > 0 && x.gain > 0 && step < 3 && (
                        <button
                          className="soft barBtn hideSm"
                          disabled={busy}
                          onClick={() => ask("cash")}
                        >
                          <Wallet />
                          <span>Cash only</span>
                        </button>
                      )}

                      {step < 3 ? (
                        <button
                          className="primary barBtn"
                          disabled={step === 2 && !x.valid}
                          onClick={() => setStep(step + 1)}
                        >
                          <span>
                            {step === 0
                              ? "Size order"
                              : step === 1
                                ? "Funding"
                                : "Approval"}
                          </span>
                          <ArrowRight />
                        </button>
                      ) : (
                        <button
                          className="primary barBtn"
                          disabled={!x.valid}
                          onClick={approveOrder}
                        >
                          <Check />
                          <span>Approve PO</span>
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* ================================================================
              MOMENT 6 · DEEP NAVY SHOWCASE + LIVE STAGE LOGS + LEARNING LOOP
              ================================================================ */}
          {view === "orders" && (
            <>
              <div className="sectionTitle">
                <h2>Measure business impact</h2>
                <button className="soft" onClick={openHome}>
                  <ArrowLeft />
                  Home
                </button>
              </div>

              {!orders.length ? (
                <section className="guardrailCard">
                  <div className="guardrailIconBox">
                    <PackageOpen size={36} />
                  </div>
                  <h3>No orders approved yet</h3>
                  <p>
                    Approve Daily Sunscreen’s plan to watch the simulated
                    delivery timeline, stage logs, and 7-day outcome.
                  </p>
                  <button
                    className="primary primaryLg"
                    onClick={() =>
                      openProductFlow(heroAlert ? heroAlert.p.id : 0, 0)
                    }
                  >
                    Review replenishment <ArrowRight />
                  </button>
                </section>
              ) : (
                orders.map((o) => {
                  const a = o.x;
                  const y = outcome(a);
                  const withoutUnits = a.p.stock + a.p.incoming;
                  const withUnits = withoutUnits + y.extra;
                  const withoutRev = withoutUnits * a.price;
                  const withRev = withoutRev + y.revenue;
                  const nextNetOrder = Math.max(0, y.next - y.remaining);
                  const stageNum = o.done ? 4 : o.stage;

                  const stages = [
                    {
                      label: "Approved",
                      logText:
                        "Merchant approval signed by Priya · " +
                        o.number +
                        " · ₹10,000 safety reserve locked.",
                    },
                    {
                      label: a.gap > 0 && a.chosen ? routeDisplayName(a.chosen.name) : "Funds confirmed",
                      logText:
                        a.gap > 0 && a.chosen
                          ? "Allocated " +
                            money(a.total - a.gap) +
                            " RazorpayX + Settlements + confirmed simulated " +
                            money(a.gap) +
                            " via " +
                            routeDisplayName(a.chosen.name) +
                            " (" +
                            a.chosen.hours +
                            "h ETA, " +
                            money(a.chosen.fee || 0) +
                            " fee)."
                          : "Allocated " +
                            money(a.total) +
                            " strictly from RazorpayX + Settlements · ₹0 borrowing.",
                    },
                    {
                      label: "PO + RazorpayX payout",
                      logText:
                        o.haltedAt === 3
                          ? o.failureMode === "payout_failed"
                            ? "RazorpayX Vendor Payout to Dew Supply Co. failed. Delivery gated until retried."
                            : "RazorpayX Vendor Payout awaiting bank confirmation. Delivery gated until settled."
                          : "Submitted " +
                            o.number +
                            " via Connected Commerce PO & settled " +
                            money(a.total) +
                            " via RazorpayX Vendor Payments.",
                    },
                    {
                      label: "Delivered · 7d tracked",
                      logText:
                        o.haltedAt === 4
                          ? "Supplier delivery delayed in transit. Inventory & 7d outcome held until receipt."
                          : "Delivered Day " +
                            a.lead +
                            " · Observed 7d demand (" +
                            y.change +
                            "% vs forecast) · Recalibrated next 7d target " +
                            y.original +
                            " → " +
                            y.next +
                            " units.",
                    },
                  ];

                  return (
                    <section key={o.number} className="navyShowcase">
                      <div className="navyHead">
                        <div>
                          <span className="navyEyebrow">
                            {o.number} · {a.p.name} ({a.q} units)
                          </span>
                          <h2>
                            {o.done
                              ? "Seven days later, measured."
                              : "Agent executing simulated plan…"}
                          </h2>
                        </div>

                        <div className="navyControls">
                          {o.done ? (
                            <button
                              className="navyIconBtn"
                              title="Replay timeline & logs"
                              onClick={() => replayTimeline(o.number)}
                            >
                              <RotateCcw />
                              <span>Replay</span>
                            </button>
                          ) : (
                            <button
                              className="navySkipBtn"
                              disabled={!!o.failureMode && o.failureMode !== "none"}
                              title={o.failureMode && o.failureMode !== "none" ? "Let the configured failure simulation reach its guardrail" : "Fast-forward success simulation"}
                              onClick={() => finishTimelineNow(o.number)}
                            >
                              Skip
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Animated Simulation Progress Bar */}
                      <div className="simProgressWrap">
                        <div className="simProgressHead">
                          <span>
                            {o.done
                              ? "Simulation complete · 7-day outcome measured"
                              : "Executing stage " +
                                stageNum +
                                " of 4 · " +
                                stages[stageNum - 1].label}
                          </span>
                          <strong>{Math.round((stageNum / 4) * 100)}%</strong>
                        </div>
                        <div className="simProgressTrack" role="progressbar" aria-valuenow={Math.round((stageNum / 4) * 100)} aria-valuemin={0} aria-valuemax={100}>
                          <div
                            className={"simProgressFill" + (!o.done ? " simProgressActive" : "")}
                            style={{ width: Math.round((stageNum / 4) * 100) + "%" }}
                          />
                        </div>
                      </div>

                      {/* 4-Stage Progress Track */}
                      <div className="navyTimeline">
                        {stages.map((st, idx) => {
                          const sIdx = idx + 1;
                          const reached = stageNum >= sIdx;
                          const current = !o.done && o.stage === sIdx;
                          return (
                            <div
                              key={st.label}
                              className={
                                "navyStep " +
                                (reached ? "nsDone " : "") +
                                (current ? "nsNow" : "")
                              }
                            >
                              <span className="nsDot">
                                {reached && !current ? (
                                  <Check />
                                ) : current ? (
                                  <LoaderCircle className="spin" />
                                ) : (
                                  sIdx
                                )}
                              </span>
                              <span>{st.label}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Live Per-Stage Agent Execution Logs */}
                      <div className="stageLogConsole" aria-live="polite">
                        <div className="stageLogHead">
                          <Terminal />
                          <span>Live agent execution log</span>
                          <small>
                            Stage {stageNum}/4{" "}
                            {o.done
                              ? "· Complete"
                              : o.haltedAt
                                ? "· Halted (Guardrail)"
                                : "· Running"}
                          </small>
                        </div>
                        <div className="stageLogRows">
                          {stages.slice(0, stageNum).map((st, idx) => {
                            const isLatestRunning =
                              !o.done && !o.haltedAt && idx + 1 === stageNum;
                            const isHaltedRow =
                              !!o.haltedAt && idx + 1 === stageNum;
                            return (
                              <div
                                key={st.label}
                                className={
                                  "stageLogItem enter" +
                                  (isHaltedRow ? " stageLogHalted" : "")
                                }
                              >
                                <span className="logBadge">0{idx + 1}</span>
                                <span className="logText">{st.logText}</span>
                                <span className="logState">
                                  {isHaltedRow ? (
                                    <TriangleAlert />
                                  ) : isLatestRunning ? (
                                    <LoaderCircle className="spin" />
                                  ) : (
                                    <Check />
                                  )}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Halted Execution Recovery Guardrail */}
                      {o.haltedAt && !o.done && (
                        <div className="execHaltBox enter">
                          <div>
                            <strong>
                              {o.haltedAt === 3
                                ? o.failureMode === "payout_failed"
                                  ? "RazorpayX Vendor Payout failed — delivery halted"
                                  : "RazorpayX Vendor Payout pending — delivery gated"
                                : "Supplier delivery delayed — outcome held"}
                            </strong>
                            <small>
                              Guardrail active: inventory and recovered revenue
                              are never reported until upstream payout & delivery
                              succeed.
                            </small>
                          </div>
                          <button
                            type="button"
                            className="primary barBtn"
                            onClick={() => resolveOrderHalt(o.number)}
                          >
                            <RefreshCw />
                            {o.haltedAt === 3
                              ? "Retry payout (idempotent)"
                              : "Confirm delayed delivery"}
                          </button>
                        </div>
                      )}

                      {/* Counterfactual Showcase Body */}
                      {o.done && (
                        <div className="navyGrid enter">
                          <div className="navyLeft">
                            <div className="navyMetricHero">
                              <span>Modeled incremental sales</span>
                              <strong>
                                +<CountUp value={y.revenue} format={money} />
                              </strong>
                              <small>
                                +{y.extra} incremental units ({withUnits} with order vs.{" "}
                                {withoutUnits} without)
                              </small>
                            </div>

                            <div className="navyMiniPair">
                              <div className="navyMiniCard">
                                <span>Net cash contribution</span>
                                <strong className="limeInk">
                                  {y.net >= 0 ? "+" : ""}
                                  <CountUp value={y.net} format={money} />
                                </strong>
                                <small className="miniNote">
                                  Full invoice expensed · {y.remaining} units remain
                                </small>
                              </div>
                              <div className="navyMiniCard">
                                <span>Ending inventory</span>
                                <strong>{y.remaining} units</strong>
                                <small className="miniNote">
                                  Simulated · not live merchant results
                                </small>
                              </div>
                            </div>
                          </div>

                          <div className="navyRightCol">
                            <div className="cardTabBar">
                              <button
                                type="button"
                                className="loopToggleBtn"
                                aria-label={
                                  outcomeLoopPaused
                                    ? "Resume outcome tab cycle"
                                    : "Pause outcome tab cycle"
                                }
                                title={
                                  outcomeLoopPaused
                                    ? "Resume auto-switch"
                                    : "Pause auto-switch"
                                }
                                onClick={() => setOutcomeLoopPaused((v) => !v)}
                              >
                                {outcomeLoopPaused ? <Play /> : <Pause />}
                              </button>
                              <div className="navyTabs" role="tablist" aria-label="Outcome details">
                                {(["impact", "learning", "ledger"] as const).map(
                                  (tab) => {
                                    const active = outcomeTab === tab;
                                    return (
                                      <button
                                        key={tab}
                                        role="tab"
                                        aria-selected={active}
                                        className={active ? "navyTabOn" : ""}
                                        onClick={() => {
                                          setOutcomeTab(tab);
                                          setOutcomeLoopPaused(true);
                                          pushEvent({
                                            step: "Orders · " + tab,
                                            sourceService: tab === "ledger" ? "Simulated order ledger" : "Forecast engine",
                                            sourceType: "Decision engine",
                                            orderId: o.number,
                                            action: tab === "ledger" ? "Reviewing settled order ledger" : tab === "learning" ? "Reviewing forecast calibration" : "Reviewing measured replenishment impact",
                                            status: "completed",
                                            simulatedTime: "Day " + (a.lead + 7),
                                            summary: tab === "learning" ? "Next 7-day demand target: " + y.original + " → " + y.next + " units." :
                                              tab === "ledger" ? "Simulated supplier invoice: " + money(a.total) + "; financing fee: " + money(a.chosen?.fee || 0) + "." :
                                              "Simulated" + " recovered sales: " + money(y.revenue) + "; " + y.extra + " extra units sold.",
                                          });
                                        }}
                                      >
                                        {tab === "impact"
                                          ? "Impact"
                                          : tab === "learning"
                                            ? "Learning"
                                            : "Ledger"}
                                        {active && (
                                          <span
                                            key={"tab-prog-" + outcomeTab}
                                            className={
                                              "navyTabProgress" +
                                              (outcomeLoopPaused
                                                ? " pillProgPaused"
                                                : "")
                                            }
                                            aria-hidden
                                          />
                                        )}
                                      </button>
                                    );
                                  },
                                )}
                              </div>
                            </div>
                            <div className="navyWhiteCard">
                            {outcomeTab === "impact" && (
                              <div className="tabContentFill enter">
                                <div className="nwHead">
                                  <h3>With vs. without Agent</h3>
                                  <Hint
                                    placement="bottom"
                                    title="Counterfactual simulation"
                                    text="Runs identical synthetic customer demand over 9 days with and without this purchase order."
                                  />
                                </div>
                                <div className="cfBars">
                                  <div className="cfRow">
                                    <div className="cfLabel">
                                      <span>With {a.q}-unit order</span>
                                      <strong>{money(withRev)}</strong>
                                    </div>
                                    <div className="cfTrack">
                                      <div className="cfFill cfWith" style={{ width: "100%" }} />
                                    </div>
                                    <small>{withUnits} units sold · 0 stockout days</small>
                                  </div>
                                  <div className="cfRow">
                                    <div className="cfLabel">
                                      <span>Without order</span>
                                      <strong>{money(withoutRev)}</strong>
                                    </div>
                                    <div className="cfTrack">
                                      <div
                                        className="cfFill cfWithout"
                                        style={{
                                          width:
                                            Math.max(
                                              18,
                                              Math.round((withoutRev / Math.max(1, withRev)) * 100),
                                            ) + "%",
                                        }}
                                      />
                                    </div>
                                    <small>{withoutUnits} units sold · Stocked out Day 3</small>
                                  </div>
                                </div>
                              </div>
                            )}

                            {outcomeTab === "learning" && (
                              <div className="tabContentFill enter">
                                <div className="nwHead">
                                  <h3>Closed-loop forecast learning</h3>
                                  <span className="limeBadge">
                                    {Math.abs(y.change)}%{" "}
                                    {y.change <= 0 ? "below" : "above"} forecast
                                  </span>
                                </div>

                                {/* Animated Closed-Loop Learning Pulse */}
                                <div className="learningPulseStrip">
                                  <div className="lpNode">
                                    <small>Observed</small>
                                    <strong>{y.change}% bias</strong>
                                  </div>
                                  <div className="lpWire" aria-hidden>
                                    <span className="lpDot" />
                                  </div>
                                  <div className="lpNode lpHub">
                                    <Sparkles />
                                    <strong>Model</strong>
                                  </div>
                                  <div className="lpWire" aria-hidden>
                                    <span className="lpDot lpDot2" />
                                  </div>
                                  <div className="lpNode">
                                    <small>Next target</small>
                                    <strong className="cobaltText">
                                      {y.original} → {y.next}
                                    </strong>
                                  </div>
                                </div>

                                <div className="ledgerRow">
                                  <span>Remaining stock carried over</span>
                                  <strong>−{y.remaining} units</strong>
                                </div>
                                <div className="ledgerRow ledgerHighlight">
                                  <span>Next recommended order</span>
                                  <span className="limeBadge">
                                    {nextNetOrder} units
                                  </span>
                                </div>
                              </div>
                            )}

                            {outcomeTab === "ledger" && (
                              <div className="tabContentFill enter">
                                <div className="nwHead">
                                  <h3>Simulated PO ledger</h3>
                                  <span className="limeBadge">Settled</span>
                                </div>
                                <div className="ledgerRow">
                                  <span>Supplier invoice ({a.q} units)</span>
                                  <strong>{money(a.total)}</strong>
                                </div>
                                <div className="ledgerRow">
                                  <span>Payment route</span>
                                  <strong>{a.chosen?.name}</strong>
                                </div>
                                <div className="ledgerRow">
                                  <span>Financing fee</span>
                                  <strong>{money(a.chosen?.fee || 0)}</strong>
                                </div>
                                <div className="ledgerRow">
                                  <span>Fulfillment costs (₹30/unit)</span>
                                  <strong>{money(y.extra * 30)}</strong>
                                </div>
                              </div>
                            )}
                            </div>
                          </div>
                        </div>
                      )}
                    </section>
                  );
                })
              )}
            </>
          )}
        </div>

        <footer>
          <div className="footerLeft">
            <a href="../">
              <ArrowLeft />
              Submission gallery
            </a>
            <span className="footerSep" aria-hidden>·</span>
            <a
              href="https://saurabhthakre.github.io/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Built by Saurabh Thakre
              <ArrowUpRight />
            </a>
          </div>
          <div className="footerRight">
            <button onClick={startTour}>
              <HelpCircle />
              Quick guide
            </button>
            <button onClick={() => setEvaluatorOpen(true)}>
              <FlaskConical />
              Evaluator ({names[s]})
            </button>
          </div>
        </footer>
      </main>

      {/* 3-Step Interactive Spotlight Onboarding Guide (with macOS Minimize/Restore Genie Animation) */}
      {guideActive && (
        <div
          className={"tourLayer" + (tourAnim === "closing" ? " tourClosing" : "")}
          role="dialog"
          aria-modal="true"
          aria-label="Prototype walkthrough guide"
        >
          <div className="tourBackdropClick" onClick={closeTour} />
          {tourRect && (
            <div
              className="tourSpotlight"
              style={{
                top: Math.max(8, tourRect.top - 8),
                left: Math.max(8, tourRect.left - 8),
                width: tourRect.width + 16,
                height: tourRect.height + 16,
              }}
            />
          )}
          <div
            ref={tourCardRef}
            className={
              "tourCard " +
              (tourAnim === "closing"
                ? "tourGenieClose"
                : tourAnim === "opening"
                  ? "tourGenieOpen"
                  : "")
            }
            style={
              {
                "--gx": genieDelta.x + "px",
                "--gy": genieDelta.y + "px",
                ...(tourRect
                  ? {
                      top:
                        tourStep === 2
                          ? Math.min(window.innerHeight - 250, tourRect.top + tourRect.height + 18)
                          : tourRect.top + tourRect.height + 240 < window.innerHeight
                            ? tourRect.top + tourRect.height + 18
                            : Math.max(84, tourRect.top - 224),
                      left:
                        tourStep === 2
                          ? Math.max(16, Math.min(window.innerWidth - 406, tourRect.left + tourRect.width - 390))
                          : Math.max(16, Math.min(window.innerWidth - 406, tourRect.left + 20)),
                    }
                  : {}),
              } as React.CSSProperties
            }
          >
            <div className="tourHead">
              <span className="limeBadge">
                Step {tourStep + 1} of {tourItems.length}
              </span>
              <button className="icon tinyClose" aria-label="Close guide" onClick={closeTour}>
                <X />
              </button>
            </div>
            <h3>{tourItems[tourStep].title}</h3>
            <p>{tourItems[tourStep].body}</p>
            <div className="tourFoot">
              <div className="tourDots" aria-hidden>
                {tourItems.map((_, idx) => (
                  <button
                    key={idx}
                    className={"tourDot" + (idx === tourStep ? " tourDotOn" : "")}
                    aria-label={"Go to step " + (idx + 1)}
                    onClick={() => setTourStep(idx)}
                  />
                ))}
              </div>
              <div className="tourBtns">
                {tourStep > 0 ? (
                  <button className="soft barBtn" onClick={() => setTourStep(tourStep - 1)}>
                    Back
                  </button>
                ) : (
                  <button className="link mutedLink" onClick={closeTour}>
                    Skip
                  </button>
                )}
                {tourStep < tourItems.length - 1 ? (
                  <button className="primary barBtn" onClick={() => setTourStep(tourStep + 1)}>
                    Next
                    <ArrowRight />
                  </button>
                ) : (
                  <button className="primary barBtn" onClick={closeTour}>
                    Start exploring
                    <Check />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Evaluator Modal */}
      {evaluatorOpen && (
        <Modal
          title="Evaluator Controls"
          wide
          close={() => setEvaluatorOpen(false)}
        >
          <div className="evalStatusBox">
            <div>
              <strong>
                {endpoint ? "Live Gemini Worker Connected" : "Local Deterministic Engine"}
              </strong>
              <small>
                {endpoint
                  ? "Gemini Helium tool calling with server-side guardrails."
                  : "Offline fallback active locally; live Gemini runs on GitHub Pages."}
              </small>
            </div>
            <span className={"pill " + (endpoint ? "lime" : "gray")}>
              {endpoint ? "Live AI" : "Local"}
            </span>
          </div>

          <h3 className="evalSubhead">Switch scenario (5 test cases)</h3>
          <div className="scenarioGrid">
            {[0, 1, 2, 4, 6].map((idx, pos) => {
              const n = names[idx];
              return (
              <button
                key={n}
                className={"option " + (s === idx ? "selected" : "")}
                onClick={() => {
                  save(start(idx));
                  setCompanionGeneration((n) => n + 1);
                  select(0);
                  setStep(0);
                  setView("home");
                  qty("");
                  pick("");
                  resetLenderState();
                  clearAgent();
                  setEvaluatorOpen(false);
                }}
              >
                <div>
                  <strong>
                    {pos + 1}. {n}
                  </strong>
                  <small>{reasons[idx]}</small>
                </div>
                {s === idx && <Check />}
              </button>
              );
            })}
          </div>

          <h3 className="evalSubhead">Ecosystem simulation controls</h3>
          <div className="evalSimGrid">
            <label className="evalToggleRow">
              <input
                type="checkbox"
                checked={(l.laterSettlement || 0) > 0}
                onChange={(e) => {
                  const nextAmt = e.target.checked ? 28000 : 0;
                  save((curr) => ({
                    ...curr,
                    l: { ...curr.l, laterSettlement: nextAmt },
                  }));
                  pick("");
                  resetLenderState();
                  pushEvent({
                    step: "Evaluator",
                    sourceService: "Razorpay Instant Settlements",
                    sourceType: "Simulated service",
                    action: nextAmt
                      ? "Enabled ₹28,000 eligible T+2 settlements"
                      : "Disabled T+2 instant settlement fixture",
                    status: "completed",
                    simulatedTime: "T+0h",
                    summary: nextAmt
                      ? "Added ₹28,000 eligible T+2 settlements (0.75% fee, 30m ETA) without double-counting ₹7,000 timely settlement."
                      : "Restored default fixture (₹0 eligible later settlements).",
                  });
                }}
              />
              <div>
                <strong>Conditional Instant Settlement (+₹28,000 T+2)</strong>
                <small>
                  Accelerates eligible later settlements at 0.75% (never
                  double-counts ₹7,000 timely settlement)
                </small>
              </div>
            </label>

            <div className="evalSelectRow">
              <span>Mock Lender A response</span>
              <div className="evalPills">
                {(
                  [
                    ["approved", "Approved"],
                    ["pending", "Pending"],
                    ["rejected", "Rejected"],
                    ["late", "Late"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={"evalChip" + (lenderMode === val ? " evalChipOn" : "")}
                    onClick={() => {
                      save((curr) => ({ ...curr, lenderMode: val }));
                      resetLenderState();
                    }}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="evalSelectRow">
              <span>Execution failure test</span>
              <div className="evalPills">
                {(
                  [
                    ["none", "Normal"],
                    ["payout_pending", "Payout pending"],
                    ["payout_failed", "Payout failed"],
                    ["delivery_delayed", "Delivery delayed"],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    className={"evalChip" + (execFailure === val ? " evalChipOn" : "")}
                    onClick={() => save((curr) => ({ ...curr, execFailure: val }))}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <h3 className="evalSubhead">Audit log ({log.length})</h3>
          <div className="evalLogBox">
            {log.map((entry, idx) => (
              <div className="event" key={idx}>
                <CheckCircle2 />
                <span>{entry}</span>
              </div>
            ))}
          </div>

          <div className="evalFooterActions">
            <button className="soft" onClick={resetDemo}>
              <RotateCcw />
              Reset demo
            </button>
            <button className="primary" onClick={() => setEvaluatorOpen(false)}>
              Done
            </button>
          </div>
        </Modal>
      )}

      {/* Compact animated agent companion: glides & points during Guide, hops across sections, tracks cursor & walks on scroll */}
      {(() => {
        const guidePointDir: "left" | "up" | null =
          guideActive && tourRect
            ? tourStep === 2
              ? "up"
              : "left"
            : null;
        const guideDockStyle: React.CSSProperties | undefined =
          guideActive && tourRect
            ? tourStep === 2
              ? {
                  right: Math.max(
                    18,
                    window.innerWidth - (tourRect.left + tourRect.width / 2) - 42,
                  ),
                  bottom: Math.max(
                    110,
                    window.innerHeight - (tourRect.top + tourRect.height + 104),
                  ),
                  zIndex: 130,
                }
              : {
                  right: Math.max(
                    18,
                    window.innerWidth - (tourRect.left + tourRect.width) - 86,
                  ),
                  bottom: Math.max(
                    32,
                    window.innerHeight - (tourRect.top + tourRect.height / 2) - 42,
                  ),
                  zIndex: 130,
                }
            : undefined;
        return (
          <div
            className={
              "botCompanionDock" +
              (view === "flow" && !guideActive ? " botDockLifted" : "") +
              (guideActive ? " botDockGuiding" : "")
            }
            style={guideDockStyle}
          >
            {activityOpen && !guideActive ? (
              <AgentActivity
                context={{
                  view, step, plan: basePlan, ledger: l,
                  catalogCount: products.length,
                  staleCount: list.filter(item => item.stale).length,
                  attentionCount: attention.length,
                  loanOfferStatus: lenderState.offerStatus,
                  consentStatus: lenderState.consentStatus,
                }}
                events={events}
                orders={orders}
                frame={botThought}
                frameVisible={companion.visible}
                onClose={() => setActivityOpen(false)}
              />
            ) : (
              companion.visible && (
                <CompanionBubble
                  frame={botThought}
                  onOpen={() => setActivityOpen(true)}
                  onClose={companion.dismiss}
                />
              )
            )}
            <button
              type="button"
              className={"agentPetButton" + (activityOpen && !guideActive ? " agentPetButtonOpen" : "")}
              disabled={guideActive}
              onClick={() => setActivityOpen((open) => !open)}
              title={guideActive ? "Guiding you through this section" : activityOpen ? "Close Agent Activity" : "Open Agent Activity"}
              aria-label={guideActive ? "Guiding you through this section" : activityOpen ? "Close Agent Activity" : "Open Agent Activity"}
              aria-expanded={activityOpen && !guideActive}
            >
              <AgentPet
                pose={guideActive || activityOpen ? "idle" : companion.visible ? botThought.pose : (botThinking ? botThought.pose : "idle")}
                pointDir={guidePointDir}
                hopping={petHopping}
                waving={petWaving}
              />
            </button>
          </div>
        );
      })()}
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  portal ? <Portal /> : <App />,
);

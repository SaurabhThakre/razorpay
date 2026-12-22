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
  type Plan,
  type Ledger,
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
      <span className="brandName">Replenishment Optimizer Agent</span>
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
          <span className="label">
            Saurabh Thakre <b>·</b> IIM Bangalore
          </span>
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
              Replenishment
              <br />
              Optimizer Agent
            </h1>
            <p>
              Catch bestseller stockouts early and approve a right-sized,
              reserve-safe restock order in under 60 seconds.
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
                        "Try Dew Skincare’s Replenishment Optimizer Agent",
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
                  Replenishment Optimizer Agent projects daily depletion against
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
   MERCHANT PRODUCT (/razorpay/prototype/) — AI-First Replenishment Optimizer
   ============================================================================ */
type Order = {
  x: Plan;
  number: string;
  done: boolean;
  stage: number;
};

type AgentReply = {
  source: "gemini" | "local";
  headline: string;
  points: { label: string; text: string }[];
  takeaway?: string;
};

type State = {
  s: number;
  l: Ledger;
  orders: Order[];
  log: string[];
};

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
  };
}

function snapshot(): State {
  try {
    const raw = JSON.parse(sessionStorage.getItem("dew-v4") || "null");
    if (raw && typeof raw.s === "number" && raw.l) return raw;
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
  const { s, l, orders, log } = state;

  const [view, setView] = useState<"home" | "flow" | "orders">("home");
  const [step, setStep] = useState<number>(0);
  const [id, select] = useState<number>(0);
  const [q, qty] = useState<string>("");
  const [route, pick] = useState<string>("");
  const [filter, choose] = useState<number>(0);
  const [outcomeTab, setOutcomeTab] = useState<"impact" | "learning" | "ledger">("impact");
  const [sizeLoopPaused, setSizeLoopPaused] = useState<boolean>(false);
  const [sizePreviewIdx, setSizePreviewIdx] = useState<number>(0);
  const [heroSlideIdx, setHeroSlideIdx] = useState<number>(0);
  const [heroPrevIdx, setHeroPrevIdx] = useState<number | null>(null);
  const [heroPaused, setHeroPaused] = useState<boolean>(false);
  const [heroHovering, setHeroHovering] = useState<boolean>(false);
  const [evaluatorOpen, setEvaluatorOpen] = useState<boolean>(false);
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
  }, [view, step, id]);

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
      title: "Switch all 7 test scenarios here",
      body: "Open Evaluator Controls anytime to test Own funds, Business loan, Limited cash, Low margin block, Delayed delivery, and Outdated stock, plus inspect live AI status & audit logs.",
    },
  ];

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

  // Slower simulated 4-stage execution timeline (1.7s per stage) with per-stage logs
  useEffect(() => {
    const active = orders.find((o) => !o.done);
    if (!active) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const timer = window.setTimeout(
      () => {
        save((curr) => {
          const target = curr.orders.find((o) => o.number === active.number);
          if (!target || target.done) return curr;
          if (reduced || target.stage >= 3) {
            const y = outcome(target.x);
            return {
              ...curr,
              orders: curr.orders.map((o) =>
                o.number === target.number ? { ...o, stage: 4, done: true } : o,
              ),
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
          return {
            ...curr,
            orders: curr.orders.map((o) =>
              o.number === target.number ? { ...o, stage: o.stage + 1 } : o,
            ),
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
    clearAgent();
    setEvaluatorOpen(false);
  }

  function openHome() {
    setView("home");
    qty("");
    pick("");
    clearAgent();
  }

  function openProductFlow(productId: number, initialStep = 0) {
    select(productId);
    setStep(initialStep);
    setView("flow");
    qty("");
    pick("");
    clearAgent();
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
  const attention = list.filter((item) => item.risk || item.stale);
  const safeSlideIdx = attention.length > 0 ? heroSlideIdx % attention.length : 0;
  const heroAlert = attention[safeSlideIdx] || null;
  const prevHeroAlert =
    heroPrevIdx !== null && attention.length > 1
      ? attention[heroPrevIdx % attention.length]
      : null;

  // Calm "Rest & Glide" card deck: rests still for 5.5s, then smoothly glides to next attention SKU
  useEffect(() => {
    if (view !== "home" || heroPaused || heroHovering || attention.length < 2)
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
  }, [view, heroPaused, heroHovering, safeSlideIdx, attention.length, s]);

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
    clearAgent();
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
    if (!targetPlan.hold) openHome();
  }

  function approveOrder() {
    if (!x.valid || !x.chosen || !x.risk || l.pending.includes(id)) return;
    const paidFromCash = Math.min(x.total, x.cash);
    const paidFromSettlement = Math.min(x.total - paidFromCash, x.settlement);
    const poNumber = "DEW-" + (1041 + orders.length);

    update(
      {
        advanceUsed:
          (l.advanceUsed || 0) +
          (x.chosen.name === "Cash advance" ? x.gap : 0),
        loanUsed:
          (l.loanUsed || 0) + (x.chosen.name === "Business loan" ? x.gap : 0),
        cash: l.cash - paidFromCash,
        settlement: l.settlement - paidFromSettlement,
        pending: [...l.pending, id],
      },
      poNumber +
        " · Approved " +
        x.q +
        " units of " +
        p.name +
        " via " +
        x.chosen.name.toLowerCase() +
        (x.gap ? " (" + money(x.gap) + " credit)" : "") +
        ".",
      [{ x, number: poNumber, done: false, stage: 1 }, ...orders],
    );
    setOutcomeTab("impact");
    setView("orders");
  }

  function replayTimeline(poNumber: string) {
    save((curr) => ({
      ...curr,
      orders: curr.orders.map((o) =>
        o.number === poNumber ? { ...o, done: false, stage: 1 } : o,
      ),
    }));
  }

  function finishTimelineNow(poNumber: string) {
    save((curr) => {
      const target = curr.orders.find((o) => o.number === poNumber);
      if (!target || target.done) return curr;
      const y = outcome(target.x);
      return {
        ...curr,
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
    save((old) => ({
      ...old,
      log: [
        p.name +
          " · [" +
          (source === "gemini" ? "Live Gemini" : "Local engine") +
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
    { num: 1, title: "1. Spot surge", sub: "Signal & cutoff", icon: <IconSurge size={38} /> },
    { num: 2, title: "2. Size order", sub: "7-day coverage", icon: <IconSize size={38} /> },
    { num: 3, title: "3. Pick funding", sub: "Cash or credit", icon: <IconWallet size={38} /> },
    { num: 4, title: "4. Approve", sub: "Review & place", icon: <IconApprove size={38} /> },
  ];

  function renderHeroSlide(slide: Plan, animClass: string) {
    const slideMissed1d = Math.max(
      0,
      sum(slide.dates.slice(0, slide.lead + 1)) -
        slide.p.stock -
        (slide.p.due < slide.lead + 1 ? slide.p.incoming : 0) -
        slide.missed,
    );
    const slideDelayRisk = slideMissed1d * slide.price;
    const isUrgent = slide.stale || !slide.suggested || slide.deadline < 24;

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
              title={
                slideDelayRisk > 0
                  ? "1-day delay risk math"
                  : "7-day coverage math"
              }
              text={
                slideDelayRisk > 0
                  ? "Sales jumped from " +
                    slide.p.base +
                    " to " +
                    slide.p.recent +
                    "/day (+" +
                    slide.uplift +
                    "%). Your " +
                    slide.p.stock +
                    " units last " +
                    slide.stockout.toFixed(1) +
                    " days (~" +
                    Math.round(slide.stockout * 24) +
                    "h), minus " +
                    slide.lead +
                    " days (" +
                    slide.lead * 24 +
                    "h) delivery = " +
                    Math.max(0, slide.deadline) +
                    "h left. Delaying 24h pushes arrival to Day " +
                    (slide.lead + 1) +
                    ", missing ~" +
                    slideMissed1d +
                    " units × " +
                    money(slide.price) +
                    " = " +
                    money(slideDelayRisk) +
                    " lost sales."
                  : slide.p.name +
                    " has " +
                    slide.stockout.toFixed(1) +
                    " days left with a " +
                    slide.lead +
                    "-day supplier lead (" +
                    slide.deadline +
                    "h window). Ordering " +
                    slide.suggested +
                    " units × " +
                    money(slide.price) +
                    " covers " +
                    money(slide.revenue) +
                    " in 7-day sales using own funds."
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
                : "+" + slide.uplift + "% surge"}
          </span>
        </div>

        <div className="heroCopy">
          <div className="heroMetaRow">
            <span className={"eyebrow " + (isUrgent ? "warnEyebrow" : "amberEyebrow")}>
              <span className={isUrgent ? "warnBeacon" : "amberBeacon"} />
              {slide.stale
                ? "Freshness guardrail · Action required"
                : !slide.suggested
                  ? "Margin guardrail · Order held"
                  : isUrgent
                    ? "Urgent stockout warning · " + slide.p.name
                    : "Upcoming restock alert · " + slide.p.name}
            </span>
            <span className={"pill " + statusTone(slide)}>
              {statusLabel(slide)}
            </span>
          </div>

          <h2 className="heroHeadline">
            {slide.stale ? (
              <>Verify stock before ordering.</>
            ) : !slide.suggested ? (
              <>Order held to protect margin.</>
            ) : slide.p.id === 0 ? (
              <>
                Your bestseller is{" "}
                <span className="underlineWord">
                  running out.
                  <BrushUnderline />
                </span>
              </>
            ) : (
              <>
                {slide.p.name} needs{" "}
                <span className="underlineWord">
                  restocking.
                  <BrushUnderline color="#f59e0b" />
                </span>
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
              <strong className={isUrgent ? "warnInk" : "amberInk"}>
                +{slide.uplift}%
              </strong>
              <span>Sales velocity</span>
            </div>
            <div className="statDivider" />
            <div>
              <strong className={isUrgent ? "warnInk" : "amberInk"}>
                {slide.deadline <= 0 ? "0h (Now)" : slide.deadline + "h left"}
              </strong>
              <span>Order cutoff</span>
            </div>
            <div className="statDivider" />
            <div>
              <strong className="cobaltText">
                {slide.valid
                  ? slideDelayRisk > 0
                    ? money(slideDelayRisk)
                    : money(slide.revenue)
                  : slide.stale
                    ? "Blocked"
                    : money(slide.gain)}
              </strong>
              <span>
                {slide.valid
                  ? slideDelayRisk > 0
                    ? "1-day delay risk"
                    : "7-day sales covered"
                  : "Guardrail"}
              </span>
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
              {slide.stale ? "Verify stock & review" : "Review replenishment"}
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
              title="Evaluator controls & 7 test scenarios"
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
                onMouseEnter={() => setHeroHovering(true)}
                onMouseLeave={() => setHeroHovering(false)}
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
                                      (heroPaused || heroHovering
                                        ? " pillProgPaused"
                                        : "")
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
                        <h2 className="heroHeadline">Inventory is on track.</h2>
                        <p className="heroSubline">
                          Track your simulated PO, live execution logs, and
                          forecast learning under Orders.
                        </p>
                        <button
                          className="primary primaryLg"
                          onClick={openOrders}
                        >
                          View orders & impact <ArrowRight />
                        </button>
                      </div>
                      <Art compact />
                    </div>
                  </div>
                )}
              </section>

              {/* Open 4-Step Strip Outside the Alert Card */}
              <section className="planzoSteps" data-tour="steps" aria-label="How replenishment works">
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

              {/* Store Catalog with Animated Sparklines + Surge Anomaly Radar Dot */}
              <div className="sectionTitle" id="catalogSection">
                <h2>Store catalog</h2>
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
                {list
                  .filter(
                    (a) =>
                      !filter ||
                      (filter === 1
                        ? attention.includes(a)
                        : !attention.includes(a)),
                  )
                  .map((a) => {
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
                    return (
                      <button
                        key={a.p.id}
                        className="catalogRow"
                        onClick={() => openProductFlow(a.p.id, 0)}
                      >
                        <div className="identity">
                          <Pic id={a.p.id} />
                          <div>
                            <h3>{a.p.name}</h3>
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
                          {a.suggested ? (
                            <>
                              <strong>{a.suggested} units</strong>
                              <small>{money(a.total)}</small>
                            </>
                          ) : (
                            <small>No order</small>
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
                          "Verified live stock for Daily Sunscreen (100 units).",
                        );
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
                                Cash-only ({x.partial})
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

                      <div className="stepTwoCol">
                        {/* Left: Deterministic Capital Router Visual with Corner Rules-vs-AI Hint */}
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
                        <div className="routeGrid">
                          {x.options.map((o, idx) => {
                            if (!x.gap && idx > 0) return null;
                            const selected = o === x.chosen;
                            const netVal =
                              Math.min(x.q, x.target) * (x.price - 30) -
                              x.total -
                              o.fee;
                            return (
                              <button
                                key={o.name}
                                disabled={!!o.problem}
                                className={
                                  "pastelRoute " +
                                  (idx === 0
                                    ? "routeLime "
                                    : idx === 1
                                      ? "routeBlue "
                                      : "routeLav ") +
                                  (selected ? "routeActive" : "")
                                }
                                onClick={() => {
                                  pick(o.name);
                                  clearAgent();
                                }}
                              >
                                <div>
                                  <div className="routeHead">
                                    <strong>{o.name}</strong>
                                    {idx === 1 && !o.problem && x.gap > 0 && (
                                      <span className="limeBadge">Best rate</span>
                                    )}
                                  </div>
                                  <small>
                                    {o.problem
                                      ? o.problem
                                      : idx === 0
                                        ? "₹0 fee · Zero borrowing"
                                        : o.hours +
                                          "h ETA · " +
                                          money(o.fee) +
                                          " fee · " +
                                          money(x.gap + o.fee) +
                                          " repay"}
                                  </small>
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

                          {x.gap > 0 && cashOnlyPlan && cashOnlyPlan.valid && (
                            <button
                              className="pastelRoute routeLime"
                              disabled={busy}
                              onClick={() => ask("cash")}
                            >
                              <div>
                                <div className="routeHead">
                                  <strong>
                                    Use only my cash ({x.partial} units)
                                  </strong>
                                  <span className="limeBadge">Zero debt</span>
                                </div>
                                <small>
                                  {money(cashOnlyPlan.total)} invoice · ₹0 fee ·{" "}
                                  {money(cashOnlyPlan.revenue)} sales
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
                                Skip this order (risk losing {money(x.revenue)})
                              </small>
                            </div>
                            <Pause />
                          </button>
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
                                  {x.chosen.name} ({x.chosen.hours}h ETA)
                                </span>
                                <strong>{money(x.gap)}</strong>
                              </div>
                              <div className="ledgerRow">
                                <span>30-day repayment (incl. {money(fee)} fee)</span>
                                <strong>{money(x.gap + fee)}</strong>
                              </div>
                            </>
                          )}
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
                              <span>Inventory freshness verified</span>
                            </div>
                            <div className="routerCheckRow">
                              <CheckCircle2 />
                              <span>₹10,000 safety reserve protected</span>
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
                              <CheckCircle2 />
                              <span>Zero silent execution (merchant signed)</span>
                            </div>
                          </div>

                          <div className="approveStack">
                            <button
                              className="primary primaryLg full"
                              disabled={!x.valid}
                              onClick={approveOrder}
                            >
                              <Check />
                              {x.gap
                                ? "Approve simulated funding & place PO"
                                : "Approve & place simulated PO"}
                            </button>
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
                                  Cash-only ({x.partial})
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
                <h2>Orders & Impact</h2>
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
                      label: a.gap > 0 ? a.chosen?.name || "Funded" : "Cash allocated",
                      logText:
                        a.gap > 0
                          ? "Allocated " +
                            money(a.total - a.gap) +
                            " store funds + confirmed simulated " +
                            money(a.gap) +
                            " " +
                            a.chosen?.name +
                            " (" +
                            a.chosen?.hours +
                            "h ETA, " +
                            money(a.chosen?.fee || 0) +
                            " fee)."
                          : "Allocated " +
                            money(a.total) +
                            " strictly from store funds · ₹0 borrowing.",
                    },
                    {
                      label: "PO placed",
                      logText:
                        "Dispatched " +
                        o.number +
                        " to Dew Supply Co. · " +
                        a.q +
                        " units reserved · " +
                        a.lead +
                        "-day transit started.",
                    },
                    {
                      label: "Delivered · 7d tracked",
                      logText:
                        "Delivered Day " +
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
                            Stage {stageNum}/4 {o.done ? "· Complete" : "· Running"}
                          </small>
                        </div>
                        <div className="stageLogRows">
                          {stages.slice(0, stageNum).map((st, idx) => {
                            const isLatestRunning = !o.done && idx + 1 === stageNum;
                            return (
                              <div key={st.label} className="stageLogItem enter">
                                <span className="logBadge">0{idx + 1}</span>
                                <span className="logText">{st.logText}</span>
                                <span className="logState">
                                  {isLatestRunning ? (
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

                      {/* Counterfactual Showcase Body */}
                      {o.done && (
                        <div className="navyGrid enter">
                          <div className="navyLeft">
                            <div className="navyMetricHero">
                              <span>Recovered gross sales</span>
                              <strong>
                                +<CountUp value={y.revenue} format={money} />
                              </strong>
                              <small>
                                +{y.extra} extra units sold vs. stocking out
                              </small>
                            </div>

                            <div className="navyMiniPair">
                              <div className="navyMiniCard">
                                <span>Net cash impact</span>
                                <strong className="limeInk">
                                  {y.net >= 0 ? "+" : ""}
                                  <CountUp value={y.net} format={money} />
                                </strong>
                              </div>
                              <div className="navyMiniCard">
                                <span>Ending stock</span>
                                <strong>{y.remaining} units</strong>
                              </div>
                            </div>
                          </div>

                          <div className="navyRightCol">
                            <div className="cardTabBar">
                              <div className="navyTabs" role="tablist" aria-label="Outcome details">
                                {(["impact", "learning", "ledger"] as const).map(
                                  (tab) => (
                                    <button
                                      key={tab}
                                      role="tab"
                                      aria-selected={outcomeTab === tab}
                                      className={outcomeTab === tab ? "navyTabOn" : ""}
                                      onClick={() => setOutcomeTab(tab)}
                                    >
                                      {tab === "impact"
                                        ? "Impact"
                                        : tab === "learning"
                                          ? "Learning"
                                          : "Ledger"}
                                    </button>
                                  ),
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
          <a href="../">
            <ArrowLeft />
            Submission gallery
          </a>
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
      {tourStep >= 0 && tourStep < tourItems.length && (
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

          <h3 className="evalSubhead">Switch scenario (7 test cases)</h3>
          <div className="scenarioGrid">
            {names.map((n, idx) => (
              <button
                key={n}
                className={"option " + (s === idx ? "selected" : "")}
                onClick={() => {
                  save(start(idx));
                  select(0);
                  setStep(0);
                  setView("home");
                  qty("");
                  pick("");
                  clearAgent();
                  setEvaluatorOpen(false);
                }}
              >
                <div>
                  <strong>
                    {idx + 1}. {n}
                  </strong>
                  <small>{reasons[idx]}</small>
                </div>
                {s === idx && <Check />}
              </button>
            ))}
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
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  portal ? <Portal /> : <App />,
);

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  FileText,
  LayoutGrid,
  List,
  Mouse,
  NotebookPen,
  Presentation,
  Video,
} from "lucide-react";
import {
  CharacterSheetPreview,
  VisitorSprite,
  type VisitorAction,
  type VisitorDir,
} from "./MuseumVisitor";

export type GalleryArtifactId = "demo" | "deck" | "prototype" | "note" | "log";

type ExhibitDef = {
  id: GalleryArtifactId;
  title: string;
  subtitle: string;
  status: "live" | "prep";
  statusLabel: string;
  size: "side" | "center";
  curvePos: "far-left" | "mid-left" | "center" | "mid-right" | "far-right";
  href?: string;
};

const EXHIBITS: ExhibitDef[] = [
  {
    id: "demo",
    title: "90-second demo",
    subtitle: "Watch the 90-second narrated product walkthrough",
    status: "live",
    statusLabel: "Live",
    size: "side",
    curvePos: "far-left",
  },
  {
    id: "deck",
    title: "Pitch deck",
    subtitle: "Executive strategy & architecture deck in preparation",
    status: "prep",
    statusLabel: "In prep",
    size: "side",
    curvePos: "mid-left",
  },
  {
    id: "prototype",
    title: "Interactive prototype",
    subtitle: "Try Dew Skincare's Growth Capital Optimizer Agent",
    status: "live",
    statusLabel: "Live",
    size: "center",
    curvePos: "center",
    href: "./prototype/",
  },
  {
    id: "note",
    title: "Product note",
    subtitle: "Problem framing, guardrails & AI vs. rules split",
    status: "live",
    statusLabel: "Live",
    size: "side",
    curvePos: "mid-right",
  },
  {
    id: "log",
    title: "AI build log",
    subtitle: "How AI accelerated engineering, QA & product judgment",
    status: "live",
    statusLabel: "Live",
    size: "side",
    curvePos: "far-right",
  },
];

/* ============================================================================
   EXHIBIT ARTWORKS — ORIGINAL WATERCOLOR THUMBNAILS FITTED TO MUSEUM FRAMES
   ============================================================================ */
function ExhibitArtwork({ id }: { id: GalleryArtifactId }) {
  if (id === "demo") {
    return (
      <div className="artThumbCard artDemoCard" aria-hidden="true">
        <div className="artDemoImgWrap">
          <img
            src="./demo-thumbnail.webp"
            alt=""
            className="artThumbImg"
            draggable={false}
          />
        </div>
        <div className="artDemoPlayerStrip">
          <span className="artPlayTri" />
          <span className="artScrubTrack">
            <i />
          </span>
          <span className="artScrubDur">1:30</span>
        </div>
      </div>
    );
  }

  if (id === "deck") {
    return (
      <svg className="artVectorSvg" viewBox="0 0 220 206" fill="none" aria-hidden="true">
        <rect width="220" height="206" fill="#f9fbff" />
        <path d="M0 158C56 146 118 182 220 162V206H0V158Z" fill="#dce8fc" />
        <path d="M0 174C72 166 138 194 220 176V206H0V174Z" fill="#c7dbfb" fillOpacity="0.55" />
        <rect x="24" y="42" width="76" height="13" rx="6.5" fill="#2563eb" />
        <rect x="24" y="68" width="60" height="7" rx="3.5" fill="#b8c7de" />
        <rect x="24" y="83" width="46" height="7" rx="3.5" fill="#b8c7de" />
        <rect x="24" y="98" width="54" height="7" rx="3.5" fill="#cbd7ea" />
        <rect x="104" y="132" width="14" height="26" rx="2.5" fill="#93bbf9" />
        <rect x="124" y="118" width="14" height="40" rx="2.5" fill="#609bfa" />
        <rect x="144" y="102" width="14" height="56" rx="2.5" fill="#3b7cf6" />
        <rect x="164" y="80" width="14" height="78" rx="2.5" fill="#2563eb" />
        <rect x="184" y="54" width="14" height="104" rx="2.5" fill="#1d4ed8" />
      </svg>
    );
  }

  if (id === "prototype") {
    return (
      <div className="artThumbCard" aria-hidden="true">
        <img
          src="./prototype-preview.webp"
          alt=""
          className="artThumbImg artThumbContain"
          draggable={false}
        />
      </div>
    );
  }

  if (id === "note") {
    return (
      <div className="artThumbCard" aria-hidden="true">
        <img
          src="./product-note-preview.webp"
          alt=""
          className="artThumbImg"
          draggable={false}
        />
      </div>
    );
  }

  return (
    <div className="artThumbCard" aria-hidden="true">
      <img
        src="./ai-build-log-preview.webp"
        alt=""
        className="artThumbImg"
        draggable={false}
      />
    </div>
  );
}

/* ============================================================================
   3D PERSPECTIVE ROOM + PRONOUNCED CURVED MUSEUM ROTUNDA WALL + SIDE WINDOWS
   ============================================================================ */
function MuseumRoomArchitecture() {
  return (
    <svg
      className="museumRoomSvg"
      viewBox="0 0 1440 766"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {/* Strong cylindrical shading so the concave rotunda curvature reads immediately */}
        <linearGradient id="curvedBackWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c7d6ee" />
          <stop offset="14%" stopColor="#dce7f8" />
          <stop offset="34%" stopColor="#edf3fd" />
          <stop offset="50%" stopColor="#f7faff" />
          <stop offset="66%" stopColor="#edf3fd" />
          <stop offset="86%" stopColor="#dce7f8" />
          <stop offset="100%" stopColor="#c7d6ee" />
        </linearGradient>
        <linearGradient id="ceilingSoffit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4e0f3" />
          <stop offset="100%" stopColor="#e8f0fc" />
        </linearGradient>
        <linearGradient id="leftSideWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c3d3ec" />
          <stop offset="100%" stopColor="#d5e2f5" />
        </linearGradient>
        <linearGradient id="rightSideWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d5e2f5" />
          <stop offset="100%" stopColor="#c3d3ec" />
        </linearGradient>
        <linearGradient id="winGlassSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#72b2f2" />
          <stop offset="45%" stopColor="#add6fb" />
          <stop offset="80%" stopColor="#dfeffe" />
          <stop offset="100%" stopColor="#f5faff" />
        </linearGradient>
        <linearGradient id="stoneFloorGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e1e8f3" />
          <stop offset="38%" stopColor="#f2f5fa" />
          <stop offset="100%" stopColor="#ece5db" />
        </linearGradient>
        <linearGradient id="sunBeamWall" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#fffef8" stopOpacity="0.76" />
          <stop offset="55%" stopColor="#fffef9" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="leftPerspectiveWin">
          <path d="M 0,40 C 34,36 86,78 86,144 L 86,518 L 0,548 Z" />
        </clipPath>
        <clipPath id="rightPerspectiveWin">
          <path d="M 1440,40 C 1406,36 1354,78 1354,144 L 1354,518 L 1440,548 Z" />
        </clipPath>
      </defs>

      {/* Ceiling soffit above the curved rotunda cornice */}
      <path d="M 108,0 L 1332,0 L 1332,8 Q 720,56 108,8 Z" fill="url(#ceilingSoffit)" />

      {/* 1. Pronounced Curved Panoramic Rotunda Back Wall (x = 108..1332) */}
      <path
        d="M 108,6 Q 720,54 1332,6 L 1332,630 Q 720,562 108,630 Z"
        fill="url(#curvedBackWall)"
      />

      {/* Curved Architectural Ceiling Cornice Molding (curves down toward distant center) */}
      <path
        d="M 108,2 Q 720,50 1332,2 L 1332,11 Q 720,59 108,11 Z"
        fill="#eef4fc"
        stroke="#b8c8df"
        strokeWidth="1.2"
      />
      <path
        d="M 108,13 Q 720,61 1332,13"
        stroke="#8fa5c6"
        strokeOpacity="0.32"
        strokeWidth="3"
        fill="none"
      />

      {/* Subtle vertical rotunda wall panel seams reinforcing cylindrical depth */}
      <line x1="320" y1="21" x2="320" y2="609" stroke="#bfd0e8" strokeOpacity="0.45" strokeWidth="1.2" />
      <line x1="525" y1="31" x2="525" y2="597" stroke="#c8d7ed" strokeOpacity="0.38" strokeWidth="1.1" />
      <line x1="915" y1="31" x2="915" y2="597" stroke="#c8d7ed" strokeOpacity="0.38" strokeWidth="1.1" />
      <line x1="1120" y1="21" x2="1120" y2="609" stroke="#bfd0e8" strokeOpacity="0.45" strokeWidth="1.2" />

      {/* Diagonal Daylight Sunbeams Streaming Across Curved Wall */}
      <polygon points="86,60 280,14 590,28 960,584 610,586 86,210" fill="url(#sunBeamWall)" />
      <polygon points="86,250 740,580 480,592 86,395" fill="url(#sunBeamWall)" opacity="0.68" />

      {/* 2. Left Angled Perspective Side Wall (x = 0..108) */}
      <polygon points="0,0 108,6 108,630 0,666" fill="url(#leftSideWall)" />
      <line x1="108" y1="6" x2="108" y2="630" stroke="#aebfd9" strokeWidth="1.6" />

      {/* Left Perspective Arched Window */}
      <path
        d="M 0,26 C 40,22 95,68 95,140 L 95,524 L 0,557 Z"
        fill="#b8c8de"
        stroke="#637999"
        strokeWidth="2"
      />
      <path
        d="M 0,33 C 37,29 90,73 90,142 L 90,520 L 0,551 Z"
        fill="#eef4fc"
      />
      <g clipPath="url(#leftPerspectiveWin)">
        <rect x="0" y="30" width="90" height="526" fill="url(#winGlassSky)" />
        <ellipse cx="38" cy="145" rx="46" ry="22" fill="#ffffff" fillOpacity="0.62" />
        <ellipse cx="64" cy="245" rx="52" ry="24" fill="#ffffff" fillOpacity="0.5" />
        <circle cx="22" cy="422" r="46" fill="#9bc57d" fillOpacity="0.78" />
        <circle cx="68" cy="442" r="40" fill="#b7d683" fillOpacity="0.8" />
        <circle cx="36" cy="488" r="52" fill="#7fb060" fillOpacity="0.82" />
        <polygon points="0,190 90,152 90,192 0,236" fill="#ffffff" fillOpacity="0.28" />
      </g>
      <path
        d="M 0,40 C 34,36 86,78 86,144 L 86,518 L 0,548"
        stroke="#5c7292"
        strokeWidth="2.6"
        fill="none"
      />
      <line x1="32" y1="52" x2="32" y2="537" stroke="#5c7292" strokeWidth="2.6" />
      <line x1="62" y1="82" x2="62" y2="526" stroke="#5c7292" strokeWidth="2.4" />
      <line x1="0" y1="138" x2="86" y2="162" stroke="#5c7292" strokeWidth="2.6" />
      <line x1="0" y1="238" x2="86" y2="250" stroke="#5c7292" strokeWidth="2.5" />
      <line x1="0" y1="338" x2="86" y2="338" stroke="#5c7292" strokeWidth="2.5" />
      <line x1="0" y1="438" x2="86" y2="426" stroke="#5c7292" strokeWidth="2.5" />
      <polygon points="0,546 94,514 98,521 0,555" fill="#f7faff" stroke="#859bb8" strokeWidth="1.3" />
      <polygon points="0,555 98,521 98,528 0,563" fill="#bfd0e6" stroke="#758ba9" strokeWidth="1" />

      {/* 3. Right Angled Perspective Side Wall (x = 1332..1440) */}
      <polygon points="1440,0 1332,6 1332,630 1440,666" fill="url(#rightSideWall)" />
      <line x1="1332" y1="6" x2="1332" y2="630" stroke="#aebfd9" strokeWidth="1.6" />

      {/* Right Perspective Arched Window */}
      <path
        d="M 1440,26 C 1400,22 1345,68 1345,140 L 1345,524 L 1440,557 Z"
        fill="#b8c8de"
        stroke="#637999"
        strokeWidth="2"
      />
      <path
        d="M 1440,33 C 1403,29 1350,73 1350,142 L 1350,520 L 0,551 Z"
        fill="none"
      />
      <path
        d="M 1440,33 C 1403,29 1350,73 1350,142 L 1350,520 L 1440,551 Z"
        fill="#eef4fc"
      />
      <g clipPath="url(#rightPerspectiveWin)">
        <rect x="1350" y="30" width="90" height="526" fill="url(#winGlassSky)" />
        <ellipse cx="1402" cy="150" rx="46" ry="22" fill="#ffffff" fillOpacity="0.6" />
        <ellipse cx="1376" cy="252" rx="50" ry="24" fill="#ffffff" fillOpacity="0.48" />
        <circle cx="1418" cy="424" r="46" fill="#9bc57d" fillOpacity="0.78" />
        <circle cx="1372" cy="444" r="40" fill="#b7d683" fillOpacity="0.8" />
        <circle cx="1404" cy="490" r="52" fill="#7fb060" fillOpacity="0.82" />
        <polygon points="1440,190 1350,152 1350,192 1440,236" fill="#ffffff" fillOpacity="0.24" />
      </g>
      <path
        d="M 1440,40 C 1406,36 1354,78 1354,144 L 1354,518 L 1440,548"
        stroke="#5c7292"
        strokeWidth="2.6"
        fill="none"
      />
      <line x1="1408" y1="52" x2="1408" y2="537" stroke="#5c7292" strokeWidth="2.6" />
      <line x1="1378" y1="82" x2="1378" y2="526" stroke="#5c7292" strokeWidth="2.4" />
      <line x1="1440" y1="138" x2="1354" y2="162" stroke="#5c7292" strokeWidth="2.6" />
      <line x1="1440" y1="238" x2="1354" y2="250" stroke="#5c7292" strokeWidth="2.5" />
      <line x1="1440" y1="338" x2="1354" y2="338" stroke="#5c7292" strokeWidth="2.5" />
      <line x1="1440" y1="438" x2="1354" y2="426" stroke="#5c7292" strokeWidth="2.5" />
      <polygon points="1440,546 1346,514 1342,521 1440,555" fill="#f7faff" stroke="#859bb8" strokeWidth="1.3" />
      <polygon points="1440,555 1342,521 1342,528 1440,563" fill="#bfd0e6" stroke="#758ba9" strokeWidth="1" />

      {/* 4. Perspective Stone Tile Floor Meeting the Deep Curved Rotunda Baseboard */}
      <path
        d="M 0,666 L 108,630 Q 720,562 1332,630 L 1440,666 L 1440,766 L 0,766 Z"
        fill="url(#stoneFloorGrad)"
      />
      <polygon points="0,666 108,630 540,584 760,766 0,766" fill="#fffdf4" fillOpacity="0.6" />
      <polygon points="1220,618 1332,630 1440,666 1440,766 1140,766" fill="#fffdf6" fillOpacity="0.34" />

      {/* Curved horizontal stone tile grout lines echoing the 68px rotunda wall curve */}
      {[
        [676, 594],
        [698, 622],
        [724, 656],
        [752, 696],
      ].map(([yEdge, yMid], idx) => (
        <path
          key={idx}
          d={`M 0,${yEdge} Q 720,${yMid} 1440,${yEdge}`}
          stroke="#b4c2d7"
          strokeOpacity="0.48"
          strokeWidth="1.25"
          fill="none"
        />
      ))}
      {/* Radial 1-point perspective floor tile seams */}
      {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line
          key={i}
          x1={720 + i * 102}
          y1={596 + (i * i) * 0.9}
          x2={720 + i * 196}
          y2="766"
          stroke="#b4c2d7"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
      ))}

      {/* 5. Continuous Perspective + Deeply Curved Rotunda Baseboard Molding */}
      <polygon points="0,653 108,617 108,630 0,666" fill="#e6edf8" stroke="#aabbd3" strokeWidth="1.3" />
      <path
        d="M 108,617 Q 720,549 1332,617 L 1332,630 Q 720,562 108,630 Z"
        fill="#eff4fc"
        stroke="#aabbd3"
        strokeWidth="1.3"
      />
      <path
        d="M 108,632 Q 720,564 1332,632"
        stroke="#1e325c"
        strokeOpacity="0.1"
        strokeWidth="4"
        fill="none"
      />
      <polygon points="1440,653 1332,617 1332,630 1440,666" fill="#e1eaf6" stroke="#aabbd3" strokeWidth="1.3" />
    </svg>
  );
}

function PottedPlant({ side }: { side: "left" | "right" }) {
  return (
    <svg
      className={"museumPlant museumPlant--" + side}
      viewBox="0 0 116 206"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={"potGrad-" + side} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="56%" stopColor="#edf2f9" />
          <stop offset="100%" stopColor="#c2cedf" />
        </linearGradient>
        <linearGradient id={"leafDark-" + side} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5da43e" />
          <stop offset="100%" stopColor="#357227" />
        </linearGradient>
        <linearGradient id={"leafBright-" + side} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9cd66d" />
          <stop offset="100%" stopColor="#539738" />
        </linearGradient>
      </defs>
      <ellipse cx="64" cy="197" rx="40" ry="7" fill="#1c2c4c" fillOpacity="0.14" />
      <ellipse cx="56" cy="196" rx="26" ry="5" fill="#1c2c4c" fillOpacity="0.18" />

      <path d="M58 130C55 96 42 70 25 46" stroke="#366f28" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M58 130C62 88 74 60 94 42" stroke="#366f28" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M58 130C58 84 57 48 58 18" stroke="#366f28" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M58 130C42 104 24 88 12 72" stroke="#3e7d2d" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M58 130C76 104 94 86 104 68" stroke="#3e7d2d" strokeWidth="2.8" strokeLinecap="round" />

      <path d="M56 76C34 66 19 46 18 26C38 28 53 48 56 76Z" fill={"url(#leafDark-" + side + ")"} />
      <path d="M60 72C78 62 94 42 98 24C77 26 62 46 60 72Z" fill={"url(#leafDark-" + side + ")"} />
      <path d="M57 52C48 32 50 12 58 3C67 14 66 35 57 52Z" fill={"url(#leafBright-" + side + ")"} />

      <path d="M56 106C32 100 12 84 8 66C29 66 47 82 56 106Z" fill={"url(#leafBright-" + side + ")"} />
      <path d="M55 104C38 92 24 80 14 70" stroke="#458530" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M60 102C84 96 104 80 108 60C87 62 69 78 60 102Z" fill={"url(#leafBright-" + side + ")"} />
      <path d="M61 100C78 88 92 75 102 65" stroke="#3d7a2b" strokeWidth="1.2" strokeLinecap="round" />

      <path d="M56 122C42 102 36 78 38 56C51 74 58 98 56 122Z" fill="#82c453" />
      <path d="M56 120C48 98 43 78 40 62" stroke="#4e8f35" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M60 122C74 102 82 80 82 58C68 74 60 98 60 122Z" fill="#6ab046" />
      <path d="M60 120C68 98 74 80 79 64" stroke="#3f7c2c" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M56 128C36 128 18 118 12 102C30 102 46 112 56 128Z" fill="#77bc4e" />
      <path d="M60 126C80 126 98 116 104 98C86 98 70 110 60 126Z" fill="#5da03d" />

      <path
        d="M32 130H84L77 192C76.5 195 74.2 197 71.2 197H44.8C41.8 197 39.5 195 39 192L32 130Z"
        fill={"url(#potGrad-" + side + ")"}
        stroke="#9fb0c8"
        strokeWidth="1.5"
      />
      <ellipse cx="58" cy="130" rx="26" ry="5.5" fill="#d9e3f0" stroke="#9fb0c8" strokeWidth="1.3" />
      <ellipse cx="58" cy="130" rx="21" ry="3.6" fill="#6b5c4d" />
      <ellipse cx="54" cy="129.5" rx="12" ry="1.8" fill="#867461" fillOpacity="0.6" />
      <path d="M40 187C48 190 68 190 76 187" stroke="#9fb0c8" strokeWidth="1" strokeOpacity="0.5" />
    </svg>
  );
}

export function SubmissionGallery({
  brand,
  onOpenDemo,
  onOpenNote,
  onOpenLog,
}: {
  brand: React.ReactNode;
  onOpenDemo: () => void;
  onOpenNote: () => void;
  onOpenLog: () => void;
}) {
  const [sheetPreview, setSheetPreview] = useState(
    () => typeof window !== "undefined" && new URLSearchParams(window.location.search).has("sheet"),
  );
  const [listView, setListView] = useState(false);
  const [hoveredId, setHoveredId] = useState<GalleryArtifactId | null>(null);
  const [activeClickId, setActiveClickId] = useState<GalleryArtifactId | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [visitorDir, setVisitorDir] = useState<VisitorDir>("right");
  const [visitorAction, setVisitorAction] = useState<VisitorAction>("sit");
  const [walkFrame, setWalkFrame] = useState<number>(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const benchRef = useRef<HTMLDivElement>(null);
  const visitorElRef = useRef<HTMLDivElement>(null);
  const curX = useRef<number>(94);
  const curY = useRef<number>(0);
  const targetX = useRef<number>(94);
  const targetY = useRef<number>(0);
  const strideDist = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const navTimerRef = useRef<number>(0);
  const toastTimerRef = useRef<number>(0);
  const seatedRef = useRef<boolean>(true);
  const walkingRef = useRef<boolean>(false);
  const reachingRef = useRef<boolean>(false);

  // Start seated directly on the left museum bench on load
  useEffect(() => {
    const stage = stageRef.current;
    const vis = visitorElRef.current;
    if (!stage || !vis || listView) return;

    const placeOnBench = () => {
      const bench = benchRef.current;
      let bx = Math.max(20, window.innerWidth * 0.04) + 74;
      if (bench) {
        const sr = stage.getBoundingClientRect();
        const br = bench.getBoundingClientRect();
        bx = br.left - sr.left + br.width * 0.48;
      }
      if (seatedRef.current) {
        curX.current = bx;
        targetX.current = bx;
        curY.current = -14;
        targetY.current = -14;
        vis.style.transform = `translate3d(${bx.toFixed(1)}px, -14px, 0)`;
      }
    };

    placeOnBench();
    window.addEventListener("resize", placeOnBench);
    return () => window.removeEventListener("resize", placeOnBench);
  }, [listView]);

  // 60 FPS 4-directional walking & stride-frame loop synced to actual distance traveled
  useEffect(() => {
    if (listView) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const tick = () => {
      const vis = visitorElRef.current;
      if (vis && !seatedRef.current && !reachingRef.current) {
        const dx = targetX.current - curX.current;
        const dy = targetY.current - curY.current;
        const dist = Math.hypot(dx, dy);

        if (dist > 2) {
          const stepX = dx * 0.12;
          const stepY = dy * 0.12;
          curX.current += stepX;
          curY.current += stepY;
          vis.style.transform = `translate3d(${curX.current.toFixed(1)}px, ${curY.current.toFixed(1)}px, 0)`;

          strideDist.current += Math.hypot(stepX, stepY);
          if (strideDist.current >= 18) {
            strideDist.current = 0;
            setWalkFrame((f) => (f + 1) % 4);
          }

          const nextDir: VisitorDir =
            Math.abs(dx) >= Math.abs(dy) * 1.15
              ? dx > 0
                ? "right"
                : "left"
              : dy < 0
                ? "up"
                : "down";
          setVisitorDir((prev) => (prev === nextDir ? prev : nextDir));

          if (!walkingRef.current) {
            walkingRef.current = true;
            setVisitorAction("walk");
          }
        } else if (walkingRef.current) {
          curX.current = targetX.current;
          curY.current = targetY.current;
          vis.style.transform = `translate3d(${curX.current.toFixed(1)}px, ${curY.current.toFixed(1)}px, 0)`;
          walkingRef.current = false;
          setVisitorAction("idle");
          setVisitorDir("up");
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [listView]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) window.clearTimeout(navTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  function onStagePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || reachingRef.current) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const clampedX = Math.max(58, Math.min(rect.width - 58, e.clientX - rect.left));
    const normY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    const clampedY = -22 + normY * 36;

    if (seatedRef.current) {
      seatedRef.current = false;
      setVisitorAction("walk");
    }
    targetX.current = clampedX;
    targetY.current = clampedY;
  }

  function showPrepToast(title: string) {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToastMsg(`${title} is currently in final preparation.`);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  }

  function openExhibit(ex: ExhibitDef, btnEl?: HTMLElement | null) {
    if (navTimerRef.current) window.clearTimeout(navTimerRef.current);

    if (ex.status === "prep") {
      showPrepToast(ex.title);
      return;
    }

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (ex.href) {
      window.open(ex.href, "_blank", "noopener,noreferrer");
    }

    const triggerAction = () => {
      reachingRef.current = false;
      setVisitorAction("idle");
      setActiveClickId(null);
      if (ex.id === "demo") {
        onOpenDemo();
      } else if (ex.id === "note") {
        onOpenNote();
      } else if (ex.id === "log") {
        onOpenLog();
      }
    };

    if (reduced || listView) {
      triggerAction();
      return;
    }

    const stage = stageRef.current;
    const vis = visitorElRef.current;
    if (stage && vis && btnEl) {
      const sr = stage.getBoundingClientRect();
      const br = btnEl.getBoundingClientRect();
      const center = Math.max(58, Math.min(sr.width - 58, br.left + br.width / 2 - sr.left));
      curX.current = center;
      targetX.current = center;
      curY.current = -18;
      targetY.current = -18;
      vis.style.transform = `translate3d(${center.toFixed(1)}px, -18px, 0)`;
    }

    seatedRef.current = false;
    reachingRef.current = true;
    walkingRef.current = false;
    setVisitorDir("up");
    setVisitorAction("reach");
    setActiveClickId(ex.id);

    navTimerRef.current = window.setTimeout(triggerAction, 380);
  }

  if (sheetPreview) {
    return (
      <CharacterSheetPreview
        onBack={() => {
          setSheetPreview(false);
          if (typeof window !== "undefined") {
            const url = new URL(window.location.href);
            url.searchParams.delete("sheet");
            window.history.replaceState({}, "", url.toString());
          }
        }}
      />
    );
  }

  return (
    <div className="museumPage">
      {/* Slim Unified 3-Zone Header */}
      <div className="top museumTopBar">
        <header className="wrap museumHeader">
          <div className="museumHeaderLeft">{brand}</div>
          <span className="museumHeaderSep" aria-hidden="true" />
          <span className="museumHeaderMid">
            Razorpay AI PM Assignment · Track 1
          </span>
          <span className="museumHeaderSep" aria-hidden="true" />
          <a
            className="portfolioLinkPill"
            href="https://saurabhthakre.github.io/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Portfolio</span>
            <ArrowUpRight />
          </a>
        </header>
      </div>

      {/* Main Gallery Canvas — tracks pointer anywhere below the top header */}
      <main className="museumMain" onPointerMove={onStagePointerMove}>
        {/* Full-Room 1-Point Perspective Architecture + Curved Rotunda Wall + Stone Floor */}
        {!listView && <MuseumRoomArchitecture />}

        <div className="museumTitleBlock">
          <h1>Submission gallery</h1>
          <p>Explore the five submission artifacts.</p>
          <span className="museumAccentRule" aria-hidden="true" />
        </div>

        {!listView ? (
          <section
            ref={stageRef}
            className="museumStage"
            aria-label="Interactive submission museum"
          >
            {/* Outer decorative greenery tucked beside perspective side-wall windows */}
            <PottedPlant side="left" />
            <PottedPlant side="right" />

            {/* Curved Gallery Wall + Curved Brushed-Silver Track Rail + 5 Exhibits */}
            <div
              className="museumWall"
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Overhead curved brushed-silver track rail (curves downward toward distant center above eye level) */}
              <svg
                className="galleryTrackRailSvg"
                viewBox="0 0 1160 36"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="railMetal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f9fbff" />
                    <stop offset="42%" stopColor="#c9d5e6" />
                    <stop offset="85%" stopColor="#899bb4" />
                    <stop offset="100%" stopColor="#697b95" />
                  </linearGradient>
                </defs>
                <path
                  d="M 8,10 Q 580,32 1152,10"
                  stroke="#1c2f57"
                  strokeOpacity="0.18"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 6,6 Q 580,28 1154,6"
                  stroke="url(#railMetal)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 6,4.2 Q 580,26.2 1154,4.2"
                  stroke="#ffffff"
                  strokeOpacity="0.85"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>

              <div className="museumExhibitsRow">
                {EXHIBITS.map((ex) => {
                  const isHovered = hoveredId === ex.id;
                  const isRippling = activeClickId === ex.id;
                  return (
                    <div
                      key={ex.id}
                      className={
                        "exhibitCol exhibitCol--" +
                        ex.size +
                        " exhibitCurve--" +
                        ex.curvePos +
                        (isHovered ? " exhibitColLit" : "")
                      }
                      onMouseEnter={() => setHoveredId(ex.id)}
                    >
                      {/* Overhead Track Lamp — OFF by default, switches ON only when hovered */}
                      <div className="spotlightRig" aria-hidden="true">
                        <svg className="spotFixtureSvg" viewBox="0 0 36 42" fill="none">
                          <rect x="13" y="0" width="10" height="7" rx="1.5" fill="#9fb0c8" stroke="#647896" strokeWidth="1" />
                          <rect x="16" y="6" width="4" height="8" rx="1" fill="#6b7f9c" />
                          <circle cx="18" cy="14" r="3" fill="#4f6380" />
                          <path d="M12 15H24L29 34H7L12 15Z" fill={"url(#lampShade-" + ex.id + ")"} stroke="#6c7f9b" strokeWidth="1.2" strokeLinejoin="round" />
                          <ellipse
                            cx="18"
                            cy="34"
                            rx="10.5"
                            ry="2.8"
                            fill={isHovered ? "#fff8cc" : "#95a7c0"}
                            stroke={isHovered ? "#d9c68a" : "#6c7f9b"}
                            strokeWidth="0.9"
                          />
                          <ellipse
                            cx="18"
                            cy="34"
                            rx="6.5"
                            ry="1.6"
                            fill={isHovered ? "#ffffff" : "#b4c3d8"}
                          />
                          <defs>
                            <linearGradient id={"lampShade-" + ex.id} x1="7" y1="15" x2="29" y2="15" gradientUnits="userSpaceOnUse">
                              <stop offset="0%" stopColor="#d7e1ef" />
                              <stop offset="32%" stopColor="#ffffff" />
                              <stop offset="72%" stopColor="#c4d1e4" />
                              <stop offset="100%" stopColor="#8fa2be" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <span className="spotBeam" />
                      </div>

                      {/* Thin Mitered Brushed-Silver Museum Picture Frame */}
                      <div className="exhibitWrap3d">
                        <button
                          type="button"
                          className={
                            "exhibitFrame exhibitFrame--" +
                            ex.size +
                            (ex.status === "prep" ? " exhibitFramePrep" : "") +
                            (isHovered ? " exhibitFrameHover" : "") +
                            (isRippling ? " exhibitFrameOpening" : "")
                          }
                          onFocus={() => setHoveredId(ex.id)}
                          onBlur={() => setHoveredId(null)}
                          onClick={(e) => openExhibit(ex, e.currentTarget)}
                          aria-label={
                            ex.title +
                            " (" +
                            ex.statusLabel +
                            "): " +
                            ex.subtitle
                          }
                        >
                          <div className="exhibitMat">
                            <ExhibitArtwork id={ex.id} />
                            {isRippling && (
                              <span className="touchRipple" aria-hidden="true" />
                            )}
                          </div>
                        </button>

                        {/* Museum Nameplate */}
                        <button
                          type="button"
                          className="exhibitPlaque"
                          onFocus={() => setHoveredId(ex.id)}
                          onBlur={() => setHoveredId(null)}
                          onClick={(e) => openExhibit(ex, e.currentTarget)}
                        >
                          <strong>{ex.title}</strong>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Floor Furniture Layer (Warm Honey-Oak Benches Positioned on Stone Floor) */}
            <div className="museumFloor" aria-hidden="true">
              <div ref={benchRef} className="museumBench benchLeft">
                <span className="benchCastShadow" />
                <span className="benchTop" />
                <span className="benchFront" />
                <span className="benchLeg l1" />
                <span className="benchLeg l2" />
                <span className="benchLeg l3" />
                <span className="benchLeg l4" />
              </div>
              <div className="museumBench benchRight">
                <span className="benchCastShadow" />
                <span className="benchTop" />
                <span className="benchFront" />
                <span className="benchLeg l1" />
                <span className="benchLeg l2" />
                <span className="benchLeg l3" />
                <span className="benchLeg l4" />
              </div>
            </div>

            {/* 2D Articulated Visitor Layer (starts seated on left bench, stands & walks with pointer) */}
            <div className="museumVisitorLayer" aria-hidden="true">
              <div ref={visitorElRef} className="museumVisitorAnchor">
                <VisitorSprite
                  dir={visitorDir}
                  action={visitorAction}
                  frame={walkFrame}
                  size={106}
                />
              </div>
            </div>

            {toastMsg && (
              <div className="museumToast enter" role="status" aria-live="polite">
                {toastMsg}
              </div>
            )}
          </section>
        ) : (
          /* Accessible List View Alternative */
          <section className="wrap museumListWrap enter" aria-label="Submission artifacts list">
            <div className="museumListCard">
              {EXHIBITS.map((ex, i) => {
                const Icon = [Video, Presentation, Boxes, FileText, NotebookPen][i];
                const isLive = ex.status === "live";
                return (
                  <button
                    key={ex.id}
                    type="button"
                    className={"museumListRow" + (isLive ? "" : " museumListPrep")}
                    onClick={() => openExhibit(ex)}
                  >
                    <span className={"museumListIcon c" + i}>
                      <Icon />
                    </span>
                    <div className="museumListCopy">
                      <div className="museumListTitle">
                        <strong>{ex.title}</strong>
                        <span
                          className={
                            "plaqueStatus " +
                            (isLive ? "plaqueLive" : "plaquePrep")
                          }
                        >
                          {isLive && <i />}
                          {ex.statusLabel}
                        </span>
                      </div>
                      <small>{ex.subtitle}</small>
                    </div>
                    <span className="museumListAction">
                      {isLive ? (
                        <>
                          Open <ArrowRight />
                        </>
                      ) : (
                        "Coming soon"
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            {toastMsg && (
              <div className="museumToast museumToastInline enter" role="status">
                {toastMsg}
              </div>
            )}
          </section>
        )}

        {/* Clean Floating Footer Pill */}
        <footer className="museumFooterWrap">
          <div className="museumFooterPill">
            <span className="museumHint">
              <Mouse />
              {listView
                ? "Select any live artifact to open"
                : "Move to explore · Click an exhibit to open"}
            </span>
            <span className="museumFootSep" aria-hidden="true" />
            <button
              type="button"
              className="museumViewToggle"
              aria-pressed={listView}
              onClick={() => setListView((v) => !v)}
            >
              {listView ? <LayoutGrid /> : <List />}
              <span>{listView ? "View museum" : "View as list"}</span>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}

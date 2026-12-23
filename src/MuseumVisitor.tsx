import { useEffect, useState } from "react";

export type VisitorDir = "right" | "left" | "up" | "down";
export type VisitorAction = "sit" | "idle" | "walk" | "reach" | "point";

// Palette matched directly to the user's approved character sheet:
// Dusty-cobalt bomber jacket (#5b79aa / #45608f), warm cream tee (#faf3e6),
// cuffed charcoal-navy trousers (#384057 / #2a3145), warm tan skin (#f2be91),
// windswept dark charcoal hair (#262228), cream sneakers (#f7f1e6).
const C = {
  hair: "#272229",
  hairHi: "#3d3640",
  skin: "#f2bf92",
  skinShade: "#dfaa7e",
  jacket: "#5b79aa",
  jacketShade: "#466292",
  jacketLine: "#31466b",
  tee: "#faf3e6",
  pants: "#3a4158",
  pantsBack: "#2c3246",
  pantsCuff: "#48516d",
  bag: "#32394e",
  bagDark: "#222738",
  shoe: "#f7f1e6",
  shoeSole: "#d7cfc2",
  outline: "#232533",
};

export function VisitorSprite({
  dir = "up",
  action = "idle",
  frame = 0,
  size = 136,
}: {
  dir?: VisitorDir;
  action?: VisitorAction;
  frame?: number; // 0..3 smooth 4-frame stride cycle
  size?: number;
}) {
  const f = ((frame % 4) + 4) % 4;
  // Subtle grounded head/torso rise on passing frames (1 & 3), zero floating
  const bob = action === "walk" ? (f === 1 || f === 3 ? -2 : 0) : 0;
  const h = Math.round(size * 1.32);

  /* ---------------- 1. SEATED ON BENCH (START POSE) ---------------- */
  if (action === "sit") {
    return (
      <svg width={size} height={h} viewBox="0 0 116 152" fill="none" className="vSprite" aria-hidden="true">
        <ellipse cx="60" cy="144" rx="28" ry="4.5" fill="#141f42" fillOpacity="0.14" />
        {/* Back seated leg */}
        <path d="M40 94H67L72 135H62L59 103H40Z" fill={C.pantsBack} stroke={C.outline} strokeWidth="1.2" strokeLinejoin="round" />
        <rect x="61" y="131" width="12" height="4.5" rx="1.5" fill={C.pantsCuff} stroke={C.outline} strokeWidth="1" />
        <path d="M62 136H79C81 136 82 138 82 140V143H61V136Z" fill={C.shoe} stroke={C.outline} strokeWidth="1.2" />

        {/* Front seated leg */}
        <path d="M36 96H63L67 137H57L54 105H36Z" fill={C.pants} stroke={C.outline} strokeWidth="1.2" strokeLinejoin="round" />
        <rect x="56" y="133" width="12" height="4.5" rx="1.5" fill={C.pantsCuff} stroke={C.outline} strokeWidth="1" />
        <path d="M56 138H74C76 138 77 140 77 142V145H55V138Z" fill={C.shoe} stroke={C.outline} strokeWidth="1.2" />
        <path d="M56 143H76" stroke={C.shoeSole} strokeWidth="1.5" />

        {/* Bomber jacket torso (3/4 seated facing right toward gallery) */}
        <path d="M32 52C32 46 38 43 46 43C53 43 58 47 59 54L57 96H31L32 52Z" fill={C.jacket} stroke={C.outline} strokeWidth="1.3" />
        <path d="M51 46L58 53L56 94H49L51 46Z" fill={C.tee} />
        <path d="M31 92H57V97H31Z" fill={C.jacketShade} stroke={C.outline} strokeWidth="1.1" />
        {/* Crossbody strap & bag */}
        <path d="M40 45L50 85" stroke={C.bagDark} strokeWidth="3.2" strokeLinecap="round" />
        <rect x="33" y="78" width="16" height="17" rx="4" fill={C.bag} stroke={C.outline} strokeWidth="1.2" />
        <circle cx="41" cy="87" r="1.5" fill="#94a3b8" />

        {/* Relaxed arm resting on thigh */}
        <path d="M40 56L50 78L62 85" stroke={C.jacket} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M40 56L50 78L62 85" stroke={C.outline} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.35" />
        <circle cx="65" cy="86" r="4.5" fill={C.skin} stroke={C.outline} strokeWidth="1.1" />

        {/* Windswept side-profile head */}
        <rect x="42" y="36" width="7.5" height="9" rx="3" fill={C.skinShade} />
        <circle cx="46" cy="27" r="13" fill={C.skin} stroke={C.outline} strokeWidth="1.2" />
        <circle cx="39.5" cy="28.5" r="2.8" fill={C.skinShade} />
        {/* Clean layered dark hair (side profile) */}
        <path
          d="M32 25C31 16 37 9.5 46.5 9.5C54 9.5 59.5 13.5 60 18.5C56 17 52 17.5 48.5 19.5C45 21.5 42.5 24 41.5 28.5C39 29.5 34.5 28.5 32 25Z"
          fill={C.hair}
        />
        <path
          d="M36 14.5C41 11.5 48.5 11.5 54 14"
          stroke={C.hairHi}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="53.5" cy="26.5" r="1.6" fill={C.outline} />
        <path d="M52 22.8L55.5 22.4" stroke={C.outline} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M53.5 32.5Q56.5 33.2 57.5 32" stroke="#9a5c3d" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  /* ---------------- 2. TRUE SIDE PROFILE WALK RIGHT / WALK LEFT ---------------- */
  if (dir === "right" || dir === "left") {
    const flip = dir === "left" ? "scale(-1, 1) translate(-116, 0)" : "";
    // True 4-frame alternating walk cycle: front leg & back leg genuinely cross and bend at knees!
    const poses = [
      { fl: -26, flKnee: 8, bl: 24, blKnee: 22, fa: 24, ba: -24 },  // 0: Right foot forward contact
      { fl: -5, flKnee: 4, bl: 6, blKnee: 36, fa: 6, ba: -6 },      // 1: Right passing (left knee lifted)
      { fl: 24, flKnee: 22, bl: -26, blKnee: 8, fa: -24, ba: 24 },  // 2: Left foot forward contact
      { fl: 6, flKnee: 36, bl: -5, blKnee: 4, fa: -6, ba: 6 },      // 3: Left passing (right knee lifted)
    ];
    const p =
      action === "walk"
        ? poses[f]
        : { fl: -8, flKnee: 2, bl: 8, blKnee: 4, fa: 6, ba: -6 };

    return (
      <svg width={size} height={h} viewBox="0 0 116 152" fill="none" className="vSprite" aria-hidden="true">
        <ellipse cx="58" cy="144" rx="25" ry="4.5" fill="#141f42" fillOpacity="0.14" />
        <g transform={`${flip} translate(0, ${bob})`}>
          {/* Back Arm */}
          <g transform={`rotate(${p.ba} 57 57)`}>
            <path d="M57 57L57 88" stroke={C.jacketShade} strokeWidth="9.5" strokeLinecap="round" />
            <circle cx="57" cy="92" r="4.3" fill={C.skinShade} stroke={C.outline} strokeWidth="1" />
          </g>

          {/* Back Leg (articulated thigh + knee + cuff + sneaker) */}
          <g transform={`rotate(${p.bl} 56 93)`}>
            <path d="M56 93L56 116" stroke={C.pantsBack} strokeWidth="11.5" strokeLinecap="round" />
            <g transform={`rotate(${p.blKnee} 56 116)`}>
              <path d="M56 116L56 135" stroke={C.pantsBack} strokeWidth="10" strokeLinecap="round" />
              <rect x="50.5" y="131" width="11" height="4.5" rx="1.5" fill={C.pantsCuff} stroke={C.outline} strokeWidth="1" />
              <path d="M50 136H67C69 136 70 138 70 140V143H50V136Z" fill={C.shoe} stroke={C.outline} strokeWidth="1.2" />
            </g>
          </g>

          {/* Front Leg (articulated thigh + knee + cuff + sneaker) */}
          <g transform={`rotate(${p.fl} 56 93)`}>
            <path d="M56 93L56 116" stroke={C.pants} strokeWidth="12" strokeLinecap="round" />
            <g transform={`rotate(${p.flKnee} 56 116)`}>
              <path d="M56 116L56 135" stroke={C.pants} strokeWidth="10.5" strokeLinecap="round" />
              <rect x="50.5" y="131" width="11.5" height="4.5" rx="1.5" fill={C.pantsCuff} stroke={C.outline} strokeWidth="1" />
              <path d="M50 136H68C70 136 71 138 71 140V143H50V136Z" fill={C.shoe} stroke={C.outline} strokeWidth="1.2" />
              <path d="M51 141.5H70" stroke={C.shoeSole} strokeWidth="1.5" />
            </g>
          </g>

          {/* Bomber Jacket Torso */}
          <path d="M46 50C46 45 51 42 58 42C64 42 69 46 70 52L68 95H45L46 50Z" fill={C.jacket} stroke={C.outline} strokeWidth="1.3" />
          <path d="M62 45L69 52L67 93H61L62 45Z" fill={C.tee} />
          <path d="M45 91H68V96H45Z" fill={C.jacketShade} stroke={C.outline} strokeWidth="1.1" />

          {/* Crossbody Bag */}
          <path d="M55 44L52 84" stroke={C.bagDark} strokeWidth="3.2" strokeLinecap="round" />
          <rect x="42" y="77" width="16" height="17" rx="4" fill={C.bag} stroke={C.outline} strokeWidth="1.2" />
          <circle cx="50" cy="86" r="1.5" fill="#94a3b8" />

          {/* Front Arm (or Pointing Arm for 3/4 Point pose) */}
          {action === "point" ? (
            <g>
              <path d="M58 56L76 66L90 54" stroke={C.jacket} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="93" cy="51" r="4.3" fill={C.skin} stroke={C.outline} strokeWidth="1" />
              <circle cx="98" cy="46" r="7" stroke="#3366ff" strokeWidth="1.6" strokeOpacity="0.55" />
              <circle cx="98" cy="46" r="12" stroke="#3366ff" strokeWidth="1.2" strokeOpacity="0.28" />
            </g>
          ) : (
            <g transform={`rotate(${p.fa} 56 57)`}>
              <path d="M56 57L56 89" stroke={C.jacket} strokeWidth="9.5" strokeLinecap="round" />
              <circle cx="56" cy="93" r="4.5" fill={C.skin} stroke={C.outline} strokeWidth="1.1" />
            </g>
          )}

          {/* Windswept Side-Profile Head */}
          <rect x="53" y="36" width="7.5" height="9" rx="3" fill={C.skinShade} />
          <circle cx="58" cy="27" r="13" fill={C.skin} stroke={C.outline} strokeWidth="1.2" />
          <circle cx="52" cy="28.5" r="2.8" fill={C.skinShade} />
          {/* Clean layered dark hair (side profile) */}
          <path
            d="M44 25C43 16 49 9.5 58.5 9.5C66 9.5 71.5 13.5 72 18.5C68 17 64 17.5 60.5 19.5C57 21.5 54.5 24 53.5 28.5C51 29.5 46.5 28.5 44 25Z"
            fill={C.hair}
          />
          <path
            d="M48 14.5C53 11.5 60.5 11.5 66 14"
            stroke={C.hairHi}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="65.5" cy="26.5" r="1.6" fill={C.outline} />
          <path d="M64 22.8L67.5 22.4" stroke={C.outline} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M65.5 32.5Q68.5 33.2 69.5 32" stroke="#9a5c3d" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  /* ---------------- 3. REAR VIEW (WALK UP TOWARD EXHIBITS / REACH) ---------------- */
  if (dir === "up") {
    const legL = action === "walk" ? (f === 0 ? -8 : f === 2 ? 3 : -2) : 0;
    const legR = action === "walk" ? (f === 2 ? -8 : f === 0 ? 3 : -2) : 0;
    const armL = action === "walk" ? (f === 0 ? 12 : f === 2 ? -12 : 0) : 0;
    const armR =
      action === "reach"
        ? -144
        : action === "walk"
          ? f === 0
            ? -12
            : f === 2
              ? 12
              : 0
          : 0;

    return (
      <svg width={size} height={h} viewBox="0 0 116 152" fill="none" className="vSprite" aria-hidden="true">
        <ellipse cx="58" cy="144" rx="24" ry="4.5" fill="#141f42" fillOpacity="0.14" />
        <g transform={`translate(0, ${bob})`}>
          {/* Left Leg */}
          <g transform={`translate(0, ${legL})`}>
            <rect x="44" y="92" width="12" height="43" rx="5" fill={C.pants} stroke={C.outline} strokeWidth="1.2" />
            <rect x="43.5" y="131" width="13" height="4.5" rx="1.5" fill={C.pantsCuff} stroke={C.outline} strokeWidth="1" />
            <rect x="42.5" y="136" width="15" height="8" rx="3.5" fill={C.shoe} stroke={C.outline} strokeWidth="1.2" />
          </g>
          {/* Right Leg */}
          <g transform={`translate(0, ${legR})`}>
            <rect x="60" y="92" width="12" height="43" rx="5" fill={C.pantsBack} stroke={C.outline} strokeWidth="1.2" />
            <rect x="59.5" y="131" width="13" height="4.5" rx="1.5" fill={C.pantsCuff} stroke={C.outline} strokeWidth="1" />
            <rect x="58.5" y="136" width="15" height="8" rx="3.5" fill={C.shoe} stroke={C.outline} strokeWidth="1.2" />
          </g>

          {/* Left Arm */}
          <g transform={`rotate(${armL} 40 55)`}>
            <path d="M40 55L34 89" stroke={C.jacketShade} strokeWidth="9.5" strokeLinecap="round" />
            <circle cx="33" cy="93" r="4.4" fill={C.skin} stroke={C.outline} strokeWidth="1.1" />
          </g>

          {/* Right Arm (raises cleanly in front/side on reach) */}
          <g transform={`rotate(${armR} 76 55)`}>
            <path d="M76 55L82 89" stroke={C.jacket} strokeWidth="9.5" strokeLinecap="round" />
            <circle cx="83" cy="93" r="4.4" fill={C.skin} stroke={C.outline} strokeWidth="1.1" />
            {action === "reach" && (
              <>
                <circle cx="84" cy="96" r="8" stroke="#3366ff" strokeWidth="1.8" strokeOpacity="0.65" />
                <circle cx="84" cy="96" r="13" stroke="#3366ff" strokeWidth="1.2" strokeOpacity="0.3" />
              </>
            )}
          </g>

          {/* Back of Bomber Jacket */}
          <path
            d="M39 50C39 45 46 42 58 42C70 42 77 45 77 50L79 95C68 98 48 98 37 95L39 50Z"
            fill={C.jacket}
            stroke={C.outline}
            strokeWidth="1.3"
          />
          <path d="M38 91H78V96H38Z" fill={C.jacketShade} stroke={C.outline} strokeWidth="1.1" />
          {/* Diagonal Strap & Crossbody Bag */}
          <path d="M72 44L44 86" stroke={C.bagDark} strokeWidth="3.5" strokeLinecap="round" />
          <rect x="36" y="79" width="16" height="18" rx="4" fill={C.bag} stroke={C.outline} strokeWidth="1.2" />

          {/* Back of Windswept Head */}
          <rect x="54" y="36" width="8" height="8" rx="3" fill={C.skinShade} />
          <circle cx="58" cy="27" r="13" fill={C.skin} />
          <path
            d="M44.5 27C43.5 16.5 49.5 10 58 10C66.5 10 72.5 16.5 71.5 27C70 33.5 65 36.5 58 36.5C51 36.5 46 33.5 44.5 27Z"
            fill={C.hair}
          />
          <path
            d="M49 15.5C54 12.5 62 12.5 67 15.5"
            stroke={C.hairHi}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  /* ---------------- 4. FRONT VIEW (WALK DOWN TOWARD VIEWER / IDLE) ---------------- */
  const fLegL = action === "walk" ? (f === 0 ? -7 : f === 2 ? 3 : -1) : 0;
  const fLegR = action === "walk" ? (f === 2 ? -7 : f === 0 ? 3 : -1) : 0;
  const fArmL = action === "walk" ? (f === 0 ? 12 : f === 2 ? -12 : 0) : 0;
  const fArmR = action === "walk" ? (f === 0 ? -12 : f === 2 ? 12 : 0) : 0;

  return (
    <svg width={size} height={h} viewBox="0 0 116 152" fill="none" className="vSprite" aria-hidden="true">
      <ellipse cx="58" cy="144" rx="24" ry="4.5" fill="#141f42" fillOpacity="0.14" />
      <g transform={`translate(0, ${bob})`}>
        {/* Left Leg */}
        <g transform={`translate(0, ${fLegL})`}>
          <rect x="44" y="92" width="12" height="43" rx="5" fill={C.pants} stroke={C.outline} strokeWidth="1.2" />
          <rect x="43.5" y="131" width="13" height="4.5" rx="1.5" fill={C.pantsCuff} stroke={C.outline} strokeWidth="1" />
          <rect x="42" y="136" width="15.5" height="8" rx="3.5" fill={C.shoe} stroke={C.outline} strokeWidth="1.2" />
          <path d="M43 142H56.5" stroke={C.shoeSole} strokeWidth="1.5" />
        </g>
        {/* Right Leg */}
        <g transform={`translate(0, ${fLegR})`}>
          <rect x="60" y="92" width="12" height="43" rx="5" fill={C.pants} stroke={C.outline} strokeWidth="1.2" />
          <rect x="59.5" y="131" width="13" height="4.5" rx="1.5" fill={C.pantsCuff} stroke={C.outline} strokeWidth="1" />
          <rect x="58.5" y="136" width="15.5" height="8" rx="3.5" fill={C.shoe} stroke={C.outline} strokeWidth="1.2" />
          <path d="M59.5 142H73" stroke={C.shoeSole} strokeWidth="1.5" />
        </g>

        {/* Left Arm */}
        <g transform={`rotate(${fArmL} 40 55)`}>
          <path d="M40 55L34 89" stroke={C.jacket} strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="33" cy="93" r="4.4" fill={C.skin} stroke={C.outline} strokeWidth="1.1" />
        </g>

        {/* Right Arm */}
        <g transform={`rotate(${fArmR} 76 55)`}>
          <path d="M76 55L82 89" stroke={C.jacket} strokeWidth="9.5" strokeLinecap="round" />
          <circle cx="83" cy="93" r="4.4" fill={C.skin} stroke={C.outline} strokeWidth="1.1" />
        </g>

        {/* Open Bomber Jacket + Cream Tee */}
        <path
          d="M39 50C39 45 46 42 58 42C70 42 77 45 77 50L79 95H37L39 50Z"
          fill={C.jacket}
          stroke={C.outline}
          strokeWidth="1.3"
        />
        <path d="M51 43H65L63 95H53L51 43Z" fill={C.tee} />
        <path d="M37 91H52V96H37ZM64 91H79V96H64Z" fill={C.jacketShade} stroke={C.outline} strokeWidth="1.1" />
        {/* Diagonal Crossbody Strap + Bag */}
        <path d="M70 44L44 85" stroke={C.bagDark} strokeWidth="3.2" strokeLinecap="round" />
        <rect x="36" y="79" width="15" height="17" rx="4" fill={C.bag} stroke={C.outline} strokeWidth="1.2" />
        <circle cx="43.5" cy="88" r="1.4" fill="#94a3b8" />

        {/* Front Head with Friendly Editorial Face & Windswept Hair */}
        <rect x="54" y="36" width="8" height="9" rx="3" fill={C.skinShade} />
        <circle cx="58" cy="27" r="13" fill={C.skin} stroke={C.outline} strokeWidth="1.2" />
        <path
          d="M44.5 24.5C43.5 15 49.5 9.5 58 9.5C66.5 9.5 72.5 15 71.5 24.5C68.5 19.5 64 17.5 59.5 18C57 18.2 55 19.5 52.5 18.5C49 17.5 46.5 20.5 44.5 24.5Z"
          fill={C.hair}
        />
        <path
          d="M49 14.5C54 11.8 62 11.8 67 14.5"
          stroke={C.hairHi}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="53" cy="26.5" r="1.6" fill={C.outline} />
        <circle cx="63" cy="26.5" r="1.6" fill={C.outline} />
        <path d="M51 22.8L55 22.5M61 22.5L65 22.8" stroke={C.outline} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M54.5 32.5Q58 35 61.5 32.5" stroke="#9a5c3d" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* ============================================================================
   INTERACTIVE CHARACTER SHEET PREVIEW (?sheet=1)
   ============================================================================ */
export function CharacterSheetPreview({ onBack }: { onBack: () => void }) {
  const [liveMode, setLiveMode] = useState<
    "sit" | "walk-right" | "walk-left" | "walk-up" | "walk-down" | "reach" | "point"
  >("walk-right");
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setFrame((f) => (f + 1) % 4), 190);
    return () => window.clearInterval(id);
  }, []);

  const liveDir: VisitorDir =
    liveMode === "walk-right" || liveMode === "point"
      ? "right"
      : liveMode === "walk-left"
        ? "left"
        : liveMode === "walk-up" || liveMode === "reach"
          ? "up"
          : "down";
  const liveAction: VisitorAction =
    liveMode === "sit"
      ? "sit"
      : liveMode === "reach"
        ? "reach"
        : liveMode === "point"
          ? "point"
          : "walk";

  return (
    <div className="sheetPage">
      <div className="wrap sheetWrap">
        <div className="sheetHeader">
          <div>
            <span className="limeBadge">Articulated 4-Frame Walk Cycle · Matched to Your Character</span>
            <h1>Museum Visitor Character Sheet</h1>
            <p>
              Windswept dark hair, dusty-blue bomber jacket, cream tee, cuffed navy trousers, crossbody bag & natural articulated walking stride.
            </p>
          </div>
          <button type="button" className="soft" onClick={onBack}>
            Back to Gallery
          </button>
        </div>

        {/* Live Animated Transition Tester */}
        <section className="sheetLiveBox">
          <div className="sheetLiveStage">
            {liveMode === "sit" && <div className="sheetBenchMock" aria-hidden="true" />}
            <VisitorSprite dir={liveDir} action={liveAction} frame={frame} size={136} />
          </div>
          <div className="sheetControls">
            <h3>Test live transitions</h3>
            <div className="sheetBtnRow">
              {(
                [
                  ["sit", "Sit on bench (Start)"],
                  ["walk-right", "Walk Right →"],
                  ["walk-left", "← Walk Left"],
                  ["walk-up", "↑ Walk Up (To Wall)"],
                  ["walk-down", "↓ Walk Down"],
                  ["reach", "Back Reach & Touch"],
                  ["point", "3/4 Point + Ripple"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={"sheetModeBtn" + (liveMode === key ? " sheetModeOn" : "")}
                  onClick={() => setLiveMode(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Full 5-Row Articulated Sprite Sheet */}
        <section className="sheetGridCard">
          <div className="sheetRow">
            <div className="sheetRowLabel">
              <strong>Core & Bench Poses</strong>
              <small>Sit, Idle, Reach & Point</small>
            </div>
            <div className="sheetFrames">
              <div className="sheetCell">
                <VisitorSprite action="sit" size={104} />
                <span>Sit on Bench</span>
              </div>
              <div className="sheetCell">
                <VisitorSprite dir="down" action="idle" size={104} />
                <span>Front Idle</span>
              </div>
              <div className="sheetCell">
                <VisitorSprite dir="up" action="reach" size={104} />
                <span>Back Reach</span>
              </div>
              <div className="sheetCell">
                <VisitorSprite dir="right" action="point" size={104} />
                <span>3/4 Point + Ripple</span>
              </div>
            </div>
          </div>

          <div className="sheetRow">
            <div className="sheetRowLabel">
              <strong>Walk Right</strong>
              <small>4-frame articulated stride</small>
            </div>
            <div className="sheetFrames">
              {[0, 1, 2, 3].map((fIdx) => (
                <div key={fIdx} className="sheetCell">
                  <VisitorSprite dir="right" action="walk" frame={fIdx} size={104} />
                  <span>Frame {fIdx + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sheetRow">
            <div className="sheetRowLabel">
              <strong>Walk Left</strong>
              <small>4-frame articulated stride</small>
            </div>
            <div className="sheetFrames">
              {[0, 1, 2, 3].map((fIdx) => (
                <div key={fIdx} className="sheetCell">
                  <VisitorSprite dir="left" action="walk" frame={fIdx} size={104} />
                  <span>Frame {fIdx + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="sheetRow">
            <div className="sheetRowLabel">
              <strong>Walk Up / Down</strong>
              <small>Wall & viewer strides</small>
            </div>
            <div className="sheetFrames">
              <div className="sheetCell">
                <VisitorSprite dir="up" action="walk" frame={0} size={104} />
                <span>Up Step L</span>
              </div>
              <div className="sheetCell">
                <VisitorSprite dir="up" action="walk" frame={2} size={104} />
                <span>Up Step R</span>
              </div>
              <div className="sheetCell">
                <VisitorSprite dir="down" action="walk" frame={0} size={104} />
                <span>Down Step L</span>
              </div>
              <div className="sheetCell">
                <VisitorSprite dir="down" action="walk" frame={2} size={104} />
                <span>Down Step R</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Download, Maximize, Minimize, Presentation } from "lucide-react";

const slideCount = 13;
const slideUrl = (n: number) => "./pitch-deck/slide-" + String(n).padStart(2, "0") + ".webp";
const pdfUrl = "./Pitch%20Deck.pdf";

export function PitchDeckContent() {
  const [slide, setSlide] = useState(1);
  const [imageFailed, setImageFailed] = useState(false);
  const [presenting, setPresenting] = useState(false);
  const deckRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const presentRef = useRef<HTMLButtonElement>(null);
  const nativeFullscreen = useRef(false);
  const wasPresenting = useRef(false);

  const change = (n: number) => {
    const next = Math.max(1, Math.min(slideCount, n));
    if (next === slide) return;
    setImageFailed(false);
    setSlide(next);
  };

  const enterPresentation = () => {
    setPresenting(true);
    const deck = deckRef.current;
    // Native fullscreen when available; the viewport-sized dialog is the fallback
    // when an embedded browser or permission policy disallows native fullscreen.
    if (deck && document.fullscreenEnabled && typeof deck.requestFullscreen === "function") {
      void deck.requestFullscreen().catch(() => {});
    }
  };

  const exitPresentation = () => {
    setPresenting(false);
    if (document.fullscreenElement === deckRef.current) {
      void document.exitFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    const syncFullscreen = () => {
      if (deckRef.current && document.fullscreenElement === deckRef.current) {
        nativeFullscreen.current = true;
        setPresenting(true);
      } else if (nativeFullscreen.current) {
        nativeFullscreen.current = false;
        setPresenting(false);
      }
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  useEffect(() => {
    if (presenting) {
      wasPresenting.current = true;
      stageRef.current?.focus({ preventScroll: true });
    } else if (wasPresenting.current) {
      wasPresenting.current = false;
      presentRef.current?.focus({ preventScroll: true });
    }
  }, [presenting]);

  // Preload adjacent pages to keep navigation fast without downloading all 13 at once.
  useEffect(() => {
    const nearby = [slide - 1, slide + 1].filter(n => n >= 1 && n <= slideCount);
    nearby.forEach(n => { const img = new Image(); img.src = slideUrl(n); });
  }, [slide]);

  useEffect(() => {
    const navigate = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (presenting && e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        exitPresentation();
        return;
      }
      const focusedButton = e.target instanceof Element && e.target.closest("button, a");
      let next: number | undefined;
      if (e.key === "ArrowLeft" || (presenting && e.key === "PageUp")) next = slide - 1;
      if (e.key === "ArrowRight" || (presenting && (e.key === "PageDown" || (e.key === " " && !focusedButton)))) next = slide + 1;
      if (presenting && e.key === "Home") next = 1;
      if (presenting && e.key === "End") next = slideCount;
      if (next !== undefined) {
        e.preventDefault();
        change(next);
      }
    };
    // Escape should first exit presentation, not dismiss the surrounding modal.
    const cancelPresentation = (e: Event) => {
      if (presenting && e.target === deckRef.current?.closest("dialog")) {
        e.preventDefault();
        e.stopPropagation();
        exitPresentation();
      }
    };
    document.addEventListener("keydown", navigate, true);
    document.addEventListener("cancel", cancelPresentation, true);
    return () => {
      document.removeEventListener("keydown", navigate, true);
      document.removeEventListener("cancel", cancelPresentation, true);
    };
  }, [slide, presenting]);

  return (
    <article ref={deckRef} className={"pnDoc pitchDeckDoc" + (presenting ? " isPresenting" : "")} aria-label={presenting ? "Pitch deck presentation" : undefined}>
      {!presenting && (
        <header className="pitchDeckHead">
          <div>
            <h3>Growth Capital Optimizer Agent</h3>
            <p>Razorpay AI PM Assignment · {slideCount} slides</p>
          </div>
          <div className="blActionLinks">
            <button type="button" className="pitchPresentBtn" onClick={enterPresentation} ref={presentRef}><Maximize /> Present</button>
            <a className="pnPrintBtn" href={pdfUrl} target="_blank" rel="noopener noreferrer">Open PDF <ArrowUpRight /></a>
            <a className="pnPrintBtn" href={pdfUrl} download="Pitch Deck.pdf"><Download /> Download PDF</a>
          </div>
        </header>
      )}
      <div ref={stageRef} className="pitchStage" role="region" aria-label="Slide presentation" tabIndex={0}>
        {imageFailed ? (
          <div className="pitchFallback"><Presentation /><p>This slide could not load.</p><a href={pdfUrl} target="_blank" rel="noopener noreferrer">Open the complete pitch deck PDF</a></div>
        ) : (
          <img key={slide} src={slideUrl(slide)} alt={`Growth Capital Optimizer Agent pitch deck, slide ${slide} of ${slideCount}`} onError={() => setImageFailed(true)} />
        )}
      </div>
      {presenting ? (
        <div className="pitchPresenterBar">
          <button type="button" className="pitchNavBtn" onClick={() => change(slide - 1)} disabled={slide === 1} aria-label="Previous slide"><ChevronLeft /> <span>Previous</span></button>
          <div className="pitchPresenterPosition" aria-live="polite">Slide {slide} of {slideCount}</div>
          <button type="button" className="pitchNavBtn" onClick={() => change(slide + 1)} disabled={slide === slideCount} aria-label="Next slide"><span>Next</span> <ChevronRight /></button>
          <button type="button" className="pitchExitBtn" onClick={exitPresentation} aria-label="Exit presentation"><Minimize /> <span>Exit</span></button>
        </div>
      ) : (
        <>
          <div className="pitchControls">
            <button type="button" className="pitchNavBtn" onClick={() => change(slide - 1)} disabled={slide === 1} aria-label="Previous slide"><ChevronLeft /> <span>Previous</span></button>
            <div className="pitchPager" aria-label="Choose slide">
              {Array.from({ length: slideCount }, (_, i) => (
                <button type="button" key={i} aria-label={`Slide ${i + 1}`} aria-current={slide === i + 1 ? "true" : undefined} className={slide === i + 1 ? "active" : ""} onClick={() => change(i + 1)}>{i + 1}</button>
              ))}
            </div>
            <button type="button" className="pitchNavBtn" onClick={() => change(slide + 1)} disabled={slide === slideCount} aria-label="Next slide"><span>Next</span> <ChevronRight /></button>
          </div>
          <p className="pitchCounter" aria-live="polite">Slide {slide} of {slideCount} · Use arrow keys to navigate</p>
        </>
      )}
    </article>
  );
}

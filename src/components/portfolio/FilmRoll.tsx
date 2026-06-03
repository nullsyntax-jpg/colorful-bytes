import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";

const places = [
  "Goa", "Manali", "Jaipur", "Pondicherry", "Ladakh",
  "Mumbai", "Hampi", "Coorg", "Rishikesh", "Munnar",
];

const STACK_COUNT = 5;

export function FilmRoll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [loopWidth, setLoopWidth] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [topIndex, setTopIndex] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      // Track contains two copies; loop distance is half the scrollWidth
      setLoopWidth(trackRef.current.scrollWidth / 2);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Auto-roll: ~60px/sec
  const duration = loopWidth > 0 ? loopWidth / 60 : 40;

  const openStack = (i: number) => {
    setOpenIndex(i);
    setTopIndex(0);
  };

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  const activePlace = openIndex !== null ? places[openIndex] : null;

  return (
    <section id="travel" ref={sectionRef} className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-end justify-between gap-6 border-b border-border/60 pb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-olive">06 — On the road</p>
            <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
              Places I've <span className="italic text-cherry">Been</span>
            </h2>
          </div>
          <p className="hidden text-[11px] uppercase tracking-[0.3em] text-muted-foreground md:block">
            Scroll &nbsp;↓ &nbsp; · &nbsp; Click for stack
          </p>
        </div>
      </div>

      <div ref={viewportRef} className="relative overflow-hidden">
        {/* Film strip backing with sprocket holes */}
        <div
          className="relative border-y border-border/60 bg-[oklch(0.09_0_0)] py-6"
          style={{
            backgroundImage:
              "radial-gradient(circle, oklch(0.05 0 0) 4px, transparent 5px), radial-gradient(circle, oklch(0.05 0 0) 4px, transparent 5px)",
            backgroundSize: "40px 14px, 40px 14px",
            backgroundPosition: "0 6px, 0 calc(100% - 6px)",
            backgroundRepeat: "repeat-x",
          }}
        >
          <motion.div
            ref={trackRef}
            className="flex gap-4 px-6 will-change-transform"
            animate={loopWidth > 0 ? { x: [0, -loopWidth] } : undefined}
            transition={{
              duration,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {[...places, ...places].map((p, i) => {
              const realIndex = i % places.length;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => openStack(realIndex)}
                  className="relative h-56 w-80 shrink-0 border border-border/70 bg-card md:h-72 md:w-[26rem] cursor-pointer"
                >
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-muted-foreground/30 text-muted-foreground">
                    <ImagePlus className="h-6 w-6 opacity-50" />
                    <span className="text-[10px] uppercase tracking-[0.3em]">{p}</span>
                  </div>
                  <span className="absolute bottom-2 left-3 text-[9px] uppercase tracking-[0.3em] text-muted-foreground/60">
                    {String(realIndex + 1).padStart(2, "0")} / {places.length}
                  </span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {activePlace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-background/95 backdrop-blur-sm p-6"
            onClick={() => setOpenIndex(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setOpenIndex(null); }}
              className="absolute top-6 right-6 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-olive">
              {activePlace} — Tap photo for next
            </p>
            <div
              className="relative h-[60vh] w-[min(80vw,520px)]"
              onClick={(e) => e.stopPropagation()}
            >
              {Array.from({ length: STACK_COUNT }).map((_, idx) => {
                const offsetFromTop = (idx - topIndex + STACK_COUNT) % STACK_COUNT;
                const isTop = offsetFromTop === 0;
                return (
                  <motion.button
                    key={idx}
                    type="button"
                    onClick={() => isTop && setTopIndex((t) => (t + 1) % STACK_COUNT)}
                    initial={false}
                    animate={{
                      rotate: (idx * 37) % 11 - 5 + offsetFromTop * 1.5,
                      x: offsetFromTop * 6,
                      y: offsetFromTop * 8,
                      scale: 1 - offsetFromTop * 0.03,
                      zIndex: STACK_COUNT - offsetFromTop,
                      opacity: 1,
                    }}
                    transition={{ type: "spring", stiffness: 220, damping: 24 }}
                    className="absolute inset-0 cursor-pointer bg-[oklch(0.96_0.005_90)] p-3 pb-14 shadow-2xl"
                    style={{ transformOrigin: "center" }}
                  >
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-neutral-400 text-neutral-500">
                      <ImagePlus className="h-7 w-7 opacity-60" />
                      <span className="text-[10px] uppercase tracking-[0.3em]">
                        {activePlace} — {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="absolute bottom-4 left-0 right-0 text-center font-display text-sm italic text-neutral-700">
                      {activePlace}
                    </span>
                  </motion.button>
                );
              })}
            </div>
            <p className="mt-6 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {String(topIndex + 1).padStart(2, "0")} / {String(STACK_COUNT).padStart(2, "0")}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

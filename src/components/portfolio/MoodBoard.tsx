import { motion, AnimatePresence } from "motion/react";
import { ImagePlus, X } from "lucide-react";
import { useState, useEffect } from "react";

const items = [
  { label: "Anchoring", h: "h-80", parallax: -20, count: 4 },
  { label: "Photography", h: "h-64", parallax: 10, count: 4 },
  { label: "Fashion", h: "h-96", parallax: -30, count: 4 },
  { label: "Bike Rides", h: "h-72", parallax: 15, count: 4 },
  { label: "Campus Memories", h: "h-60", parallax: -10, count: 9 },
  { label: "Cooking", h: "h-80", parallax: 25, count: 4 },
];

export function MoodBoard() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [top, setTop] = useState(0);

  const activeItem = openIndex !== null ? items[openIndex] : null;

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  const openGallery = (i: number) => {
    setOpenIndex(i);
    setTop(0);
  };

  const advance = () => {
    if (!activeItem) return;
    setTop((t) => (t + 1) % activeItem.count);
  };

  // Deterministic small rotations/offsets per index for a natural pile
  const tilt = (i: number) => {
    const rots = [-6, 4, -3, 5, -5, 3, -4, 6, -2];
    const xs = [-12, 10, -6, 14, -10, 8, -4, 12, -8];
    const ys = [8, -6, 10, -4, 6, -10, 4, -8, 2];
    return { r: rots[i % rots.length], x: xs[i % xs.length], y: ys[i % ys.length] };
  };

  return (
    <section id="hobbies" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 border-b border-border/60 pb-6">
          <p className="text-[10px] uppercase tracking-[0.4em] text-olive">05 — Off duty</p>
          <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
            Other Sides <span className="italic text-cherry">of Me</span>
          </h2>
        </div>

        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: it.parallax * 0.4 }}
              className="group relative mb-6 inline-block w-full break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => openGallery(i)}
                className={`relative ${it.h} w-full overflow-hidden bg-card cursor-pointer block`}
              >
                <div className="flex h-full w-full items-center justify-center border border-dashed border-muted-foreground/30 text-muted-foreground">
                  <ImagePlus className="h-6 w-6 opacity-40" />
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <span className="editorial-h text-3xl italic text-foreground">{it.label}</span>
                </div>
              </button>
              <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {it.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-background/95 backdrop-blur-sm p-6"
            onClick={() => setOpenIndex(null)}
          >
            <button
              onClick={() => setOpenIndex(null)}
              className="absolute top-6 right-6 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <div
              className="relative flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-olive">
                {activeItem.label}
              </p>
              <button
                type="button"
                onClick={advance}
                className="relative h-[60vh] w-[80vw] max-w-2xl cursor-pointer"
                aria-label="Next photo"
              >
                {Array.from({ length: activeItem.count }).map((_, i) => {
                  // order so the "top" card is rendered last
                  const offset = (i - top + activeItem.count) % activeItem.count;
                  const isTop = offset === 0;
                  const t = tilt(i);
                  return (
                    <motion.div
                      key={i}
                      initial={false}
                      animate={{
                        x: isTop ? 0 : t.x,
                        y: isTop ? 0 : t.y,
                        rotate: isTop ? 0 : t.r,
                        scale: isTop ? 1 : 0.97,
                        zIndex: 100 - offset,
                        opacity: offset > 5 ? 0 : 1,
                      }}
                      transition={{ type: "spring", stiffness: 220, damping: 26 }}
                      style={{ zIndex: 100 - offset }}
                      className="absolute inset-0 bg-card p-3 pb-12 shadow-2xl"
                    >
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-muted-foreground/30 text-muted-foreground">
                        <ImagePlus className="h-8 w-8 opacity-50" />
                        <span className="text-[10px] uppercase tracking-[0.3em]">
                          {activeItem.label} — {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </button>
              <p className="mt-6 text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Tap photo · {String(top + 1).padStart(2, "0")} / {String(activeItem.count).padStart(2, "0")}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

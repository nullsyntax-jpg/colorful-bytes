import { motion, AnimatePresence } from "motion/react";
import { ImagePlus, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";

const items = [
  { label: "Anchoring", h: "h-80", parallax: -20, count: 4 },
  { label: "Photography", h: "h-64", parallax: 10, count: 4 },
  { label: "Fashion", h: "h-96", parallax: -30, count: 4 },
  { label: "Bike Rides", h: "h-72", parallax: 15, count: 4 },
  { label: "Reading", h: "h-60", parallax: -10, count: 4 },
  { label: "Cooking", h: "h-80", parallax: 25, count: 4 },
];

export function MoodBoard() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [slide, setSlide] = useState(0);

  const activeItem = openIndex !== null ? items[openIndex] : null;

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (!activeItem) return;
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setSlide((s) => (s + 1) % activeItem.count);
      if (e.key === "ArrowLeft") setSlide((s) => (s - 1 + activeItem.count) % activeItem.count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, activeItem]);

  const openGallery = (i: number) => {
    setOpenIndex(i);
    setSlide(0);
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
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSlide((s) => (s - 1 + activeItem.count) % activeItem.count);
              }}
              className="absolute left-4 md:left-10 text-muted-foreground hover:text-foreground"
              aria-label="Previous"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSlide((s) => (s + 1) % activeItem.count);
              }}
              className="absolute right-4 md:right-10 text-muted-foreground hover:text-foreground"
              aria-label="Next"
            >
              <ChevronRight className="h-8 w-8" />
            </button>
            <div
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="mb-4 text-[10px] uppercase tracking-[0.4em] text-olive">
                {activeItem.label}
              </p>
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="aspect-[4/3] w-full bg-card"
                >
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-muted-foreground/30 text-muted-foreground">
                    <ImagePlus className="h-8 w-8 opacity-50" />
                    <span className="text-[10px] uppercase tracking-[0.3em]">
                      {activeItem.label} — {String(slide + 1).padStart(2, "0")}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
              <p className="mt-4 text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {String(slide + 1).padStart(2, "0")} / {String(activeItem.count).padStart(2, "0")}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { motion } from "motion/react";
import { ImagePlus } from "lucide-react";

const items = [
  { label: "Anchoring", h: "h-80", parallax: -20 },
  { label: "Photography", h: "h-64", parallax: 10 },
  { label: "Fashion", h: "h-96", parallax: -30 },
  { label: "Bike Rides", h: "h-72", parallax: 15 },
  { label: "Reading", h: "h-60", parallax: -10 },
  { label: "Music", h: "h-80", parallax: 25 },
];

export function MoodBoard() {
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
              <div className={`relative ${it.h} w-full overflow-hidden bg-card`}>
                <div className="flex h-full w-full items-center justify-center border border-dashed border-muted-foreground/30 text-muted-foreground">
                  <ImagePlus className="h-6 w-6 opacity-40" />
                </div>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/70 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <span className="editorial-h text-3xl italic text-foreground">{it.label}</span>
                </div>
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {it.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

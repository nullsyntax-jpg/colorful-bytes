import { motion } from "motion/react";
import { useRef, useState } from "react";
import { ImagePlus } from "lucide-react";

const places = [
  "Goa", "Manali", "Jaipur", "Pondicherry", "Ladakh",
  "Mumbai", "Hampi", "Coorg", "Rishikesh", "Munnar",
];

export function FilmRoll() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <section id="travel" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-end justify-between gap-6 border-b border-border/60 pb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-olive">06 — On the road</p>
            <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
              Places I've <span className="italic text-cherry">Been</span>
            </h2>
          </div>
          <p className="hidden text-[11px] uppercase tracking-[0.3em] text-muted-foreground md:block">
            Drag &nbsp;←→
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden">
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
            drag="x"
            dragConstraints={{ left: -1800, right: 0 }}
            dragElastic={0.05}
            onDragStart={() => setDragging(true)}
            onDragEnd={() => setDragging(false)}
            className={`flex gap-4 px-6 ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
          >
            {places.map((p, i) => (
              <div
                key={i}
                className="relative h-56 w-80 shrink-0 border border-border/70 bg-card md:h-72 md:w-[26rem]"
              >
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-muted-foreground/30 text-muted-foreground">
                  <ImagePlus className="h-6 w-6 opacity-50" />
                  <span className="text-[10px] uppercase tracking-[0.3em]">{p}</span>
                </div>
                <span className="absolute bottom-2 left-3 text-[9px] uppercase tracking-[0.3em] text-muted-foreground/60">
                  {String(i + 1).padStart(2, "0")} / {places.length}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

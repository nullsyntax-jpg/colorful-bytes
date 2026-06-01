import { motion } from "motion/react";
import { ImagePlus } from "lucide-react";

const polaroids = [
  { label: "Travelling 🌍", rotate: -6, color: "var(--sky)" },
  { label: "Anchoring 🎤", rotate: 4, color: "var(--coral)" },
  { label: "Hackathons 💻", rotate: -3, color: "var(--sun)" },
  { label: "Riding 🏍️", rotate: 5, color: "var(--teal)" },
  { label: "Reading 📚", rotate: -5, color: "var(--grape)" },
  { label: "Going Out ✨", rotate: 3, color: "var(--coral)" },
];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 text-center">
        <p className="font-hand text-2xl text-grape">who am i, really?</p>
        <h2 className="mt-2 text-4xl font-bold md:text-6xl">
          More Than <span className="text-gradient">Just Code</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          I'm the loud one at the back of the lecture hall who's also somehow taking the best notes. I love
          shipping side projects, talking to strangers on long bike rides, and turning Friday night ideas into
          Monday morning demos.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
        {polaroids.map((p, i) => (
          <motion.div
            key={p.label}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: p.rotate }}
            whileHover={{ rotate: 0, scale: 1.04, y: -6 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.08, type: "spring", stiffness: 120 }}
            className="group cursor-pointer"
            data-cursor-hover
          >
            <div className="rounded-md border-2 border-ink bg-card p-3 pb-4 shadow-[6px_6px_0_var(--ink)]">
              <div
                className="flex aspect-square w-full items-center justify-center border-4 border-dashed border-muted-foreground/40 text-muted-foreground"
                style={{ background: `color-mix(in oklab, ${p.color} 25%, white)` }}
              >
                <div className="flex flex-col items-center gap-1 text-xs">
                  <ImagePlus className="h-7 w-7" />
                  <span>Drop photo</span>
                </div>
              </div>
              <p className="mt-3 text-center font-hand text-xl text-ink">{p.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
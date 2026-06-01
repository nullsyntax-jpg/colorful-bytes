import { motion } from "motion/react";
import { ImagePlus } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative mx-auto max-w-7xl px-6 pt-32 pb-24 md:pt-40 md:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-20"
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-olive">01 — Introduction</p>
          <h1 className="editorial-h mt-6 text-[clamp(2.75rem,7vw,5.5rem)]">
            I'm Janhavi <span className="italic text-cherry">Patil.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I'm a Computer Science student in my third year with an 8.3 CGPA. I like solving
            problems, building things from scratch, and figuring out how things work. Currently
            looking for an internship where I can contribute and grow.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 border-b border-olive pb-1 text-sm tracking-wide text-foreground transition-colors hover:text-olive"
            >
              My Work
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 border-b border-cherry pb-1 text-sm tracking-wide text-foreground transition-colors hover:text-cherry"
            >
              Get in Touch
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-card"
        >
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-muted-foreground/30 text-muted-foreground">
            <ImagePlus className="h-7 w-7 opacity-50" />
            <span className="text-[10px] uppercase tracking-[0.3em]">Portrait</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
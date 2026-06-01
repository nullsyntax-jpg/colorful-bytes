import { motion } from "motion/react";
import { ImagePlus } from "lucide-react";

const hobbies = ["Travel", "Anchoring", "Hackathons", "Riding", "Reading", "Fashion"];

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="border-t border-border/60 pt-12">
        <p className="text-[10px] uppercase tracking-[0.4em] text-olive">02 — About</p>
        <h2 className="editorial-h mt-4 text-5xl md:text-7xl">
          Beyond the <span className="italic text-cherry">Screen</span>
        </h2>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          There's a person behind the commits — someone who reads slowly, takes the long way home,
          and finds the same joy on a stage or on a winding road as in a well-written function.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-6 md:gap-6">
        {hobbies.map((label, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="aspect-[3/4] w-full bg-card">
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed border-muted-foreground/30 text-muted-foreground">
                <ImagePlus className="h-5 w-5 opacity-50" />
              </div>
            </div>
            <p className="mt-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              {label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
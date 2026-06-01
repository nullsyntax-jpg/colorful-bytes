import { motion } from "motion/react";
import { Trophy, Zap, Award, Code2 } from "lucide-react";

const items = [
  { icon: Trophy, title: "HackXYZ '25 — Top 10", note: "Survived 24 hours on caffeine and ideas.", color: "var(--sun)" },
  { icon: Zap, title: "Code Sprint Winner", note: "Built an MVP in 6 hours. Slept for 14.", color: "var(--coral)" },
  { icon: Award, title: "Dean's List", note: "8.3 CGPA and counting.", color: "var(--teal)" },
  { icon: Code2, title: "Open Source Contributor", note: "Tiny PRs, big dopamine hits.", color: "var(--grape)" },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 text-center">
        <p className="font-hand text-2xl text-grape">scars worth showing</p>
        <h2 className="mt-2 text-4xl font-bold md:text-6xl">
          Battle Scars <span className="inline-block">🏆</span>
        </h2>
      </div>

      <div className="relative">
        <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 border-l-2 border-dashed border-ink md:block" />
        <div className="space-y-8">
          {items.map((it, i) => {
            const Icon = it.icon;
            const left = i % 2 === 0;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: left ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.1 }}
                className={`flex w-full md:w-1/2 ${left ? "md:pr-10" : "md:ml-auto md:pl-10"}`}
              >
                <div
                  className="neo-card flex w-full items-center gap-4 p-5"
                  style={{ background: `color-mix(in oklab, ${it.color} 20%, white)` }}
                >
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink"
                    style={{ background: it.color }}
                  >
                    <Icon className="h-6 w-6 text-ink" />
                  </div>
                  <div>
                    <h3 className="font-bold">{it.title}</h3>
                    <p className="text-sm text-muted-foreground">{it.note}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
import { motion } from "motion/react";

const groups = [
  { title: "Languages", color: "var(--grape)", skills: ["Python", "C++", "JavaScript", "Java", "TypeScript"] },
  { title: "Web", color: "var(--coral)", skills: ["HTML", "CSS", "React", "Node.js", "Tailwind"] },
  { title: "Tools & Tech", color: "var(--teal)", skills: ["Git", "VS Code", "Firebase", "MySQL", "Docker"] },
  { title: "Soft Skills", color: "var(--sun)", skills: ["Problem Solving", "Public Speaking", "Team Player", "Curiosity"] },
];

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 text-center">
        <p className="font-hand text-2xl text-coral">the toolkit</p>
        <h2 className="mt-2 text-4xl font-bold md:text-6xl">
          My <span className="text-gradient">Superpowers</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.1 }}
            className="neo-card p-6"
            style={{ background: `color-mix(in oklab, ${g.color} 18%, white)` }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span
                className="inline-block h-4 w-4 rounded-full border-2 border-ink"
                style={{ background: g.color }}
              />
              <h3 className="text-2xl font-bold">{g.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border-2 border-ink bg-card px-4 py-1.5 text-sm font-semibold shadow-[3px_3px_0_var(--ink)] transition hover:-translate-y-0.5 hover:shadow-[4px_4px_0_var(--ink)]"
                  data-cursor-hover
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
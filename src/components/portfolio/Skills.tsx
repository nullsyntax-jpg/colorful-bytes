import { motion } from "motion/react";

const groups = [
  { title: "Languages", accent: "olive", skills: ["Python", "C++", "JavaScript", "Java", "TypeScript"] },
  { title: "Web", accent: "cherry", skills: ["HTML", "CSS", "React", "Node.js", "Tailwind"] },
  { title: "Tools & Tech", accent: "olive", skills: ["Git", "VS Code", "Firebase", "MySQL", "Docker"] },
  { title: "Soft Skills", accent: "cherry", skills: ["Problem Solving", "Public Speaking", "Team Player", "Curiosity"] },
];

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 border-b border-border/60 pb-6">
          <p className="text-[10px] uppercase tracking-[0.4em] text-olive">06 — Toolkit</p>
        <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
          What I <span className="italic text-cherry">Work With</span>
        </h2>
      </div>

      <div className="grid gap-px bg-border/60 md:grid-cols-2">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="bg-background p-8 md:p-10"
          >
            <p
              className={`text-[10px] uppercase tracking-[0.4em] ${
                g.accent === "cherry" ? "text-cherry" : "text-olive"
              }`}
            >
              {g.title}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              {g.skills.map((s) => (
                <span
                  key={s}
                  className="text-base text-foreground/90"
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

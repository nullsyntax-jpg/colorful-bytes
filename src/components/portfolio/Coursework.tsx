import { motion } from "motion/react";

const courses = [
  "Data Structures & Algorithms",
  "Operating Systems",
  "DBMS",
  "Theory of Computation",
  "Computer Networks",
  "Machine Learning",
  "Artificial Intelligence",
  "Big Data Analysis",
  "Microprocessor",
  "Natural Language Processing",
];

export function Coursework() {
  return (
    <section id="coursework" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 border-b border-border/60 pb-6">
        <p className="text-[10px] uppercase tracking-[0.4em] text-olive">04 — Coursework</p>
        <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
          What I've <span className="italic text-cherry">Studied</span>
        </h2>
      </div>

      <div className="flex flex-wrap gap-3 md:gap-4">
        {courses.map((c, i) => (
          <motion.span
            key={c}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="course-pill cursor-default rounded-full border border-olive/60 bg-card px-5 py-2.5 text-sm text-foreground/80 transition-all duration-300 hover:border-cherry hover:text-foreground hover:shadow-[0_0_24px_-2px_var(--cherry)]"
          >
            {c}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
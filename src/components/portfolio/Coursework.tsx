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
    <div id="coursework" className="mt-20 border-t border-border/60 pt-10">
      <div className="mb-10 border-b border-border/60 pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-olive">Coursework</p>
        <h3 className="editorial-h mt-3 text-4xl md:text-5xl">
          What I've <span className="italic text-cherry">Studied</span>
        </h3>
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
    </div>
  );
}
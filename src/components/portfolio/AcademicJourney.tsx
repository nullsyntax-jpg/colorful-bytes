import { motion } from "motion/react";
import { Coursework } from "@/components/portfolio/Coursework";

const entries = [
  {
    years: "2023 – 2027",
    degree: "B.E. in Computer Science",
    institution: "Pillai College of Engineering, Panvel",
    board: "Mumbai University",
  },
  {
    years: "2021 – 2023",
    degree: "Senior Secondary — CBSE",
    institution: "DAV Public School, Airoli",
    board: "",
  },
  {
    years: "2008 – 2021",
    degree: "Secondary School — CBSE",
    institution: "DAV Public School, Airoli",
    board: "",
  },
];

export function AcademicJourney() {
  return (
    <section id="academic" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 border-b border-border/60 pb-6">
        <p className="text-[10px] uppercase tracking-[0.4em] text-olive">03 — Academic Journey</p>
        <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
          Where It All <span className="italic text-cherry">Started</span>
        </h2>
      </div>

      <div className="relative">
        {/* vertical center line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-cherry/60" aria-hidden />

        <div className="space-y-16 md:space-y-24">
          {entries.map((e, i) => {
            const right = i % 2 === 0; // 1st right, 2nd left, 3rd right
            return (
              <div key={i} className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12">
                {/* dot */}
                <span
                  className="absolute left-1/2 top-6 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-cherry shadow-[0_0_0_4px_var(--background)]"
                  aria-hidden
                />

                {right ? <div className="hidden md:block" /> : null}

                <motion.div
                  initial={{ opacity: 0, x: right ? 60 : -60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`border border-olive/40 bg-card p-6 md:p-8 ${
                    right ? "md:ml-8" : "md:mr-8"
                  }`}
                >
                  <p className="editorial-h text-3xl md:text-4xl text-olive">{e.years}</p>
                  <p className="mt-3 text-lg text-foreground">{e.institution}</p>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                    {e.degree}
                    {e.board ? ` · ${e.board}` : ""}
                  </p>
                </motion.div>

                {!right ? <div className="hidden md:block" /> : null}
              </div>
            );
          })}
        </div>
      </div>

      <Coursework />
    </section>
  );
}
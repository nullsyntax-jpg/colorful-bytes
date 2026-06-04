import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, ExternalLink, X } from "lucide-react";

const projects = [
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["React", "Node.js", "MongoDB"],
    details:
      "[Detailed description of the project. Talk about the problem it solves, the architecture, your role, what you learned, and any results or metrics worth highlighting.]",
  },
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["Python", "FastAPI", "ML"],
    details:
      "[Detailed description of the project. Talk about the problem it solves, the architecture, your role, what you learned, and any results or metrics worth highlighting.]",
  },
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["Next.js", "Firebase", "Tailwind"],
    details:
      "[Detailed description of the project. Talk about the problem it solves, the architecture, your role, what you learned, and any results or metrics worth highlighting.]",
  },
];

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex !== null ? projects[openIndex] : null;
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 border-b border-border/60 pb-6">
          <p className="text-[10px] uppercase tracking-[0.4em] text-olive">05 — Selected work</p>
        <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
          Things I've <span className="italic text-cherry">Built</span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setOpenIndex(i)}
            className="group flex cursor-pointer flex-col border border-border/60 bg-card p-8 transition-colors duration-500 hover:border-cherry"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-olive">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className="editorial-h mt-6 text-3xl">{p.name}</h3>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
              {p.tags.map((t) => (
                <span key={t} className="text-[10px] uppercase tracking-[0.25em] text-olive">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8 flex gap-6 border-t border-border/60 pt-5 text-[11px] uppercase tracking-[0.25em]">
              <a href="#" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                <Github className="h-3.5 w-3.5" /> Code
              </a>
              <a href="#" onClick={(e) => e.stopPropagation()} className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                <ExternalLink className="h-3.5 w-3.5" /> Live
              </a>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenIndex(null)}
          >
            <motion.div
              key={openIndex}
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 1200 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-cherry bg-card p-10 shadow-2xl"
            >
              <button
                onClick={() => setOpenIndex(null)}
                className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
              <p className="text-[10px] uppercase tracking-[0.4em] text-olive">
                {String((openIndex ?? 0) + 1).padStart(2, "0")} — Project detail
              </p>
              <h3 className="editorial-h mt-4 text-4xl md:text-5xl">{active.name}</h3>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{active.details}</p>
              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
                {active.tags.map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-[0.25em] text-olive">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex gap-6 border-t border-border/60 pt-5 text-[11px] uppercase tracking-[0.25em]">
                <a href="#" className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                  <Github className="h-3.5 w-3.5" /> Code
                </a>
                <a href="#" className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                  <ExternalLink className="h-3.5 w-3.5" /> Live
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

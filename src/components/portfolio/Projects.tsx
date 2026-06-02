import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["Python", "FastAPI", "ML"],
  },
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["Next.js", "Firebase", "Tailwind"],
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-14 border-b border-border/60 pb-6">
        <p className="text-[10px] uppercase tracking-[0.4em] text-olive">03 — Selected work</p>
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
            className="group flex flex-col border border-border/60 bg-card p-8 transition-colors duration-500 hover:border-cherry"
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
              <a href="#" className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                <Github className="h-3.5 w-3.5" /> Code
              </a>
              <a href="#" className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground">
                <ExternalLink className="h-3.5 w-3.5" /> Live
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

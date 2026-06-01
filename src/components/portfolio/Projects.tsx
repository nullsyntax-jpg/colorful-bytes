import { motion } from "motion/react";
import { Github, ExternalLink, Rocket } from "lucide-react";

const projects = [
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["React", "Node.js", "MongoDB"],
    color: "var(--grape)",
  },
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["Python", "FastAPI", "ML"],
    color: "var(--coral)",
  },
  {
    name: "[Project Name]",
    desc: "[Short description of what this project does and why it's cool.]",
    tags: ["Next.js", "Firebase", "Tailwind"],
    color: "var(--teal)",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 text-center">
        <p className="font-hand text-2xl text-teal">made with way too much coffee</p>
        <h2 className="mt-2 text-4xl font-bold md:text-6xl">
          Things I've <span className="text-gradient">Built</span>
        </h2>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ rotate: i % 2 === 0 ? -1.5 : 1.5, y: -6 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: i * 0.1 }}
            className="neo-card flex flex-col overflow-hidden"
            data-cursor-hover
          >
            <div
              className="flex h-40 items-center justify-center border-b-2 border-ink"
              style={{ background: `linear-gradient(135deg, ${p.color}, color-mix(in oklab, ${p.color} 40%, var(--sun)))` }}
            >
              <Rocket className="h-14 w-14 text-ink" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-2xl font-bold">{p.name}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-2">
                <a
                  href="#"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-card px-4 py-2 text-sm font-semibold transition hover:bg-muted"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href="#"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-ink px-4 py-2 text-sm font-semibold text-primary-foreground"
                >
                  <ExternalLink className="h-4 w-4" /> Live
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
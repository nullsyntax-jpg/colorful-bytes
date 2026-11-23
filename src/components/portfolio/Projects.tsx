import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownLeft, ArrowRight, ExternalLink, Github, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const filters = ["All", "ML", "Backend", "GenAI", "Full-stack"] as const;
type ProjectFilter = (typeof filters)[number];

const projects = [
  {
    name: "NewsShield",
    title: "LLM-Powered Supply Chain Disruption Early Warning System",
    year: "2026",
    summary: "Predicts supply chain disruptions at 7, 14 and 21-day horizons from global news data.",
    tags: ["ML", "GenAI", "Backend"],
    stack: ["Python", "FastAPI", "PyTorch", "XGBoost", "GPT-4o-mini", "GDELT", "Firebase"],
    role: "Individual project, end to end.",
    built: [
      "A data pipeline that processes about 92,000 GDELT news records into a 100-feature weekly regional dataset (1,220 region-weeks).",
      "GPT-4o-mini extraction of structured risk signals (severity, signal type, propagation risk), each 95–98% accurate on a 100-article validation set.",
      "XGBoost and 2-layer LSTM classifiers predicting disruptions against NY Fed GSCPI labels.",
      "A FastAPI backend with prediction, risk, forecast and alert endpoints, deployed on Render.",
    ],
    stats: [
      { value: "~92,000", label: "news records processed" },
      { value: "1,220", label: "region-weeks" },
      { value: "0.55 / 0.85", label: "best LSTM F1 / recall" },
      { value: "0.58 → 0.61", label: "XGBoost AUC with text features" },
    ],
    note: "Research work in preparation for IEEE submission.",
    github: "",
    live: "",
    pipeline: ["GDELT", "GPT-4o-mini extraction", "Feature dataset", "XGBoost / LSTM", "FastAPI"],
  },
  {
    name: "EduAdapt",
    title: "Learning Platform with Admin Engine",
    year: "2026 · Ongoing",
    summary: "Admin backend and dashboard for a team-built learning platform.",
    tags: ["Backend", "Full-stack"],
    stack: ["Node.js", "Express.js", "Prisma", "PostgreSQL", "JWT", "Multer", "HTML/CSS/JS"],
    role: "Built the admin backend and dashboard as part of a team.",
    built: [
      "Admin backend with 29 REST endpoints covering role-based access control, teacher verification, audit logging, broadcasts, curriculum management and analytics (adoption, grade mastery, at-risk classes, teacher workload). Every endpoint tested in Thunder Client.",
      "JWT-protected admin login, CSV export of learning outcomes, and a weekly parent-digest job on Prisma + PostgreSQL.",
      "A 12-page admin dashboard for analytics, user and role management, reports and audit logs, built in HTML, CSS and JavaScript.",
      "A syllabus upload module (Multer) for text, PDF, PPT and video material, built on the existing Curriculum Book → Chapter → Node schema to avoid conflicts with teammates’ ingestion pipeline.",
    ],
    stats: [
      { value: "29", label: "REST endpoints" },
      { value: "12", label: "dashboard pages" },
      { value: "20+", label: "teammate commits integrated using Git worktrees, with no schema conflicts" },
    ],
    note: "",
    github: "",
    live: "",
    pipeline: [],
  },
  {
    name: "PaperGen",
    title: "AI-Based Question Paper Generator",
    year: "2026",
    summary: "Generates syllabus-based question papers tagged by topic, difficulty and Bloom’s Taxonomy level.",
    tags: ["GenAI", "Full-stack"],
    stack: ["React", "TypeScript", "Express.js", "Firebase (Firestore, Auth)", "Google Gemini API"],
    role: "Contributor; owned the Firestore data layer.",
    built: [
      "A 13-member NLP course project that generates question papers with Gemini, with model answers and PDF export.",
      "My contribution was the Firebase Firestore integration for storing generated papers and user data, including the data structure and retrieval logic.",
    ],
    stats: [
      { value: "13", label: "members on the course project" },
      { value: "3", label: "tagging dimensions: topic, difficulty and Bloom’s level" },
      { value: "PDF", label: "paper export" },
    ],
    note: "",
    github: "",
    live: "",
    pipeline: [],
  },
];

type Project = (typeof projects)[number];

function ProjectLinks({ project, onNavigate }: { project: Project; onNavigate?: () => void }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.github && (
        <Button asChild variant="outline" size="sm" className="rounded-none border-border/70 bg-transparent px-4 text-[10px] uppercase tracking-[0.2em] hover:border-cherry hover:bg-transparent hover:text-cherry">
          <a href={project.github} target="_blank" rel="noreferrer" onClick={onNavigate}>
            <Github /> Code
          </a>
        </Button>
      )}
      {project.live && (
        <Button asChild variant="outline" size="sm" className="rounded-none border-border/70 bg-transparent px-4 text-[10px] uppercase tracking-[0.2em] hover:border-cherry hover:bg-transparent hover:text-cherry">
          <a href={project.live} target="_blank" rel="noreferrer" onClick={onNavigate}>
            <ExternalLink /> Live
          </a>
        </Button>
      )}
    </div>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const visibleProjects = activeFilter === "All"
    ? projects
    : projects.filter((project) => project.tags.includes(activeFilter));

  useEffect(() => {
    if (!activeProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeProject]);

  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="mb-8 border-b border-border/60 pb-6">
        <p className="text-[10px] uppercase tracking-[0.4em] text-olive">05 — Selected work</p>
        <h2 className="editorial-h mt-3 text-5xl md:text-7xl">
          Things I’ve <span className="italic text-cherry">Built</span>
        </h2>
      </div>

      <div className="mb-10 flex flex-wrap gap-2" aria-label="Filter projects">
        {filters.map((filter) => (
          <Button
            key={filter}
            type="button"
            variant="outline"
            size="sm"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-none border-border/70 bg-transparent px-4 text-[10px] uppercase tracking-[0.2em] transition-colors hover:bg-transparent ${activeFilter === filter ? "border-cherry text-cherry" : "text-muted-foreground hover:text-foreground"}`}
          >
            {filter}
          </Button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.name}
            tabIndex={0}
            aria-label={`Open ${project.name} case study`}
            onClick={() => setActiveProject(project)}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveProject(project);
              }
            }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="group flex min-h-[330px] cursor-pointer flex-col border border-border/60 bg-card p-7 transition-colors duration-300 hover:border-cherry focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cherry"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-[10px] uppercase tracking-[0.4em] text-olive">{String(projects.indexOf(project) + 1).padStart(2, "0")}</p>
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{project.year}</span>
            </div>
            <h3 className="editorial-h mt-7 text-3xl leading-tight">{project.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
              {project.tags.map((tag) => (
                <span key={tag} className="text-[10px] uppercase tracking-[0.2em] text-olive">{tag}</span>
              ))}
            </div>
            <div className="mt-auto pt-7">
              <Button
                type="button"
                variant="link"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveProject(project);
                }}
                className="h-auto justify-start p-0 text-[11px] uppercase tracking-[0.18em] text-foreground hover:text-cherry"
              >
                Read case study <ArrowRight />
              </Button>
              <div className="mt-5 border-t border-border/60 pt-5" onClick={(event) => event.stopPropagation()}>
                <ProjectLinks project={project} />
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-3 backdrop-blur-sm sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setActiveProject(null);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto border border-border/70 bg-card p-6 shadow-2xl sm:p-10"
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                autoFocus
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
                className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
              >
                <X />
              </Button>

              <div className="border-b border-border/60 pb-7 pr-10">
                <p className="text-[10px] uppercase tracking-[0.4em] text-olive">
                  {String(projects.indexOf(activeProject) + 1).padStart(2, "0")} — Case study · {activeProject.year}
                </p>
                <h3 id="case-study-title" className="editorial-h mt-4 max-w-4xl text-4xl md:text-6xl">
                  {activeProject.name}
                </h3>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">{activeProject.title}</p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                  {activeProject.tags.map((tag) => (
                    <span key={tag} className="text-[10px] uppercase tracking-[0.2em] text-olive">{tag}</span>
                  ))}
                </div>
              </div>

              <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(250px,0.8fr)]">
                <div className="space-y-8">
                  <section>
                    <h4 className="editorial-h text-2xl">Overview</h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{activeProject.summary}</p>
                  </section>
                  <section>
                    <h4 className="editorial-h text-2xl">What I Built</h4>
                    <ul className="mt-4 space-y-3">
                      {activeProject.built.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-cherry" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {activeProject.pipeline.length > 0 && (
                      <div className="mt-6" aria-label="NewsShield data pipeline">
                        <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-olive">Pipeline</p>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
                          {activeProject.pipeline.map((step, index) => (
                            <div key={step} className="flex items-center gap-2">
                              <span className="border border-border/70 px-3 py-2 text-xs text-foreground">{step}</span>
                              {index < activeProject.pipeline.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-cherry" aria-hidden="true" />}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    {activeProject.note && (
                      <p className="mt-5 border-l border-olive pl-4 text-sm italic text-muted-foreground">{activeProject.note}</p>
                    )}
                  </section>
                  <section>
                    <h4 className="editorial-h text-2xl">My Role</h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{activeProject.role}</p>
                  </section>
                </div>

                <aside className="space-y-8 border-t border-border/60 pt-7 lg:border-l lg:border-t-0 lg:pt-0 lg:pl-8">
                  <section>
                    <h4 className="editorial-h text-2xl">Results</h4>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      {activeProject.stats.map((stat) => (
                        <div key={stat.label} className="min-h-[112px] border border-border/60 p-4">
                          <p className="editorial-h break-words text-2xl text-cherry">{stat.value}</p>
                          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                  <section>
                    <h4 className="editorial-h text-2xl">Tech Stack</h4>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeProject.stack.map((item) => (
                        <span key={item} className="border border-border/60 px-3 py-2 text-xs text-muted-foreground">{item}</span>
                      ))}
                    </div>
                  </section>
                  <section>
                    <h4 className="editorial-h text-2xl">Links</h4>
                    <div className="mt-4">
                      <ProjectLinks project={activeProject} />
                      {!activeProject.github && !activeProject.live && (
                        <p className="text-sm text-muted-foreground">No project links provided.</p>
                      )}
                    </div>
                  </section>
                </aside>
              </div>

              <div className="border-t border-border/60 pt-5">
                <Button type="button" variant="ghost" onClick={() => setActiveProject(null)} className="-ml-3 text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground">
                  <ArrowDownLeft /> Back to projects
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
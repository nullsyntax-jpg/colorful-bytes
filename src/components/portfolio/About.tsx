import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import portraitAsset from "@/assets/janhavi-about-portrait.jpg.asset.json";

const portraitImage: string = portraitAsset.url;
const resumeDocumentUrl = "https://docs.google.com/document/d/1YYt28gwyp4xbfclGIiiyDfpEXRw-E6F5v3dUAGAzHKg/edit?usp=sharing";
const beyondCode = ["Travel", "Anchoring", "Hackathons", "Riding", "Reading", "Fashion"];

function AboutBlock({
  number,
  title,
  className,
  children,
}: {
  number: string;
  title: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-olive">{number}</p>
      <h3 className="editorial-h mt-3 text-xl uppercase text-foreground">{title}</h3>
      <div className="mt-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </motion.article>
  );
}

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-24">
      <div className="border-t border-border/60 pt-12">
        <div className="grid grid-cols-1 gap-y-12 lg:auto-rows-min lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
          <header className="lg:col-start-1 lg:col-span-7 lg:row-start-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-olive">02 — ABOUT</p>
            <h2 className="editorial-h mt-4 text-5xl md:text-7xl">
              About <span className="italic text-cherry">Me</span>
            </h2>
          </header>

          <AboutBlock
            number="01"
            title="WHO I AM"
            className="lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:pt-12"
          >
            Final-year B.Tech student in Computer Engineering (AI &amp; Data Science) at Pillai
            College of Engineering, Navi Mumbai. I build machine learning, GenAI and backend
            systems.
          </AboutBlock>

          <AboutBlock
            number="02"
            title="MY JOURNEY"
            className="lg:col-start-4 lg:col-span-4 lg:row-start-2"
          >
            My journey began in 2023 with a B.Tech in Computer Science, where I explored technology
            while actively contributing to society through NSS activities, community drives, and
            event anchoring. Over the years, I developed my communication, leadership, and technical
            skills while discovering my passion for AI and Machine Learning.
          </AboutBlock>

          {portraitImage ? (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="aspect-[3/4] overflow-hidden rounded-sm border border-border/60 lg:col-start-4 lg:col-span-4 lg:row-start-3 lg:row-span-2"
            >
              <img src={portraitImage} alt="Janhavi Patil" className="h-full w-full object-cover" />
            </motion.div>
          ) : null}

          <AboutBlock
            number="03"
            title="MY APPROACH"
            className={
              portraitImage
                ? "lg:col-start-8 lg:col-span-5 lg:row-start-3"
                : "lg:col-start-6 lg:col-span-7 lg:row-start-3"
            }
          >
            I build systems end to end: data pipelines, models, APIs and the dashboards on top of
            them. I test every endpoint I ship and reuse existing schemas so teammates' work stays
            conflict-free.
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button
                asChild
                variant="outline"
                size="icon"
                className="h-12 w-12 rounded-full border-border/70 bg-transparent text-foreground hover:border-cherry hover:bg-transparent hover:text-cherry"
              >
                <a href="#projects" aria-label="View projects">
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              {resumeDocumentUrl ? (
                <Button asChild className="rounded-full px-6">
                  <a href={resumeDocumentUrl} target="_blank" rel="noopener noreferrer">
                    View Resume
                  </a>
                </Button>
              ) : null}
            </div>
            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 border-b border-olive pb-1 text-sm text-foreground transition-colors hover:text-olive"
            >
              Get in Touch <span aria-hidden="true">→</span>
            </a>
          </AboutBlock>

          <AboutBlock
            number="04"
            title="WHAT I DO"
            className="lg:col-start-1 lg:col-span-4 lg:row-start-4"
          >
            ML pipelines and LLM integration (PyTorch, XGBoost, OpenAI API), FastAPI and Node.js
            backends, and PostgreSQL / Firebase data layers. Looking for an ML / AI / Backend
            internship.
          </AboutBlock>
        </div>

        <div className="mt-20 border-t border-border/60 pt-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.3em] text-olive">
              BEYOND CODE
            </p>
            <div className="flex flex-wrap gap-2.5">
              {beyondCode.map((item) => (
                <span
                  key={item}
                  className="border border-border/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
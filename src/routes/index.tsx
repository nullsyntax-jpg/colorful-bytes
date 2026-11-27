import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Toaster } from "sonner";
import { Nav } from "@/components/portfolio/Nav";
import { Splash } from "@/components/portfolio/Splash";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { AcademicJourney } from "@/components/portfolio/AcademicJourney";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";
import { MoodBoard } from "@/components/portfolio/MoodBoard";
import { FilmRoll } from "@/components/portfolio/FilmRoll";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Janhavi Patil — Computer Science Student" },
      { name: "description", content: "Portfolio of Janhavi Patil, a third-year Computer Science student who likes solving problems and building things from scratch." },
      { property: "og:title", content: "Janhavi Patil — Computer Science Student" },
      { property: "og:description", content: "Portfolio of Janhavi Patil, a third-year Computer Science student who likes solving problems and building things from scratch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const [splashOpen, setSplashOpen] = useState(true);

  return (
    <>
      <Splash open={splashOpen} onEnter={() => setSplashOpen(false)} />
      <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
        {!splashOpen && <Nav />}
        <Hero />
        <About />
        <AcademicJourney />
        <Projects />
        <Skills />
        <MoodBoard />
        <FilmRoll />
        <Contact />
        <footer className="border-t border-border/60 py-10 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Designed &amp; built by Janhavi Patil
        </footer>
        <Toaster position="top-center" theme="dark" />
      </main>
    </>
  );
}

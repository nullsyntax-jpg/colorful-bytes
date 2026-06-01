import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { CustomCursor } from "@/components/CustomCursor";
import { FloatingBlobs } from "@/components/FloatingBlobs";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Achievements } from "@/components/portfolio/Achievements";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aarav — CS Engineer, Builder & Explorer" },
      { name: "description", content: "Personal portfolio of a third-year CS student building cool things, riding bikes, and hunting for the dream internship." },
      { property: "og:title", content: "Aarav — CS Engineer, Builder & Explorer" },
      { property: "og:description", content: "Personal portfolio of a third-year CS student building cool things, riding bikes, and hunting for the dream internship." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <FloatingBlobs />
      <CustomCursor />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
      <footer className="border-t-2 border-ink bg-ink py-8 text-center text-sm text-primary-foreground">
        Built with ☕ and way too many Stack Overflow tabs.
      </footer>
      <Toaster position="top-center" richColors />
    </main>
  );
}

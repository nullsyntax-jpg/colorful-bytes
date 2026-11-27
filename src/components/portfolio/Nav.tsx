import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#academic", label: "Academic" },
  { href: "#contact", label: "Contact" },
];

const resumeDocumentUrl =
  "https://docs.google.com/document/d/1YYt28gwyp4xbfclGIiiyDfpEXRw-E6F5v3dUAGAzHKg/edit?usp=sharing";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const navHeight = 72;
  const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
  window.scrollTo({ top, behavior: "smooth" });
}

export function Nav() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-border/40 bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
        <button
          onClick={() => scrollToId("home")}
          className="editorial-h text-xl cursor-pointer bg-transparent border-0 p-0"
        >
          Janhavi <span className="italic text-cherry">P.</span>
        </button>
        <div className="hidden items-center gap-4 md:flex lg:gap-6">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollToId(l.href.replace("#", ""))}
              className="bg-transparent border-0 p-0 text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground cursor-pointer lg:text-[11px] lg:tracking-[0.2em]"
            >
              {l.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Continue to About"
            onClick={() => scrollToId("about")}
            className="h-9 w-9 rounded-full border-olive/60 bg-transparent text-olive hover:border-cherry hover:bg-transparent hover:text-cherry"
          >
            <ArrowDown aria-hidden="true" />
          </Button>
          <Button
            asChild
            className="h-9 rounded-full bg-cherry px-3 text-[10px] uppercase tracking-[0.1em] text-primary-foreground hover:bg-cherry/90 sm:px-4"
          >
            <a href={resumeDocumentUrl} target="_blank" rel="noopener noreferrer">
              Download Resume
            </a>
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}

import { motion } from "motion/react";

const links = [
  { href: "#about", label: "About" },
  { href: "#academic", label: "Academic" },
  { href: "#coursework", label: "Coursework" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#hobbies", label: "Hobbies" },
  { href: "#travel", label: "Travel" },
  { href: "#contact", label: "Contact" },
];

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
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <button
          onClick={() => scrollToId("home")}
          className="editorial-h text-xl cursor-pointer bg-transparent border-0 p-0"
        >
          Janhavi <span className="italic text-cherry">P.</span>
        </button>
        <div className="hidden gap-8 md:flex">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollToId(l.href.replace("#", ""))}
              className="bg-transparent border-0 p-0 text-[11px] uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}

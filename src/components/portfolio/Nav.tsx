import { useEffect, useState } from "react";
import { motion } from "motion/react";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Wins" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 transition-all ${
        scrolled ? "scale-95" : ""
      }`}
    >
      <div className="flex items-center gap-1 rounded-full border-2 border-ink bg-card/90 px-2 py-2 shadow-[4px_4px_0_var(--ink)] backdrop-blur">
        <a href="#home" className="px-3 py-1 font-display text-lg font-bold">
          A<span className="text-grape">.</span>
        </a>
        <div className="hidden md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3 py-1.5 text-sm font-semibold text-foreground transition hover:bg-muted"
              data-cursor-hover
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="ml-1 rounded-full border-2 border-ink bg-ink px-4 py-1.5 text-sm font-semibold text-primary-foreground"
        >
          Hire me
        </a>
      </div>
    </motion.nav>
  );
}
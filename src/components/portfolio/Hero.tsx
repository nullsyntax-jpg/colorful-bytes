import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, MessageCircle, Camera } from "lucide-react";

const ROLES = ["CS Engineer", "Hackathon Survivor", "Biker & Explorer", "Future Intern"];

function useTypewriter(words: string[], speed = 80, pause = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i];
    if (!deleting && text === word) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setI((i + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section id="home" className="relative mx-auto max-w-6xl px-6 pt-28 pb-20 md:pt-36">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid items-center gap-10 md:grid-cols-[1.2fr_1fr]"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-sun px-4 py-1.5 text-sm font-semibold">
            <Sparkles className="h-4 w-4" /> Available for Summer '26 internships
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-7xl">
            Hey, I'm <span className="text-gradient">Aarav</span> <span className="inline-block animate-bounce">👋</span>
          </h1>
          <div className="mt-4 flex items-center text-2xl font-semibold text-foreground md:text-3xl">
            <span className="mr-2 text-muted-foreground">I'm a</span>
            <span className="font-display text-grape">{typed}</span>
            <span className="ml-1 inline-block h-7 w-[3px] animate-pulse bg-grape md:h-8" />
          </div>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Third-year CS student with an <strong className="text-foreground">8.3 CGPA</strong>, a love for
            building things, and a playlist that never ends. Currently hunting for my dream internship —
            let's build something cool.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-grape px-6 py-3 font-semibold text-primary-foreground shadow-[6px_6px_0_var(--ink)] transition hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[9px_9px_0_var(--ink)]"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-card px-6 py-3 font-semibold text-foreground shadow-[6px_6px_0_var(--ink)] transition hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[9px_9px_0_var(--ink)]"
            >
              <MessageCircle className="h-4 w-4" />
              Let's Connect
            </a>
          </div>
        </div>

        <motion.div
          initial={{ rotate: -6, scale: 0.9, opacity: 0 }}
          animate={{ rotate: -3, scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="relative mx-auto"
        >
          <div className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-br from-grape via-coral to-sun blur-2xl opacity-60" />
          <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-ink bg-card shadow-[10px_10px_0_var(--ink)] md:h-80 md:w-80">
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 border-4 border-dashed border-muted-foreground/40 text-muted-foreground">
              <Camera className="h-10 w-10" />
              <span className="text-sm font-medium">Add your photo here</span>
            </div>
          </div>
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -right-4 top-6 rounded-2xl border-2 border-ink bg-coral px-3 py-1.5 text-sm font-bold text-primary-foreground shadow-[4px_4px_0_var(--ink)]"
          >
            8.3 CGPA ✨
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -left-6 bottom-8 rounded-2xl border-2 border-ink bg-teal px-3 py-1.5 text-sm font-bold text-ink shadow-[4px_4px_0_var(--ink)]"
          >
            Code & Chai ☕
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
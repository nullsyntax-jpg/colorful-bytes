import { motion, useReducedMotion } from "motion/react";
import portraitAsset from "@/assets/janhavi-about-portrait.jpg.asset.json";

const portraitImage = portraitAsset.url;

const socialLinks = [
  { label: "GH", name: "GitHub", href: "https://github.com/janhaviiii-00" },
  { label: "IN", name: "LinkedIn", href: "https://linkedin.com/in/janhavi-patil" },
  { label: "MAIL", name: "Email", href: "mailto:janhavi200515@gmail.com" },
];

function SocialLinks({ horizontal = false }: { horizontal?: boolean }) {
  return (
    <div className={horizontal ? "flex items-center gap-6" : "flex flex-col items-start gap-5"}>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.name}
          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
          rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className="font-mono text-[10px] uppercase tracking-[0.24em] text-olive transition-colors duration-300 hover:text-foreground"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

function IdentityBadge({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="absolute bottom-5 left-3 z-20 flex h-20 w-20 items-center justify-center sm:bottom-7 sm:left-6 sm:h-24 sm:w-24 lg:bottom-8 lg:left-8 lg:h-28 lg:w-28"
      role="img"
      aria-label="Final-year B.Tech student in AI and Data Science, Navi Mumbai"
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        aria-hidden="true"
      >
        <defs>
          <path
            id="hero-badge-circle"
            d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <circle cx="60" cy="60" r="47" fill="none" className="stroke-border" />
        <text className="fill-olive font-mono text-[6px] uppercase tracking-[1px]">
          <textPath href="#hero-badge-circle" textLength="264" lengthAdjust="spacingAndGlyphs">
            FINAL-YEAR B.TECH • AI &amp; DATA SCIENCE • NAVI MUMBAI •
          </textPath>
        </text>
      </motion.svg>
      <span className="font-display text-lg tracking-[0.08em] text-foreground sm:text-xl">
        J<span className="italic text-cherry">P</span>
      </span>
    </motion.div>
  );
}

export function Hero() {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-svh max-w-7xl grid-cols-1 items-end gap-7 px-6 pb-8 pt-28 sm:gap-9 sm:pt-32 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 lg:pb-10"
    >
      <motion.div
        initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 order-1 lg:col-start-2 lg:row-start-1"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-olive">
          01 — Introduction
        </p>
        <p className="ml-auto mt-5 max-w-lg text-left text-[11px] uppercase leading-relaxed tracking-[0.12em] text-muted-foreground sm:text-xs lg:text-right">
          Final-year B.Tech student building ML and backend systems. Looking for an ML / AI / Backend internship.
        </p>
        <h1 className="editorial-h mt-7 text-left text-[4rem] uppercase leading-[0.82] sm:text-[4.5rem] lg:mt-8 lg:text-right lg:text-[9rem] xl:text-[10.5rem]">
          <span className="block whitespace-nowrap">JANHAVI</span>
          <span className="block whitespace-nowrap italic text-cherry">PATIL</span>
        </h1>
        <div className="mt-6 lg:hidden">
          <SocialLinks horizontal />
        </div>
      </motion.div>

      {portraitImage ? (
        <motion.figure
          initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 h-[min(58svh,520px)] min-h-[18rem] w-full overflow-hidden sm:h-[min(62svh,600px)] lg:col-start-1 lg:row-start-1 lg:ml-12 lg:h-[min(76svh,760px)] lg:min-h-[30rem]"
        >
          <img
            src={portraitImage}
            alt="Janhavi Patil"
            className="hero-portrait-mask absolute inset-0 h-full w-full object-cover object-[center_top]"
          />
          <IdentityBadge reducedMotion={reducedMotion} />
        </motion.figure>
      ) : null}

      <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 lg:block">
        <SocialLinks />
      </div>
    </section>
  );
}
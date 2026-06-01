import { useEffect, useState } from "react";
import { motion } from "motion/react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = e.target as HTMLElement;
      setHover(!!el.closest("a, button, [data-cursor-hover]"));
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
        animate={{ x: pos.x - 6, y: pos.y - 6, scale: hover ? 1.8 : 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.3 }}
      >
        <div className="h-3 w-3 rounded-full bg-ink" />
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
        animate={{ x: pos.x - 20, y: pos.y - 20, scale: hover ? 1.4 : 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      >
        <div className="h-10 w-10 rounded-full border-2 border-grape" />
      </motion.div>
    </>
  );
}
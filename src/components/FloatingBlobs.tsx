import { motion } from "motion/react";

const blobs = [
  { c: "var(--grape)", size: 380, x: "-10%", y: "5%", d: 18 },
  { c: "var(--coral)", size: 320, x: "70%", y: "15%", d: 22 },
  { c: "var(--teal)", size: 260, x: "20%", y: "60%", d: 16 },
  { c: "var(--sun)", size: 220, x: "80%", y: "70%", d: 20 },
];

export function FloatingBlobs() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid" />
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full opacity-40 blur-3xl"
          style={{ background: b.c, width: b.size, height: b.size, left: b.x, top: b.y }}
          animate={{ x: [0, 40, -30, 0], y: [0, -30, 40, 0] }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
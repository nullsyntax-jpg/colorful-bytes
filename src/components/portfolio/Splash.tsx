import { motion, AnimatePresence } from "motion/react";

export function Splash({ open, onEnter }: { open: boolean; onEnter: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.button
            onClick={onEnter}
            aria-label="Enter portfolio"
            className="group relative px-4 text-center"
            exit={{ scale: 6, opacity: 0, filter: "blur(20px)" }}
            transition={{ duration: 1.1, ease: [0.7, 0, 0.3, 1] }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="editorial-h text-foreground text-[clamp(3rem,12vw,11rem)]"
            >
              Janhavi <span className="italic text-cherry">Patil</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.6, duration: 1 }}
              className="mt-6 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
            >
              click to enter
            </motion.p>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
/* Cinematic intro curtain — counts in, then lifts to reveal the exhibition. */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Intro() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDone(true);
      return;
    }
    let c = 0;
    const id = setInterval(() => {
      c += Math.floor(Math.random() * 12) + 4;
      if (c >= 100) {
        c = 100;
        clearInterval(id);
        setTimeout(() => setDone(true), 500);
      }
      setCount(c);
    }, 130);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
          exit={{ y: "-100%" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="font-mono-plaque text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-6">
            Initializing exhibition
          </div>
          <div className="font-display text-7xl lg:text-9xl font-light text-foreground tabular-nums">
            {count}
            <span className="text-[--cyan]">%</span>
          </div>
          <div className="mt-8 w-48 h-px bg-white/10 overflow-hidden">
            <div className="h-full bg-[--cyan] shadow-[0_0_10px_var(--cyan)] transition-all duration-200" style={{ width: `${count}%` }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

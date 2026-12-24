import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const NAME = "JALAL CHATTHA".split("");

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((old) => Math.min(old + Math.floor(Math.random() * 10) + 4, 100));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const done = progress === 100;
  useEffect(() => {
    if (!done) return;
    const wait = setTimeout(onComplete, 400);
    return () => clearTimeout(wait);
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-8 bg-[var(--bg-color)]"
      exit={{ clipPath: "circle(0% at 50% 50%)", transition: { duration: 0.8, ease: "easeInOut" } }}
      style={{ clipPath: "circle(150% at 50% 50%)" }}
    >
      <div className="relative w-28 h-28 flex items-center justify-center">
        <motion.span
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
          className="absolute inset-0 rounded-full border-4 border-transparent border-t-[var(--accent-color)] border-b-[var(--accent-color)]"
        />
        <span className="text-2xl font-black text-[var(--text-color)]">{progress}%</span>
      </div>

      <div className="flex text-2xl md:text-4xl font-black tracking-[0.2em] text-[var(--text-color)]">
        {NAME.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 40, rotateX: 90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: i * 0.07, type: "spring" }}
            className="whitespace-pre"
          >
            {letter}
          </motion.span>
        ))}
      </div>

      <div className="w-64 h-1 rounded-full overflow-hidden bg-[var(--border-color)]">
        <div className="h-full bg-[var(--accent-color)] transition-all duration-200" style={{ width: `${progress}%` }} />
      </div>
    </motion.div>
  );
}

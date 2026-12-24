import { useContext } from "react";
import { flushSync } from "react-dom";
import { motion } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";
import { FaMagic } from "react-icons/fa";

export default function ThemeSwitcher() {
  const { activeTheme, nextTheme } = useContext(ThemeContext);

  // Naya theme button se gol daire ki tarah poori screen par phailta hai
  const changeTheme = (e) => {
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nextTheme();
      return;
    }
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => flushSync(nextTheme));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 900, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
      );
    });
  };

  return (
    <div className="fixed right-6 bottom-10 z-[999] flex flex-col items-end gap-2">
      <style>{`
        ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
      `}</style>

      <motion.div
        key={activeTheme}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md border border-white/10 capitalize tracking-wider font-semibold shadow-lg"
      >
        {activeTheme} Mode
      </motion.div>

      <motion.button
        onClick={changeTheme}
        whileHover={{ scale: 1.12, rotate: 20 }}
        whileTap={{ scale: 0.85, rotate: -40 }}
        className="relative w-14 h-14 bg-[var(--accent-color)] text-[var(--bg-color)] rounded-full flex items-center justify-center shadow-[0_0_20px_var(--accent-color)] cursor-pointer"
        title="Change Theme"
        aria-label="Change Theme"
      >
        <span className="absolute inset-0 rounded-full border-2 border-[var(--accent-color)] animate-ping opacity-40" />
        <FaMagic size={24} />
      </motion.button>
    </div>
  );
}

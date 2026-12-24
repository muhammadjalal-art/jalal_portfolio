import { useContext, useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";

const SHAPES = {
  monochrome: { icon: "✦", radius: "50%" },
  water: { icon: "💧", radius: "50%" },
  glass: { icon: "◆", radius: "4px" },
  bubble: { icon: "🫧", radius: "50%" },
  nature: { icon: "🍃", radius: "60% 4px 60% 4px" },
  desert: { icon: "☀", radius: "8px" },
};

export default function Cursor() {
  const { activeTheme } = useContext(ThemeContext);
  const shape = SHAPES[activeTheme] || SHAPES.monochrome;
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 28 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28 });
  const [hovering, setHovering] = useState(false);
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e) => setHovering(Boolean(e.target.closest("a, button, input, textarea")));
    const down = (e) => setBursts((old) => [...old.slice(-4), { id: e.timeStamp, x: e.clientX, y: e.clientY }]);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", down);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", down);
    };
  }, [x, y]);

  return (
    <div className="hidden md:block pointer-events-none">
      {/* Peeche peeche aane wala ring */}
      <motion.div style={{ x: ringX, y: ringY }} className="fixed top-0 left-0 z-[9999] pointer-events-none">
        <motion.div
          animate={{ scale: hovering ? 1.8 : 1, rotate: hovering ? 90 : 0, borderRadius: shape.radius }}
          className="w-9 h-9 -ml-[18px] -mt-[18px] border-2 border-[var(--accent-color)] shadow-[0_0_14px_var(--accent-color)]"
        />
      </motion.div>

      {/* Mouse ke bilkul upar theme ka icon */}
      <motion.div style={{ x, y }} className="fixed top-0 left-0 z-[9999] pointer-events-none">
        <span className="block -translate-x-1/2 -translate-y-1/2 text-xs text-[var(--accent-color)]">
          {shape.icon}
        </span>
      </motion.div>

      {/* Click par phailta hua daira */}
      {bursts.map((b) => (
        <motion.span
          key={b.id}
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{ duration: 0.5 }}
          onAnimationComplete={() => setBursts((old) => old.filter((o) => o.id !== b.id))}
          style={{ left: b.x - 20, top: b.y - 20 }}
          className="fixed z-[9998] w-10 h-10 rounded-full border-2 border-[var(--accent-color)]"
        />
      ))}
    </div>
  );
}

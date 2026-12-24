import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";

// Card mouse ke saath jhukta hai aur us par roshni chalti hai
export default function TiltCard({ children, className = "", max = 10 }) {
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 18 });
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.28), transparent 55%)`;

  const move = (e) => {
    if (e.pointerType !== "mouse") return; // phone par jhukao band
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width;
    const py = (e.clientY - box.top) / box.height;
    rotateX.set((0.5 - py) * max);
    rotateY.set((px - 0.5) * max);
    glowX.set(px * 100);
    glowY.set(py * 100);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      onPointerMove={move}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      whileTap={{ scale: 0.96 }}
      className={`relative group ${className}`}
    >
      {children}
      <motion.div
        style={{ background: glow }}
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity rounded-[inherit]"
      />
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 500);
          return 100;
        }
        return oldProgress + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      // Deep Black background for loader
      className="fixed inset-0 bg-[#f4f4f5] dark:bg-[#09090b] z-[10000] flex flex-col items-center justify-center transition-colors duration-300"
      exit={{
        opacity: 0,
        y: -100,
        transition: { duration: 0.8, ease: "easeInOut" },
      }}
    >
      <div className="w-64 h-1 bg-gray-300 dark:bg-gray-800 rounded-full overflow-hidden mb-4 transition-colors duration-300">
        <motion.div
          // Progress bar connected to the dynamic accent color
          className="h-full bg-accent"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.2 }}
        />
      </div>
      <div className="text-gray-600 dark:text-gray-400 font-display text-sm tracking-widest uppercase transition-colors duration-300">
        Initializing {Math.min(progress, 100)}%
      </div>
    </motion.div>
  );
}

import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { motion } from "framer-motion";

export default function GradientBlobs() {
  const { activeTheme } = useContext(ThemeContext);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkTheme = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    checkTheme();
    const observer = new MutationObserver(() => checkTheme());
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  // 1. MONOCHROME
  if (activeTheme === "monochrome") {
    return (
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[var(--bg-color)] transition-colors duration-500">
        <div
          className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] ${isDark ? "from-gray-700/20" : "from-amber-100/50"} via-transparent to-transparent`}
        ></div>
      </div>
    );
  }

  // 2. WATER
  if (activeTheme === "water") {
    return (
      <div
        className={`fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#020617]" : "bg-[#f0f9ff]"}`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-b ${isDark ? "from-[#010a17] to-[#020617]" : "from-[#38bdf8] to-[#bae6fd]"} opacity-50`}
        ></div>
      </div>
    );
  }

  // 3. GLASS
  if (activeTheme === "glass") {
    return (
      <div
        className={`fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#020617]" : "bg-[#f8fafc]"}`}
      >
        {!isDark && (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-pink-300/30 rounded-full filter blur-[100px] animate-blob"></div>
            <div
              className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-blue-300/30 rounded-full filter blur-[120px] animate-blob"
              style={{ animationDelay: "2s" }}
            ></div>
          </>
        )}
        {isDark && (
          <>
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full filter blur-[120px] animate-blob"></div>
            <div
              className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full filter blur-[150px] animate-blob"
              style={{ animationDelay: "2s" }}
            ></div>
          </>
        )}
      </div>
    );
  }

  // 4. BUBBLE
  if (activeTheme === "bubble") {
    return (
      <div
        className={`fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-500 ${isDark ? "bg-gradient-to-br from-[#4c0519] to-[#1a020a]" : "bg-gradient-to-br from-[#fdf2f8] to-[#fbcfe8]"}`}
      ></div>
    );
  }

  // 5. NATURE
  if (activeTheme === "nature") {
    return (
      <div
        className={`fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#022c22]" : "bg-[#f0fdf4]"}`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-b ${isDark ? "from-[#011a14] to-[#022c22]" : "from-[#dcfce7] to-[#f0fdf4]"} opacity-50`}
        ></div>
      </div>
    );
  }

  // 6. DESERT
  if (activeTheme === "desert") {
    return (
      <div
        className={`fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-500 ${isDark ? "bg-[#2a1205]" : "bg-[#fffbeb]"}`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-b ${isDark ? "from-[#1c0d02] to-[#2a1205]" : "from-[#fef3c7] to-[#fffbeb]"} opacity-50`}
        ></div>
      </div>
    );
  }

  return null;
}

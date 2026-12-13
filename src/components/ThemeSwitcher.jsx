import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { FaMagic } from "react-icons/fa";

export default function ThemeSwitcher() {
  const { activeTheme, nextTheme } = useContext(ThemeContext);

  return (
    <div className="fixed right-6 bottom-10 z-[999] flex flex-col items-center gap-2">
      {/* Theme name teller  */}
      <div className="bg-black/50 text-white text-xs px-3 py-1 rounded-full backdrop-blur-md border border-white/10 capitalize tracking-wider font-semibold">
        {activeTheme} Mode
      </div>

      {/* 100% Static Button (No motion, no hover animation) */}
      <button
        onClick={nextTheme}
        className="w-14 h-14 bg-[var(--accent-color)] text-[var(--bg-color)] rounded-full flex items-center justify-center shadow-lg transition-colors duration-300 cursor-pointer"
        title="Change Theme"
      >
        <FaMagic size={24} />
      </button>
    </div>
  );
}

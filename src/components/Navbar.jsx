import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";
import { ThemeContext } from "../context/ThemeContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

// Har theme ka apna style: rang, shakal, icon
const STYLES = {
  monochrome: { rgb: "161,161,170", icon: "✦", radius: "18px", pill: "999px" },
  water: { rgb: "14,165,233", icon: "💧", radius: "28px 28px 14px 14px", pill: "999px" },
  glass: { rgb: "147,197,253", icon: "◆", radius: "6px", pill: "3px" },
  bubble: { rgb: "236,72,153", icon: "🫧", radius: "999px", pill: "999px" },
  nature: { rgb: "34,197,94", icon: "🍃", radius: "28px 6px 28px 6px", pill: "16px 4px 16px 4px" },
  desert: { rgb: "245,158,11", icon: "☀", radius: "14px", pill: "10px 10px 2px 2px" },
};

// Navbar ke andar theme wali sajawat
function Decoration({ theme, rgb }) {
  if (theme === "water" || theme === "desert") {
    const water = theme === "water";
    const path = water
      ? "M0 12 Q 25 2 50 12 T 100 12 T 150 12 T 200 12 V 24 H 0 Z"
      : "M0 18 C 40 2 70 8 100 18 C 135 6 170 4 200 18 V 24 H 0 Z";
    return (
      <div className="absolute inset-x-0 bottom-0 h-5 overflow-hidden">
        <div className={`flex w-[200%] h-full ${water ? "nav-wave" : ""}`}>
          {[0, 1].map((i) => (
            <svg key={i} viewBox="0 0 200 24" preserveAspectRatio="none" className="w-1/2 h-full">
              <path d={path} fill={`rgba(${rgb},0.28)`} />
            </svg>
          ))}
        </div>
      </div>
    );
  }
  if (theme === "glass") {
    return <div className="nav-shine absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent" />;
  }
  // Taare, bubbles ya patte
  return [8, 22, 37, 55, 71, 86].map((left, i) => (
    <span
      key={left}
      className={`absolute ${theme === "monochrome" ? "nav-twinkle" : "nav-float"}`}
      style={{ left: `${left}%`, top: `${(i % 3) * 30 + 8}%`, animationDelay: `${i * 0.6}s` }}
    >
      {theme === "monochrome" && <i className="block w-1 h-1 rounded-full bg-[var(--text-color)]" />}
      {theme === "bubble" && (
        <i
          className="block w-3 h-3 rounded-full border border-white/50"
          style={{ background: `radial-gradient(circle at 30% 30%, #fff, rgba(${rgb},0.4) 70%)` }}
        />
      )}
      {theme === "nature" && <span className="text-[10px]">🍃</span>}
    </span>
  ));
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { activeTheme } = useContext(ThemeContext);
  const { pathname } = useLocation();
  const style = STYLES[activeTheme] || STYLES.monochrome;
  const { rgb } = style;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);
  const solid = scrolled || isOpen;

  const barStyle = {
    borderRadius: style.radius,
    border: `1px solid rgba(${rgb},${solid ? 0.6 : 0.35})`,
    background: `linear-gradient(135deg, rgba(${rgb},0.16), rgba(${rgb},0.04))`,
    boxShadow: solid
      ? `0 10px 35px rgba(${rgb},0.3), inset 0 1px 0 rgba(255,255,255,0.3)`
      : "inset 0 1px 0 rgba(255,255,255,0.2)",
  };

  const linkItem = (link, mobile) => {
    const active = pathname === link.path;
    return (
      <li key={link.name} className={mobile ? "w-full" : ""}>
        <Link
          to={link.path}
          onClick={closeMenu}
          className={`relative block text-center px-4 py-2 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:opacity-100 text-[var(--text-color)] ${active ? "opacity-100" : "opacity-70"}`}
        >
          {active && (
            <motion.span
              layoutId={mobile ? "nav-pill-mobile" : "nav-pill"}
              className="absolute inset-0"
              style={{
                borderRadius: style.pill,
                background: `rgba(${rgb},0.28)`,
                border: `1px solid rgba(${rgb},0.7)`,
                boxShadow: `0 0 18px rgba(${rgb},0.45)`,
              }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
            />
          )}
          <span className="relative">{link.name}</span>
        </Link>
      </li>
    );
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 2 }}
      className={`fixed top-0 w-full z-50 px-3 md:px-6 transition-all duration-300 ${solid ? "pt-2" : "pt-4"}`}
    >
      <style>{`
        @keyframes navWave { to { transform: translateX(-50%); } }
        @keyframes navShine { 0% { left: -20%; } 60%, 100% { left: 120%; } }
        @keyframes navFloat { 50% { transform: translateY(-8px) rotate(25deg); } }
        @keyframes navTwinkle { 50% { opacity: 0.1; } }
        .nav-wave { animation: navWave 6s linear infinite; }
        .nav-shine { animation: navShine 4s ease-in-out infinite; transform: skewX(-20deg); }
        .nav-float { animation: navFloat 4s ease-in-out infinite; }
        .nav-twinkle { animation: navTwinkle 2.5s ease-in-out infinite; }
      `}</style>

      <div className="max-w-7xl mx-auto relative">
        {/* Background alag layer mein, taake sajawat bahar na nikle */}
        <div
          className={`absolute inset-0 overflow-hidden pointer-events-none transition-all duration-500 ${solid ? "bg-[var(--bg-color)]/85 backdrop-blur-xl" : "backdrop-blur-md"}`}
          style={barStyle}
        >
          <Decoration theme={activeTheme} rgb={rgb} />
        </div>

        <div className="relative flex justify-between items-center px-5 py-3">
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2 text-2xl font-serif font-bold tracking-wider text-[var(--text-color)]"
          >
            <motion.span
              key={activeTheme}
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              className="text-lg"
              style={{ color: `rgb(${rgb})` }}
            >
              {style.icon}
            </motion.span>
            <span>
              MJ.<span className="text-[var(--accent-color)]">Dev</span>
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => linkItem(link, false))}
          </ul>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Link to="/contact" className="theme-btn px-6 py-2 font-bold tracking-widest uppercase text-xs">
              Hire Me
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Menu"
              className="text-2xl text-[var(--text-color)]"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-full left-0 w-full mt-2 overflow-hidden bg-[var(--bg-color)] shadow-xl"
              style={{ border: `1px solid rgba(${rgb},0.5)`, borderRadius: "18px" }}
            >
              <ul className="flex flex-col items-center p-4 gap-2">
                {navLinks.map((link) => linkItem(link, true))}
                <li className="w-full text-center mt-2">
                  <Link to="/contact" onClick={closeMenu} className="theme-btn inline-block px-8 py-3 w-[80%] text-xs font-bold uppercase tracking-widest">
                    Hire Me
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}

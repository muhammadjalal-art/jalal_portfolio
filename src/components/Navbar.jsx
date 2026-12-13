import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];
  const closeMenu = () => setIsOpen(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 2 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-[var(--bg-color)]/90 backdrop-blur-md shadow-md border-b border-[var(--border-color)] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-serif font-bold text-[var(--text-color)] cursor-pointer tracking-wider z-50 relative"
        >
          MJ.
          <span className="text-[var(--accent-color)] transition-colors duration-500">
            Dev
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <li key={link.name}>
              {/* Yahan 'theme-nav-link' class lagayi hai */}
              <Link
                to={link.path}
                className="theme-nav-link text-[var(--text-color)] opacity-80 hover:opacity-100"
              >
                {link.name}
              </Link>
            </li>
          ))}
          <div className="ml-4 flex items-center gap-4">
            <ThemeToggle />
            <Link
              to="/contact"
              className="theme-btn px-6 py-2 font-bold tracking-widest uppercase text-xs transition-all duration-300"
            >
              Hire Me
            </Link>
          </div>
        </ul>

        <div className="md:hidden flex items-center gap-4 z-50 relative">
          <ThemeToggle />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-2xl text-[var(--text-color)] focus:outline-none"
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
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[var(--bg-color)] border-t border-[var(--border-color)] absolute top-full left-0 w-full overflow-hidden shadow-xl"
          >
            <ul className="flex flex-col items-center py-6 gap-4">
              {navLinks.map((link) => (
                <li key={link.name} className="w-full text-center">
                  {/* Mobile menu ke liye bhi class lagayi hai */}
                  <Link
                    to={link.path}
                    onClick={closeMenu}
                    className="theme-nav-link text-[var(--text-color)] text-lg font-medium inline-block w-full"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <Link
                to="/contact"
                onClick={closeMenu}
                className="theme-btn px-8 py-3 w-[80%] text-center text-xs font-bold uppercase tracking-widest mt-2"
              >
                Hire Me
              </Link>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

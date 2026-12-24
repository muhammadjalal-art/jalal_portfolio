import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaTwitter, FaArrowUp } from "react-icons/fa";

const socials = [
  { Icon: FaGithub, label: "GitHub", href: "https://github.com/muhammadjalal-art" },
  { Icon: FaLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-jalal-chattha/" },
  { Icon: FaTwitter, label: "X", href: "https://x.com/muhamad_jalal_" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 py-8 bg-[var(--bg-color)] border-t border-[var(--border-color)] text-[var(--text-color)]">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <Link to="/" className="text-2xl font-black">MJ.<span className="text-[var(--accent-color)]">Dev</span></Link>
          <p className="opacity-50 text-sm">© {new Date().getFullYear()} Jalal Chattha. All rights reserved.</p>
        </div>
        <div className="flex gap-4 md:mr-40">
          {socials.map(({ Icon, label, href }) => (
            <motion.a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" whileHover={{ y: -8, rotate: 360 }} className="theme-btn w-10 h-10 flex items-center justify-center">
              <Icon />
            </motion.a>
          ))}
          <motion.button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} whileHover={{ y: -8 }} className="theme-btn w-10 h-10 flex items-center justify-center">
            <FaArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

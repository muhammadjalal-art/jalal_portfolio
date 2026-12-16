import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-color)] border-t border-[var(--border-color)] py-8 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <a
            href="#home"
            className="text-2xl font-black text-[var(--text-color)] tracking-wider block mb-2"
          >
            MJ.
            <span className="text-[var(--accent-color)] transition-colors duration-500">
              Dev
            </span>
          </a>
          <p className="text-[var(--text-color)] opacity-50 text-sm">
            © {new Date().getFullYear()} Jalal Chattha. All rights reserved.
          </p>
        </div>
        <div className="flex gap-4">
          <a
            href="https://github.com/muhammadjalal-art"
            target="_blank"
            className="theme-btn w-10 h-10 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--text-color)] opacity-60 hover:opacity-100 hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-all duration-500"
          >
            <FaGithub size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-jalal-chattha/"
            target="_blank"
            className="theme-btn w-10 h-10 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--text-color)] opacity-60 hover:opacity-100 hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-all duration-500"
          >
            <FaLinkedin size={18} />
          </a>
          <a
            href="https://x.com/muhamad_jalal_"
            className="theme-btn w-10 h-10 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--text-color)] opacity-60 hover:opacity-100 hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-all duration-500"
          >
            <FaTwitter size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

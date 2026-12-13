import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function CTA() {
  return (
    <section
      className="relative py-28 bg-fixed bg-cover bg-center transition-colors duration-300"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      <div className="absolute inset-0 bg-[#09090b]/90 mix-blend-multiply"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="theme-card backdrop-blur-md p-10 md:p-14 border border-[var(--border-color)] rounded-2xl bg-black/40 shadow-[0_0_50px_rgba(255,255,255,0.05)]"
        >
          <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-4 block transition-colors duration-500">
            Let's Work Together
          </span>

          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Have a project in mind?
          </h2>

          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            I'm currently available for freelance work and open to new
            opportunities. Let's build something amazing and take your business
            to the next level.
          </p>

          <Link
            to="/contact"
            className="theme-btn inline-flex items-center gap-3 px-8 py-4 bg-[var(--accent-color)] text-[var(--bg-color)] font-bold tracking-widest uppercase text-sm hover:bg-white hover:text-black transition-all duration-500 transform hover:-translate-y-1 shadow-[0_0_20px_var(--accent-color)] hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]"
          >
            Start a Project <FaArrowRight />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

import { motion, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function CTA() {
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 12 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 12 });

  // Button mouse ki taraf khinchta hai (magnet)
  const pull = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.35);
    y.set((e.clientY - box.top - box.height / 2) * 0.6);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      className="relative py-28 bg-fixed bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-[#09090b]/85" />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative max-w-3xl mx-auto px-6 text-center text-white"
      >
        <h2 className="text-4xl md:text-6xl font-black mb-6">Have a project in mind?</h2>
        <p className="text-gray-300 text-lg mb-10">
          I'm open to new opportunities. Let's build something together.
        </p>
        <div onPointerMove={pull} onPointerLeave={release} className="inline-block p-8">
          <motion.div style={{ x, y }}>
            <Link to="/contact" className="theme-btn inline-flex items-center gap-3 px-10 py-5 font-bold uppercase tracking-widest text-sm shadow-[0_0_30px_var(--accent-color)]">
              Start a Project <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

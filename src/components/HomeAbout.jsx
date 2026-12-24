import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import TiltCard from "./TiltCard";

const tags = ["⚛️ React", "🎨 Tailwind", "📚 Learning MERN", "📍 Lahore"];

export default function HomeAbout() {
  return (
    <section className="py-24 relative overflow-hidden text-[var(--text-color)]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, rotate: -12, scale: 0.8 }}
          whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring" }}
          className="flex justify-center"
        >
          <TiltCard max={20} className="w-full max-w-[350px] aspect-square">
            <div className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-[var(--accent-color)]" />
            <img
              src="/jalal.jpeg"
              alt="Jalal Chattha"
              className="theme-card relative w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0"
            />
          </TiltCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            A little bit <span className="text-[var(--accent-color)]">about myself</span>.
          </h2>
          <p className="opacity-70 leading-relaxed mb-6 md:text-lg">
            I'm Jalal Chattha, a frontend developer and ADP Computer Science student based in Lahore,
            Pakistan. I love turning ideas into interfaces people enjoy using.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            {tags.map((tag) => (
              <motion.span
                key={tag}
                drag
                dragSnapToOrigin
                whileHover={{ scale: 1.1, rotate: 4 }}
                whileDrag={{ scale: 1.25 }}
                className="cursor-grab px-4 py-2 text-sm font-semibold rounded-full border border-[var(--accent-color)] bg-[var(--card-color)]"
              >
                {tag}
              </motion.span>
            ))}
          </div>
          <Link to="/about" className="theme-btn inline-flex items-center gap-3 px-8 py-4 font-bold uppercase tracking-widest text-sm group">
            Read More <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

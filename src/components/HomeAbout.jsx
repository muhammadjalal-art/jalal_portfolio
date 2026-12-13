import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function HomeAbout() {
  return (
    <section className="py-24 relative overflow-hidden bg-transparent text-[var(--text-color)] transition-colors duration-300">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[var(--accent-color)] rounded-full filter blur-[150px] opacity-10 dark:opacity-5 -z-10 transition-colors duration-500"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[350px] aspect-square z-10">
              <img
                src="jalal.jpeg"
                alt="Jalal Chattha"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500 theme-card"
              />
              <div className="absolute inset-0 border-2 border-[var(--accent-color)] translate-x-4 translate-y-4 -z-10 transition-all duration-500"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-black mb-6 leading-snug text-[var(--text-color)]">
              A little bit{" "}
              <span className="text-[var(--accent-color)] transition-colors duration-500">
                about myself
              </span>
              .
            </h2>

            <p className="text-[var(--text-color)] opacity-70 leading-relaxed mb-6 text-base md:text-lg">
              I'm Jalal Chattha, a passionate Frontend Developer based in
              Lahore, Pakistan. I love turning complex problems into simple,
              beautiful, and intuitive designs.
            </p>
            <p className="text-[var(--text-color)] opacity-70 leading-relaxed mb-8 text-base md:text-lg">
              When I'm not coding, you'll find me exploring new web
              technologies, learning Full Stack development, or sharing my
              knowledge with others.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 px-8 py-4 theme-btn border-2 border-[var(--accent-color)] text-[var(--accent-color)] font-bold tracking-widest uppercase text-sm hover:bg-[var(--accent-color)] hover:text-[var(--bg-color)] transition-all duration-500 group"
            >
              Read More{" "}
              <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { FaDownload, FaCode, FaLaptopCode, FaRocket } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden bg-transparent text-[var(--text-color)] transition-colors duration-300"
    >
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[var(--accent-color)] rounded-full filter blur-[150px] opacity-10 dark:opacity-5 -z-10 transition-colors duration-500"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text-color)]">
            My Journey &{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)] transition-all duration-500">
              Skills
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[400px] aspect-square z-10">
              <img
                src="jalal.jpeg"
                alt="Jalal Chattha"
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 border-2 border-[var(--accent-color)] translate-x-4 translate-y-4 -z-10 transition-all duration-500"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-snug text-[var(--text-color)]">
              I am a passionate{" "}
              <span className="text-[var(--accent-color)] transition-colors duration-500">
                Full Stack Developer
              </span>{" "}
              building modern web applications.
            </h3>

            <p className="text-[var(--text-color)] opacity-70 leading-relaxed mb-6 text-base md:text-lg">
              Hello! I'm Jalal Chattha. My journey in web development started
              with a curiosity for how things work on the internet, which
              eventually turned into a passion for creating full-stack
              applications.
            </p>
            <p className="text-[var(--text-color)] opacity-70 leading-relaxed mb-10 text-base md:text-lg">
              I love bridging the gap between design and functionality. Whether
              it's crafting a sleek frontend with React & Tailwind, or
              architecting a robust backend with Node.js & MongoDB, I ensure
              every line of code serves a purpose.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="theme-card border border-[var(--border-color)] bg-[var(--card-color)] p-4 hover:border-[var(--accent-color)] transition-all duration-500">
                <FaCode className="text-[var(--accent-color)] text-2xl mb-2 transition-colors duration-500" />
                <h4 className="text-2xl font-bold text-[var(--text-color)]">
                  15+
                </h4>
                <p className="text-[var(--text-color)] opacity-50 text-xs uppercase tracking-wider">
                  Projects
                </p>
              </div>
              <div className="theme-card border border-[var(--border-color)] bg-[var(--card-color)] p-4 hover:border-[var(--accent-color)] transition-all duration-500">
                <FaLaptopCode className="text-[var(--accent-color)] text-2xl mb-2 transition-colors duration-500" />
                <h4 className="text-2xl font-bold text-[var(--text-color)]">
                  MERN
                </h4>
                <p className="text-[var(--text-color)] opacity-50 text-xs uppercase tracking-wider">
                  Stack
                </p>
              </div>
              <div className="theme-card border border-[var(--border-color)] bg-[var(--card-color)] p-4 hover:border-[var(--accent-color)] transition-all duration-500">
                <FaRocket className="text-[var(--accent-color)] text-2xl mb-2 transition-colors duration-500" />
                <h4 className="text-2xl font-bold text-[var(--text-color)]">
                  100%
                </h4>
                <p className="text-[var(--text-color)] opacity-50 text-xs uppercase tracking-wider">
                  Dedication
                </p>
              </div>
            </div>

            <a
              href="/Jalal_Chattha_CV.pdf"
              download="Jalal_Chattha_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 w-fit border-2 border-accent text-accent font-bold tracking-widest uppercase text-sm hover:bg-accent hover:text-white dark:hover:text-[#0a192f] transition-all duration-500"
            >
              <FaDownload /> Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

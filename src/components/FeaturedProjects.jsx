import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import TiltCard from "./TiltCard";
import { projects } from "./projectsData";

export default function FeaturedProjects() {
  return (
    <section className="py-24 text-[var(--text-color)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <h2 className="text-4xl md:text-5xl font-black">
            Featured{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)]">Work</span>
          </h2>
          <Link to="/projects" className="flex items-center gap-2 text-[var(--accent-color)] font-bold hover:gap-4 transition-all">
            View All Projects <FaArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: index * 0.15 }}
            >
              <TiltCard max={16}>
                <Link to="/projects" className="theme-card block relative h-80 overflow-hidden border border-[var(--border-color)]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-6">
                    <span className="text-[var(--accent-color)] text-sm font-bold">{project.category}</span>
                    <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

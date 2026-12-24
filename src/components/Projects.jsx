import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import TiltCard from "./TiltCard";
import { projects } from "./projectsData";

const button =
  "theme-btn inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider";

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden text-[var(--text-color)]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-16">
          Featured{" "}
          <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)]">Projects</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 80, rotate: index % 2 ? 4 : -4 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: index * 0.1 }}
            >
              <TiltCard className="h-full">
                <article className="theme-card h-full border border-[var(--border-color)] bg-[var(--card-color)] overflow-hidden hover:border-[var(--accent-color)] hover:shadow-[0_0_30px_var(--accent-color)]">
                  <div className="h-52 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[var(--accent-color)] text-xs font-bold uppercase tracking-widest mb-2">
                      {project.category}
                    </p>
                    <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                    <p className="text-sm opacity-70 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.map((t) => (
                        <span key={t} className="px-3 py-1 text-xs border border-[var(--border-color)] rounded-md">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className={button}>
                          <FaExternalLinkAlt /> Live
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className={button}>
                          <FaGithub /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

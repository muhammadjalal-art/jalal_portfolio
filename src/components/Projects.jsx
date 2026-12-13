import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Developer Portfolio",
      category: "React & Tailwind",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1000&auto=format&fit=crop",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      live: "#",
      github: "#",
    },
    {
      id: 2,
      title: "Weather Application",
      category: "API Integration",
      image:
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1000&auto=format&fit=crop",
      tech: ["React", "OpenWeatherAPI", "CSS"],
      live: "#",
      github: "#",
    },
    {
      id: 3,
      title: "E-Commerce UI",
      category: "Frontend Design",
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
      tech: ["React", "Redux", "Tailwind"],
      live: "#",
      github: "#",
    },
    {
      id: 4,
      title: "Task Manager App",
      category: "React Hooks",
      image:
        "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
      tech: ["React", "LocalStorage", "CSS"],
      live: "#",
      github: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden bg-transparent text-[var(--text-color)] transition-colors duration-300"
    >
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[var(--accent-color)] rounded-full filter blur-[150px] opacity-10 dark:opacity-5 -z-10 transition-colors duration-500"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
            Recent Work
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text-color)]">
            Featured{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)] transition-all duration-500">
              Projects
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="theme-card group relative border border-[var(--border-color)] bg-[var(--card-color)] overflow-hidden transition-all duration-500 hover:border-[var(--accent-color)]"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110 group-hover:opacity-40"
                />
                <div className="absolute inset-0 flex items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 bg-[var(--accent-color)] text-[var(--bg-color)] rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  >
                    <FaExternalLinkAlt />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-12 h-12 bg-[var(--bg-color)] border border-[var(--accent-color)] text-[var(--accent-color)] rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300"
                  >
                    <FaGithub size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6 relative">
                <div className="absolute top-0 left-0 w-0 h-1 bg-[var(--accent-color)] group-hover:w-full transition-all duration-500"></div>
                <p className="text-[var(--accent-color)] text-xs font-bold tracking-widest uppercase mb-2 transition-colors duration-500">
                  {project.category}
                </p>
                <h3 className="text-2xl font-bold mb-4 text-[var(--text-color)] group-hover:text-[var(--accent-color)] transition-colors duration-500">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium text-[var(--text-color)] opacity-70 border border-[var(--border-color)] bg-[var(--bg-color)] rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

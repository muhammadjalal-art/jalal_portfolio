import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

export default function FeaturedProjects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "React & Node",
      image:
        "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Task Manager App",
      category: "React & Tailwind",
      image:
        "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Weather Dashboard",
      category: "API Integration",
      image:
        "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  return (
    <section className="py-24 bg-transparent text-[var(--text-color)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
              Portfolio
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-[var(--text-color)]">
              Featured{" "}
              <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)] transition-all duration-500">
                Work
              </span>
            </h2>
          </motion.div>
          <Link
            to="/projects"
            className="mt-4 md:mt-0 flex items-center gap-2 text-[var(--accent-color)] font-bold hover:gap-4 transition-all duration-500"
          >
            View All Projects <FaArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="theme-card group relative overflow-hidden h-80 border border-[var(--border-color)] cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent flex flex-col justify-end p-6">
                <span className="text-[var(--accent-color)] text-sm font-bold mb-1 transition-colors duration-500">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white group-hover:text-[var(--accent-color)] transition-colors duration-500">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

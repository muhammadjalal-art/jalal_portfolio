import { motion } from "framer-motion";
import { FaGraduationCap, FaBriefcase } from "react-icons/fa";

export default function Experience() {
  const timeline = [
    {
      id: 1,
      type: "education",
      title: "AD in Computer Science",
      institution: "University of Punjab",
      date: "2024 - Present",
      description:
        "Specializing in software engineering, web technologies, and database management. Maintaining a strong CGPA.",
    },
    {
      id: 2,
      type: "work",
      title: "Freelance Junior FS Developer",
      institution: "Self-Employed",
      date: "2024 - Present",
      description:
        "Building responsive and modern web applications for clients using React, Tailwind CSS, and JavaScript.",
    },
    {
      id: 3,
      type: "education",
      title: "Intermediate in ICS",
      institution: "Punjab College",
      date: "2022 - 2024",
      description:
        "Studied computer science fundamentals, physics, and mathematics.",
    },
  ];

  return (
    <section className="py-24 bg-transparent text-[var(--text-color)] transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
            My Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text-color)]">
            Experience &{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)] transition-all duration-500">
              Education
            </span>
          </h2>
        </motion.div>

        <div className="relative border-l-2 border-[var(--border-color)] ml-4 md:ml-0 md:pl-0">
          {timeline.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="mb-10 ml-8 md:ml-0 relative"
            >
              <div className="absolute -left-[41px] md:-left-[25px] top-1 w-10 h-10 rounded-full bg-[var(--bg-color)] border-2 border-[var(--accent-color)] flex items-center justify-center text-[var(--accent-color)] z-10 transition-colors duration-500">
                {item.type === "education" ? (
                  <FaGraduationCap size={18} />
                ) : (
                  <FaBriefcase size={16} />
                )}
              </div>
              <div className="theme-card bg-[var(--card-color)] border border-[var(--border-color)] p-6 hover:border-[var(--accent-color)] transition-all duration-500">
                <span className="text-sm font-bold text-[var(--accent-color)] mb-2 block transition-colors duration-500">
                  {item.date}
                </span>
                <h3 className="text-xl font-bold text-[var(--text-color)] mb-1">
                  {item.title}
                </h3>
                <h4 className="text-md font-medium text-[var(--text-color)] opacity-70 mb-3">
                  {item.institution}
                </h4>
                <p className="text-[var(--text-color)] opacity-60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

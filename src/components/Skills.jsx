import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaFigma,
} from "react-icons/fa";
import { SiJavascript, SiTailwindcss } from "react-icons/si";

export default function Skills() {
  const progressSkills = [
    { name: "HTML & CSS Fundamentals", level: 85 },
    { name: "JavaScript (ES6+)", level: 75 },
    { name: "React.js (Components & State)", level: 80 },
    { name: "Tailwind CSS", level: 90 },
  ];

  const techStack = [
    { icon: <FaHtml5 />, name: "HTML5", color: "text-[#E34F26]" },
    { icon: <FaCss3Alt />, name: "CSS3", color: "text-[#1572B6]" },
    { icon: <SiJavascript />, name: "JavaScript", color: "text-[#F7DF1E]" },
    { icon: <FaReact />, name: "React.js", color: "text-[#61DAFB]" },
    { icon: <SiTailwindcss />, name: "Tailwind", color: "text-[#38BDF8]" },
    { icon: <FaGitAlt />, name: "Git", color: "text-[#F05032]" },
    { icon: <FaGithub />, name: "GitHub", color: "text-[var(--text-color)]" },
    { icon: <FaFigma />, name: "Figma", color: "text-[#F24E1E]" },
  ];

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden bg-transparent text-[var(--text-color)] transition-colors duration-300"
    >
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[var(--accent-color)] rounded-full filter blur-[150px] opacity-10 dark:opacity-5 -z-10 transition-colors duration-500"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
            My Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text-color)]">
            Skills &{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)] transition-all duration-500">
              Technologies
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-6 border-b border-[var(--border-color)] pb-4 text-[var(--text-color)]">
              Tools I Use Daily
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {techStack.map((tech, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center p-6 theme-card border border-[var(--border-color)] bg-[var(--card-color)] hover:border-[var(--accent-color)] hover:shadow-[0_0_20px_var(--accent-color)] transition-all duration-500 group cursor-pointer"
                >
                  <div
                    className={`text-4xl mb-3 ${tech.color} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {tech.icon}
                  </div>
                  <span className="text-sm font-medium text-[var(--text-color)] opacity-70 group-hover:opacity-100 transition-colors">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-6 border-b border-[var(--border-color)] pb-4 text-[var(--text-color)]">
              Core Competencies
            </h3>
            <div className="space-y-8 mt-8">
              {progressSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-[var(--text-color)]">
                      {skill.name}
                    </span>
                    <span className="text-[var(--accent-color)] font-bold transition-colors duration-500">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full h-2 theme-card bg-[var(--bg-color)] overflow-hidden relative border border-[var(--border-color)]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.5,
                        ease: "easeOut",
                        delay: 0.2 + index * 0.2,
                      }}
                      className="h-full bg-[var(--accent-color)] relative transition-colors duration-500"
                    >
                      <div className="absolute top-0 right-0 w-2 h-full bg-white shadow-[0_0_10px_var(--accent-color)] transition-colors duration-500"></div>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 theme-card border border-[var(--border-color)] p-6 bg-[var(--card-color)] transition-colors duration-500">
              <p className="text-[var(--text-color)] opacity-70 text-sm leading-relaxed">
                <span className="text-[var(--accent-color)] font-bold transition-colors duration-500">
                  My Next Goal (Currently Learning):
                </span>{" "}
                I am actively expanding my skills towards the backend. Next on
                my list is learning{" "}
                <span className="text-[var(--text-color)] font-semibold">
                  Node.js, Express, and MongoDB
                </span>{" "}
                to become a complete Full Stack Developer.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

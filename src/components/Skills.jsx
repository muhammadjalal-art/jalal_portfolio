import { useState } from "react";
import { motion } from "framer-motion";
import { FaReact, FaHtml5, FaCss3Alt, FaGitAlt, FaGithub, FaFigma } from "react-icons/fa";
import { SiJavascript, SiTailwindcss } from "react-icons/si";
import TiltCard from "./TiltCard";

const progressSkills = [
  { name: "HTML & CSS Fundamentals", level: 85 },
  { name: "JavaScript (ES6+)", level: 75 },
  { name: "React.js (Components & State)", level: 80 },
  { name: "Tailwind CSS", level: 90 },
];

const techStack = [
  { Icon: FaHtml5, name: "HTML5", color: "#E34F26" },
  { Icon: FaCss3Alt, name: "CSS3", color: "#1572B6" },
  { Icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
  { Icon: FaReact, name: "React.js", color: "#61DAFB" },
  { Icon: SiTailwindcss, name: "Tailwind", color: "#38BDF8" },
  { Icon: FaGitAlt, name: "Git", color: "#F05032" },
  { Icon: FaGithub, name: "GitHub", color: "var(--text-color)" },
  { Icon: FaFigma, name: "Figma", color: "#F24E1E" },
];

export default function Skills() {
  const [spins, setSpins] = useState({}); // click par icon ghoomta hai

  return (
    <section id="skills" className="py-24 relative overflow-hidden text-[var(--text-color)]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-16">
          Skills &{" "}
          <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)]">Technologies</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 content-start">
            {techStack.map(({ Icon, name, color }, index) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0, rotate: -90 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", delay: index * 0.07 }}
              >
                <TiltCard max={30}>
                  <button
                    type="button"
                    onClick={() => setSpins((old) => ({ ...old, [name]: (old[name] || 0) + 1 }))}
                    className="theme-card w-full flex flex-col items-center p-6 border border-[var(--border-color)] bg-[var(--card-color)] hover:shadow-[0_0_25px_var(--accent-color)]"
                  >
                    <motion.span
                      animate={{ rotateY: (spins[name] || 0) * 360 }}
                      transition={{ duration: 0.8 }}
                      className="text-4xl mb-3"
                      style={{ color }}
                    >
                      <Icon />
                    </motion.span>
                    <span className="text-sm font-medium">{name}</span>
                  </button>
                </TiltCard>
              </motion.div>
            ))}
          </div>

          <div className="space-y-8">
            {progressSkills.map((skill, index) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2 font-semibold">
                  <span>{skill.name}</span>
                  <span className="text-[var(--accent-color)]">{skill.level}%</span>
                </div>
                <div className="h-3 rounded-full overflow-hidden border border-[var(--border-color)] bg-[var(--bg-color)]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: index * 0.2 }}
                    className="h-full rounded-full bg-[var(--accent-color)] shadow-[0_0_12px_var(--accent-color)]"
                  />
                </div>
              </div>
            ))}

            <p className="theme-card border border-[var(--border-color)] bg-[var(--card-color)] p-6 text-sm leading-relaxed">
              <span className="text-[var(--accent-color)] font-bold">Currently learning:</span> Node.js,
              Express and MongoDB, to become a complete Full Stack Developer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { FaDownload, FaCode, FaLaptopCode, FaRocket } from "react-icons/fa";
import TiltCard from "./TiltCard";

const stats = [
  { Icon: FaCode, value: "3", label: "Featured Projects" },
  { Icon: FaLaptopCode, value: "React", label: "Main Skill" },
  { Icon: FaRocket, value: "MERN", label: "Learning" },
];

export default function About() {
  return (
    <section id="about" className="py-24 overflow-hidden text-[var(--text-color)]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-16">
          My <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)]">Journey</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, rotateY: 90 }} whileInView={{ opacity: 1, rotateY: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }} className="flex justify-center">
            <TiltCard max={22} className="w-full max-w-[400px] aspect-square">
              <div className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-[var(--accent-color)]" />
              <img src="/jalal.jpeg" alt="Jalal Chattha" className="theme-card relative w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0" />
            </TiltCard>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              I am a <span className="text-[var(--accent-color)]">React developer</span> learning full stack.
            </h3>
            <p className="opacity-70 leading-relaxed mb-10 md:text-lg">
              Hello! I'm Jalal Chattha. Curiosity about how websites work turned into a passion for
              building them. I craft frontends with React and Tailwind, and Node.js and MongoDB are next.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-10">
              {stats.map(({ Icon, value, label }) => (
                <TiltCard key={label} max={28}>
                  <div className="theme-card h-full p-4 border border-[var(--border-color)] bg-[var(--card-color)]">
                    <Icon className="text-[var(--accent-color)] text-2xl mb-2 group-hover:animate-bounce" />
                    <h4 className="text-xl font-bold">{value}</h4>
                    <p className="opacity-60 text-xs uppercase">{label}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
            <a href="/Jalal_Chattha_CV.pdf" download className="theme-btn inline-flex items-center gap-3 px-8 py-4 font-bold uppercase tracking-widest text-sm">
              <FaDownload /> Download CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

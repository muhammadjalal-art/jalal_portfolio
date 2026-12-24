import { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { FaGraduationCap, FaLaptopCode } from "react-icons/fa";
import TiltCard from "./TiltCard";

const timeline = [
  { Icon: FaGraduationCap, title: "AD in Computer Science", place: "University of the Punjab", date: "Present (1st semester)", text: "Studying computer science and building web projects alongside." },
  { Icon: FaLaptopCode, title: "Personal Projects", place: "Self-directed", date: "Ongoing", text: "Building with React and Tailwind CSS: this portfolio and a voice assistant." },
  { Icon: FaGraduationCap, title: "Intermediate", place: "Punjab College", date: "Completed", text: "Completed intermediate studies." },
];

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });

  return (
    <section className="py-24 text-[var(--text-color)]">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-16">
          Experience & <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)]">Education</span>
        </h2>
        <div ref={ref} className="relative pl-12">
          {/* Line scroll ke saath bharti hai */}
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute left-4 top-0 bottom-0 w-1 origin-top rounded-full bg-[var(--accent-color)] shadow-[0_0_12px_var(--accent-color)]" />
          {timeline.map(({ Icon, title, place, date, text }) => (
            <motion.div key={title} initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative mb-10">
              <motion.div whileInView={{ rotate: 360 }} viewport={{ once: true }} transition={{ duration: 1 }} className="absolute -left-[50px] top-2 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--bg-color)] border-2 border-[var(--accent-color)] text-[var(--accent-color)]">
                <Icon />
              </motion.div>
              <TiltCard max={8}>
                <div className="theme-card p-6 border border-[var(--border-color)] bg-[var(--card-color)]">
                  <span className="text-sm font-bold text-[var(--accent-color)]">{date}</span>
                  <h3 className="text-xl font-bold mt-1">{title}</h3>
                  <h4 className="opacity-70 mb-2">{place}</h4>
                  <p className="text-sm opacity-60">{text}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

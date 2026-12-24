import { useState } from "react";
import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaMobileAlt, FaRocket } from "react-icons/fa";
import TiltCard from "./TiltCard";

const services = [
  { Icon: FaCode, title: "Web Development", text: "Building fast web interfaces with React and JavaScript.", more: "Reusable components, routing and clean state." },
  { Icon: FaLaptopCode, title: "UI/UX Design", text: "Designing intuitive and friendly interfaces.", more: "Themes, animations and dark mode." },
  { Icon: FaMobileAlt, title: "Responsive Design", text: "Sites that work on desktops and phones.", more: "Flexible layouts built with Tailwind CSS." },
  { Icon: FaRocket, title: "Performance", text: "Keeping websites quick to load.", more: "Lighter assets and fewer needless renders." },
];

export default function Services() {
  const [open, setOpen] = useState(null); // click par card palatta hai

  return (
    <section className="py-24 text-[var(--text-color)]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black text-center mb-4">
          My <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)]">Services</span>
        </h2>
        <p className="text-center opacity-60 mb-14">Click a card to flip it</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(({ Icon, title, text, more }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <TiltCard max={14}>
                <motion.button
                  type="button"
                  onClick={() => setOpen(open === index ? null : index)}
                  animate={{ rotateY: open === index ? 180 : 0 }}
                  transition={{ duration: 0.6 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative block w-full h-72 text-left"
                >
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="theme-card absolute inset-0 p-8 border border-[var(--border-color)] bg-[var(--card-color)]"
                  >
                    <Icon className="text-4xl text-[var(--accent-color)] mb-6 group-hover:animate-bounce" />
                    <h3 className="text-xl font-bold mb-3">{title}</h3>
                    <p className="text-sm opacity-70">{text}</p>
                  </div>
                  <div
                    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    className="theme-card absolute inset-0 p-8 flex items-center justify-center text-center font-semibold border-2 border-[var(--accent-color)] bg-[var(--card-color)]"
                  >
                    {more}
                  </div>
                </motion.button>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

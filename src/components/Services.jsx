import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaMobileAlt, FaRocket } from "react-icons/fa";

export default function Services() {
  const services = [
    {
      id: 1,
      icon: <FaCode />,
      title: "Web Development",
      description:
        "Building fast, scalable, and secure web applications using modern technologies like React and Node.js.",
    },
    {
      id: 2,
      icon: <FaLaptopCode />,
      title: "UI/UX Design",
      description:
        "Designing beautiful, intuitive, and user-friendly interfaces that provide an exceptional user experience.",
    },
    {
      id: 3,
      icon: <FaMobileAlt />,
      title: "Responsive Design",
      description:
        "Ensuring your website looks and works perfectly on all devices, from large desktops to small mobile phones.",
    },
    {
      id: 4,
      icon: <FaRocket />,
      title: "Performance Optimization",
      description:
        "Optimizing websites for speed and SEO to ensure they load quickly and rank higher in search engines.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-transparent text-[var(--text-color)] transition-colors duration-300">
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-[var(--accent-color)] rounded-full filter blur-[150px] opacity-10 dark:opacity-5 -z-10 transition-colors duration-500"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
            What I Do
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text-color)]">
            My{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)] transition-all duration-500">
              Services
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="theme-card group relative p-8 border border-[var(--border-color)] bg-[var(--card-color)] hover:border-[var(--accent-color)] hover:shadow-[0_0_30px_var(--accent-color)] transition-all duration-500"
            >
              <div className="theme-btn w-14 h-14 border border-[var(--border-color)] bg-[var(--bg-color)] flex items-center justify-center text-2xl text-[var(--accent-color)] mb-6 group-hover:scale-110 group-hover:bg-[var(--accent-color)] group-hover:text-[var(--bg-color)] transition-all duration-500">
                {service.icon}
              </div>

              <h3 className="text-xl font-bold mb-4 text-[var(--text-color)] group-hover:text-[var(--accent-color)] transition-colors duration-500">
                {service.title}
              </h3>

              <p className="text-[var(--text-color)] opacity-70 text-sm leading-relaxed">
                {service.description}
              </p>

              <div className="absolute bottom-0 left-0 w-0 h-1 bg-[var(--accent-color)] group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

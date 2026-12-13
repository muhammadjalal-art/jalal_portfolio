import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: "Sir Haris",
      role: "Web Development Instructor",
      text: "Jalal is one of the most dedicated students I've taught. His ability to grasp complex React concepts and apply them to real-world projects is impressive. He has a great future ahead.",
      rating: 5,
    },
    {
      id: 2,
      name: "Bella",
      role: "UI/UX Designer",
      text: "I collaborated with Jalal on a project. He perfectly translated my Figma designs into a pixel-perfect, responsive React website. His attention to detail is remarkable.",
      rating: 5,
    },
    {
      id: 3,
      name: "Faizan",
      role: "Client",
      text: "I hired Jalal to build a landing page for my startup. He delivered it on time, and the website looks amazing on both mobile and desktop. Highly recommended for frontend work!",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-transparent text-[var(--text-color)] transition-colors duration-300">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[var(--accent-color)] rounded-full filter blur-[150px] opacity-10 dark:opacity-5 -z-10 transition-colors duration-500"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
            What People Say
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text-color)]">
            Client{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)] transition-all duration-500">
              Testimonials
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="theme-card group relative p-8 border border-[var(--border-color)] bg-[var(--card-color)] hover:border-[var(--accent-color)] hover:shadow-[0_0_30px_var(--accent-color)] transition-all duration-500"
            >
              <FaQuoteLeft className="absolute top-6 right-6 text-5xl text-[var(--text-color)] opacity-5 transition-colors duration-500 group-hover:text-[var(--accent-color)] group-hover:opacity-10" />

              <div className="flex gap-1 mb-6 text-[var(--accent-color)] transition-colors duration-500">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} size={14} />
                ))}
              </div>

              <p className="text-[var(--text-color)] opacity-70 leading-relaxed mb-8 relative z-10 italic">
                "{review.text}"
              </p>

              <div className="flex items-center gap-4 relative z-10 border-t border-[var(--border-color)] pt-6">
                <div className="theme-btn w-12 h-12 rounded-full bg-[var(--bg-color)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-color)] font-bold text-xl group-hover:scale-110 transition-transform duration-500">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-[var(--text-color)]">
                    {review.name}
                  </h4>
                  <p className="text-xs text-[var(--text-color)] opacity-50 uppercase tracking-wider">
                    {review.role}
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-0 h-1 bg-[var(--accent-color)] group-hover:w-full transition-all duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

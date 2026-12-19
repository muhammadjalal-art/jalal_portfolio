import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  // ⚠️ YAHAN WEB3FORMS KI ACCESS KEY PASTE KARO
  const ACCESS_KEY = "336914f5-de6b-4c1d-a744-8d52a301b231";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `New Portfolio Message from ${formData.name}`,
          from_name: "MJ.Dev Portfolio",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: "success",
          message: "✅ Message sent successfully! I'll reply soon.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: "❌ Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "❌ Network error. Please check your connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden bg-transparent text-[var(--text-color)] transition-colors duration-300"
    >
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[var(--accent-color)] rounded-full filter blur-[150px] opacity-10 dark:opacity-5 -z-10 transition-colors duration-500"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-[var(--accent-color)] font-semibold tracking-widest uppercase text-sm mb-2 block transition-colors duration-500">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text-color)]">
            Let's Work{" "}
            <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)] transition-all duration-500">
              Together
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <h3 className="text-3xl font-bold mb-6 text-[var(--text-color)]">
              Have a project in mind? <br />
              <span className="text-[var(--accent-color)] transition-colors duration-500">
                Let's build something amazing.
              </span>
            </h3>
            <p className="text-[var(--text-color)] opacity-70 mb-10 leading-relaxed max-w-md">
              I'm currently available for freelance work and open to full-time
              opportunities. If you have a project that you want to get started,
              think you need my help with something, or just want to say hi,
              then get in touch.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="theme-btn w-12 h-12 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--accent-color)] text-xl transition-colors duration-500">
                  <FaEnvelope />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-color)] opacity-60 uppercase tracking-wider mb-1">
                    Email Me
                  </p>
                  <a
                    href="mailto:muhammadjalalchatha@gmail.com"
                    className="text-lg font-semibold text-[var(--text-color)] hover:text-[var(--accent-color)] transition-colors duration-500"
                  >
                    muhammadjalalchatha@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="theme-btn w-12 h-12 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--accent-color)] text-xl transition-colors duration-500">
                  <FaPhoneAlt />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-color)] opacity-60 uppercase tracking-wider mb-1">
                    Call Me
                  </p>
                  <a
                    href="tel:+923412217286"
                    className="text-lg font-semibold text-[var(--text-color)] hover:text-[var(--accent-color)] transition-colors duration-500"
                  >
                    +92 341 2217286
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="theme-btn w-12 h-12 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--accent-color)] text-xl transition-colors duration-500">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-color)] opacity-60 uppercase tracking-wider mb-1">
                    Location
                  </p>
                  <p className="text-lg font-semibold text-[var(--text-color)]">
                    Lahore, Pakistan
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="https://github.com/muhammadjalal-art"
                target="_blank"
                rel="noreferrer"
                className="theme-btn w-12 h-12 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--text-color)] opacity-70 hover:opacity-100 hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-all duration-500"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-jalal-chattha/"
                target="_blank"
                rel="noreferrer"
                className="theme-btn w-12 h-12 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--text-color)] opacity-70 hover:opacity-100 hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-all duration-500"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://x.com/muhamad_jalal_"
                target="_blank"
                rel="noreferrer"
                className="theme-btn w-12 h-12 border border-[var(--border-color)] bg-[var(--card-color)] flex items-center justify-center text-[var(--text-color)] opacity-70 hover:opacity-100 hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-all duration-500"
              >
                <FaTwitter size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="theme-card bg-[var(--card-color)] border border-[var(--border-color)] p-8 relative transition-colors duration-300"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--accent-color)] transition-colors duration-500 rounded-t-xl"></div>
              <h3 className="text-2xl font-bold mb-6 text-[var(--text-color)]">
                Send Me a Message
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] opacity-70 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-gray-100 dark:bg-[#ffffff10] border border-gray-300 dark:border-[var(--border-color)] rounded-xl px-4 py-3 text-[var(--text-color)] placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:border-[var(--accent-color)] transition-colors duration-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] opacity-70 mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-gray-100 dark:bg-[#ffffff10] border border-gray-300 dark:border-[var(--border-color)] rounded-xl px-4 py-3 text-[var(--text-color)] placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:border-[var(--accent-color)] transition-colors duration-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] opacity-70 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    placeholder="Hello Jalal, I would like to talk about..."
                    className="w-full bg-gray-100 dark:bg-[#ffffff10] border border-gray-300 dark:border-[var(--border-color)] rounded-xl px-4 py-3 text-[var(--text-color)] placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:border-[var(--accent-color)] transition-colors duration-500 resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="theme-btn w-full flex items-center justify-center gap-3 px-8 py-4 border-2 border-[var(--accent-color)] !bg-[var(--accent-color)] !text-[var(--bg-color)] font-bold tracking-widest uppercase text-sm hover:!bg-transparent hover:!text-[var(--accent-color)] transition-all duration-500 group disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <FaPaperPlane className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform duration-300" />
                </button>

                {status.message && (
                  <p
                    className={`text-sm font-medium text-center mt-2 ${
                      status.type === "success"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
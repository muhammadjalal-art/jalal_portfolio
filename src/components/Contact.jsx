import { useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";

const ACCESS_KEY = "336914f5-de6b-4c1d-a744-8d52a301b231"; // Web3Forms key

const info = [
  { Icon: FaEnvelope, text: "muhammadjalalchatha@gmail.com", href: "mailto:muhammadjalalchatha@gmail.com" },
  { Icon: FaPhoneAlt, text: "+92 341 2217286", href: "tel:+923412217286" },
  { Icon: FaMapMarkerAlt, text: "Lahore, Pakistan" },
];

const inputStyle =
  "w-full rounded-xl px-4 py-3 bg-[var(--bg-color)] border border-[var(--border-color)] focus:outline-none focus:border-[var(--accent-color)] focus:shadow-[0_0_15px_var(--accent-color)] transition-all";

export default function Contact() {
  const empty = { name: "", email: "", message: "" };
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle, sending, sent, error

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: ACCESS_KEY, ...form, subject: `New Portfolio Message from ${form.name}`, from_name: "MJ.Dev Portfolio" }),
      });
      const result = await response.json();
      if (!result.success) throw new Error("failed");
      setStatus("sent");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 overflow-hidden text-[var(--text-color)]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-black mb-16">
          Let's Work <span className="text-transparent [-webkit-text-stroke:1px_var(--accent-color)]">Together</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-6">
            <p className="opacity-70 max-w-md">Have an idea, an opportunity, or just want to say hi? Send me a message.</p>
            {info.map(({ Icon, text, href }, i) => (
              <motion.a key={text} href={href} initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ x: 12 }} className="flex items-center gap-4 font-semibold break-all">
                <span className="theme-btn shrink-0 w-12 h-12 flex items-center justify-center text-xl"><Icon /></span>
                {text}
              </motion.a>
            ))}
          </div>

          <form onSubmit={submit} className="theme-card relative p-8 space-y-5 border border-[var(--border-color)] bg-[var(--card-color)]">
            <input name="name" value={form.name} onChange={change} required placeholder="Your name" className={inputStyle} />
            <input name="email" type="email" value={form.email} onChange={change} required placeholder="Your email" className={inputStyle} />
            <textarea name="message" value={form.message} onChange={change} required rows="4" placeholder="Your message" className={`${inputStyle} resize-none`} />
            <motion.button type="submit" disabled={status === "sending"} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.95 }} className="theme-btn w-full flex items-center justify-center gap-3 py-4 font-bold uppercase tracking-widest text-sm disabled:opacity-60">
              {status === "sending" ? "Sending..." : "Send Message"}
              <motion.span animate={status === "sending" ? { x: [0, 30, 0], y: [0, -20, 0] } : {}} transition={{ repeat: Infinity, duration: 0.8 }}>
                <FaPaperPlane />
              </motion.span>
            </motion.button>
            {status === "sent" && <p className="text-center text-green-500">✅ Message sent successfully! I'll reply soon.</p>}
            {status === "error" && <p className="text-center text-red-500">❌ Message not sent. Please try again.</p>}
            {/* Message jaane par jashan */}
            {status === "sent" &&
              Array.from({ length: 24 }, (_, i) => (
                <motion.span key={i} initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos(i) * 180, y: Math.sin(i) * 180, opacity: 0, rotate: 360 }} transition={{ duration: 1.4 }} className="absolute left-1/2 bottom-16 pointer-events-none">
                  {["🎉", "✨", "💌"][i % 3]}
                </motion.span>
              ))}
          </form>
        </div>
      </div>
    </section>
  );
}

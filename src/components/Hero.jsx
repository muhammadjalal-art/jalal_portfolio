import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";
import { SiMongodb, SiTailwindcss } from "react-icons/si";
import ParticlesBg from "./ParticlesBg";
import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

let isFirstLoad = true;

export default function Hero() {
  const { activeTheme } = useContext(ThemeContext);
  const [isDark, setIsDark] = useState(false);

  const leftDelay = isFirstLoad ? 2.2 : 0.1;
  const rightDelay = isFirstLoad ? 2.4 : 0.2;

  useEffect(() => {
    isFirstLoad = false;
    const checkTheme = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    checkTheme();
    const observer = new MutationObserver(() => checkTheme());
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="min-h-screen flex items-center relative px-6 pt-28 pb-12 overflow-hidden bg-transparent text-[var(--text-color)] transition-colors duration-500">
      
      {/* UPDATED CSS Keyframes for Top-to-Bottom Falling Bubbles */}
      <style>
        {`
          @keyframes bubbleFall {
            0% { 
              transform: translate(0, -20vh) scale(0.8); 
              opacity: 0; 
            }
            10% { 
              opacity: 0.6; 
              transform: translate(5vw, 5vh) scale(1);
            }
            30% { 
              transform: translate(-10vw, 30vh) scale(1.1); 
            }
            60% { 
              transform: translate(15vw, 60vh) scale(0.9); 
            }
            90% { 
              opacity: 0.6; 
              transform: translate(-5vw, 90vh) scale(1);
            }
            100% { 
              transform: translate(0, 110vh) scale(1.1); 
              opacity: 0; 
            }
          }
        `}
      </style>

      {/* =========================================
          BACKGROUND EFFECTS (Images, Moon, Sun)
      ========================================= */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* 1. MONOCHROME (Moon/Sun) */}
        {activeTheme === "monochrome" && (
          <motion.div
            animate={{ rotate: 360, y: [0, -15, 0] }}
            transition={{
              rotate: { duration: 200, repeat: Infinity, ease: "linear" },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-[15%] right-[-15%] md:right-[0%] w-[400px] h-[400px] md:w-[700px] md:h-[700px] -translate-y-1/2 rounded-full"
          >
            {isDark ? (
              <img
                src="https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?q=80&w=1000&auto=format&fit=crop"
                alt="Moon"
                className="w-full h-full object-cover rounded-full mix-blend-screen opacity-30 md:opacity-40 grayscale"
                style={{ boxShadow: "0 0 100px rgba(255, 255, 255, 0.15)" }}
              />
            ) : (
              <div
                className="w-full h-full rounded-full bg-[radial-gradient(circle_at_30%_30%,_#fffbeb,_#fde047,_#f97316)] opacity-90"
                style={{
                  boxShadow:
                    "0 0 120px rgba(250, 204, 21, 0.5), 0 0 250px rgba(249, 115, 22, 0.3), inset -30px -30px 80px rgba(234, 88, 12, 0.5)",
                }}
              ></div>
            )}
          </motion.div>
        )}

        {/* 2. WATER (Moving Waves) */}
        {activeTheme === "water" && (
          <>
            <motion.div
              animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 w-full h-full opacity-100"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=2000&auto=format&fit=crop')",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                filter: isDark
                  ? "brightness(0.5) saturate(1.2)"
                  : "brightness(1.1) contrast(1.1) saturate(1.2)",
              }}
            ></motion.div>
            <div
              className={`absolute inset-0 ${isDark ? "bg-gradient-to-r from-[#020617] via-[#020617]/80 to-transparent" : "bg-gradient-to-r from-[#f0f9ff] via-[#f0f9ff]/90 to-transparent"}`}
            ></div>
          </>
        )}

        {/* 3. NATURE (Tree Background) */}
        {activeTheme === "nature" && (
          <>
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=2000&auto=format&fit=crop')",
                filter: isDark
                  ? "brightness(0.4) saturate(1.2)"
                  : "brightness(0.9) saturate(1.1)",
              }}
            ></div>
            <div
              className={`absolute inset-0 ${isDark ? "bg-gradient-to-r from-[#011a14]/95 via-[#011a14]/70 to-transparent" : "bg-gradient-to-r from-[#f0fdf4]/90 via-[#f0fdf4]/60 to-transparent"}`}
            ></div>
          </>
        )}

        {/* 4. DESERT (Sand Dunes) */}
        {activeTheme === "desert" && (
          <>
            <div
              className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-700"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1547234935-80c7145ec969?q=80&w=2074&auto=format&fit=crop')",
                filter: isDark
                  ? "brightness(0.5) saturate(1.3) sepia(0.4)"
                  : "brightness(0.95) saturate(1.2)",
              }}
            ></div>
            <div
              className={`absolute inset-0 ${isDark ? "bg-gradient-to-r from-[#2a1205] via-[#2a1205]/80 to-transparent" : "bg-gradient-to-r from-[#fffbeb] via-[#fffbeb]/60 to-transparent"}`}
            ></div>
          </>
        )}

        {/* 5. BUBBLE (Top-to-Bottom Falling & Roaming Bubbles) */}
        {activeTheme === "bubble" && (
          <>
            {/* Background Pink Glow */}
            <div
              className={`absolute top-[20%] left-[20%] w-[600px] h-[600px] rounded-full filter blur-[120px] ${isDark ? "bg-pink-600/20" : "bg-pink-300/40"}`}
            ></div>

            {/* 3D Bubbles */}
            {[...Array(18)].map((_, i) => {
              const size = Math.random() * 80 + 50; // 50px to 130px
              const left = Math.random() * 100; // 0 to 100vw
              const duration = Math.random() * 20 + 25; // 25s to 45s
              const delay = -Math.random() * 40; // Instant start spread out

              return (
                <div
                  key={`hero-bubble-${i}`}
                  className="absolute rounded-full border-2 border-white/40 backdrop-blur-md"
                  style={{ 
                    width: `${size}px`, 
                    height: `${size}px`,
                    left: `${left}vw`,
                    top: "-20vh", // Start from top
                    // Thodi zyada bright background for dark mode visibility
                    background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(255,255,255,0.2) 60%, rgba(236,72,153,0.4))',
                    boxShadow: 'inset -10px -10px 20px rgba(255, 255, 255, 0.6), inset 10px 10px 20px rgba(236, 72, 153, 0.2), 0 10px 30px rgba(236,72,153,0.3)',
                    animation: `bubbleFall ${duration}s ease-in-out infinite`,
                    animationDelay: `${delay}s`,
                  }}
                >
                  {/* Top Left White Highlight */}
                  <div className="absolute top-[15%] left-[15%] w-[30%] h-[30%] bg-white rounded-full blur-[2px] opacity-90"></div>
                  {/* Bottom Right Pink Reflection */}
                  <div className="absolute bottom-[10%] right-[20%] w-[40%] h-[20%] bg-pink-300 rounded-full blur-[4px] opacity-70"></div>
                </div>
              );
            })}
          </>
        )}

        {/* 6. GLASS (Colorful Orbs) */}
        {activeTheme === "glass" && (
          <>
            {!isDark && (
              <>
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-pink-300/50 rounded-full filter blur-[100px] animate-blob"></div>
                <div
                  className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-blue-300/50 rounded-full filter blur-[120px] animate-blob"
                  style={{ animationDelay: "2s" }}
                ></div>
              </>
            )}
            {isDark && (
              <>
                <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/20 rounded-full filter blur-[120px] animate-blob"></div>
                <div
                  className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full filter blur-[150px] animate-blob"
                  style={{ animationDelay: "2s" }}
                ></div>
              </>
            )}
          </>
        )}
      </div>

      {/* =========================================
          PARTICLES CANVAS
      ========================================= */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <ParticlesBg />
      </div>

      {/* =========================================
          MAIN CONTENT
      ========================================= */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center z-10 relative pointer-events-none">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -150 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            type: "spring",
            stiffness: 50,
            duration: 0.8,
            delay: leftDelay,
          }}
          className="flex flex-col items-start pointer-events-auto w-full relative z-10"
        >
          <h2
            className="text-xl md:text-2xl font-black tracking-[0.3em] uppercase mb-4 text-transparent transition-all duration-500"
            style={{ WebkitTextStroke: `1px var(--accent-color)` }}
          >
            Hello I Am
          </h2>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6">
            Jalal{" "}
            <span className="text-[var(--accent-color)] transition-colors duration-500">
              Chattha
            </span>
          </h1>

          <div className="text-2xl md:text-3xl font-bold mb-8 h-10 text-[var(--text-color)] opacity-80 w-full max-w-md">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "MERN Stack Expert",
                2000,
                "React & Node Dev",
                2000,
                "Problem Solver",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="text-[var(--accent-color)] transition-colors duration-500"
            />
          </div>

          <p className="text-[var(--text-color)] opacity-70 max-w-md text-base md:text-lg mb-10 leading-relaxed transition-colors duration-500">
            A passionate Full Stack Developer based in Pakistan. I turn complex
            problems into elegant digital solutions and build scalable web
            applications.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12 w-full">
            <Link
              to="/projects"
              className="theme-btn inline-flex justify-center items-center px-8 py-4 font-bold tracking-widest uppercase text-sm whitespace-nowrap transition-all duration-300 w-full sm:w-auto"
            >
              See Portfolio
            </Link>
            <Link
              to="/contact"
              className="theme-btn inline-flex justify-center items-center px-8 py-4 font-bold tracking-widest uppercase text-sm whitespace-nowrap transition-all duration-300 w-full sm:w-auto"
            >
              Contact Me
            </Link>
          </div>

          <div className="flex gap-6 mt-4">
            <a
              href="https://github.com/muhammadjalal-art"
              target="_blank"
              className="text-[var(--text-color)] opacity-70 hover:opacity-100 hover:text-[var(--accent-color)] text-2xl transition-all duration-300 hover:scale-110"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-jalal-chattha/"
              target="_blank"
              className="text-[var(--text-color)] opacity-70 hover:opacity-100 hover:text-[var(--accent-color)] text-2xl transition-all duration-300 hover:scale-110"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://x.com/muhamad_jalal_"
              className="text-[var(--text-color)] opacity-70 hover:opacity-100 hover:text-[var(--accent-color)] text-2xl transition-all duration-300 hover:scale-110"
            >
              <FaTwitter />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE: Code Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: rightDelay }}
          className="relative flex flex-col items-center justify-center lg:items-end mt-16 lg:mt-0 pointer-events-auto w-full z-10"
        >
          <div
            style={{ backgroundColor: "var(--accent-color)" }}
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full filter blur-[100px] opacity-10 dark:opacity-20 transition-colors duration-500"
          ></div>

          <div className="w-full max-w-[480px] relative z-10 cursor-pointer">
            <div className="theme-card bg-[var(--card-color)] border border-[var(--border-color)] overflow-hidden transition-all duration-500">
              <div className="bg-black/5 dark:bg-black/20 px-4 py-3 border-b border-[var(--border-color)] flex items-center gap-2 transition-colors duration-500">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
                <div className="ml-4 text-xs text-[var(--text-color)] opacity-90 font-mono font-bold">
                  developer.js
                </div>
              </div>

              <div className="p-6 font-mono text-sm md:text-base leading-loose text-[var(--text-color)] transition-colors duration-500">
                <p>
                  <span className="text-pink-600 dark:text-pink-400">
                    const
                  </span>{" "}
                  <span className="text-blue-600 dark:text-blue-400">
                    developer
                  </span>{" "}
                  = {"{"}
                </p>
                <p className="pl-4">
                  name:{" "}
                  <span className="text-[var(--accent-color)] font-bold transition-colors duration-500">
                    'Jalal Chattha'
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  role:{" "}
                  <span className="text-[var(--accent-color)] font-bold transition-colors duration-500">
                    'Full Stack Developer'
                  </span>
                  ,
                </p>
                <p className="pl-4">
                  skills: [
                  <span className="text-[var(--accent-color)] font-bold transition-colors duration-500">
                    'React'
                  </span>
                  ,{" "}
                  <span className="text-[var(--accent-color)] font-bold transition-colors duration-500">
                    'Node'
                  </span>
                  ],
                </p>
                <p className="pl-4">
                  hardWorker:{" "}
                  <span className="text-orange-600 dark:text-orange-400">
                    true
                  </span>
                  ,
                </p>
                <p>{"}"};</p>
              </div>
            </div>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
              className="absolute inset-0 w-full h-full pointer-events-none -z-10 rounded-full"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl flex items-center justify-center text-2xl text-[#61DAFB] shadow-lg transition-colors duration-500">
                <FaReact />
              </div>
              <div className="absolute top-1/4 -right-6 w-12 h-12 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl flex items-center justify-center text-2xl text-[#38BDF8] shadow-lg transition-colors duration-500">
                <SiTailwindcss />
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl flex items-center justify-center text-2xl text-[#47A248] shadow-lg transition-colors duration-500">
                <SiMongodb />
              </div>
              <div className="absolute top-1/4 -left-6 w-12 h-12 bg-[var(--bg-color)] border border-[var(--border-color)] rounded-xl flex items-center justify-center text-2xl text-[#339933] shadow-lg transition-colors duration-500">
                <FaNodeJs />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
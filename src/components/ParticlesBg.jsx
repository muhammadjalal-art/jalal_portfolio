import { useMemo, useCallback, useContext } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { ThemeContext } from "../context/ThemeContext";
import useIsDark from "../hooks/useIsDark";

// Alag alag rang ka patta (SVG) banane wala helper
const leaf = (color) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='${color}'><path d='M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22l1-2.3A4.49,4.49 0 0,0 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.5,17.5 6,17.5C6,13 9,8 17,8Z'/></svg>`,
  );

export default function ParticlesBg() {
  const { activeTheme } = useContext(ThemeContext);
  const isDark = useIsDark();

  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const options = useMemo(() => {
    const config = {
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 90,
      detectRetina: true,
      interactivity: {
        detectsOn: "window",
        events: {
          onHover: { enable: true, mode: "repulse" },
          onClick: { enable: true, mode: "push" },
        },
        modes: {
          repulse: { distance: 100, duration: 0.6, speed: 0.6 },
          push: { quantity: 3 },
          bubble: { distance: 160, size: 14, duration: 0.5, opacity: 0.9 },
          grab: { distance: 170, links: { opacity: 0.35 } },
        },
      },
      particles: {},
    };

    switch (activeTheme) {
      // 🌑 Taare (dark) / dhool (light)
      case "monochrome":
        config.particles = {
          color: {
            value: isDark
              ? ["#ffffff", "#e4e4e7", "#a1a1aa"]
              : ["#52525b", "#71717a", "#a1a1aa"],
          },
          number: { value: 90, density: { enable: true, area: 900 } },
          shape: { type: "circle" },
          size: {
            value: { min: 0.6, max: 2.6 },
            animation: { enable: true, speed: 1.2, sync: false },
          },
          opacity: {
            value: { min: 0.15, max: 0.9 },
            animation: { enable: true, speed: 0.7, sync: false }, // twinkle
          },
          move: {
            enable: true,
            direction: "none",
            speed: { min: 0.05, max: 0.3 },
            random: true,
            outModes: { default: "out" },
          },
        };
        config.interactivity.events.onHover.mode = "grab";
        break;

      // 💧 Upar uthte bulbule
      case "water":
        config.particles = {
          color: {
            value: isDark ? "rgba(125,211,252,0.18)" : "rgba(2,132,199,0.15)",
          },
          stroke: {
            width: 1.2,
            color: { value: isDark ? "#bae6fd" : "#ffffff" },
          },
          number: { value: 45, density: { enable: true, area: 900 } },
          shape: { type: "circle" },
          size: {
            value: { min: 3, max: 14 },
            animation: { enable: true, speed: 1.5, sync: false },
          },
          opacity: {
            value: { min: 0.25, max: 0.75 },
            animation: { enable: true, speed: 0.4, sync: false },
          },
          move: {
            enable: true,
            direction: "top",
            speed: { min: 0.5, max: 2 },
            random: true,
            straight: false,
            outModes: { default: "out" },
          },
        };
        config.interactivity.events.onHover.mode = "bubble";
        break;

      // 🫧 Sabun ke bade bulbule (Now smaller to let the Hero 3D bubbles pop)
      case "bubble":
        config.particles = {
          color: {
            value: isDark
              ? [
                  "rgba(244,114,182,0.14)",
                  "rgba(251,113,133,0.14)",
                  "rgba(216,180,254,0.14)",
                ]
              : [
                  "rgba(236,72,153,0.12)",
                  "rgba(251,207,232,0.3)",
                  "rgba(196,181,253,0.2)",
                ],
          },
          stroke: {
            width: 1,
            color: { value: ["#ffffff", "#fbcfe8", "#e9d5ff"] },
          },
          number: { value: 15, density: { enable: true, area: 900 } }, // Kam kar diye
          shape: { type: "circle" },
          size: {
            value: { min: 2, max: 6 }, // Bohot chhote kar diye
            animation: { enable: true, speed: 1, sync: false },
          },
          opacity: { value: { min: 0.1, max: 0.4 } }, // Halka kar diya
          move: {
            enable: true,
            direction: "top",
            speed: { min: 0.3, max: 0.9 },
            random: true,
            straight: false,
            outModes: { default: "out" },
          },
        };
        config.interactivity.events.onHover.mode = "repulse";
        config.interactivity.modes.repulse = {
          distance: 140,
          duration: 1,
          speed: 0.4,
        };
        break;

      // 🍃 Girte hue patte
      case "nature":
        config.particles = {
          number: { value: 28, density: { enable: true, area: 900 } },
          shape: {
            type: "image",
            options: {
              image: [
                { src: leaf("#22c55e"), width: 32, height: 32 },
                { src: leaf("#15803d"), width: 32, height: 32 },
                { src: leaf("#84cc16"), width: 32, height: 32 },
                { src: leaf("#eab308"), width: 32, height: 32 },
              ],
            },
          },
          size: { value: { min: 9, max: 26 } },
          opacity: { value: { min: 0.45, max: 0.95 } },
          rotate: {
            value: { min: 0, max: 360 },
            direction: "random",
            animation: { enable: true, speed: 6, sync: false },
          },
          move: {
            enable: true,
            direction: "bottom-right",
            speed: { min: 0.8, max: 2.2 },
            random: true,
            straight: false,
            outModes: { default: "out" },
          },
        };
        config.interactivity.events.onHover.mode = "repulse";
        break;

      // 🏜️ Ret ki aandhi
      case "desert":
        config.particles = {
          color: {
            value: isDark
              ? ["#fbbf24", "#f59e0b", "#fde68a"]
              : ["#d97706", "#ea580c", "#b45309"],
          },
          number: { value: 140, density: { enable: true, area: 800 } },
          shape: { type: "circle" },
          size: { value: { min: 0.5, max: 2.2 } },
          opacity: {
            value: { min: 0.15, max: 0.65 },
            animation: { enable: true, speed: 0.6, sync: false },
          },
          move: {
            enable: true,
            direction: "bottom-right",
            speed: { min: 2, max: 7 },
            random: true,
            straight: false,
            outModes: { default: "out" },
          },
        };
        config.interactivity.events.onHover.mode = "repulse";
        config.interactivity.modes.repulse = {
          distance: 90,
          duration: 0.5,
          speed: 0.5,
        };
        break;

      // 🔮 Bokeh orbs
      case "glass":
        config.particles = {
          color: {
            value: isDark
              ? [
                  "rgba(168,85,247,0.35)",
                  "rgba(34,211,238,0.28)",
                  "rgba(255,255,255,0.18)",
                ]
              : [
                  "rgba(14,165,233,0.3)",
                  "rgba(244,114,182,0.28)",
                  "rgba(255,255,255,0.7)",
                ],
          },
          stroke: {
            width: 1,
            color: { value: isDark ? "#e9d5ff" : "#ffffff" },
          },
          number: { value: 24, density: { enable: true, area: 900 } },
          shape: { type: "circle" },
          size: {
            value: { min: 8, max: 70 },
            animation: { enable: true, speed: 1.5, sync: false },
          },
          opacity: {
            value: { min: 0.1, max: 0.55 },
            animation: { enable: true, speed: 0.4, sync: false },
          },
          move: {
            enable: true,
            direction: "none",
            speed: { min: 0.15, max: 0.6 },
            random: true,
            straight: false,
            outModes: { default: "bounce" },
          },
        };
        config.interactivity.events.onHover.mode = "grab";
        break;

      default:
        break;
    }

    return config;
  }, [activeTheme, isDark]);

  return (
    <ParticlesProvider init={particlesInit}>
      <Particles
        id="tsparticles"
        options={options}
        className="absolute inset-0 w-full h-full z-0"
      />
    </ParticlesProvider>
  );
}
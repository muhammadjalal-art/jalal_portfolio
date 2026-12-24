import { useEffect, useRef, useState } from "react";

const rnd = (a, b) => Math.random() * (b - a) + a;
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const TAU = Math.PI * 2;

// Har theme ki setting: kitne, size, speed, click par kitne
const CONFIG = {
  monochrome: { count: 130, size: [0.6, 2.4], vx: [-0.08, 0.08], vy: [-0.08, 0.08], burst: 24, flee: 110 },
  water: { count: 40, size: [5, 22], vx: [-0.2, 0.2], vy: [-1.6, -0.5], burst: 8, flee: 140 },
  glass: { count: 16, size: [28, 75], vx: [-0.35, 0.35], vy: [-0.35, 0.35], burst: 30, flee: 150 },
  bubble: { count: 18, size: [25, 65], vx: [-0.3, 0.3], vy: [0.4, 1.1], burst: 1, flee: 160 },
  nature: { count: 32, size: [8, 20], vx: [0.2, 1], vy: [0.7, 1.7], burst: 10, flee: 140 },
  desert: { count: 260, size: [0.5, 2.2], vx: [2, 6], vy: [0.2, 1.2], burst: 60, flee: 120 },
};

// Gol cheez (bubble / orb) ki tasveer ek dafa banti hai, phir baar baar use hoti hai
function makeSphere(tint, strength) {
  const c = document.createElement("canvas");
  c.width = c.height = 200;
  const g = c.getContext("2d");
  const body = g.createRadialGradient(65, 65, 5, 100, 100, 96);
  body.addColorStop(0, `rgba(255,255,255,${strength})`);
  body.addColorStop(0.55, "rgba(255,255,255,0.07)");
  body.addColorStop(1, `rgba(${tint},${strength})`);
  g.fillStyle = body;
  g.beginPath();
  g.arc(100, 100, 96, 0, TAU);
  g.fill();
  g.strokeStyle = "rgba(255,255,255,0.55)";
  g.lineWidth = 3;
  g.stroke();
  // Chamak (highlight)
  g.fillStyle = "rgba(255,255,255,0.9)";
  g.beginPath();
  g.ellipse(65, 60, 24, 16, -0.7, 0, TAU);
  g.fill();
  g.strokeStyle = `rgba(${tint},0.8)`;
  g.lineWidth = 8;
  g.lineCap = "round";
  g.beginPath();
  g.arc(100, 100, 74, 0.4, 1.3);
  g.stroke();
  return c;
}

function drawLeaf(ctx, p) {
  const s = p.r;
  ctx.rotate(p.angle);
  ctx.scale(1, 0.35 + Math.abs(Math.cos(p.angle * 1.7)) * 0.65); // palatne wala 3D effect
  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.moveTo(-s, 0);
  ctx.quadraticCurveTo(0, -s * 0.9, s, 0);
  ctx.quadraticCurveTo(0, s * 0.9, -s, 0);
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(-s * 1.3, 0);
  ctx.lineTo(s * 0.8, 0);
  ctx.stroke();
}

// Sheeshe ke tukre ki lambi, nokeeli aur be-tarteeb shakal
function makeShape() {
  const n = Math.floor(rnd(3, 6));
  const flat = rnd(0.4, 0.85);
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * TAU + rnd(-0.55, 0.55);
    const len = rnd(0.35, 1.35);
    return [Math.cos(a) * len, Math.sin(a) * len * flat];
  });
}

const trace = (ctx, pts) => {
  ctx.beginPath();
  pts.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x, y));
  ctx.closePath();
};

function drawShard(ctx, p, isDark, time) {
  const s = p.r;
  const turn = time * p.spin * 0.12 + p.angle * 2;
  const tilt = 0.3 + Math.abs(Math.cos(turn)) * 0.7; // hawa mein palatna
  const glint = Math.pow(Math.max(0, Math.sin(turn * 1.3)), 6); // achanak chamak
  const tone = isDark ? "200,235,255" : "15,85,120";
  ctx.rotate(p.angle);
  const front = p.shape.map(([x, y]) => [x * s, y * s * tilt]);
  const depth = Math.max(1.5, s * 0.06); // sheeshe ki motai
  const back = front.map(([x, y]) => [x + depth, y + depth]);

  // Peeche wala kinara aur motai
  ctx.fillStyle = `rgba(90,200,190,${isDark ? 0.2 : 0.28})`;
  front.forEach((pt, i) => {
    const j = (i + 1) % front.length;
    trace(ctx, [pt, front[j], back[j], back[i]]);
    ctx.fill();
  });

  // Takreeban shaffaf body aur roshni ka aks
  const sweep = Math.sin(turn) * s;
  const body = ctx.createLinearGradient(sweep - s, -s, sweep + s, s);
  body.addColorStop(0, `rgba(${tone},0.03)`);
  body.addColorStop(0.42, `rgba(${tone},0.08)`);
  body.addColorStop(0.5, `rgba(255,255,255,${0.2 + glint * 0.55})`);
  body.addColorStop(0.53, `rgba(${tone},0.05)`);
  body.addColorStop(1, `rgba(${tone},0.16)`);
  trace(ctx, front);
  ctx.fillStyle = body;
  ctx.fill();

  // Kinare: jis par roshni pare wo tez, baqi halke
  front.forEach(([x, y], i) => {
    const [nx, ny] = front[(i + 1) % front.length];
    const lit = Math.abs(Math.sin(Math.atan2(ny - y, nx - x) + p.angle + 0.8));
    ctx.strokeStyle = lit > 0.6 ? `rgba(255,255,255,${lit})` : `rgba(${tone},${0.15 + lit * 0.4})`;
    ctx.lineWidth = 0.5 + lit;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(nx, ny);
    ctx.stroke();
  });

  // Kone par sitare jesi chamak
  if (glint > 0.4) {
    const [x, y] = front[0];
    const size = 9 * glint;
    ctx.strokeStyle = `rgba(255,255,255,${glint})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.lineTo(x + size, y);
    ctx.moveTo(x, y - size);
    ctx.lineTo(x, y + size);
    ctx.stroke();
  }
}

// Asli jesi daraarein: tedhi, shaakhon wali
function makeCrack(x, y) {
  const paths = [];
  const grow = (px, py, angle, steps) => {
    const path = [[px, py]];
    for (let i = 0; i < steps; i++) {
      angle += rnd(-0.28, 0.28);
      const len = rnd(9, 30);
      px += Math.cos(angle) * len;
      py += Math.sin(angle) * len;
      path.push([px, py]);
      if (steps > 3 && Math.random() < 0.3) grow(px, py, angle + pick([-0.7, 0.7]), 2);
    }
    paths.push(path);
    return path;
  };
  const rays = Array.from({ length: 13 }, (_, i) =>
    grow(0, 0, (i / 13) * TAU + rnd(-0.22, 0.22), Math.floor(rnd(4, 8))),
  );
  // Darmiyan mein toote hue gol jor
  [1, 3].forEach((k) =>
    rays.forEach((ray, i) => {
      const next = rays[(i + 1) % rays.length];
      if (Math.random() < 0.7) paths.push([ray[k], next[k]]);
    }),
  );
  // Takkar ki jagah par pisa hua sheesha
  for (let i = 0; i < 60; i++) {
    const a = rnd(0, TAU);
    const d = Math.pow(Math.random(), 2) * 22;
    const px = Math.cos(a) * d;
    const py = Math.sin(a) * d;
    paths.push([[px, py], [px + rnd(-6, 6), py + rnd(-6, 6)]]);
  }
  return { x, y, paths, life: 2.2 };
}

function drawCrack(ctx, c, isDark) {
  ctx.save();
  ctx.translate(c.x, c.y);
  const alpha = Math.min(Math.max(c.life, 0), 1);
  const lines = (dx, color, width) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    c.paths.forEach((path) =>
      path.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x + dx, y + dx)),
    );
    ctx.stroke();
  };
  lines(1.2, `rgba(0,20,40,${alpha * 0.45})`, 1.4); // saaya
  lines(0, `rgba(${isDark ? "255,255,255" : "40,90,120"},${alpha * 0.9})`, 0.7);
  ctx.restore();
}

// Sheesha tootne ki awaz (browser khud banata hai, koi file nahi chahiye)
let audio;
function playShatter() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio = audio || new Ctx();
  audio.resume();
  const now = audio.currentTime;

  // Pehli takkar: tez "crack"
  const buffer = audio.createBuffer(1, audio.sampleRate * 0.35, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 4);
  }
  const noise = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const volume = audio.createGain();
  noise.buffer = buffer;
  filter.type = "highpass";
  filter.frequency.value = 1800;
  volume.gain.value = 0.35;
  noise.connect(filter).connect(volume).connect(audio.destination);
  noise.start(now);

  // Girte tukron ki "chhan chhan"
  for (let i = 0; i < 28; i++) {
    const start = now + Math.pow(Math.random(), 2) * 0.7;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.frequency.value = rnd(2200, 8500);
    gain.gain.setValueAtTime(rnd(0.015, 0.06), start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + rnd(0.04, 0.18));
    osc.connect(gain).connect(audio.destination);
    osc.start(start);
    osc.stop(start + 0.2);
  }
}

// User ko batane wala hint
const HINTS = {
  monochrome: "✨ Click anywhere to burst stars",
  water: "💧 Click anywhere to make ripples",
  glass: "🔨 Click anywhere to break the glass",
  bubble: "🫧 Click anywhere to blow a bubble",
  nature: "🍃 Click anywhere to scatter leaves",
  desert: "🌪️ Click anywhere to kick up sand",
};

export default function ThemeField({ theme, isDark }) {
  const canvasRef = useRef(null);
  const [usedTheme, setUsedTheme] = useState(null); // click ho gaya to hint chhup jaye

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const base = CONFIG[theme] || CONFIG.monochrome;
    // Phone par aadhe se kam particles, taake site na atke
    const cfg = window.innerWidth < 768 ? { ...base, count: Math.ceil(base.count * 0.45) } : base;
    const mouse = { x: 0, y: 0, on: false };
    let width = 0;
    let height = 0;
    let frame;
    let last = performance.now();
    let parts = [];
    let rings = [];
    let cracks = [];
    let dust = [];
    let meteor = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const sizeWatcher = new ResizeObserver(resize);
    sizeWatcher.observe(canvas);

    const spheres = {
      bubble: [makeSphere("236,72,153", 0.65)],
      water: [makeSphere(isDark ? "125,211,252" : "2,132,199", 0.5)],
    }[theme];

    const colors = {
      monochrome: isDark ? ["#fff", "#e4e4e7", "#a1a1aa"] : ["#52525b", "#71717a"],
      nature: ["#22c55e", "#15803d", "#84cc16", "#eab308", "#ea580c"],
      desert: isDark ? ["#fbbf24", "#f59e0b", "#fde68a"] : ["#d97706", "#ea580c", "#b45309"],
    }[theme];

    const create = (x, y, clicked) => {
      const vx = rnd(...cfg.vx);
      const vy = rnd(...cfg.vy);
      const angle = rnd(0, TAU);
      const boom = clicked && cfg.burst > 1 ? rnd(2, 7) : 0;
      return {
        x,
        y,
        baseX: vx,
        baseY: vy,
        vx: vx + Math.cos(angle) * boom,
        vy: vy + Math.sin(angle) * boom,
        r: rnd(...cfg.size),
        angle,
        color: colors && pick(colors),
        sprite: spheres && pick(spheres),
        grow: clicked ? 0 : 1,
        temp: clicked && ["monochrome", "desert", "glass"].includes(theme),
        shape: theme === "glass" ? makeShape() : null,
        spin: rnd(-0.006, 0.006),
        life: 1,
      };
    };

    for (let i = 0; i < cfg.count; i++) {
      parts.push(create(rnd(0, width), rnd(0, height)));
    }

    const draw = (time) => {
      const step = Math.min((time - last) / 16.67, 3);
      last = time;
      ctx.clearRect(0, 0, width, height);

      parts.forEach((p) => {
        // Mouse se bhaagna
        if (mouse.on) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy) || 1;
          const range = cfg.flee + p.r;
          if (d < range) {
            const force = (1 - d / range) * 1.4 * step;
            p.vx += (dx / d) * force;
            p.vy += (dy / d) * force;
          }
        }
        const falling = theme === "glass" && p.temp; // toota hua tukra neeche girta hai
        if (falling) {
          p.vy += 0.5 * step; // bhari sheesha tezi se girta hai
        } else {
          p.vx += (p.baseX - p.vx) * 0.03 * step;
          p.vy += (p.baseY - p.vy) * 0.03 * step;
        }
        const sway = ["monochrome", "desert", "glass"].includes(theme) ? 0 : Math.sin(time / 900 + p.angle) * 0.4;
        p.x += (p.vx + sway) * step;
        p.y += p.vy * step;
        p.grow = Math.min(1, p.grow + 0.06 * step);
        if (p.temp) p.life -= 0.01 * step;
        if (theme === "nature") p.angle += 0.015 * step;
        if (theme === "glass") p.angle += p.spin * (falling ? 25 : 1) * step;

        // Screen se nikle to doosri taraf se wapas
        const m = p.r * 2;
        if (p.x < -m) p.x = width + m;
        if (p.x > width + m) p.x = -m;
        if (p.y < -m) p.y = height + m;
        if (p.y > height + m) p.y = -m;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = Math.max(p.life, 0);
        if (p.shape) {
          drawShard(ctx, p, isDark, time);
        } else if (p.sprite) {
          const d = p.r * 2 * p.grow;
          ctx.globalAlpha = 0.8;
          ctx.drawImage(p.sprite, -d / 2, -d / 2, d, d);
        } else if (theme === "nature") {
          drawLeaf(ctx, p);
        } else if (theme === "desert") {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.r;
          ctx.globalAlpha *= 0.7;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-p.vx * 2.5, -p.vy * 2.5);
          ctx.stroke();
        } else {
          ctx.globalAlpha *= 0.55 + Math.sin(time / 500 + p.angle * 5) * 0.45; // timtimana
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = isDark ? 8 : 0;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      });
      parts = parts.filter((p) => p.life > 0);

      // Water: click par lehrein
      rings = rings.filter((r) => r.life > 0);
      rings.forEach((r) => {
        r.size += 2.5 * step;
        r.life -= 0.012 * step;
        ctx.strokeStyle = `rgba(${isDark ? "186,230,253" : "2,132,199"},${Math.max(r.life, 0)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.size, r.size * 0.45, 0, 0, TAU);
        ctx.stroke();
      });

      // Glass: daraarein dheere dheere ghayab
      cracks = cracks.filter((c) => c.life > 0);
      cracks.forEach((c) => {
        c.life -= 0.012 * step;
        drawCrack(ctx, c, isDark);
      });

      // Bareek kirchiyan
      dust = dust.filter((d) => d.life > 0 && d.y < height);
      dust.forEach((d) => {
        d.vy += 0.45 * step;
        d.vx *= 0.985;
        d.x += d.vx * step;
        d.y += d.vy * step;
        d.life -= 0.018 * step;
        const bright = Math.random() < 0.15 ? 1 : 0.55; // jhilmil
        ctx.strokeStyle = `rgba(${isDark ? "230,245,255" : "30,90,130"},${Math.max(d.life, 0) * bright})`;
        ctx.lineWidth = d.w;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.vx * 0.8, d.y - d.vy * 0.8);
        ctx.stroke();
      });

      // Raat ko toota hua taara
      if (theme === "monochrome" && isDark) {
        if (!meteor && Math.random() < 0.004) meteor = { x: rnd(width * 0.3, width), y: rnd(0, height * 0.4), life: 1 };
        if (meteor) {
          meteor.x -= 9 * step;
          meteor.y += 4 * step;
          meteor.life -= 0.015 * step;
          ctx.strokeStyle = `rgba(255,255,255,${Math.max(meteor.life, 0)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(meteor.x, meteor.y);
          ctx.lineTo(meteor.x + 90, meteor.y - 40);
          ctx.stroke();
          if (meteor.life <= 0) meteor = null;
        }
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    const point = (e) => {
      const box = canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      return { x, y, on: x >= 0 && x <= width && y >= 0 && y <= height };
    };
    const move = (e) => Object.assign(mouse, point(e));
    const leave = () => (mouse.on = false);
    const click = (e) => {
      if (e.target.closest("a, button, nav")) return;
      const { x, y, on } = point(e);
      if (!on) return;
      setUsedTheme(theme);
      if (theme === "glass") {
        // Jis bade sheeshe par click ho wo toot kar gir jaye
        const hit = parts.filter((p) => !p.temp && Math.hypot(p.x - x, p.y - y) < p.r + 40);
        parts = parts.filter((p) => !hit.includes(p));
        hit.forEach((h) => {
          // Bade sheeshe ke asli hisson mein se hi tukre bante hain
          const cos = Math.cos(h.angle);
          const sin = Math.sin(h.angle);
          const pts = h.shape.map(([px, py]) => [px * cos - py * sin, px * sin + py * cos]);
          pts.forEach((pt, i) => {
            const tri = [[0, 0], pt, pts[(i + 1) % pts.length]];
            const cx = (tri[1][0] + tri[2][0]) / 3;
            const cy = (tri[1][1] + tri[2][1]) / 3;
            parts.push({
              ...create(h.x + cx * h.r, h.y + cy * h.r, true),
              r: h.r,
              angle: 0,
              shape: tri.map(([px, py]) => [px - cx, py - cy]),
              vx: cx * 7 + rnd(-1, 1),
              vy: cy * 7 + rnd(-3, 0),
            });
          });
          parts.push(create(rnd(0, width), -h.r)); // us ki jagah naya sheesha
        });
        cracks.push(makeCrack(x, y));
        if (cracks.length > 4) cracks.shift();
        for (let i = 0; i < 110; i++) {
          const a = rnd(0, TAU);
          const v = rnd(1, 13);
          dust.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, w: rnd(0.5, 2), life: 1 });
        }
        if (dust.length > 440) dust.splice(0, dust.length - 440);
        playShatter();
      }
      for (let i = 0; i < cfg.burst; i++) {
        const piece = create(x, y, true);
        if (theme === "glass") piece.r = Math.pow(Math.random(), 2) * 22 + 2;
        parts.push(piece);
      }
      if (theme === "water") rings.push({ x, y, size: 5, life: 1 }, { x, y, size: 25, life: 0.7 });
      // Zyada ho jayen to purane hata do (slow na ho)
      const max = cfg.count + Math.max(cfg.burst * 4, 25);
      while (parts.length > max) {
        const i = parts.findIndex((p) => p.temp);
        parts.splice(i < 0 ? 0 : i, 1);
      }
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("click", click);
    window.addEventListener("pointercancel", leave);
    document.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("click", click);
      window.removeEventListener("pointercancel", leave);
      document.removeEventListener("pointerleave", leave);
    };
  }, [theme, isDark]);

  return (
    <>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div
        className={`absolute top-24 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/30 bg-black/45 px-4 py-2 text-xs md:text-sm font-bold text-white backdrop-blur-md transition-opacity duration-700 ${usedTheme === theme ? "opacity-0" : "opacity-100 animate-pulse"}`}
      >
        {HINTS[theme]}
      </div>
    </>
  );
}

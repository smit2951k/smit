"use client";

import { useEffect, useRef } from "react";

const palette = ["#45382c", "#685647", "#8b7561", "#ad957b", "#d1b99d", "#f1e3ca"];

// Each strand follows the same loop, with a rotating cross-section.
const knots = [
  [0.08, 0.46], [0.22, 0.54], [0.37, 0.56], [0.46, 0.73],
  [0.55, 0.87], [0.62, 0.65], [0.60, 0.33], [0.52, 0.19],
  [0.43, 0.26], [0.39, 0.43], [0.49, 0.22], [0.65, 0.29],
  [0.75, 0.57], [0.83, 0.49], [0.94, 0.46],
];

function spline(index: number, t: number, axis: number) {
  const a = knots[Math.max(0, index - 1)][axis];
  const b = knots[index][axis];
  const c = knots[index + 1][axis];
  const d = knots[Math.min(knots.length - 1, index + 2)][axis];
  return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * b - a - 3 * c + d)));
}

const particles = Array.from({ length: 52800 }, (_, index) => {
  const strand = index % 160;
  const t = Math.floor(index / 160) / 330;
  const step = t * (knots.length - 1);
  const segment = Math.floor(step);
  const phase = strand / 160 * Math.PI * 2 + t * 21;
  const noise = Math.sin(index * 78.233) * 43758.5453;
  const grain = noise - Math.floor(noise);
  const fray = Math.abs(2 * t - 1) ** 5;
  const fiber = strand < 120 && grain > fray * 0.85;
  const twist = Math.sin(t * 32);
  const cross = fiber ? (strand / 120 - 0.5) : Math.cos(phase) * 0.8;
  const ribbon = strand >= 60 && strand < 120;
  const overlap = ribbon ? Math.sin(Math.PI * t) ** 2 : 0;
  return {
    x: spline(segment, step - segment, 0) + overlap * 0.038 + cross * (0.027 + fray * 0.06) * twist + (grain - 0.5) * fray * 0.11,
    y: spline(segment, step - segment, 1) - overlap * 0.105 + (fiber ? 0 : (grain - 0.5) * (0.12 + fray * 0.22)) + cross * (0.13 + fray * 0.2) * Math.cos(t * 32),
    shade: Math.floor(((Math.cos(phase - 0.7) + 1) / 2) * 5.99),
    size: 0.65 + grain ** 5 * 3.5,
    grain,
    fiber,

  };
});
export function HeroSculpture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, frame = 0, strength = 0, target = 0;
    let pointerX = 0, pointerY = 0;

    function draw() {
      frame = 0;
      if (!context) return;
      strength += (target - strength) * 0.16;
      context.clearRect(0, 0, width, height);
      const stride = width < 700 ? 3 : 1;
      for (let index = 0; index < particles.length; index += stride) {
        const point = particles[index];
        const x = point.x * width;
        const y = point.y * height;
        const dx = x - pointerX;
        const dy = y - pointerY;
        const radius = Math.min(width * 0.28, height * 0.68);
        const influence = Math.max(0, 1 - Math.hypot(dx, dy) / radius) ** 1.5 * strength;
        const angle = influence * (1.1 + point.grain * 2.8);
        const stretch = 1 + influence * (0.8 + point.grain * 2.4);
        const px = pointerX + (dx * Math.cos(angle) - dy * Math.sin(angle)) * stretch;
        const py = pointerY + (dx * Math.sin(angle) + dy * Math.cos(angle)) * stretch;
        const color = palette[point.shade];
        const next = particles[index + 160];
        if (point.fiber && next) {
          const separation = Math.min(1, influence * (1.8 + point.grain));
          const tangentX = (next.x - point.x) * width;
          const tangentY = (next.y - point.y) * height;
          const length = 1.15 - separation * 0.62;
          context.strokeStyle = color;
          context.lineWidth = 0.8 + point.grain * 1.05;
          context.lineCap = "round";
          context.beginPath();
          context.moveTo(px, py);
          context.lineTo(
            px + (tangentX * Math.cos(angle) - tangentY * Math.sin(angle)) * length,
            py + (tangentX * Math.sin(angle) + tangentY * Math.cos(angle)) * length,
          );
          context.stroke();
        } else {
          context.fillStyle = color;
          context.beginPath();
          context.arc(px, py, point.size * 0.56, 0, Math.PI * 2);
          context.fill();
        }
      }
      if (Math.abs(target - strength) > 0.004) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    });
    resize.observe(canvas);

    function move(event: PointerEvent) {
      if (motion.matches || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      pointerX = event.clientX - bounds.left;
      pointerY = event.clientY - bounds.top;
      target = 1;
      schedule();
    }

    function leave() {
      target = 0;
      if (motion.matches) strength = 0;
      schedule();
    }

    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    motion.addEventListener("change", leave);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      motion.removeEventListener("change", leave);
    };
  }, []);

  return <canvas className="hero-sculpture" ref={ref} aria-hidden="true" />;
}







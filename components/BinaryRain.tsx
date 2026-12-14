"use client";

import { useEffect, useRef } from "react";

export default function BinaryRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const fontSize = 15;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.ceil(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -40));
    };

    resize();
    window.addEventListener("resize", resize);

    let animationId: number;
    let lastTime = 0;
    const frameInterval = 55; // ~18fps for classic crisp cyber terminal rain

    const draw = (timestamp: number) => {
      animationId = requestAnimationFrame(draw);
      if (timestamp - lastTime < frameInterval) return;
      lastTime = timestamp;

      // Subtle fade trail
      ctx.fillStyle = "rgba(5, 5, 10, 0.12)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `600 ${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const bit = Math.random() > 0.5 ? "1" : "0";
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Occasional cyber yellow or anime pink highlight, mostly neon cyan
        const roll = Math.random();
        if (roll > 0.96) {
          ctx.fillStyle = "rgba(252, 238, 10, 0.85)";
        } else if (roll > 0.92) {
          ctx.fillStyle = "rgba(255, 42, 133, 0.75)";
        } else {
          ctx.fillStyle = "rgba(0, 240, 255, 0.45)";
        }

        ctx.fillText(bit, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-60"
    />
  );
}


import { useEffect, useRef } from "react";

const CHARS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789{}[]<>/\\+=*&%";

export default function MatrixBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId;
    let lastFrame = 0;

    const cellWidth = 17;
    const cellHeight = 21;

    let columns = 0;
    let rows = 0;
    let characters = [];

    const pointer = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(width / cellWidth);
      rows = Math.ceil(height / cellHeight);

      characters = Array.from(
        { length: columns * rows },
        () => ({
          char: CHARS[Math.floor(Math.random() * CHARS.length)],
          opacity: 0.08 + Math.random() * 0.16,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.8,
        })
      );

      draw();
    };

    const draw = (timestamp = 0) => {
      ctx.clearRect(0, 0, width, height);

      ctx.font = "13px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const radius = 190;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const index = row * columns + col;
          const item = characters[index];

          const x = col * cellWidth + cellWidth / 2;
          const y = row * cellHeight + cellHeight / 2;

          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          const influence = pointer.active
            ? Math.max(0, 1 - distance / radius)
            : 0;

          const ambient =
            0.5 + 0.5 * Math.sin(
              timestamp * 0.001 * item.speed + item.phase
            );

          const alpha =
            item.opacity * (0.65 + ambient * 0.35) +
            influence * 0.85;

            // Magnification effect
const scale = 1 + influence * 1.2;

// Slight displacement away from cursor
const push = influence * 5;

const angle = Math.atan2(dy, dx);

const drawX = x + Math.cos(angle) * push;
const drawY = y + Math.sin(angle) * push;

          if (Math.random() < 0.0008) {
            item.char = CHARS[
              Math.floor(Math.random() * CHARS.length)
            ];
          }

          if (influence > 0.05) {
            ctx.shadowBlur = 5 + influence * 17;
            ctx.shadowColor = `rgba(80, 255, 140, ${influence})`;

            ctx.fillStyle =
              influence > 0.65
                ? `rgba(220, 255, 230, ${alpha})`
                : `rgba(75, 255, 130, ${alpha})`;
          } else {
            ctx.shadowBlur = 0;
            ctx.fillStyle = `rgba(75, 170, 100, ${alpha})`;
          }
ctx.save();

ctx.translate(drawX, drawY);
ctx.scale(scale, scale);

ctx.fillText(item.char, 0, 0);

ctx.restore();
        }
      }

      ctx.shadowBlur = 0;
    };

    const animate = (timestamp) => {
      if (timestamp - lastFrame >= 33) {
        draw(timestamp);
        lastFrame = timestamp;
      }

      animationId = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;

      if (reducedMotion) draw();
    };

    const handlePointerLeave = () => {
      pointer.active = false;

      if (reducedMotion) draw();
    };

    resize();

    if (!reducedMotion) {
      animationId = requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pf-matrix-background"
      aria-hidden="true"
    />
  );
}

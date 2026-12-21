import { useEffect, useRef } from "react";
import "../styles/NeonCursor.css";

export default function NeonCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!canvas || !context || !hasFinePointer || prefersReducedMotion) return undefined;

    const pointer = { x: 0, y: 0, active: false, overEditable: false };
    const particles = [];
    let lastPosition = null;
    let animationFrame = 0;
    let lastFrameTime = 0;
    let pixelRatio = 1;
    let canvasWidth = 0;
    let canvasHeight = 0;

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = canvasWidth * pixelRatio;
      canvas.height = canvasHeight * pixelRatio;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const addParticle = (x, y) => {
      const maxLife = 18 + Math.random() * 18;
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.65) * 1.2,
        size: 1.2 + Math.random() * 1.8,
        life: maxLife,
        maxLife,
        rotation: Math.random() * Math.PI,
        phase: Math.random() * Math.PI * 2,
      });

      if (particles.length > 100) particles.shift();
    };

    const drawCursor = () => {
      if (!pointer.active || pointer.overEditable) return;

      context.save();
      context.shadowColor = "#ff1744";
      context.shadowBlur = 18;
      context.strokeStyle = "rgba(255, 35, 75, 0.82)";
      context.lineWidth = 1.3;
      context.beginPath();
      context.arc(pointer.x, pointer.y, 8, 0, Math.PI * 2);
      context.stroke();

      context.shadowBlur = 10;
      context.fillStyle = "#ff3158";
      context.beginPath();
      context.arc(pointer.x, pointer.y, 2.4, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawSparkle = (particle, time) => {
      const opacity = Math.max(0, particle.life / particle.maxLife);
      const twinkle = 0.55 + Math.sin(time / 55 + particle.phase) * 0.45;

      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.globalAlpha = opacity * twinkle;
      context.shadowColor = "#ff1744";
      context.shadowBlur = 9;
      context.strokeStyle = "#ff5270";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(-particle.size * 1.8, 0);
      context.lineTo(particle.size * 1.8, 0);
      context.moveTo(0, -particle.size * 1.8);
      context.lineTo(0, particle.size * 1.8);
      context.stroke();

      context.fillStyle = "#fff0f3";
      context.beginPath();
      context.arc(0, 0, particle.size * 0.55, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    const drawFrame = (time) => {
      animationFrame = 0;
      const frameScale = lastFrameTime ? Math.min((time - lastFrameTime) / 16.67, 2.5) : 1;
      lastFrameTime = time;
      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.globalCompositeOperation = "lighter";

      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.life -= frameScale;
        particle.x += particle.vx * frameScale;
        particle.y += particle.vy * frameScale;
        particle.vy += 0.018 * frameScale;

        if (particle.life <= 0) {
          particles.splice(index, 1);
        } else {
          drawSparkle(particle, time);
        }
      }

      drawCursor();
      context.globalCompositeOperation = "source-over";

      if (particles.length > 0) {
        animationFrame = window.requestAnimationFrame(drawFrame);
      } else {
        lastFrameTime = 0;
      }
    };

    const requestDraw = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(drawFrame);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;

      const target = event.target;
      pointer.overEditable = target instanceof Element
        && Boolean(target.closest("input, textarea, select, [contenteditable='true'], [role='textbox']"));

      if (pointer.overEditable) {
        pointer.active = false;
        lastPosition = null;
        particles.length = 0;
        requestDraw();
        return;
      }

      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;

      if (lastPosition) {
        const distance = Math.hypot(pointer.x - lastPosition.x, pointer.y - lastPosition.y);
        const steps = Math.min(7, Math.max(1, Math.ceil(distance / 16)));

        for (let step = 1; step <= steps; step += 1) {
          const progress = step / steps;
          addParticle(
            lastPosition.x + (pointer.x - lastPosition.x) * progress,
            lastPosition.y + (pointer.y - lastPosition.y) * progress,
          );
        }
      } else {
        addParticle(pointer.x, pointer.y);
      }

      lastPosition = { x: pointer.x, y: pointer.y };
      requestDraw();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.overEditable = false;
      lastPosition = null;
      requestDraw();
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", handlePointerLeave);
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", handlePointerLeave);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return <canvas className="neon-cursor-canvas" ref={canvasRef} aria-hidden="true" />;
}

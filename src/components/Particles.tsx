import React, { useEffect, useRef } from "react";

interface ParticlesProps {
  particleCount?: number;
  particleColors?: string[];
  particleBaseSize?: number;
  twinkle?: number;
  driftSpeed?: number;
  opacity?: number;
  paused?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  phase: number;
  twinkleSpeed: number;
  color: string;
  alpha: number;
}

export const Particles: React.FC<ParticlesProps> = ({
  particleCount = 260,
  particleColors = ["#ffffff", "#93c5fd", "#c4b5fd"],
  particleBaseSize = 40,
  twinkle = 0.45,
  driftSpeed = 0.55,
  opacity = 1,
  paused = false,
  className = "",
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cfgRef = useRef({
    particleCount,
    particleColors,
    particleBaseSize,
    twinkle,
    driftSpeed,
    opacity,
    paused,
  });
  cfgRef.current = {
    particleCount,
    particleColors,
    particleBaseSize,
    twinkle,
    driftSpeed,
    opacity,
    paused,
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let rafId = 0;
    let lastTs = 0;
    let clock = 0;

    const stars: Star[] = [];
    const buildStars = () => {
      const cfg = cfgRef.current;
      const target = Math.max(20, Math.min(cfg.particleCount, 600));
      const sizeScale = Math.max(0.6, cfg.particleBaseSize / 40);
      stars.length = 0;
      for (let i = 0; i < target; i++) {
        const depth = 0.25 + Math.random() * 0.85;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: (0.45 + Math.random() * 1.45) * depth * sizeScale,
          speedY: (8 + Math.random() * 22) * depth,
          speedX: (Math.random() - 0.5) * 4,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.2 + Math.random() * 2.8,
          color: cfg.particleColors[i % cfg.particleColors.length] || "#ffffff",
          alpha: 0.3 + Math.random() * 0.7,
        });
      }
    };

    const draw = () => {
      const cfg = cfgRef.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const tw =
          1 - cfg.twinkle * 0.55 * (0.5 + 0.5 * Math.sin(clock * s.twinkleSpeed + s.phase));
        const a = Math.max(0.05, Math.min(1, s.alpha * tw * cfg.opacity));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();

        if (s.radius > 1.35) {
          ctx.globalAlpha = a * 0.22;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const tick = (now: number) => {
      rafId = 0;
      if (document.hidden) return;
      const cfg = cfgRef.current;
      const dt = lastTs ? Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000)) : 1 / 60;
      lastTs = now;

      if (!cfg.paused && !reducedMotion) {
        clock += dt;
        const speedMult = cfg.driftSpeed;
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.y -= s.speedY * speedMult * dt;
          s.x += s.speedX * speedMult * dt;
          if (s.y < -6) {
            s.y = height + 6;
            s.x = Math.random() * width;
          }
          if (s.x < -6) s.x = width + 6;
          if (s.x > width + 6) s.x = -6;
        }
      }

      draw();
      rafId = requestAnimationFrame(tick);
    };

    const handleResize = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      buildStars();
      draw();
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);
    handleResize();
    rafId = requestAnimationFrame(tick);

    const onVis = () => {
      if (!document.hidden && !rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [particleCount, particleColors.join(","), particleBaseSize]);

  return (
    <div
      ref={containerRef}
      className={`particles-container${className ? ` ${className}` : ""}`}
      style={style}
    >
      <canvas ref={canvasRef} className="particles-canvas" aria-hidden="true" />
    </div>
  );
};

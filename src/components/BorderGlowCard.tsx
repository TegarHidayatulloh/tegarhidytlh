import React, { useCallback, useEffect, useRef } from "react";

interface BorderGlowCardProps {
  as?: "div" | "article";
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  fillOpacity?: number;
}

const GRADIENT_POSITIONS = [
  "80% 55%",
  "69% 34%",
  "8% 6%",
  "41% 38%",
  "86% 85%",
  "82% 18%",
  "51% 4%",
];
const GRADIENT_KEYS = [
  "--gradient-one",
  "--gradient-two",
  "--gradient-three",
  "--gradient-four",
  "--gradient-five",
  "--gradient-six",
  "--gradient-seven",
];
const GRADIENT_IDX = [0, 1, 2, 0, 1, 2, 1];

function buildGlowVars(glowColor: string, intensity: number): Record<string, string> {
  const m = glowColor.match(/([\d.]+)\s+([\d.]+)%?\s+([\d.]+)%?/);
  const hue = m ? Number.parseFloat(m[1]) : 40;
  const sat = m ? Number.parseFloat(m[2]) : 80;
  const light = m ? Number.parseFloat(m[3]) : 80;

  const stops = [100, 60, 50, 40, 30, 20, 10];
  const suffixes = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  return Object.fromEntries(
    stops.map((alpha, idx) => [
      `--glow-color${suffixes[idx]}`,
      `hsl(${hue}deg ${sat}% ${light}% / ${Math.min(alpha * intensity, 100)}%)`,
    ])
  );
}

function buildGradientVars(colors: string[]): Record<string, string> {
  const list = colors.length ? colors : ["#c084fc"];
  const map = Object.fromEntries(
    GRADIENT_KEYS.map((key, idx) => {
      const col = list[Math.min(GRADIENT_IDX[idx], list.length - 1)];
      return [key, `radial-gradient(at ${GRADIENT_POSITIONS[idx]}, ${col} 0px, transparent 50%)`];
    })
  );
  map["--gradient-base"] = `linear-gradient(${list[0]} 0 100%)`;
  return map;
}

export const BorderGlowCard: React.FC<BorderGlowCardProps> = ({
  as = "div",
  children,
  className = "",
  style,
  edgeSensitivity = 30,
  glowColor = "40 80 80",
  backgroundColor = "#120F17",
  borderRadius = 28,
  glowRadius = 40,
  glowIntensity = 1,
  coneSpread = 25,
  animated = false,
  colors = ["#c084fc", "#f472b6", "#38bdf8"],
  fillOpacity = 0.5,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = x - cx;
    const dy = y - cy;
    const rx = dx === 0 ? Infinity : cx / Math.abs(dx);
    const ry = dy === 0 ? Infinity : cy / Math.abs(dy);
    const proximity = Math.min(Math.max(1 / Math.min(rx, ry), 0), 1);
    const angle = dx === 0 && dy === 0 ? 0 : ((180 / Math.PI) * Math.atan2(dy, dx) + 450) % 360;
    el.style.setProperty("--edge-proximity", (proximity * 100).toFixed(3));
    el.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
  }, []);

  useEffect(() => {
    if (!animated || !ref.current) return;
    const el = ref.current;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      const t = ((now - start) % 5000) / 5000;
      el.classList.add("sweep-active");
      el.style.setProperty("--cursor-angle", `${110 + 360 * t}deg`);
      el.style.setProperty("--edge-proximity", "100");
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      el.classList.remove("sweep-active");
    };
  }, [animated]);

  const Tag = as;
  const clampedSensitivity = Math.min(Math.max(edgeSensitivity, 0), 79);
  const glowVars = buildGlowVars(glowColor, Math.max(0, glowIntensity));
  const gradientVars = buildGradientVars(colors);

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      onPointerMove={handlePointerMove}
      className={`border-glow-card${className ? ` ${className}` : ""}`}
      style={
        {
          "--card-bg": backgroundColor,
          "--edge-sensitivity": clampedSensitivity,
          "--border-radius": `${borderRadius}px`,
          "--glow-padding": `${glowRadius}px`,
          "--cone-spread": Math.min(Math.max(coneSpread, 0), 100),
          "--fill-opacity": Math.min(Math.max(fillOpacity, 0), 1),
          ...glowVars,
          ...gradientVars,
          ...style,
        } as React.CSSProperties
      }
    >
      <span className="edge-light" aria-hidden="true" />
      <div className="border-glow-inner">{children}</div>
    </Tag>
  );
};

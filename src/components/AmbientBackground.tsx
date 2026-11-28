import React, { useEffect, useState } from "react";
import { Particles } from "./Particles";
import { useTheme } from "../context/ThemeContext";

const METEORS = [
  { top: "-8%", left: "8%", duration: "9s", delay: "-3s" },
  { top: "-12%", left: "35%", duration: "11s", delay: "-9s" },
  { top: "12%", left: "-10%", duration: "10s", delay: "-6s" },
  { top: "28%", left: "4%", duration: "12s", delay: "-10s" },
  { top: "-14%", left: "54%", duration: "10s", delay: "-2s" },
  { top: "-6%", left: "78%", duration: "12s", delay: "-7s" },
  { top: "8%", left: "18%", duration: "11s", delay: "-5s" },
  { top: "22%", left: "-8%", duration: "9s", delay: "-8s" },
  { top: "-10%", left: "92%", duration: "13s", delay: "-11s" },
  { top: "36%", left: "-12%", duration: "11s", delay: "-4s" },
  { top: "-18%", left: "43%", duration: "8s", delay: "-6s" },
  { top: "4%", left: "3%", duration: "12s", delay: "-1s" },
  { top: "16%", left: "30%", duration: "10s", delay: "-9s" },
  { top: "30%", left: "-6%", duration: "13s", delay: "-12s" },
  { top: "-5%", left: "65%", duration: "9s", delay: "-4s" },
];

export const AmbientBackground: React.FC = () => {
  const { theme } = useTheme();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    let timer = 0;
    const onScroll = () => {
      setIsScrolling(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIsScrolling(false), 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  const isDark = theme === "dark";

  return (
    <>
      <Particles
        particleColors={isDark ? ["#ffffff", "#93c5fd", "#c4b5fd"] : ["#2c67ed", "#3b82f6", "#6366f1"]}
        particleCount={isMobile ? 160 : 320}
        particleBaseSize={isDark ? 42 : 32}
        twinkle={0.45}
        driftSpeed={0.55}
        opacity={isDark ? 1 : 0.45}
        paused={isScrolling}
        className="particles-background"
        style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none" }}
      />
      <div className="meteor-background" aria-hidden="true">
        {METEORS.map((m, idx) => (
          <span
            key={idx}
            className="meteor"
            style={
              {
                "--meteor-top": m.top,
                "--meteor-left": m.left,
                "--meteor-duration": m.duration,
                "--meteor-delay": m.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </>
  );
};

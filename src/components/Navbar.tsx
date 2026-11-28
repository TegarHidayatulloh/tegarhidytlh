import React, { useEffect, useState } from "react";
import gsap from "gsap";
import { Menu, Moon, Send, Sun, Volume2, VolumeX, X } from "lucide-react";
import { GlassSurface } from "./GlassSurface";
import { useSound } from "../context/SoundContext";
import { useLenis } from "../context/LenisContext";
import { useTheme } from "../context/ThemeContext";

const NAV_ITEMS = [
  { name: "Home", href: "#Home" },
  { name: "About", href: "#About" },
  { name: "Portfolio", section: "Portofolio", href: "#Portofolio" },
  { name: "Contact", href: "#Contact" },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { soundEnabled, toggleSound } = useSound();
  const { theme, toggleTheme } = useTheme();
  const lenisRef = useLenis();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const ids = ["Home", "About", "Portofolio", "Contact"];
      const threshold = window.innerHeight * 0.38;
      let current = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const pill = document.querySelector(".navbar-link-item.is-active .navbar-active-pill");
    if (!pill) return;
    const tween = gsap.fromTo(
      pill,
      { autoAlpha: 0, scale: 0.82 },
      { autoAlpha: 1, scale: 1, duration: 0.55, ease: "back.out(2)" }
    );
    return () => {
      tween.kill();
      gsap.set(pill, { clearProps: "all" });
    };
  }, [activeSection]);

  const scrollToTarget = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (!target) return;
    const lenis = lenisRef?.current;
    if (lenis) {
      lenis.scrollTo(target as HTMLElement);
    } else {
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  };

  return (
    <header className={`navbar-root ${scrolled ? "navbar-scrolled" : ""}`}>
      <GlassSurface
        className="navbar-container"
        width="var(--navbar-width)"
        height="auto"
        borderRadius={999}
        blur={14}
        distortionScale={-70}
        displace={0.25}
        greenOffset={4}
        blueOffset={8}
        backgroundOpacity={scrolled ? 0.12 : 0.08}
      >
        <nav className="navbar-links" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === (item.section || item.name);
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToTarget(e, item.href)}
                className={`navbar-link-item ${isActive ? "is-active" : ""}`}
              >
                <span>{item.name}</span>
                {isActive && <span className="navbar-active-pill" />}
              </a>
            );
          })}
        </nav>

        <span className="navbar-mobile-brand" aria-label="Tegar Hidayatulloh">
          Tegar.dev
        </span>

        <div className="navbar-actions">
          <span className="navbar-actions-divider" aria-hidden="true" />
          <button
            type="button"
            onClick={toggleTheme}
            className="navbar-icon-btn"
            title={theme === "dark" ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}
            aria-label={theme === "dark" ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap"}
          >
            {theme === "dark" ? (
              <Sun size={16} className="text-blue-400" />
            ) : (
              <Moon size={16} className="text-blue-400" />
            )}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            className="navbar-icon-btn"
            title={soundEnabled ? "Matikan Suara SFX" : "Nyalakan Suara SFX"}
            aria-label={soundEnabled ? "Matikan suara" : "Nyalakan suara"}
            aria-pressed={soundEnabled}
          >
            {soundEnabled ? <Volume2 size={16} className="text-blue-400" /> : <VolumeX size={16} />}
          </button>
          <button
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </GlassSurface>

      <div className={`navbar-mobile-menu ${mobileOpen ? "is-open" : ""}`}>
        <GlassSurface
          className="navbar-mobile-glass"
          width="100%"
          height="auto"
          borderRadius={20}
          blur={14}
          distortionScale={-70}
          displace={0.25}
          greenOffset={4}
          blueOffset={8}
          backgroundOpacity={0.08}
        >
          <div className="navbar-mobile-inner">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === (item.section || item.name);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToTarget(e, item.href)}
                  className={`navbar-mobile-link ${isActive ? "is-active" : ""}`}
                >
                  <span>{item.name}</span>
                  {isActive && <span className="navbar-mobile-indicator" />}
                </a>
              );
            })}
            <div className="navbar-mobile-footer">
              <a
                href="#Contact"
                onClick={(e) => scrollToTarget(e, "#Contact")}
                className="navbar-mobile-cta"
              >
                <span>Hubungi Saya</span>
                <Send size={14} />
              </a>
            </div>
          </div>
        </GlassSurface>
      </div>
    </header>
  );
};

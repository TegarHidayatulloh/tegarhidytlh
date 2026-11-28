import React, { useState, useEffect } from "react";
import { Sun, Moon, ArrowUpRight } from "lucide-react";

interface HeaderProps {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("01");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "HOME", num: "01", href: "#hero" },
    { label: "STUDIO", num: "02", href: "#about" },
    { label: "PORTFOLIO", num: "03", href: "#works" },
    { label: "CAPABILITIES", num: "04", href: "#disciplines" },
    { label: "CONTACT", num: "05", href: "#contact" },
  ];

  return (
    <>
      <header className={`cb-site-header ${isScrolled ? "is-scrolled" : "is-hero"}`}>
        <div className="cb-site-header__inner">
          {/* Logo */}
          <a href="#hero" className="cb-site-header__logo">
            <span className="logo-brand">Tegar Hidayatulloh</span>
          </a>

          {/* Clean Right-Aligned Navigation */}
          <nav className="cb-site-header__nav">
            <ul className="cb-site-header__menu">
              {navItems.map((item) => (
                <li
                  key={item.num}
                  className={`menu-item ${activeNav === item.num ? "current-menu-item" : ""}`}
                >
                  <a
                    href={item.href}
                    onClick={() => setActiveNav(item.num)}
                  >
                    <span>{item.num}</span> {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="cb-site-header__extra">
              <button
                onClick={toggleTheme}
                className="theme-btn"
                aria-label="Toggle theme"
                title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
              >
                {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
              </button>

              {/* Gertix 4-Dot Grid Burger Button */}
              <button
                className="cb-site-header__burger"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation"
                aria-expanded={mobileMenuOpen}
              >
                <svg width="22" height="22" viewBox="0 0 40 40" fill="none">
                  <circle cx="14" cy="14" r="3.5" fill="currentColor" />
                  <circle cx="26" cy="14" r="3.5" fill="currentColor" />
                  <circle cx="14" cy="26" r="3.5" fill="currentColor" />
                  <circle cx="26" cy="26" r="3.5" fill="currentColor" />
                </svg>
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`cb-mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <ul className="cb-mobile-drawer__menu">
          {navItems.map((item) => (
            <li key={item.num}>
              <a
                href={item.href}
                className="cb-mobile-drawer__link"
                onClick={() => {
                  setActiveNav(item.num);
                  setMobileMenuOpen(false);
                }}
              >
                <span>{item.num} {item.label}</span>
                <ArrowUpRight size={18} />
              </a>
            </li>
          ))}
        </ul>

        <div className="cb-mobile-drawer__footer">
          <span>JOMBANG, EAST JAVA — INDONESIA</span>
          <a
            href="mailto:tegarhidayatulloh@gmail.com"
            className="cb-pill cb-pill--accent"
          >
            LET'S TALK
          </a>
        </div>
      </div>
    </>
  );
};

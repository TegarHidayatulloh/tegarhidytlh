import React from "react";
import { ArrowUp, Mail, MessageSquare, Sparkles } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { useLenis } from "../context/LenisContext";

export const Footer: React.FC = () => {
  const lenisRef = useLenis();

  const scrollToTop = () => {
    const lenis = lenisRef?.current;
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }
  };

  return (
    <footer className="footer-root">
      <div className="footer-container">
        <div className="footer-top-row">
          <div className="footer-brand-wrap">
            <div className="footer-logo">
              <Sparkles size={18} className="text-blue-400" />
              <span className="footer-brand-title">{PROFILE.name}</span>
            </div>
            <p className="footer-tagline">
              Lulusan S1 Sistem Informasi UNHASY (IPK 3.88) — Menggabungkan Web Development,
              Infrastruktur Jaringan, Desain Grafis, dan Social Media Management.
            </p>
          </div>

          <div className="footer-nav-col">
            <span className="footer-col-heading">Navigasi</span>
            <div className="footer-links-list">
              <a href="#Home">Beranda</a>
              <a href="#About">Tentang Saya</a>
              <a href="#Portofolio">Portofolio</a>
              <a href="#Contact">Kontak</a>
            </div>
          </div>

          <div className="footer-nav-col">
            <span className="footer-col-heading">Terhubung</span>
            <div className="footer-social-row">
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                aria-label="Instagram"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${PROFILE.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <MessageSquare size={16} />
              </a>
              <a href={`mailto:${PROFILE.email}`} title="Email" aria-label="Email">
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p className="footer-copyright">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </p>
          <button type="button" onClick={scrollToTop} className="footer-back-to-top">
            <span>Kembali ke Atas</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

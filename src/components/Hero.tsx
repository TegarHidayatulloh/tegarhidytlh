import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Mail, MessageSquare, Send } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const Lanyard = lazy(() => import("./Lanyard").then((m) => ({ default: m.Lanyard })));

interface HeroProps {
  lanyardIntroStarted: boolean;
}

const GithubIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const InstagramIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const Hero: React.FC<HeroProps> = ({ lanyardIntroStarted }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stepTypewriter = useCallback(() => {
    const word = PROFILE.roles[roleIdx];
    if (isTyping) {
      if (charIdx < word.length) {
        setTypedText((prev) => prev + word[charIdx]);
        setCharIdx((prev) => prev + 1);
      }
    } else if (charIdx > 0) {
      setTypedText((prev) => prev.slice(0, -1));
      setCharIdx((prev) => prev - 1);
    } else {
      setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
      setIsTyping(true);
    }
  }, [charIdx, isTyping, roleIdx]);

  useEffect(() => {
    if (!inView) return;
    const word = PROFILE.roles[roleIdx];
    const doneTyping = isTyping && charIdx >= word.length;
    const timer = window.setTimeout(
      () => {
        if (doneTyping) setIsTyping(false);
        else stepTypewriter();
      },
      doneTyping ? 2000 : isTyping ? 90 : 45
    );
    return () => window.clearTimeout(timer);
  }, [charIdx, stepTypewriter, inView, isTyping, roleIdx]);

  const socials = [
    { icon: InstagramIcon, link: PROFILE.instagramUrl, label: "Instagram" },
    { icon: MessageSquare, link: `https://wa.me/${PROFILE.whatsapp}`, label: "WhatsApp" },
    { icon: Mail, link: `mailto:${PROFILE.email}`, label: "Email" },
    { icon: GithubIcon, link: PROFILE.githubUrl, label: "GitHub" },
  ];

  return (
    <section ref={sectionRef} className="hero-root-section" id="Home">
      <section
        className={`lanyard-card-container${isMobile ? " is-mobile" : ""}`}
        aria-label="Interactive 3D Lanyard Tegar Hidayatulloh"
      >
        <div className="lanyard-viewport">
          {lanyardIntroStarted && (
            <Suspense fallback={null}>
              <Lanyard
                photoUrl="/tegar-photo.jpg"
                anchor={isMobile ? "center" : "right"}
                intro={lanyardIntroStarted}
              />
            </Suspense>
          )}
        </div>
      </section>

      <div className="hero-container-inner">
        <div className="hero-text-col">
          <div className="hero-heading-group">
            <h1 className="hero-h1-gradient">Welcome to</h1>
            <h1 className="hero-h1-white">My Portfolio</h1>
          </div>

          <div className="hero-typewriter-row">
            <span className="hero-typewriter-text">{typedText}</span>
            <span className="hero-typewriter-cursor" />
          </div>

          <p className="hero-description-copy">
            Saya <strong>Tegar Hidayatulloh</strong> — lulusan S1 Sistem Informasi Universitas Hasyim
            Asy&apos;ari (UNHASY) dengan IPK 3.88. Memadukan keahlian Web Development (Laravel &amp;
            CodeIgniter), Teknisi Jaringan, Desain Grafis (Brand Softfire), dan Social Media
            Management untuk menciptakan solusi digital yang fungsional sekaligus berkarakter.
          </p>

          <div className="hero-action-row">
            <a href="#Portofolio" className="hero-btn-primary">
              <span>Lihat Projek</span>
              <ArrowRight size={16} />
            </a>
            <a href="#Contact" className="hero-btn-secondary">
              <span>Hubungi Saya</span>
              <Send size={15} />
            </a>
          </div>

          <div className="hero-find-me-wrap">
            <span className="hero-find-me-label">Find me</span>
            <div className="hero-social-buttons">
              {socials.map((s) => {
                const IconComp = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.link}
                    target={s.link.startsWith("mailto:") ? undefined : "_blank"}
                    rel={s.link.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className="hero-social-icon-btn"
                    aria-label={s.label}
                    title={s.label}
                  >
                    <IconComp size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

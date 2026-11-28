import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SoundProvider } from "./context/SoundContext";
import { ThemeProvider } from "./context/ThemeContext";
import { LenisProvider } from "./context/LenisContext";
import { AmbientBackground } from "./components/AmbientBackground";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { SpotifySection } from "./components/SpotifySection";
import { Portfolio } from "./components/Portfolio";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ProjectDetailPage } from "./components/ProjectDetailPage";
import { PROJECTS } from "./data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

function useScrollReveals(containerRef: React.RefObject<HTMLDivElement | null>, enabled: boolean) {
  useEffect(() => {
    const root = containerRef.current;
    if (!enabled || !root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const revealSection = (sectionSel: string, titleSel: string, bodySel: string) => {
      const sec = root.querySelector(sectionSel);
      if (!sec) return;
      const titles = sec.querySelectorAll(titleSel);
      const bodies = sec.querySelectorAll(bodySel);
      if (!titles.length && !bodies.length) return;
      const triggerEl = titles[0] || sec;

      const animateGroup = (els: NodeListOf<Element>, offsetPx = 0, stagger = 0.12) => {
        if (!els.length) return;
        gsap.fromTo(
          els,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            stagger,
            ease: "power3.out",
            scrollTrigger: {
              trigger: triggerEl,
              start: `top bottom-=${120 + offsetPx}`,
              toggleActions: "play none none reverse",
            },
          }
        );
      };

      animateGroup(titles, 0, 0.08);
      animateGroup(bodies, 90, 0.12);
    };

    const ctx = gsap.context(() => {
      revealSection(".about-root-section", ".section-display-title", ".about-intro, .about-portrait-stage, .about-bio");
      revealSection(".experience-section", ".experience-group h2", ".experience-card, .experience-stat-card");
      revealSection(".spotify-section", ".spotify-copy h2", ".spotify-card");
      revealSection(
        ".portfolio-root-section",
        ".section-display-title",
        ".portfolio-tab-bar, .portfolio-projects-view, .portfolio-skills-view, .portfolio-certificates-view, .portfolio-awards-view"
      );
      revealSection(".contact-root-section", ".section-display-title", ".contact-panel");

      const commentsPanel = root.querySelector(".contact-comments-panel");
      if (commentsPanel) {
        gsap.fromTo(
          commentsPanel,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: commentsPanel,
              start: "top bottom-=210",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, root);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [enabled, containerRef]);
}

const HomePage: React.FC<{ onOpenProject: (id: string) => void }> = ({ onOpenProject }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [introDone, setIntroDone] = useState(
    () => sessionStorage.getItem("tegar-portfolio-intro-finished") === "true"
  );
  const [lanyardStarted, setLanyardStarted] = useState(introDone);

  useScrollReveals(containerRef, introDone);

  return (
    <div ref={containerRef} className="home-page-container">
      <div className="gsap-ambient" aria-hidden="true">
        <span className="gsap-ambient-orb gsap-ambient-orb-one" />
        <span className="gsap-ambient-orb gsap-ambient-orb-two" />
        <span className="gsap-ambient-orb gsap-ambient-orb-three" />
      </div>

      <AmbientBackground />

      <div className="home-ui-scale">
        {!introDone && (
          <WelcomeScreen
            onComplete={() => {
              sessionStorage.setItem("tegar-portfolio-intro-finished", "true");
              setIntroDone(true);
            }}
            onExitAnimationStart={() => setLanyardStarted(true)}
          />
        )}

        <Navbar />

        <main>
          <Hero lanyardIntroStarted={lanyardStarted} />
          <About />
          <Experience />
          <SpotifySection />
          <Portfolio onOpenProject={onOpenProject} />
          <Contact />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(() => {
    const m = window.location.hash.match(/^#project\/([^/]+)$/);
    return m ? decodeURIComponent(m[1]) : null;
  });

  useEffect(() => {
    const onHashOrPop = () => {
      const m = window.location.hash.match(/^#project\/([^/]+)$/);
      setSelectedProjectId(m ? decodeURIComponent(m[1]) : null);
    };
    window.addEventListener("popstate", onHashOrPop);
    window.addEventListener("hashchange", onHashOrPop);
    return () => {
      window.removeEventListener("popstate", onHashOrPop);
      window.removeEventListener("hashchange", onHashOrPop);
    };
  }, []);

  const openProject = (id: string) => {
    window.history.pushState({ fromPortfolio: true }, "", `#project/${encodeURIComponent(id)}`);
    setSelectedProjectId(id);
    window.scrollTo(0, 0);
  };

  const closeProject = () => {
    if (window.history.state?.fromPortfolio) {
      window.history.back();
    } else {
      window.history.pushState({}, "", "#Portofolio");
      setSelectedProjectId(null);
      window.requestAnimationFrame(() => {
        document.getElementById("Portofolio")?.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  const activeProject = selectedProjectId ? PROJECTS.find((p) => p.id === selectedProjectId) : null;

  return (
    <SoundProvider>
      <ThemeProvider>
        {activeProject ? (
          <ProjectDetailPage project={activeProject} onBack={closeProject} />
        ) : (
          <LenisProvider>
            <HomePage onOpenProject={openProject} />
          </LenisProvider>
        )}
      </ThemeProvider>
    </SoundProvider>
  );
}

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Award,
  Code2,
  Eye,
  FolderKanban,
  LucideIcon,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  AchievementItem,
  CERTIFICATES,
  CertificateItem,
  PROJECTS,
  SKILLS,
} from "../data/portfolioData";
import { BorderGlowCard } from "./BorderGlowCard";
import { LiquidMetalBorder } from "./LiquidMetalBorder";
import { SkeletonImage } from "./SkeletonImage";
import { useTheme } from "../context/ThemeContext";

gsap.registerPlugin(ScrollTrigger);

interface PortfolioProps {
  onOpenProject: (projectId: string) => void;
}

type TabId = "projects" | "certificates" | "awards" | "skills";

type ModalPayload =
  | { kind: "certificate"; item: CertificateItem }
  | { kind: "achievement"; item: AchievementItem }
  | null;

export const Portfolio: React.FC<PortfolioProps> = ({ onOpenProject }) => {
  const { theme } = useTheme();
  const sectionRef = useRef<HTMLElement>(null);
  const prevTabRef = useRef<TabId | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("projects");
  const [viewerItem, setViewerItem] = useState<ModalPayload>(null);

  useEffect(() => {
    const prev = prevTabRef.current;
    prevTabRef.current = activeTab;
    if (!prev || prev === activeTab) return;

    const root = sectionRef.current;
    const view = root?.querySelector(`.portfolio-${activeTab}-view`);
    const cardSelector =
      activeTab === "projects"
        ? ".portfolio-project-card"
        : activeTab === "skills"
        ? ".portfolio-skill-card"
        : ".portfolio-cert-card";
    const cards = view?.querySelectorAll(cardSelector);
    if (!cards?.length || !root) return;

    const desktop = !window.matchMedia("(max-width: 767px)").matches;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { autoAlpha: 0, y: 28, scale: 0.94, ...(desktop ? { filter: "blur(5px)" } : {}) },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          ...(desktop ? { filter: "blur(0px)" } : {}),
          duration: 0.52,
          stagger: { each: 0.065, from: "start" },
          ease: "power3.out",
          clearProps: "transform,opacity,visibility,filter",
        }
      );

      const media = view?.querySelectorAll(
        ".portfolio-card-thumbnail-image, .portfolio-skill-logo, .portfolio-cert-preview-image"
      );
      if (media?.length) {
        gsap.fromTo(
          media,
          { scale: 0.86, autoAlpha: 0 },
          {
            scale: 1,
            autoAlpha: 1,
            duration: 0.58,
            stagger: { each: 0.055, from: "start" },
            ease: "back.out(1.4)",
            clearProps: "transform,opacity,visibility",
          }
        );
      }

      const activeBtn = root.querySelector(".portfolio-tab-btn.is-active");
      if (activeBtn) {
        gsap.fromTo(activeBtn, { scale: 0.95 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
      }
    }, root);

    return () => ctx.revert();
  }, [activeTab]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
  }, [activeTab]);

  useEffect(() => {
    if (!viewerItem) return;
    const bodyOv = document.body.style.overflow;
    const htmlOv = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewerItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = bodyOv;
      document.documentElement.style.overflow = htmlOv;
    };
  }, [viewerItem]);

  const tabs: { id: TabId; label: string; icon: LucideIcon }[] = [
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "certificates", label: "Certificates", icon: Award },
    { id: "awards", label: "Achievements", icon: Trophy },
    { id: "skills", label: "Tech Stack", icon: Code2 },
  ];

  return (
    <section
      ref={sectionRef}
      className="portfolio-root-section"
      id="Portofolio"
      aria-labelledby="portfolio-section-heading"
    >
      <div className="portfolio-container-inner">
        <h2 className="section-display-title" id="portfolio-section-heading">
          Portfolio
        </h2>

        <div className="portfolio-tab-bar" role="tablist" aria-label="Kategori portofolio">
          {tabs.map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`portfolio-tab-btn ${isActive ? "is-active" : ""}`}
              >
                <IconComp size={22} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Tab */}
        {activeTab === "projects" && (
          <div className="portfolio-projects-view">
            <div className="portfolio-cards-grid">
              {PROJECTS.map((proj) => (
                <article key={proj.id} className="portfolio-project-card">
                  <LiquidMetalBorder className="portfolio-project-metal-border" />
                  <div className="portfolio-project-card-content">
                    <div
                      className="portfolio-card-thumbnail"
                      style={{ background: proj.gradient }}
                    >
                      <SkeletonImage
                        className="portfolio-card-thumbnail-image"
                        src={proj.image}
                        alt={`Thumbnail ${proj.title}`}
                      />
                    </div>
                    <div className="portfolio-card-body">
                      <h3 className="portfolio-card-title">{proj.title}</h3>
                      <p className="portfolio-card-desc">{proj.description}</p>
                      <button
                        type="button"
                        className="portfolio-details-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProject(proj.id);
                        }}
                      >
                        <span>Details</span>
                        <ArrowRight size={20} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Certificates Tab */}
        {activeTab === "certificates" && (
          <div className="portfolio-certificates-view">
            <div className="portfolio-certificates-grid">
              {CERTIFICATES.map((cert) => (
                <article
                  key={cert.id}
                  className="portfolio-cert-card"
                  role="button"
                  tabIndex={0}
                  aria-label={`Lihat sertifikat ${cert.title}`}
                  onClick={() => setViewerItem({ kind: "certificate", item: cert })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setViewerItem({ kind: "certificate", item: cert });
                    }
                  }}
                >
                  <div
                    className="portfolio-cert-preview"
                    style={{
                      padding: "24px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: "#60a5fa",
                          background: "#2c67ed26",
                          border: "1px solid #2c67ed59",
                          borderRadius: "999px",
                          padding: "4px 10px",
                        }}
                      >
                        {cert.badge}
                      </span>
                      <ShieldCheck size={22} className="text-blue-400" />
                    </div>
                    <div>
                      <div className="cert-card-issuer">
                        {cert.issuer} · {cert.year}
                      </div>
                      <h3 className="cert-card-title">{cert.title}</h3>
                    </div>
                    <span className="portfolio-cert-preview-overlay">
                      Lihat detail
                      <Eye size={18} aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Achievements Tab */}
        {activeTab === "awards" && (
          <div className="portfolio-awards-view">
            <div className="portfolio-certificates-grid">
              {ACHIEVEMENTS.map((ach) => (
                <article
                  key={ach.id}
                  className="portfolio-cert-card"
                  role="button"
                  tabIndex={0}
                  aria-label={`Lihat pencapaian ${ach.title}`}
                  onClick={() => setViewerItem({ kind: "achievement", item: ach })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setViewerItem({ kind: "achievement", item: ach });
                    }
                  }}
                >
                  <div className="portfolio-cert-preview">
                    {ach.image ? (
                      <SkeletonImage
                        className="portfolio-cert-preview-image"
                        src={ach.image}
                        alt={ach.title}
                      />
                    ) : null}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(180deg, rgba(5,8,20,0.25) 0%, rgba(5,8,20,0.88) 70%, rgba(5,8,20,0.96) 100%)",
                        padding: "20px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                      }}
                    >
                      <span
                        style={{
                          width: "fit-content",
                          fontSize: "0.7rem",
                          fontWeight: 700,
                          color: "#38bdf8",
                          background: "#0ea5e924",
                          border: "1px solid #38bdf84d",
                          borderRadius: "999px",
                          padding: "3px 10px",
                          marginBottom: "8px",
                        }}
                      >
                        {ach.badge}
                      </span>
                      <h3 style={{ margin: "0 0 4px", fontSize: "1.1rem", fontWeight: 750, color: "#fff" }}>
                        {ach.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: "0.82rem", color: "#cbd5e1" }}>{ach.event}</p>
                    </div>
                    <span className="portfolio-cert-preview-overlay">
                      Lihat pencapaian
                      <Eye size={18} aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Tab */}
        {activeTab === "skills" && (
          <div className="portfolio-skills-view">
            <div className="portfolio-skills-grid">
              {SKILLS.map((skill) => (
                <BorderGlowCard
                  key={skill.name}
                  as="article"
                  className="portfolio-skill-card"
                  edgeSensitivity={0}
                  glowColor="40 80 80"
                  backgroundColor={theme === "dark" ? "#0e1625" : "#ffffff"}
                  borderRadius={20}
                  glowRadius={28}
                  glowIntensity={theme === "dark" ? 2.2 : 1.1}
                  coneSpread={23}
                  colors={["#c084fc", "#f472b6", "#38bdf8"]}
                >
                  <div className="portfolio-skill-card-content">
                    <div className="portfolio-skill-mark">
                      <SkeletonImage
                        className={`portfolio-skill-logo ${skill.logoClass || ""}`}
                        src={skill.logo}
                        alt=""
                      />
                    </div>
                    <h3 className="portfolio-skill-name">{skill.name}</h3>
                  </div>
                </BorderGlowCard>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Certificates & Achievements */}
      {viewerItem &&
        createPortal(
          <div
            className="portfolio-cert-viewer-backdrop"
            onClick={() => setViewerItem(null)}
          >
            <button
              type="button"
              className="portfolio-cert-viewer-close"
              onClick={() => setViewerItem(null)}
              aria-label="Tutup pratinjau"
            >
              <X size={30} />
            </button>
            <div
              className="portfolio-cert-viewer"
              role="dialog"
              aria-modal="true"
              aria-label={viewerItem.item.title}
              onClick={(e) => e.stopPropagation()}
            >
              {viewerItem.item.image && (
                <img
                  className="portfolio-cert-viewer-image"
                  src={viewerItem.item.image}
                  alt={viewerItem.item.title}
                />
              )}
              <div style={{ padding: "24px 28px" }}>
                <span className="portfolio-modal-badge">{viewerItem.item.badge}</span>
                <h3 style={{ margin: "0 0 8px", fontSize: "1.45rem", color: "#fff", fontWeight: 800 }}>
                  {viewerItem.item.title}
                </h3>
                <p style={{ margin: "0 0 12px", fontSize: "0.9rem", color: "#60a5fa", fontWeight: 600 }}>
                  {viewerItem.kind === "certificate"
                    ? `${viewerItem.item.issuer} · ${viewerItem.item.year}`
                    : `${viewerItem.item.event} · ${viewerItem.item.year}`}
                </p>
                <p style={{ margin: 0, fontSize: "0.96rem", color: "#cbd5e1", lineHeight: 1.65 }}>
                  {viewerItem.item.description}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

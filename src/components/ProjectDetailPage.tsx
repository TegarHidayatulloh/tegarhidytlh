import React, { useEffect } from "react";
import { ArrowLeft, CheckCircle2, ChevronRight, FolderKanban } from "lucide-react";
import { ProjectItem, TECH_ICONS } from "../data/portfolioData";
import { BorderGlowCard } from "./BorderGlowCard";
import { SkeletonImage } from "./SkeletonImage";
import { useTheme } from "../context/ThemeContext";

interface ProjectDetailPageProps {
  project: ProjectItem;
  onBack: () => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ project, onBack }) => {
  const { theme } = useTheme();
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const root = document.documentElement;
      root.style.setProperty("--tech-glow-x", `${e.clientX.toFixed(2)}px`);
      root.style.setProperty("--tech-glow-y", `${e.clientY.toFixed(2)}px`);
      root.style.setProperty("--tech-glow-hue", String(210 + (e.clientX / window.innerWidth) * 100));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      const root = document.documentElement;
      root.style.removeProperty("--tech-glow-x");
      root.style.removeProperty("--tech-glow-y");
      root.style.removeProperty("--tech-glow-hue");
    };
  }, []);

  return (
    <main className="project-detail-page">
      <div className="project-detail-inner">
        <div className="project-detail-breadcrumbs">
          <button type="button" className="project-detail-back" onClick={onBack}>
            <ArrowLeft size={20} aria-hidden="true" />
            <span>Back</span>
          </button>
          <span className="project-detail-crumb-muted">Projects</span>
          <ChevronRight size={18} aria-hidden="true" className="project-detail-crumb-chevron" />
          <span className="project-detail-crumb-current">{project.title}</span>
        </div>

        <div className="project-detail-layout">
          <div className="project-detail-copy">
            <h1 className="project-detail-title">{project.title}</h1>
            <p className="project-detail-description">{project.longDesc}</p>

            {project.highlights.length > 0 && (
              <ul className="project-detail-highlights">
                {project.highlights.map((hl, idx) => (
                  <li key={idx}>
                    <CheckCircle2
                      size={18}
                      className="text-blue-400"
                      style={{ flexShrink: 0, marginTop: "4px" }}
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="project-detail-tech">
              <h2>
                <FolderKanban size={20} aria-hidden="true" />
                <span>Technologies Used</span>
              </h2>
              <div className="project-detail-tech-list">
                {project.tags.map((tag) => {
                  const icon = TECH_ICONS[tag];
                  return (
                    <span key={tag} className="project-detail-tech-chip">
                      {icon ? (
                        <img
                          src={icon.src}
                          alt=""
                          aria-hidden="true"
                          style={{
                            width: 20,
                            height: 20,
                            objectFit: "contain",
                            filter: icon.isLight ? "brightness(0) invert()" : undefined,
                          }}
                        />
                      ) : (
                        <FolderKanban size={18} aria-hidden="true" />
                      )}
                      <span>{tag}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <BorderGlowCard
            className="project-detail-preview-glow"
            edgeSensitivity={8}
            glowColor="205 90 75"
            backgroundColor={theme === "dark" ? "#050814" : "#ffffff"}
            borderRadius={20}
            glowRadius={28}
            glowIntensity={1.5}
            coneSpread={23}
            colors={["#38bdf8", "#6366f1", "#c084fc"]}
          >
            <div className="project-detail-preview" style={{ background: project.gradient }}>
              <SkeletonImage src={project.image} alt={`Tampilan ${project.title}`} />
            </div>
          </BorderGlowCard>
        </div>
      </div>
    </main>
  );
};

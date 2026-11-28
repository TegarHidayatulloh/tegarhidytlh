import React, { useEffect, useRef } from "react";
import { ArrowUpRight, FolderKanban, MessageCircle } from "lucide-react";
import { SkeletonImage } from "./SkeletonImage";

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leaveTimerRef = useRef<number>(0);

  useEffect(() => {
    const sec = sectionRef.current;
    const stage = stageRef.current;
    if (!sec || !stage) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        stage.classList.toggle("is-in-view", entry.isIntersecting);
        if (!entry.isIntersecting) {
          window.clearTimeout(leaveTimerRef.current);
          stage.classList.remove("spider-hovered");
          delete stage.dataset.spiderVisible;
        }
      },
      { threshold: 0.2 }
    );
    io.observe(sec);

    return () => {
      io.disconnect();
      window.clearTimeout(leaveTimerRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent) => {
    const stage = stageRef.current;
    const portrait = stage?.querySelector(".about-portrait");
    if (!stage || !portrait) return;
    window.clearTimeout(leaveTimerRef.current);
    const rect = portrait.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    stage.style.setProperty("--hover-x", `${x}%`);
    stage.style.setProperty("--hover-y", `${y}%`);
    stage.classList.add("spider-hovered");
    stage.dataset.spiderVisible = "true";
  };

  const handlePointerLeave = () => {
    const stage = stageRef.current;
    if (!stage) return;
    delete stage.dataset.spiderVisible;
    window.clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = window.setTimeout(() => {
      stage.classList.remove("spider-hovered");
    }, 7000);
  };

  return (
    <section
      ref={sectionRef}
      className="about-root-section"
      id="About"
      aria-labelledby="about-section-heading"
    >
      <h2 className="section-display-title" id="about-section-heading">
        About Me
      </h2>

      <div className="about-container-inner">
        <div className="about-intro">
          <h2 className="about-title" id="about-title">
            <span className="about-title-greeting">Hi, I&apos;m</span>
            <span>
              Tegar
              <br />
              Hidayatulloh
            </span>
          </h2>
          <a href="#Contact" className="about-action about-action-primary">
            <MessageCircle size={17} />
            <span>Hubungi Saya</span>
          </a>
        </div>

        <div
          ref={stageRef}
          className="about-portrait-stage"
          aria-label="Foto profil Tegar Hidayatulloh dengan efek sorot interaktif"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="about-portrait-glow" />
          <div className="about-portrait">
            <SkeletonImage
              className="about-person-image"
              src="/tegar-photo.jpg"
              alt="Tegar Hidayatulloh — S1 Sistem Informasi UNHASY"
            />
            <img
              className="about-spider-image"
              src="/tegar-photo.jpg"
              alt=""
              aria-hidden="true"
            />
          </div>
          <span className="about-portrait-orbit about-portrait-orbit-one" />
          <span className="about-portrait-orbit about-portrait-orbit-two" />
          <span className="about-portrait-spark" />
        </div>

        <div className="about-bio">
          <p>
            Saya adalah lulusan <strong>S1 Sistem Informasi UNHASY (IPK 3.88)</strong> yang
            memadukan keahlian rekayasa perangkat lunak (Laravel, CodeIgniter &amp; MySQL),
            teknisi infrastruktur jaringan, serta kreativitas desain grafis.
          </p>
          <p>
            Telah mengimplementasikan sistem presensi QR Code &amp; Geolocation yang terpublikasi di{" "}
            <strong>Jurnal Sinta 4</strong>, serta membangun brand mandiri{" "}
            <strong>Softfire</strong> dan mengelola media sosial organisasi kampus.
          </p>
          <a href="#Portofolio" className="about-action about-action-secondary">
            <FolderKanban size={17} />
            <span>Lihat Projek</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

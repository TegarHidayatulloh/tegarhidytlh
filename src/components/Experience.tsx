import React from "react";
import {
  Award,
  FolderKanban,
  GraduationCap,
  MonitorCog,
  Palette,
  School,
  ShoppingBag,
  Trophy,
  Wifi,
} from "lucide-react";
import { LiquidMetalBorder } from "./LiquidMetalBorder";

const STATS = [
  { label: "Projects", detail: "Karya Web, Desain & Sosmed", value: "7+", Icon: FolderKanban },
  { label: "Certificates", detail: "Sertifikasi Cloud, AI & Web", value: "4", Icon: Award },
  { label: "GPA / IPK", detail: "S1 Sistem Informasi UNHASY", value: "3.88", Icon: Trophy },
];

export const Experience: React.FC = () => {
  return (
    <section className="experience-section" aria-label="Pendidikan dan Pengalaman">
      <div className="experience-container">
        <div className="experience-columns">
          {/* Education */}
          <div className="experience-group">
            <h2>Education</h2>
            <article className="experience-card">
              <div className="experience-logo">
                <GraduationCap size={28} />
              </div>
              <div className="experience-card-copy">
                <h3>Universitas Hasyim Asy&apos;ari (UNHASY)</h3>
                <p>S1 Sistem Informasi — Fakultas Teknologi Informasi (IPK 3.88)</p>
                <span className="experience-date">2022 – 2026</span>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-logo">
                <School size={28} />
              </div>
              <div className="experience-card-copy">
                <h3>SMK Plus Khoiriyah Hasyim Tebuireng</h3>
                <p>Kompetensi Keahlian Multimedia (Nilai 80)</p>
                <span className="experience-date">2019 – 2022</span>
              </div>
            </article>
          </div>

          {/* Experience */}
          <div className="experience-group">
            <h2>Experience</h2>
            <article className="experience-card">
              <div className="experience-logo">
                <MonitorCog size={26} />
              </div>
              <div className="experience-card-copy">
                <h3>Perumda Seger Jombang</h3>
                <p>Staff IT (MagangHub) — Pengelolaan Sistem &amp; Dukungan Infrastruktur IT</p>
                <span className="experience-date">Oktober 2026 – Sekarang (Berjalan 2 Bulan)</span>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-logo">
                <Wifi size={26} />
              </div>
              <div className="experience-card-copy">
                <h3>PT. BIG NETWORK (PT Bignet)</h3>
                <p>Teknisi WiFi &amp; Marketing — Instalasi &amp; Troubleshooting Jaringan</p>
                <span className="experience-date">Februari 2026 – Juli 2026</span>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-logo">
                <ShoppingBag size={26} />
              </div>
              <div className="experience-card-copy">
                <h3>Tuesdayhard.thrift</h3>
                <p>Owner &amp; Operasional Toko — E-Commerce &amp; Digital Marketing</p>
                <span className="experience-date">Januari 2024 – Mei 2024</span>
              </div>
            </article>

            <article className="experience-card">
              <div className="experience-logo">
                <Palette size={26} />
              </div>
              <div className="experience-card-copy">
                <h3>Softfire Apparel &amp; BEM FTI UNHASY</h3>
                <p>Founder Desain Grafis &amp; Social Media Management (@bemfti_unhasy)</p>
                <span className="experience-date">2020 – 2025</span>
              </div>
            </article>
          </div>
        </div>

        {/* Liquid Metal Stat Cards */}
        <div className="experience-stats" aria-label="Portfolio statistics">
          {STATS.map(({ label, detail, value, Icon }) => (
            <article key={label} className="experience-stat-card">
              <LiquidMetalBorder />
              <div className="experience-stat-top">
                <span className="experience-stat-icon">
                  <Icon size={24} aria-hidden="true" />
                </span>
                <strong>{value}</strong>
              </div>
              <h3>{label}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

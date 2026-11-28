import React, { useState } from "react";
import { ArrowUpRight, X, CheckCircle } from "lucide-react";
import { Separator } from "./Crosshair";

interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  desc: string;
  tech: string[];
  highlights: string[];
}

export const Works: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: "presensi-guru",
      title: "Website Presensi Guru Menggunakan QR Code & Geolocation",
      category: "WEB DEVELOPMENT",
      year: "2024 - 2026",
      image: "/projects/page_5.png",
      desc: "Sistem presensi guru berbasis web di SMK Plus Khoiriyah Hasyim Tebuireng Jombang. Sistem ini memastikan kehadiran valid dengan memadukan pemindaian QR Code kamera real-time dan verifikasi titik koordinat radius Geolocation lokasi sekolah.",
      tech: ["PHP", "CodeIgniter", "Laravel", "MySQL", "Geolocation API", "QR Scanner", "REST API"],
      highlights: [
        "Implementasi di SMK Plus Khoiriyah Hasyim Tebuireng Jombang (Akreditasi A)",
        "Scanner QR Code kamera real-time & pencegahan presensi di luar radius sekolah",
        "Dashboard overview jam masuk/pulang guru, rekap harian, dan setting jadwal toleransi",
        "Modul pusat laporan dengan fitur cetak laporan presensi harian & bulanan otomatis",
      ],
    },
    {
      id: "desain-logo",
      title: "Koleksi Desain Logo Multi-Kategori & Identitas Lembaga",
      category: "DESAIN GRAFIS",
      year: "2023 - 2025",
      image: "/projects/page_7.png",
      desc: "Portofolio perancangan logo untuk berbagai entitas komunitas, kelembagaan kampus, hingga bisnis komersial. Dibuat dengan pertimbangan makna filosofis, proporsi geometri, dan aplikabilitas pada berbagai media.",
      tech: ["Adobe Illustrator", "CorelDRAW", "Vector Geometry", "Brand Identity", "Figma"],
      highlights: [
        "Logo Komunitas: Pelajar Nusantara (simbol api & tunas persatuan)",
        "Logo Lembaga Kemahasiswaan: BEM FTI UNHASY (Jayantaka) & UKM Kewirausahaan FTI",
        "Logo Komersial: Toko Thrifting Tuesdayhard, T-Ran Coffe Wonosalam, dan CV. Karya Tani (Pertanian)",
        "File master vector resolusi tinggi siap cetak dan digital",
      ],
    },
    {
      id: "mockup-tshirt",
      title: "Brand Apparel Softfire: Desain & Mockup T-Shirt Streetwear",
      category: "DESAIN GRAFIS & APPAREL",
      year: "2024 - 2026",
      image: "/projects/page_9.png",
      desc: "Pembangunan brand clothing mandiri 'softfire' dengan merancang katalog t-shirt streetwear bergaya vintage, typography modern, hingga artwork anime, serta desain kemasan produk kopi khas Wonosalam.",
      tech: ["Photoshop Mockup", "Illustrator", "Screen Printing Preparation", "Packaging Design"],
      highlights: [
        "Desain kaos bertema: 'INDONESIA' Typography, 'Marines' Backprint, 'Proklamator' Ir. Soekarno",
        "Artwork serial: 'Freedom after suffering', 'Jayantaka', dan 'Eren Yeager' Anime Aesthetic",
        "Desain packaging box eksklusif Kopi Excelsa Wonosalam",
        "Persiapan separasi warna untuk kebutuhan sablon plastisol / DTF",
      ],
    },
    {
      id: "pamflet-poster",
      title: "Desain Pamflet, Brosur, Poster Publikasi & Kampanye",
      category: "DESAIN GRAFIS & PUBLIKASI",
      year: "2023 - 2025",
      image: "/projects/page_8.png",
      desc: "Kumpulan karya desain media cetak dan digital untuk seminar, institusi pendidikan, kampanye lingkungan hidup, dan materi promosi UMKM kuliner.",
      tech: ["Graphic Layout", "Color Harmony", "Typography", "Adobe Photoshop & Illustrator"],
      highlights: [
        "Poster Ilmiah & Sosial: EcoFeminism (Care about women and the environment? IPB University)",
        "Poster Acara: Pengajian Bersama Ust. Fatih Jas M.H — Pondok Pesantren An-Nur 2",
        "Poster Kampanye: Hari Lingkungan Hidup Sedunia & Poster Edukasi 'Stop Nyentek'",
        "Media Promosi: Special Ramadhan Pomp Mimbar 2023 & Brosur Kuliner 'Aneka Rasa Pilihan 4K'",
      ],
    },
    {
      id: "sosmed-bemfti",
      title: "Social Media Management — Instagram BEM FTI UNHASY",
      category: "SOCIAL MEDIA MANAGEMENT",
      year: "2023 - 2025",
      image: "/projects/page_11.png",
      desc: "Pengelolaan menyeluruh akun resmi Instagram BEM Fakultas Teknologi Informasi UNHASY (@bemfti_unhasy). Bertanggung jawab atas desain feed, poster peringatan hari nasional, publikasi program kerja, dan video reels.",
      tech: ["Instagram Analytics", "Content Planning", "Canva / Photoshop", "Reels Video Editing"],
      highlights: [
        "Penyusunan arsitektur visual feed 3-kolom yang rapi, profesional, dan berkarakter fakultas",
        "Produksi pamflet ucapan hari besar nasional & keagamaan (Tahun Baru Islam, Hari Kebangkitan Nasional, dll.)",
        "Publikasi kegiatan: Workshop CorelDRAW & Desain Grafis, Open Rekrutmen ORMAWA",
        "Konten video dokumentasi kegiatan mahasiswa FTI",
      ],
    },
    {
      id: "sosmed-tebelceria",
      title: "Social Media Management — Instagram KDLK UNHASY (@tebel.ceria)",
      category: "SOCIAL MEDIA MANAGEMENT",
      year: "2025",
      image: "/projects/page_13.png",
      desc: "Pengelolaan akun media sosial Instagram kelompok 01 KDLK (Kuliah Kerja Nyata) UNHASY di Desa Tebel, Bareng, Jombang. Merancang identitas visual kelompok, feed rekap mingguan, dan konten video interaktif.",
      tech: ["Content Creation", "Grid Feed Design", "Story & Reels", "Video Documentation"],
      highlights: [
        "Perancangan feed bertingkat terpadu: 'Our Team', Rekap Minggu 1 s/d Minggu 6",
        "Daily activity story, dokumentasi reels pengabdian masyarakat, dan konten TikTok",
        "Poster penutupan & perpisahan 'Terima Kasih - KDLK 01 Tebel Bareng'",
        "Peningkatan impresi audiens warga dan civitas akademika",
      ],
    },
    {
      id: "backend-architecture",
      title: "Pengembangan Backend & Perancangan Database Web",
      category: "WEB DEVELOPMENT",
      year: "2024 - 2025",
      image: "/projects/page_4.png",
      desc: "Arsitektur backend sistem berbasis PHP menggunakan framework CodeIgniter dan Laravel dengan database MySQL. Berfokus pada perancangan database terstruktur, REST API cepat, autentikasi aman, dan kemudahan skalabilitas sistem.",
      tech: ["PHP 8", "Laravel", "CodeIgniter", "MySQL Database", "REST API", "Auth Security"],
      highlights: [
        "Perancangan Entity Relationship Diagram (ERD) dan normalisasi skema tabel database MySQL",
        "Pengembangan endpoint REST API untuk integrasi modul presensi dan reporting",
        "Sistem autentikasi aman dengan session & token management",
        "Struktur kode MVC yang bersih, modular, dan mudah dikembangkan lebih lanjut",
      ],
    },
  ];

  return (
    <section id="works" className="cb-works">
      <div className="container">
        <Separator label="05 // FEATURED WORKS & REPOSITORY" />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <p className="cb-subline">ARSIP PROYEK KULIAH & PROFESIONAL</p>
            <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              PROYEK NYATA PORTOFOLIO TEGAR
            </h2>
          </div>
          <span style={{ fontFamily: "var(--font-primary)", fontSize: "0.82rem", color: "var(--neutral-400)" }}>
            [ TOTAL: {projects.length} ARSIP TERVERIFIKASI ]
          </span>
        </div>

        {/* Works Grid with Dashed Borders */}
        <div className="works-grid">
          {projects.map((proj) => (
            <article
              key={proj.id}
              className="work-card"
              onClick={() => setSelectedProject(proj)}
              style={{ cursor: "pointer" }}
            >
              <div className="work-card__header">
                <span className="work-card__title">{proj.category}</span>
                <span className="work-card__year">{proj.year}</span>
              </div>

              <div className="work-card__thumb" style={{ background: "#ffffff" }}>
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  style={{ objectFit: "contain", background: "#ffffff" }}
                />
              </div>

              <div className="work-card__content">
                <h3 style={{ fontSize: "1.15rem", fontWeight: 500, lineHeight: 1.3 }}>
                  {proj.title}
                </h3>
                <p className="work-card__desc">{proj.desc}</p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", marginTop: "auto" }}>
                  {proj.tech.slice(0, 3).map((t, idx) => (
                    <span key={idx} className="cb-pill" style={{ fontSize: "0.7rem", padding: "0.25rem 0.5rem" }}>
                      {t}
                    </span>
                  ))}
                  {proj.tech.length > 3 && (
                    <span className="cb-pill" style={{ fontSize: "0.7rem", padding: "0.25rem 0.5rem" }}>
                      +{proj.tech.length - 3}
                    </span>
                  )}
                </div>

                <div className="work-card__footer">
                  <span style={{ color: "var(--neutral-400)", fontSize: "0.75rem" }}>KLIK UNTUK DETAIL</span>
                  <span className="work-card__link">
                    BACA SPESIFIKASI <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProject && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(13, 15, 18, 0.75)",
            backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
          onClick={() => setSelectedProject(null)}
        >
          <div
            style={{
              backgroundColor: "var(--bg-primary)",
              color: "var(--text-primary)",
              border: "1px dashed var(--neutral-400)",
              borderRadius: "var(--border-radius)",
              width: "100%",
              maxWidth: "800px",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "2.5rem",
              position: "relative",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                padding: "0.5rem",
                borderRadius: "var(--border-radius)",
                border: "var(--border-style)",
                color: "var(--neutral-600)",
                display: "flex",
              }}
              aria-label="Tutup modal"
            >
              <X size={20} />
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
              <span className="cb-pill cb-pill--accent">{selectedProject.category}</span>
              <span style={{ fontFamily: "var(--font-primary)", fontSize: "0.8rem", color: "var(--neutral-400)" }}>
                TAHUN {selectedProject.year}
              </span>
            </div>

            <h2 style={{ fontSize: "1.85rem", fontWeight: 400, marginBottom: "1.25rem", lineHeight: 1.2 }}>
              {selectedProject.title}
            </h2>

            <div
              style={{
                width: "100%",
                borderRadius: "2px",
                overflow: "hidden",
                marginBottom: "1.5rem",
                border: "1px solid var(--neutral-300)",
                background: "#ffffff",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "1rem",
              }}
            >
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                style={{ width: "100%", height: "auto", maxHeight: "380px", objectFit: "contain" }}
              />
            </div>

            <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--neutral-500)", marginBottom: "1.5rem" }}>
              {selectedProject.desc}
            </p>

            <div style={{ marginBottom: "1.5rem" }}>
              <h4 style={{ fontSize: "0.9rem", letterSpacing: "0.08em", marginBottom: "0.75rem", color: "var(--neutral-600)" }}>
                POIN UTAMA IMPLEMENTASI:
              </h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {selectedProject.highlights.map((hl, hIdx) => (
                  <li key={hIdx} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.9rem", color: "var(--neutral-500)" }}>
                    <CheckCircle size={16} color="var(--chromata-400)" style={{ flexShrink: 0, marginTop: "3px" }} />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginBottom: "2rem" }}>
              <h4 style={{ fontSize: "0.9rem", letterSpacing: "0.08em", marginBottom: "0.75rem", color: "var(--neutral-600)" }}>
                TEKNOLOGI & ALAT DIGUNAKAN:
              </h4>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className="cb-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
              <button
                onClick={() => setSelectedProject(null)}
                className="cb-button cb-button--outline"
              >
                <span className="cb-button__title">TUTUP DETAIL</span>
                <span className="cb-button__arrow">
                  <X size={14} />
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

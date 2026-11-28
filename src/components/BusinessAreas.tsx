import React from "react";
import { ArrowRight } from "lucide-react";
import { Separator } from "./Crosshair";

interface BusinessCard {
  number: string;
  title: string;
  labels: string[];
  excerpt: string;
  image: string;
  imageAlt: string;
  ctaText: string;
  ctaLink: string;
  metaInfo: string;
}

export const BusinessAreas: React.FC = () => {
  const cards: BusinessCard[] = [
    {
      number: "01",
      title: "Web Development & Sistem Presensi QR / Geolocation",
      labels: ["PHP CodeIgniter & Laravel", "MySQL Database", "REST API", "QR Code & Geolocation"],
      excerpt:
        "Pengembangan sistem presensi guru berbasis web di SMK Plus Khoiriyah Hasyim Tebuireng Jombang. Dilengkapi validasi radius geolocation, scanner QR Code kamera real-time, dashboard analitik, dan generator laporan cetak bulanan.",
      image: "/projects/page_5.png",
      imageAlt: "Website Presensi Guru QR Code dan Geolocation SMK Plus Khoiriyah Hasyim",
      ctaText: "Lihat Detail Web Development",
      ctaLink: "#works",
      metaInfo: "PROYEK KULIAH // SMK PLUS KHOIRIYAH HASYIM",
    },
    {
      number: "02",
      title: "Desain Grafis, Identitas Logo & Brand Softfire",
      labels: ["Brand Identity", "Desain Logo", "Typography", "Adobe Illustrator / Photoshop"],
      excerpt:
        "Penciptaan brand mandiri 'softfire' (t-shirt apparel) dan perancangan logo untuk berbagai instansi & UMKM: Pelajar Nusantara, BEM FTI UNHASY (Jayantaka), UKM Kewirausahaan FTI, Tuesdayhard, T-Ran Coffe Wonosalam, dan CV. Karya Tani.",
      image: "/projects/page_7.png",
      imageAlt: "Koleksi Desain Logo Tegar Hidayatulloh",
      ctaText: "Lihat Koleksi Desain Logo",
      ctaLink: "#works",
      metaInfo: "BRANDING // IDENTITAS VISUAL",
    },
    {
      number: "03",
      title: "Desain Pamflet, Brosur, Poster & Mockup T-Shirt",
      labels: ["Apparel Mockup", "Poster Editorial", "Kemasan Produk", "Materi Promosi"],
      excerpt:
        "Eksplorasi visual komprehensif mulai dari desain mockup streetwear t-shirt (Indonesia, Marines, Proklamator, Eren Yeager), kemasan Kopi Excelsa Wonosalam, hingga poster publikasi ilmiah seperti EcoFeminism IPB University dan kegiatan pesantren.",
      image: "/projects/page_9.png",
      imageAlt: "Desain dan Mockup T-Shirt Softfire",
      ctaText: "Lihat Mockup & Poster",
      ctaLink: "#works",
      metaInfo: "CREATIVE // MERCHANDISE & PUBLIKASI",
    },
    {
      number: "04",
      title: "Social Media Management & Content Production",
      labels: ["Instagram Growth", "Feed Grid Architecture", "Video Reels", "Community Engagement"],
      excerpt:
        "Pengelolaan akun media sosial resmi Instagram BEM FTI UNHASY (@bemfti_unhasy) dan Instagram KDLK UNHASY (@tebel.ceria). Menghasilkan pilar konten feeds terstruktur, poster hari besar, reels recap mingguan, dan materi dokumentasi kegiatan.",
      image: "/projects/page_11.png",
      imageAlt: "Akun Instagram BEM FTI UNHASY",
      ctaText: "Lihat Portofolio Sosial Media",
      ctaLink: "#works",
      metaInfo: "SOCIAL MEDIA // BEM FTI & KDLK UNHASY",
    },
  ];

  return (
    <section id="areas" className="cb-business-areas">
      <div className="container">
        <Separator label="04 // CORE BUSINESS & PROJECT AREAS" />

        <div style={{ marginBottom: "3.5rem" }}>
          <p className="cb-subline">ARSITEKTUR LAYANAN & IMPLEMENTASI</p>
          <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
            PROYEK UTAMA PORTOFOLIO
          </h2>
        </div>

        <div className="business-cards-container">
          {cards.map((card, idx) => (
            <article key={idx} className="business-card">
              <div className="business-card__left">
                <div>
                  <div className="business-card__top">
                    <span className="business-card__num">{card.number}</span>
                    <h3 className="business-card__title">{card.title}</h3>
                  </div>

                  <ul className="business-card__labels" style={{ listStyle: "none" }}>
                    {card.labels.map((lbl, lIdx) => (
                      <li key={lIdx}>
                        <span className="cb-pill">{lbl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="business-card__excerpt">{card.excerpt}</p>

                  <div style={{ marginTop: "2rem" }}>
                    <a href={card.ctaLink} className="cb-button">
                      <span className="cb-button__title">{card.ctaText}</span>
                      <span className="cb-button__arrow">
                        <ArrowRight size={16} />
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="business-card__right">
                <div className="business-card__image-wrap" style={{ background: "#ffffff" }}>
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    loading="lazy"
                    style={{ objectFit: "contain", background: "#ffffff" }}
                  />
                </div>
                <div className="business-card__meta">
                  <span>{card.metaInfo}</span>
                  <span>DISIPLIN {card.number}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

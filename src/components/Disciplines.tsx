import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Separator } from "./Crosshair";

interface Discipline {
  id: string;
  num: string;
  title: string;
  category: string;
  summary: string;
  tags: string[];
  specs: { label: string; value: string }[];
  terminalOutput: string[];
}

export const Disciplines: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const disciplines: Discipline[] = [
    {
      id: "web-dev",
      num: "01",
      title: "Web Development & Sistem Presensi",
      category: "FRONT-END & BACK-END",
      summary:
        "Pengembangan sistem berbasis PHP menggunakan framework CodeIgniter dan Laravel dengan database MySQL. Membangun aplikasi web presensi guru terintegrasi scanner QR Code dan validasi radius Geolocation.",
      tags: ["PHP Laravel & CodeIgniter", "MySQL Database", "Geolocation Radius", "QR Code Scanner", "REST API", "Reporting PDF"],
      specs: [
        { label: "Backend Core", value: "PHP, Laravel, CodeIgniter" },
        { label: "Database Layer", value: "MySQL Database Modeling" },
        { label: "Integration", value: "QR Code API, Geolocation Coordinates" },
        { label: "Studi Kasus", value: "SMK Plus Khoiriyah Hasyim Tebuireng" },
      ],
      terminalOutput: [
        "$ php artisan serve --port=8000",
        "✓ Server running on [http://127.0.0.1:8000]",
        "✓ Database connection: MySQL [khoiriyah_presensi] verified",
        "✓ Geolocation policy: Latitude & Longitude radius check active",
        "✓ QR Code generator & scanner: Camera stream initialized",
        "➜ Status Presensi: VALID (Guru tercatat hadir tepat waktu)",
      ],
    },
    {
      id: "network-infra",
      num: "02",
      title: "Teknisi Jaringan & Infrastruktur",
      category: "INFRASTRUCTURE & HARDENING",
      summary:
        "Perancangan dan pemeliharaan infrastruktur jaringan komputer, instalasi topologi, konfigurasi routing, manajemen bandwidth, dan pemeliharaan server lokal untuk instansi pendidikan dan perkantoran.",
      tags: ["Teknisi Jaringan", "MikroTik Routing", "VLAN & Subnetting", "Bandwidth Management", "Linux Server", "Troubleshooting"],
      specs: [
        { label: "Hardware & Routing", value: "MikroTik Router, Access Point, Switch" },
        { label: "Network Design", value: "LAN, WLAN, VLAN, IP Subnetting" },
        { label: "Maintenance", value: "Troubleshooting kabel, switch & gateway" },
        { label: "Security", value: "Firewall Filter, Dynamic Queue, NAT" },
      ],
      terminalOutput: [
        "[admin@Network-Core] > /ip address print",
        "#   ADDRESS            NETWORK         INTERFACE",
        "0   192.168.1.1/24     192.168.1.0     ether1-gateway",
        "1   172.16.10.1/24     172.16.10.0     vlan10-guru",
        "✓ Bandwidth allocation: Limit-at 50M Max-limit 100M active",
        "➜ Network backbone: UPTIME 99.9% · Connection STABLE",
      ],
    },
    {
      id: "graphic-design",
      num: "03",
      title: "Desain Grafis, Logo & Brand Softfire",
      category: "CREATIVE & BRANDING",
      summary:
        "Perancangan identitas logo untuk komunitas, organisasi kampus (BEM FTI Jayantaka, UKM KWU), dan UMKM (Tuesdayhard, T-Ran Coffe, CV Karya Tani), serta pengembangan brand clothing mandiri 'softfire' (mockup apparel & packaging).",
      tags: ["Brand Softfire", "Desain Logo", "Mockup T-Shirt", "Packaging Kopi", "Poster & Brosur", "Adobe Photoshop / Illustrator"],
      specs: [
        { label: "Brand Mandiri", value: "Softfire (Streetwear Apparel)" },
        { label: "Katalog Logo", value: "Pelajar Nusantara, BEM FTI, CV Karya Tani" },
        { label: "Materi Promosi", value: "Poster EcoFeminism, Pamflet Pengajian" },
        { label: "Tools", value: "Adobe Illustrator, Photoshop, CorelDRAW" },
      ],
      terminalOutput: [
        "// Softfire Apparel & Logo Catalog Export",
        "const DesignProjects = [",
        "  'Logo Pelajar Nusantara', 'Logo BEM FTI Jayantaka',",
        "  'Mockup T-Shirt Indonesia & Marines', 'Kemasan Kopi Wonosalam',",
        "  'Poster EcoFeminism IPB University', 'Brosur Kuliner 4K'",
        "];",
        "✓ Vector CMYK 300 DPI exported for production & printing",
      ],
    },
    {
      id: "social-strategy",
      num: "04",
      title: "Social Media Management & Konten",
      category: "DIGITAL MARKETING",
      summary:
        "Pengelolaan akun Instagram resmi BEM FTI UNHASY (@bemfti_unhasy) dan Instagram KDLK UNHASY (@tebel.ceria). Menghasilkan susunan feeds 3-kolom rapi, poster perayaan hari besar, video reels recap mingguan, dan materi dokumentasi kegiatan.",
      tags: ["Instagram BEM FTI", "Instagram @tebel.ceria", "Feed Grid System", "Reels Video", "Pamflet Acara", "Community Engagement"],
      specs: [
        { label: "Akun Organisasi", value: "@bemfti_unhasy (BEM FTI UNHASY)" },
        { label: "Akun Pengabdian", value: "@tebel.ceria (KDLK 01 UNHASY Tebel)" },
        { label: "Format Konten", value: "3-Column Grid Feed, Story, Video Reels" },
        { label: "Tujuan", value: "Branding ormawa & dokumentasi program" },
      ],
      terminalOutput: [
        "$ instagram-manager publish --account=@bemfti_unhasy",
        "✓ Grid feed theme: 3-column unified layout aligned",
        "✓ Poster publish: Workshop CorelDRAW & Desain Grafis",
        "✓ Video reel: Recap mingguan KDLK Tebel Ceria dipublikasikan",
        "✓ Follower engagement: Aktif merespons audiens civitas akademika",
        "➜ Status Akun: OPTIMAL, KONSISTEN & ESTETIK",
      ],
    },
  ];

  const current = disciplines[activeTab];

  return (
    <section id="disciplines" className="cb-disciplines">
      <div className="container">
        <Separator label="03 // MULTIDISCIPLINARY ENGINE" />

        <div className="cb-disciplines__grid">
          {/* Left Column: Heading and Interactive Tabs */}
          <div className="cb-disciplines__header">
            <p className="cb-subline">KEAHLIAN & FOKUS BIDANG</p>
            <h2 className="cb-disciplines__heading">
              EMPAT BIDANG UTAMA. <br />
              SATU PORTOFOLIO TEGAR.
            </h2>
            <p className="cb-disciplines__desc">
              Sinergi antara rekayasa aplikasi web, kehandalan teknisi jaringan, kreativitas desain grafis & apparel,
              serta manajemen media sosial terstruktur yang diasah selama perkuliahan S1 Sistem Informasi UNHASY.
            </p>

            <div className="disciplines-list">
              {disciplines.map((item, idx) => (
                <div
                  key={item.id}
                  className={`discipline-item ${idx === activeTab ? "active" : ""}`}
                  onClick={() => setActiveTab(idx)}
                >
                  <div className="discipline-item__header">
                    <span className="discipline-item__num">{item.num}</span>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        letterSpacing: "0.08em",
                        color: "var(--neutral-400)",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <div className="discipline-item__title">{item.title}</div>
                  <div className="discipline-item__pills">
                    {item.tags.slice(0, 3).map((tag, tIdx) => (
                      <span key={tIdx} className="cb-pill">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Live Terminal Visualizer */}
          <div>
            <div className="terminal-display">
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", textTransform: "uppercase" }}>
                  TERMINAL // {current.id}.sh
                </div>
                <div style={{ color: "var(--chromata-400)", fontSize: "0.75rem" }}>[LIVE]</div>
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ color: "var(--chromata-400)", fontWeight: "600", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                  &gt; {current.title}
                </div>
                <p style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "0.88rem", lineHeight: 1.5 }}>
                  {current.summary}
                </p>
              </div>

              {/* Specs Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.85rem",
                  padding: "1rem",
                  background: "rgba(0, 0, 0, 0.25)",
                  borderRadius: "2px",
                  border: "1px dashed rgba(255, 255, 255, 0.15)",
                  marginBottom: "1.5rem",
                }}
              >
                {current.specs.map((spec, sIdx) => (
                  <div key={sIdx}>
                    <div style={{ color: "rgba(255, 255, 255, 0.45)", fontSize: "0.72rem", textTransform: "uppercase" }}>
                      {spec.label}
                    </div>
                    <div style={{ color: "var(--neutral-100)", fontWeight: "500", fontSize: "0.82rem", marginTop: "2px" }}>
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Simulated Command Execution Output */}
              <div className="terminal-body">
                {current.terminalOutput.map((line, lIdx) => (
                  <div key={lIdx} className="terminal-code-line">
                    <span className="terminal-line-num">0{lIdx + 1}</span>
                    <span
                      style={{
                        color: line.startsWith("$")
                          ? "var(--chromata-400)"
                          : line.startsWith("✓")
                          ? "#7bdcb5"
                          : line.startsWith("➜")
                          ? "#fcb900"
                          : "rgba(255, 255, 255, 0.8)",
                      }}
                    >
                      {line}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: "1.75rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.4)" }}>
                  SYS_ID: UNHASY_SI_TEGAR
                </span>
                <a
                  href="#works"
                  className="cb-pill cb-pill--accent"
                  style={{ background: "transparent", color: "var(--chromata-400)" }}
                >
                  LIHAT ARSIP PROYEK <ArrowRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from "react";
import {
  Code,
  Globe,
  Server,
  Database,
  Layers,
  Terminal,
  Shield,
  Wifi,
  Cpu,
  Palette,
  FileCode,
  Share2,
} from "lucide-react";
import { Separator } from "./Crosshair";

interface TechItem {
  name: string;
  category: "dev" | "network" | "design" | "tools";
  categoryLabel: string;
  icon: React.ReactNode;
  level: string;
}

export const TechMatrix: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "dev" | "network" | "design" | "tools">("all");

  const techItems: TechItem[] = [
    { name: "CodeIgniter & Laravel", category: "dev", categoryLabel: "PHP Framework", icon: <Globe size={24} />, level: "Advanced" },
    { name: "PHP & REST API", category: "dev", categoryLabel: "Backend Language", icon: <Server size={24} />, level: "Advanced" },
    { name: "MySQL Database", category: "dev", categoryLabel: "Relational DB", icon: <Database size={24} />, level: "Advanced" },
    { name: "QR Code & Geolocation", category: "dev", categoryLabel: "Tracking API", icon: <Code size={24} />, level: "Proficient" },
    { name: "React & Next.js", category: "dev", categoryLabel: "Modern Frontend", icon: <FileCode size={24} />, level: "Proficient" },
    { name: "HTML5 / CSS3 / JS", category: "dev", categoryLabel: "Web Fundamentals", icon: <Layers size={24} />, level: "Mastery" },

    { name: "Teknisi Jaringan & LAN", category: "network", categoryLabel: "Infrastructure", icon: <Wifi size={24} />, level: "Expert" },
    { name: "MikroTik RouterOS", category: "network", categoryLabel: "Core Routing", icon: <Terminal size={24} />, level: "Advanced" },
    { name: "VLAN & IP Subnetting", category: "network", categoryLabel: "Network Design", icon: <Shield size={24} />, level: "Advanced" },
    { name: "Bandwidth Management", category: "network", categoryLabel: "Queue & QoS", icon: <Wifi size={24} />, level: "Advanced" },
    { name: "Linux Server (Ubuntu)", category: "network", categoryLabel: "Server OS", icon: <Cpu size={24} />, level: "Proficient" },
    { name: "Network Troubleshooting", category: "network", categoryLabel: "Maintenance", icon: <Server size={24} />, level: "Expert" },

    { name: "Adobe Photoshop", category: "design", categoryLabel: "Mockup & Editing", icon: <Palette size={24} />, level: "Advanced" },
    { name: "Adobe Illustrator", category: "design", categoryLabel: "Vector & Logo", icon: <Layers size={24} />, level: "Advanced" },
    { name: "CorelDRAW", category: "design", categoryLabel: "Vector Graphics", icon: <Palette size={24} />, level: "Advanced" },
    { name: "Brand & Apparel Design", category: "design", categoryLabel: "Softfire Clothing", icon: <Layers size={24} />, level: "Mastery" },

    { name: "Instagram Management", category: "tools", categoryLabel: "BEM FTI & KDLK", icon: <Share2 size={24} />, level: "Expert" },
    { name: "Content Feed Architecture", category: "tools", categoryLabel: "Visual Strategy", icon: <FileCode size={24} />, level: "Advanced" },
  ];

  const filteredItems = filter === "all" ? techItems : techItems.filter((i) => i.category === filter);

  return (
    <section id="tech" className="cb-matrix">
      <div className="container">
        <Separator label="06 // STACK & CAPABILITY MATRIX" />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <p className="cb-subline">TEKNOLOGI & INFRASTRUKTUR</p>
            <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}>
              KAPABILITAS ALAT & PERANGKAT
            </h2>
          </div>

          {/* Filter Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            <button
              onClick={() => setFilter("all")}
              className={`cb-pill ${filter === "all" ? "active" : ""}`}
            >
              SEMUA ({techItems.length})
            </button>
            <button
              onClick={() => setFilter("dev")}
              className={`cb-pill ${filter === "dev" ? "active" : ""}`}
            >
              SOFTWARE & WEB
            </button>
            <button
              onClick={() => setFilter("network")}
              className={`cb-pill ${filter === "network" ? "active" : ""}`}
            >
              NETWORK & LINUX
            </button>
            <button
              onClick={() => setFilter("design")}
              className={`cb-pill ${filter === "design" ? "active" : ""}`}
            >
              DESIGN & BRANDING
            </button>
            <button
              onClick={() => setFilter("tools")}
              className={`cb-pill ${filter === "tools" ? "active" : ""}`}
            >
              TOOLS & GROWTH
            </button>
          </div>
        </div>

        {/* Gertix Blueprint Matrix Grid */}
        <div className="matrix-grid">
          {filteredItems.map((item, idx) => (
            <div key={idx} className="matrix-item">
              <div className="matrix-item__icon">{item.icon}</div>
              <div className="matrix-item__name">{item.name}</div>
              <div className="matrix-item__category">{item.categoryLabel}</div>
              <span
                style={{
                  fontSize: "0.68rem",
                  fontFamily: "var(--font-primary)",
                  color: "var(--chromata-600)",
                  letterSpacing: "0.05em",
                }}
              >
                // {item.level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

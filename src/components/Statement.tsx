import React from "react";
import { Crosshair, Separator } from "./Crosshair";

export const Statement: React.FC = () => {
  const kpis = [
    {
      number: "05+",
      label: "Tahun Pengalaman IT & Rekayasa Sistem",
      sub: "From Core Network to Cloud Web",
    },
    {
      number: "30+",
      label: "Aplikasi, Sistem & Web Terdeploy",
      sub: "Production grade systems",
    },
    {
      number: "99.9%",
      label: "Uptime & Keandalan Jaringan",
      sub: "MikroTik, Linux & Cloud",
    },
    {
      number: "150k+",
      label: "Audiens & Impresi Kampanye Digital",
      sub: "Data-driven creative growth",
    },
  ];

  return (
    <section id="statement" className="cb-statement">
      <div className="container">
        <Separator label="STATEMENT & VALUE PROPOSITION" />

        <div className="cb-statement__text">
          <p>
            Kami memandu <strong>Brands</strong>, <strong>Institusi</strong>, dan <strong>Sistem Enterprise</strong>{" "}
            dari konsepsi arsitektur hingga perwujudan <strong>Value Proposition</strong> yang terukur.
            Mengintegrasikan <strong>Full-Stack Web Development</strong>, rancang bangun{" "}
            <strong>Infrastruktur Jaringan & Server</strong>, perumusan <strong>Corporate Design</strong>, serta eksekusi{" "}
            <strong>Digital Marketing & Growth Strategy</strong>.
          </p>
        </div>

        {/* Gertix 4-Card KPI Gallery with 4-corner Crosshairs */}
        <div className="kpi-grid">
          {kpis.map((kpi, idx) => (
            <div key={idx} className="kpi-card">
              {/* Corner crosshairs matching Gertix */}
              <Crosshair className="corner-reticle tl" size={18} />
              <Crosshair className="corner-reticle tr" size={18} />
              <Crosshair className="corner-reticle bl" size={18} />
              <Crosshair className="corner-reticle br" size={18} />

              <div className="kpi-card__number">{kpi.number}</div>
              <div className="kpi-card__label">{kpi.label}</div>
              <div
                style={{
                  fontFamily: "var(--font-primary)",
                  fontSize: "0.72rem",
                  color: "var(--neutral-400)",
                  marginTop: "0.5rem",
                  textTransform: "uppercase",
                }}
              >
                // {kpi.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

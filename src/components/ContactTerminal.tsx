import React, { useState } from "react";
import { Mail, MessageSquare, Send, Check, Copy, ArrowUpRight } from "lucide-react";
import { Separator } from "./Crosshair";

interface ContactProps {
  onShowToast: (msg: string) => void;
}

export const ContactTerminal: React.FC<ContactProps> = ({ onShowToast }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Web Development");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const services = [
    "Web Development",
    "Jaringan MikroTik",
    "Graphic Design",
    "Social Media",
    "Konsultasi Sistem",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      onShowToast("Mohon lengkapi semua field formulir.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onShowToast("Pesan Anda telah berhasil dikirim! Kami akan merespon dalam kurun 1x24 jam.");
      setName("");
      setEmail("");
      setMessage("");
    }, 1000);
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText("tegarhidayatulloh@gmail.com");
    setCopiedEmail(true);
    onShowToast("Alamat email berhasil disalin ke clipboard!");
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="cb-contact">
      <div className="container">
        <Separator label="08 // INITIATE TRANSMISSION & CONTACT" />

        <div className="contact-layout">
          {/* Left Column */}
          <div className="contact-info">
            <div>
              <p className="cb-subline">HUBUNGI STUDIO</p>
              <h2 className="contact-info__heading">
                MARI REALISASIKAN <br />
                PROYEK ANDA.
              </h2>
            </div>

            <p style={{ fontSize: "1.05rem", color: "var(--neutral-500)", lineHeight: 1.6 }}>
              Siap berkolaborasi untuk proyek rekayasa perangkat lunak, perancangan infrastruktur jaringan,
              desain identitas visual, maupun konsultasi sistem informasi.
            </p>

            <div className="contact-channels">
              <button
                type="button"
                onClick={copyEmailToClipboard}
                className="contact-channel-item"
                title="Klik untuk salin email"
              >
                <span className="contact-channel-item__label">
                  <Mail size={16} /> tegarhidayatulloh86@gmail.com
                </span>
                <span style={{ fontSize: "0.75rem", color: "var(--chromata-600)" }}>
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                </span>
              </button>

              <a
                href="https://wa.me/6285784676647"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <span className="contact-channel-item__label">
                  <MessageSquare size={16} /> WhatsApp: 0857-8467-6647
                </span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://instagram.com/tegarhidytlh_"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <span className="contact-channel-item__label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                  Instagram: @tegarhidytlh_
                </span>
                <ArrowUpRight size={14} />
              </a>

              <a
                href="https://github.com/TegarHidayatulloh"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-item"
              >
                <span className="contact-channel-item__label">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/>
                  </svg>
                  GitHub Repository
                </span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div
              style={{
                border: "1px dashed var(--neutral-300)",
                padding: "1rem",
                borderRadius: "var(--border-radius)",
                fontSize: "0.78rem",
                color: "var(--neutral-400)",
                display: "flex",
                flexDirection: "column",
                gap: "0.35rem",
              }}
            >
              <div>[ SISTEM STATUS: READY TO DISCUSS ]</div>
              <div>[ LOKASI OPERASIONAL: JOMBANG, JAWA TIMUR · UTC+7 ]</div>
              <div>[ RESPON CEPAT: SENIN — SABTU, 08.00 - 20.00 WIB ]</div>
            </div>
          </div>

          {/* Right Column: Architectural Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="name" className="form-label">
                01. NAMA LENGKAP ATAU INSTANSI *
              </label>
              <input
                id="name"
                type="text"
                className="form-input"
                placeholder="CONTOH: TEGAR / PT TEKNOLOGI NUSANTARA"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="email" className="form-label">
                02. ALAMAT EMAIL ELEKTRONIK *
              </label>
              <input
                id="email"
                type="email"
                className="form-input"
                placeholder="CONTOH: TEGAR@EXAMPLE.COM"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label className="form-label">
                03. PILIH KATEGORI LAYANAN
              </label>
              <div className="service-selection-grid">
                {services.map((s, idx) => (
                  <span
                    key={idx}
                    className={`service-radio-pill ${service === s ? "selected" : ""}`}
                    onClick={() => setService(s)}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="message" className="form-label">
                04. DESKRIPSI KEBUTUHAN / BRIEF PROYEK *
              </label>
              <textarea
                id="message"
                className="form-textarea"
                placeholder="JELASKAN KEBUTUHAN SISTEM, SPESIFIKASI JARINGAN, ATAU TARGET VISUAL ANDA..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                required
              />
            </div>

            <div className="form-submit-row">
              <span style={{ fontSize: "0.75rem", color: "var(--neutral-400)" }}>
                * SEMUA DATA TERENKRIPSI AMAN
              </span>

              <button
                type="submit"
                className="cb-button"
                disabled={isSubmitting}
              >
                <span className="cb-button__title">
                  {isSubmitting ? "MENGIRIMKAN..." : "TRANSMIT PESAN"}
                </span>
                <span className="cb-button__arrow">
                  <Send size={15} />
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from "react";
import confetti from "canvas-confetti";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  ImagePlus,
  Mail,
  MessageSquare,
  Send,
  User,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import { useSound } from "../context/SoundContext";

interface CommentItem {
  id: string;
  name: string;
  message: string;
  photo?: string;
  createdAt: string;
}

const COMMENTS_STORAGE_KEY = "tegar-portfolio-comments";

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: "seed-1",
    name: "Tim Akademik FTI UNHASY",
    message:
      "Sistem Presensi QR & Geolocation sangat membantu efisiensi pencatatan kehadiran dan layak dipublikasikan di Jurnal Sinta 4.",
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: "seed-2",
    name: "Rekan KDLK Tebel",
    message:
      "Desain feed Instagram dan video reels @tebel.ceria sangat rapi dan estetik. Sukses selalu Tegar!",
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
];

function formatRelativeTime(iso: string): string {
  const ts = new Date(iso).getTime();
  if (!Number.isFinite(ts)) return "Baru saja";
  const secs = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (secs < 60) return "Baru saja";
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins} menit lalu`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} jam lalu`;
  return `${Math.floor(hrs / 24)} hari lalu`;
}

function resizeAvatar(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Gambar tidak valid"));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const side = Math.min(img.naturalWidth, img.naturalHeight);
        if (!ctx) {
          reject(new Error("Canvas tidak tersedia"));
          return;
        }
        canvas.width = 128;
        canvas.height = 128;
        ctx.drawImage(
          img,
          (img.naturalWidth - side) / 2,
          (img.naturalHeight - side) / 2,
          side,
          side,
          0,
          0,
          128,
          128
        );
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const Contact: React.FC = () => {
  const { playSfx } = useSound();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [comments, setComments] = useState<CommentItem[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(COMMENTS_STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // Fallback to seeded comments
    }
    return INITIAL_COMMENTS;
  });

  const [commentForm, setCommentForm] = useState({
    name: "",
    message: "",
    photo: "",
    photoName: "",
  });
  const [commentError, setCommentError] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setSent(true);
      playSfx("success");
      setForm({ name: "", email: "", message: "" });
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#2c67ed", "#38bdf8", "#818cf8", "#00f0ff"],
        });
      } catch {
        // Ignore confetti errors
      }
      window.setTimeout(() => setSent(false), 5000);
    }, 600);
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setCommentError("Pilih file gambar yang valid.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setCommentError("Ukuran foto maksimal 5 MB.");
      e.target.value = "";
      return;
    }
    try {
      const dataUrl = await resizeAvatar(file);
      setCommentForm((prev) => ({ ...prev, photo: dataUrl, photoName: file.name }));
      setCommentError("");
    } catch {
      setCommentError("Foto tidak dapat dibaca. Coba pilih gambar lain.");
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = commentForm.name.trim();
    const message = commentForm.message.trim();
    if (!name || !message) {
      setCommentError("Mohon isi nama dan komentar.");
      return;
    }
    const nextItem: CommentItem = {
      id: `${Date.now()}`,
      name,
      message,
      photo: commentForm.photo || undefined,
      createdAt: new Date().toISOString(),
    };
    const updated = [nextItem, ...comments];
    setComments(updated);
    try {
      localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    playSfx("success");
    setCommentForm({ name: "", message: "", photo: "", photoName: "" });
    setCommentError("");
  };

  const socialCards = [
    {
      key: "instagram",
      label: "Instagram",
      sub: PROFILE.instagramHandle,
      url: PROFILE.instagramUrl,
      color: "#f472b6",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f472b6" strokeWidth="2">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      sub: PROFILE.whatsappDisplay,
      url: `https://wa.me/${PROFILE.whatsapp}?text=Halo%20Tegar,%20saya%20melihat%20portfolio%20Anda.`,
      color: "#4ade80",
      icon: <MessageSquare size={24} color="#4ade80" />,
    },
    {
      key: "github",
      label: "GitHub",
      sub: "Tegar Hidayatulloh",
      url: PROFILE.githubUrl,
      color: "#e2e8f0",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#e2e8f0">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
        </svg>
      ),
    },
  ];

  return (
    <section
      className="contact-root-section"
      id="Contact"
      aria-labelledby="contact-section-heading"
    >
      <div className="contact-container-inner">
        <h2 className="section-display-title" id="contact-section-heading">
          Hubungi saya
        </h2>

        <div className="contact-main-grid contact-layout">
          {/* Left Panel: Message Form + Find Me */}
          <div className="contact-panel contact-message-panel">
            <h2 className="contact-section-title">Hubungi</h2>
            <p className="contact-panel-intro">
              Ada yang mau didiskusikan? Langsung kirim pesan aja ya...
            </p>

            <form onSubmit={handleMessageSubmit} className="contact-actual-form">
              <div className="contact-form-field">
                <label htmlFor="user-name">Nama</label>
                <div className="contact-input-wrap">
                  <User size={17} aria-hidden="true" />
                  <input
                    id="user-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Nama Anda"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="contact-form-field">
                <label htmlFor="user-email">Email</label>
                <div className="contact-input-wrap">
                  <Mail size={17} aria-hidden="true" />
                  <input
                    id="user-email"
                    name="email"
                    type="email"
                    required
                    maxLength={320}
                    placeholder="Email Anda"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="contact-form-field">
                <label htmlFor="user-msg">Pesan</label>
                <div className="contact-input-wrap contact-textarea-wrap">
                  <MessageSquare size={17} aria-hidden="true" />
                  <textarea
                    id="user-msg"
                    name="message"
                    rows={4}
                    required
                    maxLength={5000}
                    placeholder="Pesan Anda"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
              </div>

              <button type="submit" disabled={sending} className="contact-submit-btn">
                <Send size={16} aria-hidden="true" />
                <span>{sending ? "Mengirim..." : "Kirim Pesan"}</span>
              </button>

              {sent && (
                <div className="contact-success-toast" role="status">
                  <CheckCircle2 size={18} />
                  <span>Pesan berhasil dikirim. Terima kasih!</span>
                </div>
              )}
            </form>

            <div className="contact-email-card">
              <div className="contact-email-info">
                <Mail size={18} className="text-blue-400" />
                <div>
                  <span className="contact-email-sub">Email Resmi</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-email-address">
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="contact-copy-btn"
                title="Salin email"
              >
                {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedEmail ? "Disalin" : "Salin"}</span>
              </button>
            </div>

            <div className="contact-find-me">
              <h3>FIND ME</h3>
              <div className="contact-social-grid">
                {socialCards.map((item) => (
                  <a
                    key={item.key}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`contact-social-card contact-social-card--${item.key}`}
                  >
                    <span className="contact-social-icon-box">{item.icon}</span>
                    <span className="contact-social-text">
                      <span className="contact-social-label">{item.label}</span>
                      <span className="contact-social-sub">{item.sub}</span>
                    </span>
                    <ArrowUpRight size={16} className="contact-social-arrow" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Comments */}
          <div className="contact-comments-panel">
            <div className="contact-comments-header">
              <span className="contact-comments-icon">
                <MessageSquare size={19} />
              </span>
              <h2>
                Komentar <span>({comments.length.toLocaleString("id-ID")})</span>
              </h2>
            </div>

            <form onSubmit={handleCommentSubmit} className="contact-comment-form">
              <div className="contact-form-field">
                <label htmlFor="comment-name">Nama</label>
                <input
                  id="comment-name"
                  type="text"
                  required
                  maxLength={50}
                  placeholder="Masukkan nama kamu"
                  value={commentForm.name}
                  onChange={(e) => setCommentForm({ ...commentForm, name: e.target.value })}
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="comment-message">Komentar</label>
                <textarea
                  id="comment-message"
                  required
                  maxLength={500}
                  rows={4}
                  placeholder="Tulis komentar kamu di sini..."
                  value={commentForm.message}
                  onChange={(e) => setCommentForm({ ...commentForm, message: e.target.value })}
                />
              </div>

              <div className="contact-form-field">
                <label htmlFor="comment-photo">Foto Profil (opsional)</label>
                <label className="contact-photo-picker" htmlFor="comment-photo">
                  <ImagePlus size={17} aria-hidden="true" />
                  <span>{commentForm.photoName || "Pilih Foto Profil"}</span>
                </label>
                <input
                  className="contact-photo-input"
                  id="comment-photo"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                />
                <span className="contact-photo-hint">Ukuran file maksimal 5 MB</span>
              </div>

              {commentError && (
                <p className="contact-comment-error" role="alert">
                  {commentError}
                </p>
              )}

              <button type="submit" className="contact-submit-btn">
                <Send size={15} aria-hidden="true" />
                <span>Kirim Komentar</span>
              </button>
            </form>

            <div className="contact-comments-list" aria-live="polite">
              {comments.length > 0 ? (
                comments.map((c) => (
                  <article key={c.id} className="contact-comment-item">
                    {c.photo ? (
                      <img className="contact-comment-avatar" src={c.photo} alt="" />
                    ) : (
                      <span className="contact-comment-avatar contact-comment-avatar-fallback">
                        <User size={17} aria-hidden="true" />
                      </span>
                    )}
                    <div className="contact-comment-content">
                      <div className="contact-comment-meta">
                        <strong>{c.name}</strong>
                        <time dateTime={c.createdAt}>{formatRelativeTime(c.createdAt)}</time>
                      </div>
                      <p>{c.message}</p>
                    </div>
                  </article>
                ))
              ) : (
                <p className="contact-comments-empty">Belum ada komentar. Jadilah yang pertama!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

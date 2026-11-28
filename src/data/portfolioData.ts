export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  year: string;
  gradient: string;
  image: string;
  description: string;
  longDesc: string;
  highlights: string[];
  tags: string[];
}

export interface SkillItem {
  name: string;
  logo: string;
  logoClass?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  badge: string;
  description: string;
  image?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  year: string;
  badge: string;
  description: string;
  image?: string;
}

const makeBadgeSvg = (label: string, color: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="2"/><text x="32" y="39" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="20" fill="#f8fafc">${label}</text></svg>`
  )}`;

export const TECH_ICONS: Record<string, { src: string; isLight?: boolean }> = {
  HTML5: {
    src: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M6 28L4 3h24l-2 25-10 3-10-3z' fill='%23E44D26'/%3E%3Cpath d='M26 5H16v24.5l8-2.5L26 5z' fill='%23F16529'/%3E%3Cpath d='M9.5 17.5L8.5 8H24l-.5 3h-12l.5 3.5H23l-1 9.5-6 2-6-2-.5-5h3l.5 2.5 3 1 3-1 .5-4H9.5z' fill='%23fff'/%3E%3C/svg%3E",
  },
  CSS3: {
    src: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M5.9 27.2L3.7 2h24.7l-2.3 25.2L16 30l-10.1-2.8z' fill='%231572B6'/%3E%3Cpath d='M16 27.9l8.2-2.3L26.1 4.1H16v23.8z' fill='%2333A9DC'/%3E%3Cpath d='M16 13.2h4.1l.3-3.2H16V6.9h7.8l-.8 9.3H16v-3zM16 21.2l-.1.1-3.4-.9-.2-2.5H9.2l.4 4.8L16 24.4v-3.2z' fill='%23fff'/%3E%3C/svg%3E",
  },
  JavaScript: {
    src: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect x='2' y='2' width='28' height='28' rx='4' fill='%23F5DE19'/%3E%3Cpath d='M20.8 23.9c.6 1 1.4 1.6 2.6 1.6 1.1 0 1.8-.5 1.8-1.3 0-.9-.7-1.2-1.9-1.7l-.7-.3c-1.9-.8-3.2-1.8-3.2-4 0-2 1.5-3.5 3.9-3.5 1.7 0 2.9.6 3.7 2.1l-2 1.3c-.4-.8-.9-1.1-1.7-1.1-.8 0-1.3.5-1.3 1.1 0 .8.5 1.1 1.6 1.6l.7.3c2.2 1 3.5 1.9 3.5 4.1 0 2.4-1.9 3.7-4.4 3.7-2.4 0-4-1.1-4.8-2.7l2-1.2zm-9.3.2c.4.7.8 1.4 1.7 1.4.9 0 1.4-.3 1.4-1.7v-9h2.6v9c0 2.7-1.6 4-3.9 4-2.1 0-3.3-1.1-3.9-2.4l2.1-1.3z'/%3E%3C/svg%3E",
  },
  React: {
    src: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='2.7' fill='%2353C1DE'/%3E%3Cg fill='none' stroke='%2353C1DE' stroke-width='1.5'%3E%3Cellipse cx='16' cy='16' rx='13' ry='5'/%3E%3Cellipse cx='16' cy='16' rx='13' ry='5' transform='rotate(60 16 16)'/%3E%3Cellipse cx='16' cy='16' rx='13' ry='5' transform='rotate(120 16 16)'/%3E%3C/g%3E%3C/svg%3E",
  },
  PHP: {
    src: makeBadgeSvg("PHP", "#6181B6"),
  },
  Laravel: {
    src: makeBadgeSvg("LVL", "#FF2D20"),
  },
  CodeIgniter: {
    src: makeBadgeSvg("CI", "#EE4323"),
  },
  MySQL: {
    src: makeBadgeSvg("SQL", "#00758F"),
  },
  MikroTik: {
    src: makeBadgeSvg("NET", "#38BDF8"),
  },
  Linux: {
    src: makeBadgeSvg("LNX", "#E95420"),
  },
  Photoshop: {
    src: makeBadgeSvg("Ps", "#31A8FF"),
  },
  Illustrator: {
    src: makeBadgeSvg("Ai", "#FF9A00"),
  },
  CorelDRAW: {
    src: makeBadgeSvg("CDR", "#6EC03A"),
  },
  Canva: {
    src: makeBadgeSvg("CNV", "#00C4CC"),
  },
  Git: {
    src: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M2.6 17.4a2 2 0 0 1 0-2.8L14.6 2.6a2 2 0 0 1 2.8 0l12 12a2 2 0 0 1 0 2.8l-12 12a2 2 0 0 1-2.8 0l-12-12z' fill='%23EE513B'/%3E%3Cpath d='M12.1 5.1l-1.2 1.2 3.1 3.1a2.1 2.1 0 0 0 1.2 2.9V20a2.1 2.1 0 1 0 1.7 0v-7.7l3 3a2.1 2.1 0 1 0 1.3-1.1l-3.2-3.2a2.1 2.1 0 0 0-2.6-2.7l-3.3-3.2z' fill='%23fff'/%3E%3C/svg%3E",
  },
  GitHub: {
    src: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23000'%3E%3Cpath d='M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z'/%3E%3C/svg%3E",
    isLight: true,
  },
  "VS Code": {
    src: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath d='M29 5l-5.8-2.7a1.7 1.7 0 0 0-2 .3L2.4 19.8a1.2 1.2 0 0 0 0 1.7l1.5 1.4a1.2 1.2 0 0 0 1.5.1L28.1 5.8a1.2 1.2 0 0 1 1.9.9v-.1A1.7 1.7 0 0 0 29 5z' fill='%230065A9'/%3E%3Cpath d='M29 27l-5.8 2.8a1.7 1.7 0 0 1-2-.3L2.4 12.2a1.2 1.2 0 0 1 0-1.7l1.5-1.4a1.2 1.2 0 0 1 1.5-.1L28.1 26.2a1.2 1.2 0 0 0 1.9-.9v.1A1.7 1.7 0 0 1 29 27z' fill='%23007ACC'/%3E%3Cpath d='M23.2 29.7a1.7 1.7 0 0 1-2-.3A1 1 0 0 0 23 28.7V3.3a1 1 0 0 0-1.7-.7 1.7 1.7 0 0 1 2-.3l5.7 2.8A1.7 1.7 0 0 1 30 6.6v18.8a1.7 1.7 0 0 1-1 1.6l-5.8 2.7z' fill='%231F9CF0'/%3E%3C/svg%3E",
  },
  Leaflet: {
    src: makeBadgeSvg("MAP", "#199900"),
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "presensi-guru",
    title: "Website Presensi Guru QR Code & Geolocation",
    category: "Web Development",
    categoryLabel: "WEB SYSTEM · SINTA 4",
    year: "2024 – 2026",
    gradient: "linear-gradient(135deg, #0f172a 0%, #0369a1 50%, #0284c7 100%)",
    image: "/projects/extracted_p5_1.jpeg",
    description:
      "Sistem presensi guru berbasis web di SMK Plus Khoiriyah Hasyim Tebuireng Jombang dengan validasi radius GPS dan QR Code kamera real-time.",
    longDesc:
      "Sistem presensi guru cerdas berbasis web yang diimplementasikan di SMK Plus Khoiriyah Hasyim Tebuireng Jombang (Akreditasi A). Memadukan pemindaian QR Code dinamis melalui kamera secara real-time dengan validasi radius koordinat Geolocation (geofencing) dan perhitungan Rule-Based Classification. Hasil riset sistem ini telah dipublikasikan di Jurnal PETIK terindeks Sinta 4.",
    highlights: [
      "Implementasi resmi di SMK Plus Khoiriyah Hasyim Tebuireng Jombang",
      "Scanner QR Code kamera real-time dengan pencegahan presensi di luar radius sekolah",
      "Dashboard analitik kehadiran guru, pengaturan shift toleransi, dan peta Leaflet GPS",
      "Modul pusat laporan otomatis harian & bulanan siap cetak + publikasi Jurnal PETIK Sinta 4",
    ],
    tags: ["PHP", "Laravel", "CodeIgniter", "MySQL", "Leaflet", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "backend-architecture",
    title: "Arsitektur Backend & Perancangan Database Web",
    category: "Web Development",
    categoryLabel: "BACKEND & API",
    year: "2024 – 2025",
    gradient: "linear-gradient(135deg, #091e3a 0%, #1e3a8a 50%, #3b82f6 100%)",
    image: "/projects/page_4.png",
    description:
      "Arsitektur backend sistem berbasis PHP (Laravel & CodeIgniter) dengan normalisasi database MySQL, REST API, dan autentikasi aman.",
    longDesc:
      "Perancangan fondasi backend dan basis data relasional untuk aplikasi web berskala institusi menggunakan PHP 8, Laravel, dan CodeIgniter. Berfokus pada pemodelan Entity Relationship Diagram (ERD), endpoint REST API yang responsif, manajemen sesi aman, dan struktur kode MVC yang modular.",
    highlights: [
      "Perancangan Entity Relationship Diagram (ERD) dan normalisasi skema tabel MySQL",
      "Pengembangan endpoint REST API untuk integrasi modul presensi dan pelaporan",
      "Sistem autentikasi berlapis dengan proteksi session & role-based access control",
      "Arsitektur MVC bersih, terdokumentasi, dan mudah dikembangkan jangka panjang",
    ],
    tags: ["PHP", "Laravel", "CodeIgniter", "MySQL", "Git", "VS Code"],
  },
  {
    id: "desain-logo",
    title: "Koleksi Desain Logo & Identitas Lembaga",
    category: "Desain Grafis",
    categoryLabel: "BRAND IDENTITY",
    year: "2023 – 2025",
    gradient: "linear-gradient(135deg, #090d1f 0%, #161b3a 55%, #0c1326 100%)",
    image: "/projects/extracted_p7_1.png",
    description:
      "Perancangan logo profesional untuk komunitas pelajar, organisasi kampus BEM FTI UNHASY, UMKM kopi, dan perusahaan pertanian.",
    longDesc:
      "Portofolio perancangan identitas logo untuk berbagai entitas komunitas, kelembagaan kampus, hingga bisnis komersial. Setiap logo dirancang dengan pertimbangan filosofi bentuk, keseimbangan proporsi geometri, dan fleksibilitas cetak maupun digital.",
    highlights: [
      "Logo Komunitas: Pelajar Nusantara (simbol api & tunas persatuan)",
      "Logo Organisasi: BEM FTI UNHASY (Jayantaka) & UKM Kewirausahaan FTI",
      "Logo Komersial: Toko Thrifting Tuesdayhard, T-Ran Coffe Wonosalam, dan CV. Karya Tani",
      "Ekspor file master vector resolusi tinggi siap produksi cetak & media sosial",
    ],
    tags: ["Illustrator", "CorelDRAW", "Photoshop", "Canva"],
  },
  {
    id: "mockup-tshirt",
    title: "Brand Apparel Softfire: Desain & Mockup T-Shirt",
    category: "Desain Grafis",
    categoryLabel: "APPAREL & PACKAGING",
    year: "2020 – 2026",
    gradient: "linear-gradient(135deg, #080c18 0%, #101d3b 60%, #050914 100%)",
    image: "/projects/extracted_p9_2.jpeg",
    description:
      "Pembangunan brand clothing mandiri 'Softfire' mencakup ilustrasi streetwear, mockup 3D realistis, hingga kemasan Kopi Excelsa Wonosalam.",
    longDesc:
      "Eksplorasi kreatif membangun brand clothing mandiri 'Softfire' dari perancangan konsep ilustrasi streetwear, tipografi modern, dan artwork anime, hingga pembuatan mockup realistis serta desain kemasan produk kopi khas Wonosalam.",
    highlights: [
      "Seri T-Shirt: 'INDONESIA' Typography, 'Marines' Backprint, dan 'Proklamator' Ir. Soekarno",
      "Artwork populer: 'Freedom after suffering', 'Jayantaka', dan 'Eren Yeager' Anime Aesthetic",
      "Desain packaging box eksklusif produk lokal Kopi Excelsa Wonosalam",
      "Penyiapan file separasi warna presisi untuk kebutuhan sablon plastisol / DTF",
    ],
    tags: ["Photoshop", "Illustrator", "CorelDRAW", "Canva"],
  },
  {
    id: "pamflet-poster",
    title: "Desain Pamflet, Brosur & Poster Publikasi",
    category: "Desain Grafis",
    categoryLabel: "EDITORIAL & PROMOSI",
    year: "2023 – 2025",
    gradient: "linear-gradient(135deg, #07131f 0%, #0c2b35 50%, #06101c 100%)",
    image: "/projects/extracted_p8_2.jpeg",
    description:
      "Kumpulan karya poster ilmiah, pamflet pengajian, kampanye lingkungan hidup, hingga materi promosi kuliner UMKM.",
    longDesc:
      "Rangkaian karya desain komunikasi visual untuk media cetak dan digital meliputi poster ilmiah mahasiswa IPB University, brosur penerimaan santri pondok pesantren, poster edukasi sosial, dan media promosi kuliner.",
    highlights: [
      "Poster Ilmiah & Sosial: EcoFeminism (Care about women and the environment? — IPB University)",
      "Poster Acara: Pengajian Bersama Ust. Fatih Jas M.H — Pondok Pesantren An-Nur 2",
      "Kampanye Publik: Hari Lingkungan Hidup Sedunia & Poster Edukasi 'Stop Nyentek'",
      "Promosi UMKM: Special Ramadhan POMP Mimbar 2023 & Brosur Kuliner 'Aneka Rasa 4K'",
    ],
    tags: ["Photoshop", "Illustrator", "CorelDRAW", "Canva"],
  },
  {
    id: "sosmed-bemfti",
    title: "Social Media Management — BEM FTI UNHASY",
    category: "Social Media",
    categoryLabel: "SOCIAL STRATEGY",
    year: "2023 – 2025",
    gradient: "linear-gradient(135deg, #091e3a 0%, #1e3a8a 55%, #0b1630 100%)",
    image: "/projects/extracted_p11_2.jpeg",
    description:
      "Pengelolaan akun Instagram resmi @bemfti_unhasy meliputi arsitektur grid feed 3-kolom, poster hari besar, dan produksi video reels.",
    longDesc:
      "Mengelola keseluruhan identitas visual dan kalender konten akun resmi Instagram BEM Fakultas Teknologi Informasi UNHASY (@bemfti_unhasy). Menggabungkan desain microblog terpadu, publikasi program kerja, dan video reels dokumentasi.",
    highlights: [
      "Arsitektur visual grid feed 3-kolom yang rapi, konsisten, dan berkarakter fakultas",
      "Produksi pamflet peringatan hari besar nasional & keagamaan",
      "Publikasi Workshop CorelDRAW & Desain Grafis serta Open Recruitment ORMAWA",
      "Produksi video reels liputan dan dokumentasi kegiatan civitas akademika FTI",
    ],
    tags: ["Photoshop", "Canva", "Illustrator", "CorelDRAW"],
  },
  {
    id: "sosmed-tebelceria",
    title: "Social Media Management — KDLK (@tebel.ceria)",
    category: "Social Media",
    categoryLabel: "CONTENT & REELS",
    year: "2025",
    gradient: "linear-gradient(135deg, #06131c 0%, #0d3b42 55%, #050a14 100%)",
    image: "/projects/extracted_p12_1.jpeg",
    description:
      "Pengelolaan Instagram KKN/KDLK UNHASY Desa Tebel (@tebel.ceria) lengkap dengan rekap mingguan, story harian, dan konten video.",
    longDesc:
      "Pengelolaan media sosial kelompok 01 KDLK UNHASY di Desa Tebel, Kec. Bareng, Kab. Jombang. Merancang identitas visual kelompok, feed rekap tematik Minggu 1 hingga Minggu 6, serta video reels dokumentasi pengabdian masyarakat.",
    highlights: [
      "Perancangan feed bertingkat terpadu: 'Our Team', Rekap Minggu 1 s/d Minggu 6",
      "Konten daily activity story, reels pengabdian masyarakat, dan publikasi TikTok",
      "Desain poster penutupan 'Terima Kasih — KDLK 01 Tebel Bareng'",
      "Meningkatkan jangkauan interaksi warga desa dan mahasiswa UNHASY",
    ],
    tags: ["Canva", "Photoshop", "Illustrator"],
  },
];

export const SKILLS: SkillItem[] = [
  { name: "PHP", logo: TECH_ICONS.PHP.src },
  { name: "Laravel", logo: TECH_ICONS.Laravel.src },
  { name: "CodeIgniter", logo: TECH_ICONS.CodeIgniter.src },
  { name: "MySQL", logo: TECH_ICONS.MySQL.src },
  { name: "React", logo: TECH_ICONS.React.src },
  { name: "JavaScript", logo: TECH_ICONS.JavaScript.src },
  { name: "HTML5", logo: TECH_ICONS.HTML5.src },
  { name: "CSS3", logo: TECH_ICONS.CSS3.src },
  { name: "MikroTik", logo: TECH_ICONS.MikroTik.src },
  { name: "Linux", logo: TECH_ICONS.Linux.src },
  { name: "Photoshop", logo: TECH_ICONS.Photoshop.src },
  { name: "Illustrator", logo: TECH_ICONS.Illustrator.src },
  { name: "CorelDRAW", logo: TECH_ICONS.CorelDRAW.src },
  { name: "Canva", logo: TECH_ICONS.Canva.src },
  { name: "Git", logo: TECH_ICONS.Git.src },
  { name: "GitHub", logo: TECH_ICONS.GitHub.src, logoClass: "is-light" },
  { name: "VS Code", logo: TECH_ICONS["VS Code"].src },
  { name: "Leaflet GPS", logo: TECH_ICONS.Leaflet.src },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "alibaba-cloud",
    title: "Alibaba Cloud Developer Certification",
    issuer: "Alibaba Cloud",
    year: "Oktober 2025",
    badge: "CLOUD CERTIFICATION",
    description:
      "Sertifikasi resmi penguasaan arsitektur cloud, deployment aplikasi web, komputasi terdistribusi, dan manajemen infrastruktur pada Alibaba Cloud.",
  },
  {
    id: "bisa-ai",
    title: "BISA.AI LPK Competency Certification",
    issuer: "BISA.AI Academy",
    year: "Agustus 2024",
    badge: "AI & AUTOMATION",
    description:
      "Sertifikasi kompetensi kejuruan kecerdasan buatan (Artificial Intelligence), machine learning, dan implementasi otomasi cerdas.",
  },
  {
    id: "someah-web",
    title: "Pelatihan Intensif Pemrograman Web",
    issuer: "PT Someah Kreatif Nusantara",
    year: "Sep – Des 2024",
    badge: "WEB DEVELOPMENT",
    description:
      "Pelatihan intensif Teknologi Informasi dan Komunikasi berfokus pada Front-End & Back-End Web Development standar industri.",
  },
  {
    id: "kominfo-digital",
    title: "Program Literasi Digital Nasional",
    issuer: "Kementerian KOMINFO RI",
    year: "Juni 2023",
    badge: "DIGITAL LITERACY",
    description:
      "Sertifikasi resmi Kementerian Komunikasi dan Informatika dalam penguasaan etika, keamanan, dan kecakapan ekosistem digital.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "sinta-4-petik",
    title: "Publikasi Jurnal Ilmiah PETIK (Sinta 4)",
    event: "Vol. 12, No. 3 — September 2026",
    year: "2026",
    badge: "JURNAL SINTA 4",
    description:
      'Publikasi riset resmi berjudul "Sistem Kehadiran Guru Berbasis Kode QR Dan Geolokasi Menggunakan Klasifikasi Berbasis Aturan" yang diimplementasikan di SMK Plus Khoiriyah Hasyim.',
    image: "/projects/extracted_p5_1.jpeg",
  },
  {
    id: "unhasy-ipk",
    title: "Lulusan Terbaik — IPK 3.88 (Cumlaude)",
    event: "S1 Sistem Informasi, FTI Universitas Hasyim Asy'ari",
    year: "2022 – 2026",
    badge: "CUMLAUDE · 3.88",
    description:
      "Meraih Indeks Prestasi Kumulatif 3.88 pada Program Studi S1 Sistem Informasi UNHASY Jombang sekaligus aktif mengelola organisasi BEM FTI UNHASY dan KDLK Tebel.",
    image: "/projects/extracted_p12_1.jpeg",
  },
  {
    id: "entrepreneur-softfire",
    title: "Founder Brand Apparel Softfire & Tuesdayhard",
    event: "Independent Creative & E-Commerce Venture",
    year: "2020 – 2024",
    badge: "ENTREPRENEURSHIP",
    description:
      "Membangun brand clothing mandiri Softfire dengan puluhan karya desain grafis streetwear & kemasan produk lokal, serta mengelola bisnis thrifting Tuesdayhard.thrift.",
    image: "/projects/extracted_p9_2.jpeg",
  },
];

export const PROFILE = {
  name: "Tegar Hidayatulloh",
  shortBrand: "Tegar.dev",
  email: "tegarhidayatulloh86@gmail.com",
  whatsapp: "6285784676647",
  whatsappDisplay: "0857-8467-6647",
  instagramHandle: "@tegarhidytlh_",
  instagramUrl: "https://instagram.com/tegarhidytlh_",
  githubUrl: "https://github.com/TegarHidayatulloh",
  location: "Bojonegoro & Jombang, Jawa Timur",
  roles: [
    "Full-Stack Web Developer",
    "Network & WiFi Technician",
    "Graphic Designer & Brand Creator",
    "Social Media Strategist",
  ],
};

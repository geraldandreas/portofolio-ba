import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    back: "Kembali",
    label: "Proyek 01",
    ctaTitle: "Tertarik dengan proyek ini?",
    ctaSub: "Saya terbuka untuk peluang kerja sama dan diskusi.",
    ctaContact: "Hubungi Saya",
    title: "SIMPRO — Sistem Informasi Manajemen Sidang Skripsi",
    role: "Pengembang Full Stack",
    period: "Feb 2026 – Agu 2026",
    org: "Universitas Padjadjaran",
    overview: "SIMPRO adalah sistem informasi berbasis web yang dirancang untuk mengelola seluruh alur proses skripsi mahasiswa di Program Studi Teknik Informatika Universitas Padjadjaran, dengan 4 pengguna utama yaitu mahasiswa, ketua program studi, dosen, serta tenaga kependidikan. SIMPRO memfasilitasi alur proses skripsi mulai dari pengajuan proposal, manajemen bimbingan, verifikasi berkas, penjadwalan seminar dan sidang, serta penilaian sidang.",
    sections: [
      {
        title: "Tantangan",
        icon: "warning",
        items: [
          "Proses penjadwalan sidang yang masih manual dan memakan waktu bagi dosen dan kaprodi.",
          "Tidak ada sistem terpusat untuk melacak progres bimbingan mahasiswa.",
          "Pengelolaan dokumen skripsi tersebar di berbagai media yang tidak terintegrasi.",
          "Koordinasi antar pihak (mahasiswa, dosen, kaprodi, tendik) sulit dilakukan secara efisien.",
        ],
      },
      {
        title: "Solusi & Fitur Utama",
        icon: "lightbulb",
        items: [
          "Autentikasi berbasis peran untuk mahasiswa, dosen pembimbing, kaprodi, dan tenaga kependidikan.",
          "Fitur bimbingan online: log sesi, feedback dosen, dan riwayat revisi.",
          "Pengajuan proposal digital dengan alur persetujuan kaprodi.",
          "Penjadwalan sidang otomatis berdasarkan ketersediaan dosen penguji.",
          "Sistem penilaian sidang terintegrasi dengan rekap nilai otomatis.",
          "Manajemen dokumen akhir skripsi dengan validasi file PDF.",
        ],
      },
      {
        title: "Teknologi yang Digunakan",
        icon: "code",
        items: [
          "Next.js 14 (App Router) — framework React untuk SSR dan routing.",
          "TypeScript — type-safe development untuk keandalan kode.",
          "Supabase — backend-as-a-service: Auth, PostgreSQL, Storage, Realtime.",
          "PostgreSQL — relational database dengan ERD yang teroptimasi.",
          "Tailwind CSS — utility-first styling untuk UI responsif.",
          "SWR — data fetching dengan cache dan revalidasi otomatis.",
          "Extreme Programming (XP) — metodologi pengembangan iteratif.",
        ],
      },
      {
        title: "Peran Saya",
        icon: "person",
        items: [
          "Mengerjakan proyek secara mandiri sebagai satu-satunya pengembang (solo developer).",
          "Merancang arsitektur sistem end-to-end dari ERD hingga API routes dan antarmuka pengguna.",
          "Mengimplementasikan seluruh fitur frontend dan backend secara penuh.",
          "Memodelkan ERD relasional untuk mendukung alur proses skripsi yang kompleks.",
          "Menerapkan Extreme Programming (XP) sebagai metodologi pengembangan — mencakup iterasi cepat, feedback langsung dari pengguna, dan continuous improvement.",
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "React", "Supabase", "PostgreSQL", "Tailwind CSS", "SWR", "XP"],
  },
  en: {
    back: "Back",
    label: "Project 01",
    ctaTitle: "Interested in this project?",
    ctaSub: "I'm open to collaboration opportunities and discussions.",
    ctaContact: "Contact Me",
    title: "SIMPRO — Thesis Defense Management Information System",
    role: "Full Stack Developer",
    period: "Feb 2026 – Aug 2026",
    org: "Universitas Padjadjaran",
    overview: "SIMPRO is a web-based information system designed to manage the entire thesis process for students in the Informatics Engineering Program at Universitas Padjadjaran. It serves 4 main user roles — students, the study program head, lecturers, and academic staff — and facilitates the full thesis workflow from proposal submission, advisory management, and document verification, to seminar and defense scheduling, as well as defense grading.",
    sections: [
      {
        title: "Challenges",
        icon: "warning",
        items: [
          "Thesis defense scheduling was still manual, time-consuming for lecturers and program heads.",
          "No centralized system to track student advisory session progress.",
          "Thesis document management scattered across non-integrated media.",
          "Coordination between stakeholders (students, lecturers, program heads, admin staff) was inefficient.",
        ],
      },
      {
        title: "Solutions & Key Features",
        icon: "lightbulb",
        items: [
          "Role-based authentication for students, supervisors, study program heads, and academic staff.",
          "Online advisory feature: session logs, lecturer feedback, and revision history.",
          "Digital proposal submission with program head approval workflow.",
          "Automatic defense scheduling based on examiner availability.",
          "Integrated defense grading system with automatic grade recap.",
          "Final thesis document management with PDF file validation.",
        ],
      },
      {
        title: "Tech Stack",
        icon: "code",
        items: [
          "Next.js 14 (App Router) — React framework for SSR and routing.",
          "TypeScript — type-safe development for code reliability.",
          "Supabase — BaaS: Auth, PostgreSQL, Storage, Realtime.",
          "PostgreSQL — relational database with optimized ERD.",
          "Tailwind CSS — utility-first styling for responsive UI.",
          "SWR — data fetching with caching and auto-revalidation.",
          "Extreme Programming (XP) — iterative development methodology.",
        ],
      },
      {
        title: "My Role",
        icon: "person",
        items: [
          "Worked independently as the sole developer (solo developer) on the entire project.",
          "Designed the end-to-end system architecture from ERD to API routes and user interfaces.",
          "Implemented all frontend and backend features single-handedly.",
          "Modeled a relational ERD to support the complex thesis workflow.",
          "Applied Extreme Programming (XP) as the development methodology — including rapid iterations, direct user feedback, and continuous improvement.",
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "React", "Supabase", "PostgreSQL", "Tailwind CSS", "SWR", "XP"],
  },
};

export const SimproDetailPage: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];
  const navigate = useNavigate();

  const images = [
    `${import.meta.env.BASE_URL}simpro-1.png`,
    `${import.meta.env.BASE_URL}simpro-2.png`,
    `${import.meta.env.BASE_URL}simpro-3.png`,
  ];
  const [currentImg, setCurrentImg] = useState(0);

  const nextImg = () => setCurrentImg((prev) => (prev + 1) % images.length);
  const prevImg = () => setCurrentImg((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="min-h-screen bg-background text-on-background">
      {/* Top Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 px-[5vw] py-6 flex items-center bg-on-background/90 backdrop-blur-md border-b border-white/10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-white/40 hover:bg-white/10 transition-all duration-300 font-metadata uppercase tracking-widest text-xs"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          {t.back}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-[5vw] bg-on-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/8 blur-[100px]" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="font-metadata text-white/50 tracking-widest uppercase text-xs mb-4">{t.label}</div>
          <h1 className="font-hero-display text-[clamp(2rem,5vw,4rem)] font-black text-white leading-tight mb-4">
            {t.title}
          </h1>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mb-8 font-metadata text-white/50 text-xs uppercase tracking-widest">
            <span>{t.role}</span>
            <span>·</span>
            <span>{t.period}</span>
            <span>·</span>
            <span>{t.org}</span>
          </div>

          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-2 mb-10">
            {t.stack.map((tech) => (
              <span key={tech} className="px-3 py-1 rounded-full border border-outline-variant/20 text-surface-variant font-metadata text-xs uppercase tracking-wider">
                {tech}
              </span>
            ))}
          </div>

          <p className="font-body-lg text-surface-variant leading-relaxed text-lg max-w-3xl">
            {t.overview}
          </p>
        </div>
      </section>

      {/* Screenshot Carousel */}
      <section className="px-[5vw] py-16 bg-surface-container-low">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-outline-variant/20 shadow-xl group bg-surface-container">
            <img 
              src={images[currentImg]} 
              alt={`SIMPRO Screenshot ${currentImg + 1}`} 
              className="w-full object-cover transition-opacity duration-500" 
            />
            
            {/* Nav arrows */}
            <button
              onClick={prevImg}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm text-on-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white shadow-md"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button
              onClick={nextImg}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm text-on-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white shadow-md"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
            
            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImg(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all shadow-sm ${currentImg === idx ? "bg-primary scale-125" : "bg-black/20 hover:bg-black/40"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detail Sections */}
      <section className="px-[5vw] py-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {t.sections.map((sec, i) => (
            <div
              key={i}
              className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/20 hover:border-primary/20 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="material-symbols-outlined text-primary text-2xl">{sec.icon}</span>
                <h2 className="font-body-lg text-xl font-bold text-on-background">{sec.title}</h2>
              </div>
              <ul className="space-y-3">
                {sec.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 font-body-md text-on-surface-variant leading-relaxed text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-[5vw] py-24 bg-on-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/6 blur-[100px]" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="font-hero-display text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">
            {t.ctaTitle}
          </h2>
          <p className="font-body-lg text-white/50 mb-10 leading-relaxed">
            {t.ctaSub}
          </p>
          <a
            href="mailto:geraldc.andreas@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-metadata uppercase tracking-widest text-sm hover:bg-primary/80 hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/25"
          >
            <span className="material-symbols-outlined text-lg">mail</span>
            {t.ctaContact}
          </a>
        </div>
      </section>
    </div>
  );
};

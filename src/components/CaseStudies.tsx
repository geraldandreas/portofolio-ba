import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    cs1: {
      label: "Proyek 01",
      title: "SIMPRO — Sistem Informasi Manajemen Sidang Skripsi",
      role: "Pengembang Full Stack · Feb 2026 – Agu 2026",
      bullets: [
        "Mengembangkan sistem informasi berbasis web untuk pengelolaan skripsi menggunakan Next.js, TypeScript, React, dan Supabase.",
        "Mengimplementasikan alur berbasis peran untuk mahasiswa, dosen, kaprodi, dan tenaga kependidikan.",
        "Mengembangkan fitur bimbingan, pengajuan proposal, manajemen dokumen, penjadwalan, penilaian sidang, dan alur revisi skripsi.",
        "Menerapkan Extreme Programming (XP) sebagai metodologi pengembangan perangkat lunak.",
      ],
      cta: "Lihat Detail",
    },
    cs2: {
      label: "Proyek 02",
      title: "Ruang Aman Bersama",
      role: "Ketua Tim / Scrum Master / Quality Assurance · Jan 2025 – Jun 2025",
      bullets: [
        "Memimpin pengembangan website Ruang Aman Bersama, platform edukasi dan ruang berbagi yang bertujuan meningkatkan kesadaran isu kesehatan mental menggunakan Scrum.",
        "Mengkoordinasikan pengembangan fitur artikel edukasi, forum diskusi, moderasi konten, dan konsultasi psikolog daring.",
        "Melakukan pengujian dan validasi fitur menggunakan pengujian Black Box internal.",
        "Berkontribusi pada perancangan aplikasi menggunakan React.js 19 dan PostgreSQL, dengan desain UI berdasarkan user research dan Design Thinking.",
      ],
      cta: "Lihat Detail",
    },
    cs3: {
      label: "Proyek 03",
      title: "d-Kebun (Program Kreativitas Mahasiswa)",
      role: "UI/UX Designer / Pengembang Aplikasi · 2023",
      bullets: [
        "Merancang dan mengembangkan Progressive Web App (PWA) d-Kebun untuk mendukung digitalisasi manajemen rantai pasok dan budidaya tani (kopi, kakao, kapulaga).",
        "Mengimplementasikan fitur edukasi, monitoring tanaman, integrasi harga pasar, dan konsultasi real-time (Live Chat Hallo D).",
        "Bertanggung jawab sebagai PIC dusun Negla dalam pendataan petani, sosialisasi proyek, dan demonstrasi penggunaan aplikasi secara langsung.",
        "Berkontribusi dalam memotong rantai pasok panjang untuk memfasilitasi penjualan komoditas secara langsung dengan harga yang lebih kompetitif.",
      ],
      cta: "Lihat Detail",
    },
  },
  en: {
    cs1: {
      label: "Project 01",
      title: "SIMPRO — Thesis Defense Management Information System",
      role: "Full Stack Developer · Feb 2026 – Aug 2026",
      bullets: [
        "Built a web-based information system for thesis management using Next.js, TypeScript, React, and Supabase.",
        "Implemented role-based workflows for students, lecturers, study program heads, and academic staff.",
        "Developed features for advisory sessions, proposal submission, document management, scheduling, thesis defense grading, and revision workflows.",
        "Applied Extreme Programming (XP) as the software development methodology.",
      ],
      cta: "View Details",
    },
    cs2: {
      label: "Project 02",
      title: "Ruang Aman Bersama",
      role: "Team Lead / Scrum Master / Quality Assurance · Jan 2025 – Jun 2025",
      bullets: [
        "Led the development of Ruang Aman Bersama, a mental health education and sharing platform built using Scrum.",
        "Coordinated development of educational articles, discussion forums, content moderation, and online psychologist consultation features.",
        "Conducted feature testing and validation using internal Black Box testing.",
        "Contributed to application design using React.js 19 and PostgreSQL, with UI based on user research and Design Thinking.",
      ],
      cta: "View Details",
    },
    cs3: {
      label: "Project 03",
      title: "d-Kebun (Student Creativity Program)",
      role: "UI/UX Designer / App Developer · 2023",
      bullets: [
        "Designed and developed the d-Kebun Progressive Web App (PWA) to support the digitalization of supply chain management and farming cultivation (coffee, cocoa, cardamom).",
        "Implemented features for education, crop monitoring, market price integration, and real-time consultation (Live Chat Hallo D).",
        "Served as the Person In Charge (PIC) for Negla hamlet, handling farmer data collection, project socialization, and live application demonstrations.",
        "Contributed to shortening the long supply chain, facilitating direct commodity sales at more competitive prices.",
      ],
      cta: "View Details",
    },
  },
};

export const CaseStudies: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="py-32 px-[5vw] bg-surface-container-lowest border-b border-outline-variant/20">
      <div className="max-w-7xl mx-auto">

        {/* Project 01 - SIMPRO */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32 reveal-item">
          <div className="order-2 lg:order-1 group">
            <div className="font-metadata text-primary tracking-widest mb-2 uppercase text-xs font-bold">{t.cs1.label}</div>
            <h3 className="font-section-title text-3xl md:text-4xl font-bold mb-2 text-on-background group-hover:text-primary transition-colors duration-300">
              {t.cs1.title}
            </h3>
            <p className="font-metadata text-on-surface-variant text-xs uppercase tracking-widest mb-6">{t.cs1.role}</p>
            <ul className="space-y-3 mb-8">
              {t.cs1.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 font-body-md text-on-surface-variant leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-2"></span>
                  {b}
                </li>
              ))}
            </ul>
            <Link to="/projects/simpro" className="inline-flex items-center gap-2 text-primary font-metadata uppercase tracking-widest transition-all duration-300 text-xs group/link">
              {t.cs1.cta}
              <span className="material-symbols-outlined transform group-hover/link:translate-x-2 transition-transform duration-300" data-icon="arrow_forward">arrow_forward</span>
            </Link>
          </div>
          <div className="order-1 lg:order-2 bg-surface-container rounded-2xl overflow-hidden aspect-[4/3] border border-outline-variant/30 shadow-sm group">
            <img alt="SIMPRO academic scheduler dashboard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={`${import.meta.env.BASE_URL}simpro-mockup.png`} />
          </div>
        </div>

        {/* Project 02 - Ruang Aman Bersama */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center reveal-item" style={{ transitionDelay: "150ms" }}>
          <div className="bg-surface-container rounded-2xl overflow-hidden aspect-[4/3] border border-outline-variant/30 shadow-sm group">
            <img
              alt="Ruang Aman Bersama platform"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              src={`${import.meta.env.BASE_URL}ruang-aman-mockup.jpg`}
            />
          </div>
          <div className="group">
            <div className="font-metadata text-secondary tracking-widest mb-2 uppercase text-xs font-bold">{t.cs2.label}</div>
            <h3 className="font-section-title text-3xl md:text-4xl font-bold mb-2 text-on-background group-hover:text-secondary transition-colors duration-300">
              {t.cs2.title}
            </h3>
            <p className="font-metadata text-on-surface-variant text-xs uppercase tracking-widest mb-6">{t.cs2.role}</p>
            <ul className="space-y-3 mb-8">
              {t.cs2.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 font-body-md text-on-surface-variant leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0 mt-2"></span>
                  {b}
                </li>
              ))}
            </ul>
            <Link to="/projects/ruang-aman" className="inline-flex items-center gap-2 text-secondary font-metadata uppercase tracking-widest transition-all duration-300 text-xs group/link">
              {t.cs2.cta}
              <span className="material-symbols-outlined transform group-hover/link:translate-x-2 transition-transform duration-300" data-icon="arrow_forward">arrow_forward</span>
            </Link>
          </div>
        </div>

        {/* Project 03 - d-Kebun */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-32 reveal-item" style={{ transitionDelay: "150ms" }}>
          <div className="order-2 lg:order-1 group">
            <div className="font-metadata text-tertiary tracking-widest mb-2 uppercase text-xs font-bold">{t.cs3.label}</div>
            <h3 className="font-section-title text-3xl md:text-4xl font-bold mb-2 text-on-background group-hover:text-tertiary transition-colors duration-300">
              {t.cs3.title}
            </h3>
            <p className="font-metadata text-on-surface-variant text-xs uppercase tracking-widest mb-6">{t.cs3.role}</p>
            <ul className="space-y-3 mb-8">
              {t.cs3.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3 font-body-md text-on-surface-variant leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary flex-shrink-0 mt-2"></span>
                  {b}
                </li>
              ))}
            </ul>
            <Link to="/projects/dkebun" className="inline-flex items-center gap-2 text-tertiary font-metadata uppercase tracking-widest transition-all duration-300 text-xs group/link">
              {t.cs3.cta}
              <span className="material-symbols-outlined transform group-hover/link:translate-x-2 transition-transform duration-300" data-icon="arrow_forward">arrow_forward</span>
            </Link>
          </div>
          <div className="order-1 lg:order-2 bg-surface-container rounded-2xl overflow-hidden aspect-[4/3] border border-outline-variant/30 shadow-sm group">
            <img alt="d-Kebun platform mockup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={`${import.meta.env.BASE_URL}dkebun-1.png`} />
          </div>
        </div>

      </div>
    </section>
  );
};

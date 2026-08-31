import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    back: "Kembali",
    label: "Proyek 02",
    ctaTitle: "Tertarik dengan proyek ini?",
    ctaSub: "Saya terbuka untuk peluang kerja sama dan diskusi.",
    ctaContact: "Hubungi Saya",
    title: "Ruang Aman Bersama",
    role: "Ketua Tim / Scrum Master / Quality Assurance",
    period: "Jan 2025 – Jun 2025",
    org: "Proyek Kolaboratif",
    overview: "Ruang Aman Bersama adalah platform edukasi dan ruang berbagi digital yang bertujuan meningkatkan kesadaran masyarakat terhadap isu kesehatan mental. Platform ini dibangun secara kolaboratif menggunakan metodologi Scrum.",
    sections: [
      {
        title: "Latar Belakang",
        icon: "info",
        items: [
          "Minimnya platform berbahasa Indonesia yang membahas kesehatan mental secara inklusif dan mudah diakses.",
          "Kebutuhan akan ruang aman digital untuk berbagi pengalaman tanpa stigma.",
          "Kurangnya akses ke konsultasi psikolog yang terjangkau bagi mahasiswa.",
          "Masyarakat membutuhkan konten edukasi psikologi yang terpercaya dan mudah dipahami.",
        ],
      },
      {
        title: "Fitur Utama",
        icon: "lightbulb",
        items: [
          "Artikel edukasi tentang isu kesehatan mental yang dikurasi dan tervalidasi.",
          "Forum diskusi komunitas dengan sistem moderasi konten.",
          "Fitur konsultasi daring dengan psikolog profesional.",
          "Desain UI inklusif berdasarkan hasil user research dan Design Thinking.",
          "Sistem autentikasi pengguna yang aman.",
        ],
      },
      {
        title: "Teknologi yang Digunakan",
        icon: "code",
        items: [
          "React.js 19 — library frontend modern untuk UI yang reaktif.",
          "PostgreSQL — database relasional untuk penyimpanan data.",
          "Scrum — metodologi Agile untuk manajemen sprint dan backlog.",
          "Design Thinking — pendekatan desain berbasis riset pengguna.",
          "Black Box Testing — metodologi pengujian fungsional internal.",
        ],
      },
      {
        title: "Peran Saya",
        icon: "person",
        items: [
          "Memimpin tim pengembangan sebagai Ketua Tim dan Scrum Master.",
          "Merencanakan dan memfasilitasi sprint planning, daily stand-up, dan retrospektif.",
          "Mengkoordinasikan pengembangan fitur: artikel, forum, moderasi, dan konsultasi.",
          "Melakukan pengujian dan validasi fitur menggunakan pengujian Black Box internal.",
          "Berkontribusi pada perancangan aplikasi dan desain UI berbasis user research.",
        ],
      },
    ],
    stack: ["React.js 19", "PostgreSQL", "Scrum", "Design Thinking", "Black Box Testing"],
  },
  en: {
    back: "Back",
    label: "Project 02",
    ctaTitle: "Interested in this project?",
    ctaSub: "I'm open to collaboration and discussion opportunities.",
    ctaContact: "Contact Me",
    title: "Ruang Aman Bersama",
    role: "Team Lead / Scrum Master / Quality Assurance",
    period: "Jan 2025 – Jun 2025",
    org: "Collaborative Project",
    overview: "Ruang Aman Bersama is a digital education and sharing platform designed to raise public awareness about mental health issues. The platform was collaboratively built using the Scrum methodology.",
    sections: [
      {
        title: "Background",
        icon: "info",
        items: [
          "Lack of Indonesian-language platforms discussing mental health in an inclusive, accessible manner.",
          "Need for a safe digital space to share experiences without stigma.",
          "Limited access to affordable psychological consultation for students.",
          "Public need for trusted, easy-to-understand psychological education content.",
        ],
      },
      {
        title: "Key Features",
        icon: "lightbulb",
        items: [
          "Curated and validated educational articles on mental health topics.",
          "Community discussion forum with content moderation system.",
          "Online consultation feature with professional psychologists.",
          "Inclusive UI design based on user research and Design Thinking.",
          "Secure user authentication system.",
        ],
      },
      {
        title: "Tech Stack",
        icon: "code",
        items: [
          "React.js 19 — modern frontend library for reactive UI.",
          "PostgreSQL — relational database for data storage.",
          "Scrum — Agile methodology for sprint and backlog management.",
          "Design Thinking — user research-based design approach.",
          "Black Box Testing — functional testing methodology.",
        ],
      },
      {
        title: "My Role",
        icon: "person",
        items: [
          "Led the development team as Team Lead and Scrum Master.",
          "Planned and facilitated sprint planning, daily stand-ups, and retrospectives.",
          "Coordinated feature development: articles, forums, moderation, and consultations.",
          "Conducted feature testing and validation using internal Black Box testing.",
          "Contributed to application design and UI based on user research.",
        ],
      },
    ],
    stack: ["React.js 19", "PostgreSQL", "Scrum", "Design Thinking", "Black Box Testing"],
  },
};

export const RuangAmanDetailPage: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];
  const navigate = useNavigate();

  const images = [
    `${import.meta.env.BASE_URL}ruang-aman-1.png`,
    `${import.meta.env.BASE_URL}ruang-aman-2.png`,
    `${import.meta.env.BASE_URL}ruang-aman-3.png`,
    `${import.meta.env.BASE_URL}ruang-aman-4.png`,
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
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-secondary/8 blur-[100px]" />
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
              <span key={tech} className="px-3 py-1 rounded-full border border-white/20 text-white/70 font-metadata text-xs uppercase tracking-wider">
                {tech}
              </span>
            ))}
          </div>

          <p className="font-body-lg text-white/70 leading-relaxed text-lg max-w-3xl">
            {t.overview}
          </p>
        </div>
      </section>

      {/* Cover Image Carousel */}
      <section className="px-[5vw] py-16 bg-surface-container-low">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-outline-variant/20 shadow-xl aspect-[16/7] bg-secondary-container flex items-center justify-center group">
            <img
              src={images[currentImg]}
              alt={`Ruang Aman Bersama Screenshot ${currentImg + 1}`}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            
            {/* Nav arrows */}
            <button
              onClick={prevImg}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm text-on-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-secondary hover:text-on-secondary shadow-md"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button
              onClick={nextImg}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm text-on-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-secondary hover:text-on-secondary shadow-md"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
            
            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImg(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${currentImg === idx ? "bg-secondary scale-125" : "bg-white/50 hover:bg-white/80"}`}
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
              className="bg-surface-container-low p-8 rounded-2xl border border-outline-variant/20 hover:border-secondary/20 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="material-symbols-outlined text-secondary text-2xl">{sec.icon}</span>
                <h2 className="font-body-lg text-xl font-bold text-on-background">{sec.title}</h2>
              </div>
              <ul className="space-y-3">
                {sec.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 font-body-md text-on-surface-variant leading-relaxed text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0 mt-1.5"></span>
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

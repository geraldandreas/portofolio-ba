import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    back: "Kembali",
    label: "Proyek 03",
    ctaTitle: "Tertarik dengan proyek ini?",
    ctaSub: "Saya terbuka untuk peluang kerja sama dan diskusi.",
    ctaContact: "Hubungi Saya",
    title: "d-Kebun (PKM-PM)",
    role: "UI/UX Designer / Pengembang Aplikasi",
    period: "Feb 2023 – Sep 2023",
    org: "Universitas Padjadjaran",
    overview: "d-Kebun adalah Progressive Web App (PWA) yang dirancang untuk edukasi digitalisasi manajemen budidaya dan rantai pasok petani kopi, kakao, dan kapulaga di Desa Bojongasih. Aplikasi ini memotong rantai pasok dengan menghubungkan petani langsung dengan pasar.",
    sections: [
      {
        title: "Latar Belakang",
        icon: "info",
        items: [
          "Petani komoditas di Desa Bojongasih cenderung menjual hasil panen kepada pengepul dengan harga di bawah standar pasar.",
          "Minimnya pengetahuan mengenai Good Agriculture Practices (GAP) dan panjangnya rantai pasok.",
          "Kebutuhan akan platform digital untuk edukasi, monitoring panen, dan penjualan langsung ke konsumen.",
        ],
      },
      {
        title: "Peran & Tanggung Jawab",
        icon: "engineering",
        items: [
          "Merancang UI/UX dan merealisasikan Progressive Web App (PWA) d-Kebun.",
          "Mendesain buku panduan penggunaan aplikasi untuk masyarakat sasaran.",
          "Bertugas sebagai PIC Dusun Negla dalam pendataan petani, sosialisasi proyek, dan demonstrasi penggunaan aplikasi.",
        ],
      },
    ],
    stack: ["React", "Progressive Web App (PWA)", "Figma", "UI/UX Design"],
  },
  en: {
    back: "Back",
    label: "Project 03",
    ctaTitle: "Interested in this project?",
    ctaSub: "I'm open to collaboration and discussion opportunities.",
    ctaContact: "Contact Me",
    title: "d-Kebun (PKM-PM)",
    role: "UI/UX Designer / App Developer",
    period: "Feb 2023 – Sep 2023",
    org: "Universitas Padjadjaran",
    overview: "d-Kebun is a Progressive Web App (PWA) designed to educate and digitize cultivation management and the supply chain for coffee, cocoa, and cardamom farmers in Bojongasih Village. The application cuts the long supply chain by connecting farmers directly with the market.",
    sections: [
      {
        title: "Background",
        icon: "info",
        items: [
          "Commodity farmers in Bojongasih Village tended to sell crops to collectors at below-market standard prices.",
          "Lack of knowledge regarding Good Agriculture Practices (GAP) and excessively long supply chains.",
          "Need for a digital platform for education, harvest monitoring, and direct sales to consumers.",
        ],
      },
      {
        title: "Role & Responsibilities",
        icon: "engineering",
        items: [
          "Designed the UI/UX and developed the d-Kebun Progressive Web App (PWA).",
          "Designed the application user manual for the target community.",
          "Served as PIC for Negla Hamlet for farmer data collection, project socialization, and live app demonstration.",
        ],
      },
    ],
    stack: ["React", "Progressive Web App (PWA)", "Figma", "UI/UX Design"],
  },
};

export const DKebunDetailPage: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];
  const navigate = useNavigate();

  const images = [
    `${import.meta.env.BASE_URL}dkebun-1.png`,
    `${import.meta.env.BASE_URL}dkebun-2.png`,
    `${import.meta.env.BASE_URL}dkebun-3.png`,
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

          <p className="font-body-lg text-white/70 leading-relaxed text-lg max-w-3xl mb-10">
            {t.overview}
          </p>

          <div className="flex flex-wrap gap-3">
            {t.stack.map((tech, i) => (
              <span key={i} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 font-metadata text-xs font-bold tracking-widest text-white/70">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshot Carousel */}
      <section className="px-[5vw] py-16 bg-surface-container-low">
        <div className="max-w-xs md:max-w-sm lg:max-w-md mx-auto">
          <div className="relative rounded-[2rem] overflow-hidden border-8 border-on-background shadow-xl group bg-surface-container aspect-[9/19.5]">
            <img 
              src={images[currentImg]} 
              alt={`d-Kebun Screenshot ${currentImg + 1}`} 
              className="w-full h-full object-cover transition-opacity duration-500" 
            />
            
            {/* Nav arrows */}
            <button
              onClick={prevImg}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm text-on-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white shadow-md"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button
              onClick={nextImg}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm text-on-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-primary hover:text-white shadow-md"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
            
            {/* Indicators */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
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
                <span className="material-symbols-outlined text-on-background text-2xl">{sec.icon}</span>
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

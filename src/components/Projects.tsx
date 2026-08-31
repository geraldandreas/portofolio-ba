import React from "react";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    title: "Karya Pilihan",
    project1: {
      label: "SIMPRO",
      sub: "FULLSTACK DEV",
      scope: "LINGKUP PROYEK",
      desc: "Membangun sistem informasi berbasis web untuk pengelolaan skripsi menggunakan Next.js, TypeScript, React, dan Supabase. Mengimplementasikan alur berbasis peran untuk mahasiswa, dosen, kaprodi, dan tenaga kependidikan.",
      title: "Sistem Informasi Manajemen Sidang Skripsi",
      role: "Pengembang Full Stack · Universitas Padjadjaran",
    },
    project2: {
      label: "RUANG AMAN",
      sub: "SCRUM MASTER / QA",
      scope: "LINGKUP PROYEK",
      desc: "Memimpin pengembangan website platform edukasi dan ruang berbagi kesehatan mental menggunakan Scrum. Mengkoordinasikan fitur artikel, forum, dan konsultasi psikolog daring. Pengujian Black Box internal.",
      title: "Ruang Aman Bersama",
      role: "Ketua Tim / Scrum Master / Quality Assurance",
    },
  },
  en: {
    title: "Selected work",
    project1: {
      label: "SIMPRO",
      sub: "FULLSTACK DEV",
      scope: "PROJECT SCOPE",
      desc: "Built a web-based information system for thesis management using Next.js, TypeScript, React, and Supabase. Implemented role-based workflows for students, lecturers, study program heads, and academic staff.",
      title: "Thesis Defense Management Information System",
      role: "Full Stack Developer · Universitas Padjadjaran",
    },
    project2: {
      label: "RUANG AMAN",
      sub: "SCRUM MASTER / QA",
      scope: "PROJECT SCOPE",
      desc: "Led development of a mental health education platform using Scrum. Coordinated educational articles, discussion forums, and online psychologist consultation features. Conducted internal Black Box testing.",
      title: "Ruang Aman Bersama",
      role: "Team Lead / Scrum Master / Quality Assurance",
    },
  },
};

import { Link } from "react-router-dom";

export const Projects: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="bg-on-background px-[5vw] py-section-gap relative z-30 overflow-hidden" id="projects">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-section-title text-section-title-mobile md:text-section-title font-bold text-surface-container-lowest text-center mb-32 reveal-item">
          {t.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">

          {/* Project 1: SIMPRO */}
          <Link
            to="/projects/simpro"
            className="flex flex-col gap-6 tilt-card tilt-card-left mt-0 md:mt-24 group cursor-pointer reveal-item block"
            style={{ transitionDelay: "100ms" }}
          >
            <div className="bg-surface-container-highest rounded-xl overflow-hidden aspect-[4/5] relative border border-outline-variant/10">
              <div className="absolute top-6 left-6 z-10 bg-on-background text-on-primary px-4 py-2 text-sm font-metadata uppercase rounded-sm flex items-center gap-2 select-none">
                <span>{t.project1.label}</span>
                <span className="text-on-surface-variant">{t.project1.sub}</span>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-on-background/90 z-20 flex flex-col justify-center items-center p-8 text-center opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                <h4 className="font-body-lg text-primary-fixed font-bold mb-4 tracking-wider">{t.project1.scope}</h4>
                <p className="font-body-md text-surface-variant leading-relaxed">{t.project1.desc}</p>
              </div>
              <img alt="SIMPRO App" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={`${import.meta.env.BASE_URL}simpro-mockup.png`} />
            </div>
            <div className="text-surface-container-lowest">
              <h3 className="font-body-lg text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">{t.project1.title}</h3>
              <p className="font-body-md text-surface-variant opacity-80">{t.project1.role}</p>
            </div>
          </Link>

          {/* Project 2: Ruang Aman Bersama */}
          <Link
            to="/projects/ruang-aman"
            className="flex flex-col gap-6 tilt-card tilt-card-right group cursor-pointer reveal-item block"
            style={{ transitionDelay: "250ms" }}
          >
            <div className="bg-secondary-container rounded-xl overflow-hidden aspect-[4/5] relative border border-outline-variant/10">
              <div className="absolute top-6 left-6 z-10 bg-on-background text-on-primary px-4 py-2 text-sm font-metadata uppercase rounded-sm flex items-center gap-2 select-none">
                <span>{t.project2.label}</span>
                <span className="text-on-surface-variant">{t.project2.sub}</span>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-on-background/90 z-20 flex flex-col justify-center items-center p-8 text-center opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                <h4 className="font-body-lg text-primary-fixed font-bold mb-4 tracking-wider">{t.project2.scope}</h4>
                <p className="font-body-md text-surface-variant leading-relaxed">{t.project2.desc}</p>
              </div>
              <img
                alt="Ruang Aman Bersama"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                src={`${import.meta.env.BASE_URL}ruang-aman-1.png`}
              />
            </div>
            <div className="text-surface-container-lowest">
              <h3 className="font-body-lg text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">{t.project2.title}</h3>
              <p className="font-body-md text-surface-variant opacity-80">{t.project2.role}</p>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
};

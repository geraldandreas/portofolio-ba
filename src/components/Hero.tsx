import React from "react";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    tag: "Business Analyst · IT Consultant · System Analyst",
    headline: "Saya menjembatani kebutuhan bisnis dengan solusi teknologi yang efektif.",
    bio: "Lulusan Ilmu Komputer Universitas Padjadjaran dengan pengalaman dalam menerjemahkan kebutuhan pengguna menjadi fungsionalitas sistem. Berpengalaman dalam merancang alur kerja berbasis peran, serta memvalidasi fungsionalitas aplikasi melalui pengembangan dan pengujian berulang (Agile).",
    cta: "Hubungi Saya",
    projects: "Lihat Proyek",

  },
  en: {
    tag: "Business Analyst · IT Consultant · System Analyst",
    headline: "I bridge business needs with effective technological solutions.",
    bio: "Computer Science graduate from Padjadjaran University with experience in translating user needs into functional system features. Experienced in designing role-based workflows and validating application functionality through iterative development and testing (Agile).",
    cta: "Book an intro call",
    projects: "View Projects",

  },
};

export const Hero: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-[5vw] relative z-10 pt-32 pb-20" id="home">
      <div className="max-w-5xl mx-auto text-center space-y-8">

        {/* Category Tag */}
        <div
          className="font-metadata text-primary uppercase tracking-widest bg-primary-container/10 inline-block px-5 py-2 rounded-full mb-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "100ms" }}
        >
          {t.tag}
        </div>

        {/* Headline */}
        <h1
          className="font-hero-display text-hero-display-mobile md:text-hero-display text-on-background tracking-tight opacity-0 animate-fade-in-up"
          style={{ animationDelay: "250ms" }}
        >
          {t.headline}
        </h1>

        {/* Tech Partner Badges */}
        <div
          className="flex justify-center items-center gap-8 py-6 opacity-0 animate-fade-in-up grayscale select-none flex-wrap"
          style={{ animationDelay: "400ms" }}
        >
          {["NEXT.JS", "REACT", "TYPESCRIPT", "SUPABASE", "POSTGRESQL"].map((tech) => (
            <span
              key={tech}
              className="font-metadata text-on-surface-variant border border-outline-variant/30 px-3 py-1 rounded hover:scale-105 hover:bg-surface-container-high transition-all duration-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bio */}
        <p
          className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto leading-relaxed opacity-0 animate-fade-in-up transition-all duration-500"
          style={{ animationDelay: "550ms" }}
        >
          {t.bio}
        </p>

        {/* CTA Actions */}
        <div
          className="pt-8 flex flex-col sm:flex-row justify-center items-center gap-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "700ms" }}
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 bg-on-background text-on-primary px-8 py-4 rounded-full font-metadata uppercase tracking-widest hover:bg-primary hover:scale-105 hover:shadow-lg transition-all duration-300 w-full sm:w-auto shadow-md"
          >
            {t.cta}
            <span className="w-6 h-6 rounded-full bg-surface-container overflow-hidden border border-outline-variant/30 flex-shrink-0">
              <img
                alt="Gerald"
                className="w-full h-full object-cover object-top"
                src={`${import.meta.env.BASE_URL}avatar.jpg`}
              />
            </span>
          </a>

          <a
            href="#projects"
            className="inline-flex items-center justify-center bg-primary text-on-primary px-8 py-4 rounded-full font-metadata uppercase tracking-widest hover:bg-primary/80 hover:scale-105 hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 w-full sm:w-auto"
          >
            {t.projects}
          </a>


        </div>
      </div>
    </section>
  );
};

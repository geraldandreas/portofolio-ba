import React from "react";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    title: "Yang Saya Kerjakan",
    cards: [
      {
        title: "Pengembangan Frontend",
        icon: "devices",
        colorClass: "bg-primary-container text-primary",
        desc: "Membangun antarmuka pengguna yang responsif menggunakan Next.js, React, TypeScript, dan Tailwind CSS. Mengimplementasikan layout modern dengan animasi micro-interaction yang halus.",
      },
      {
        title: "Backend & Database",
        icon: "database",
        colorClass: "bg-primary/10 text-primary",
        desc: "Merancang arsitektur backend menggunakan Supabase (BaaS) dan PostgreSQL. Mendesain ERD dan skema relasional yang teroptimasi sesuai kebutuhan sistem.",
      },
      {
        title: "Software QA & Testing",
        icon: "verified",
        colorClass: "bg-secondary-fixed text-secondary",
        desc: "Mengelola keandalan produk melalui pengujian fungsional, pelacakan bug, dan User Acceptance Testing (UAT) menggunakan metodologi Agile Scrum dan Extreme Programming (XP).",
      },
      {
        title: "DevOps & Infrastruktur",
        icon: "cloud",
        colorClass: "bg-tertiary-container text-on-tertiary-container",
        desc: "Mengelola sistem berbasis Linux, mengonfigurasi jaringan, kebijakan firewall Fortinet, dan lingkungan deployment. Berpengalaman dalam administrasi jaringan dan dukungan IT.",
      },
    ],
  },
  en: {
    title: "What I Work On",
    cards: [
      {
        title: "Frontend Development",
        icon: "devices",
        colorClass: "bg-primary-container text-primary",
        desc: "Creating high-fidelity, responsive user interfaces using Next.js, React, TypeScript, and Tailwind CSS. Implementing modern fluid layouts with smooth micro-interactions.",
      },
      {
        title: "Backend & Database",
        icon: "database",
        colorClass: "bg-primary/10 text-primary",
        desc: "Architecting backend structures using Supabase (BaaS) and PostgreSQL. Designing optimized ERDs and relational database schemas.",
      },
      {
        title: "Software QA & Testing",
        icon: "verified",
        colorClass: "bg-secondary-fixed text-secondary",
        desc: "Managing product reliability with functional testing, bug tracking, and User Acceptance Testing (UAT) using Agile Scrum and Extreme Programming (XP) methodologies.",
      },
      {
        title: "DevOps & Infrastructure",
        icon: "cloud",
        colorClass: "bg-tertiary-container text-on-tertiary-container",
        desc: "Administering Linux-based systems, configuring network environments, Fortinet firewall policies, and deployment configurations. Experienced in network administration and IT support.",
      },
    ],
  },
};

export const Capabilities: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="min-h-screen px-[5vw] py-section-gap relative z-20" id="capabilities">
      <div className="bg-surface-container-lowest text-on-surface rounded-3xl p-8 md:p-20 sticky-card shadow-[0_32px_64px_-16px_rgba(0,0,0,0.06)] border border-outline-variant/30">

        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <h2 className="font-section-title text-section-title-mobile md:text-[56px] font-bold max-w-2xl leading-tight text-on-background">
            {t.title}
          </h2>
          <span className="font-metadata text-2xl text-on-surface-variant opacity-60">(01)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.cards.map((cap, i) => (
            <div
              key={i}
              className="bg-surface-container-low p-8 md:p-10 rounded-2xl flex flex-col gap-6 hover:bg-surface-container hover:-translate-y-3 hover:shadow-xl hover:border-primary/20 transition-all duration-500 border border-outline-variant/20 group reveal-item"
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 ${cap.colorClass}`}>
                <span className="material-symbols-outlined text-3xl">{cap.icon}</span>
              </div>
              <div>
                <h3 className="font-body-lg text-2xl font-bold mb-3 text-on-background group-hover:text-primary transition-colors duration-300">
                  {cap.title}
                </h3>
                <p className="font-body-md text-on-surface-variant leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

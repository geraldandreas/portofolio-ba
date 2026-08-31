import React from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    back: "Kembali",
    greeting: "Halo, saya",
    name: "Gerald Christopher Andreas",
    tagline: "Business Analyst · IT Consultant · System Analyst",
    bio1: "Saya adalah lulusan Ilmu Komputer Universitas Padjadjaran yang antusias dalam menerjemahkan kebutuhan pengguna menjadi fungsionalitas sistem yang tepat sasaran.",
    bio2: "Dengan latar belakang teknis dalam pengembangan aplikasi web dan pengujian perangkat lunak, saya mampu menjembatani kesenjangan antara kebutuhan bisnis dan solusi teknis.",
    bio3: "Saya sangat tertarik pada Business Analysis dan IT Consulting, terutama dalam memahami kebutuhan klien, menganalisis proses bisnis, dan merancang alur sistem (workflow) yang efisien.",
    edu: "Pendidikan",
    eduTitle: "Sarjana Teknik Informatika",
    eduSub: "Universitas Padjadjaran · IPK 3,49/4,00",
    eduPeriod: "Agu 2022 – Agu 2026",
    skills: "Keahlian",
    softSkills: "Soft Skills",
    cert: "Sertifikasi",
    ctaTitle: "Mari terhubung!",
    ctaSub: "Saya terbuka untuk peluang kerja sama dan diskusi.",
    ctaEmail: "Kirim Email",
    ctaLinkedIn: "Lihat LinkedIn",
    sections: {
      tech: "Teknis",
      tools: "Tools & Platform",
      method: "Metodologi",
    },
  },
  en: {
    back: "Back",
    greeting: "Hi, I'm",
    name: "Gerald Christopher Andreas",
    tagline: "Business Analyst · IT Consultant · System Analyst",
    bio1: "I'm a Computer Science graduate from Universitas Padjadjaran, passionate about translating user needs into functional system features.",
    bio2: "With a strong technical background in web development and software testing, I excel at bridging the gap between business requirements and technical solutions.",
    bio3: "I am deeply interested in Business Analysis and IT Consulting, particularly in understanding requirements, analyzing business processes, and designing efficient system workflows.",
    edu: "Education",
    eduTitle: "Bachelor of Informatics Engineering",
    eduSub: "Universitas Padjadjaran · GPA 3.49/4.00",
    eduPeriod: "Aug 2022 – Aug 2026",
    skills: "Skills",
    softSkills: "Soft Skills",
    cert: "Certifications",
    ctaTitle: "Let's connect!",
    ctaSub: "I'm open to collaboration opportunities and discussions.",
    ctaEmail: "Send Email",
    ctaLinkedIn: "View LinkedIn",
    sections: {
      tech: "Technical",
      tools: "Tools & Platforms",
      method: "Methodology",
    },
  },
};

const techSkills = [
  { cat: "Business & System Analysis", items: ["Requirements Analysis", "System Workflow", "Process Analysis", "UAT", "UML/ERD"] },
  { cat: "Methodologies", items: ["Agile", "Scrum", "Extreme Programming (XP)"] },
  { cat: "Usability & UI/UX", items: ["System Usability Scale (SUS)", "Figma", "Design Thinking", "UI Prototyping"] },
  { cat: "Software Testing", items: ["Black Box", "White Box", "Test Scenario & Case Design"] },
  { cat: "Software Dev & Database", items: ["Next.js", "React.js", "TypeScript", "Supabase", "PostgreSQL"] },
  { cat: "Tools", items: ["Jira", "Trello", "Draw.io", "Git", "GitHub", "Figma", "Microsoft Office"] }
];

const softSkills = ["Analytical Thinking", "Problem Solving", "Communication", "Stakeholder Collaboration", "Teamwork", "Leadership"];

const certs = [
  { name: "Cisco CCNA: Enterprise Networking, Security, and Automation", issuer: "Cisco, 2025" },
  { name: "Cisco CCNA: Switching, Routing, and Wireless Essentials", issuer: "Cisco, 2025" },
  { name: "Cisco CCNA: Introduction to Networks", issuer: "Cisco, 2025" },
  { name: "Huawei Talent Course: Artificial Intelligence", issuer: "Huawei, 2024" },
];

export const AboutPage: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];
  const navigate = useNavigate();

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

      {/* Hero */}
      <section className="pt-40 pb-20 px-[5vw] bg-on-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-10 mb-16">
            {/* Avatar large */}
            <div className="relative flex-shrink-0">
              <div className="w-36 h-36 rounded-full overflow-hidden border-4 border-white/10 shadow-xl">
                <img
                  src={`${import.meta.env.BASE_URL}avatar.jpg`}
                  alt="Gerald Christopher Andreas"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Online indicator */}
              <span className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-green-500 border-2 border-on-background shadow-sm"></span>
            </div>

            {/* Intro text */}
            <div>
              <p className="font-metadata text-white/50 uppercase tracking-widest text-xs mb-2">{t.greeting}</p>
              <h1 className="font-hero-display text-[clamp(2rem,5vw,3.5rem)] font-black text-white leading-tight mb-3">
                {t.name}
              </h1>
              <p className="font-metadata text-white/80 text-sm uppercase tracking-widest">{t.tagline}</p>
            </div>
          </div>

          {/* Bio paragraphs */}
          <div className="space-y-5 max-w-3xl">
            {[t.bio1, t.bio2, t.bio3].map((para, i) => (
              <p key={i} className="font-body-lg text-white/90 leading-relaxed text-lg">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="px-[5vw] py-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-section-title text-2xl font-bold text-on-background mb-8 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">school</span>
            {t.edu}
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-6 bg-background rounded-2xl border border-outline-variant/20 shadow-sm">
            <div className="flex-1">
              <h3 className="font-body-lg text-lg font-bold text-on-background mb-1">{t.eduTitle}</h3>
              <p className="font-metadata text-primary text-xs uppercase tracking-widest mb-1">{t.eduSub}</p>
              <p className="font-metadata text-on-surface-variant text-xs">{t.eduPeriod}</p>
            </div>
            <div className="w-14 h-14 rounded-xl bg-surface-container-low flex items-center justify-center border border-outline-variant/20 flex-shrink-0">
              <span className="material-symbols-outlined text-primary text-2xl">account_balance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-[5vw] py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-section-title text-2xl font-bold text-on-background mb-8 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">code</span>
            {t.skills}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            {techSkills.map((group) => (
              <div key={group.cat} className="p-6 bg-surface-container-low rounded-2xl border border-outline-variant/20 hover:border-primary/20 hover:-translate-y-0.5 transition-all duration-300">
                <div className="font-metadata text-primary text-xs uppercase tracking-widest font-bold mb-3">{group.cat}</div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="px-3 py-1 rounded-full bg-background border border-outline-variant/30 font-metadata text-xs text-on-surface-variant">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Soft skills */}
          <h3 className="font-metadata text-on-surface-variant uppercase tracking-widest text-xs font-bold mb-4">{t.softSkills}</h3>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((s) => (
              <span key={s} className="px-4 py-2 rounded-full border border-outline-variant/30 bg-surface-container-low font-metadata text-xs text-on-surface-variant hover:border-primary/30 hover:text-on-background transition-all duration-200">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="px-[5vw] py-16 bg-surface-container-low border-y border-outline-variant/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-section-title text-2xl font-bold text-on-background mb-8 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">verified</span>
            {t.cert}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certs.map((c) => (
              <div key={c.name} className="flex items-start gap-4 p-5 bg-background rounded-2xl border border-outline-variant/20 hover:border-primary/20 transition-all duration-300">
                <span className="material-symbols-outlined text-primary mt-0.5 text-xl flex-shrink-0">workspace_premium</span>
                <div>
                  <p className="font-body-md font-semibold text-on-background text-sm leading-snug mb-1">{c.name}</p>
                  <p className="font-metadata text-on-surface-variant text-xs">{c.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-[5vw] py-24 bg-on-background relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/6 blur-[100px]" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="font-hero-display text-3xl md:text-5xl font-black text-white mb-4 tracking-tight">
            {t.ctaTitle}
          </h2>
          <p className="font-body-lg text-white/50 mb-10 leading-relaxed">{t.ctaSub}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:geraldc.andreas@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-metadata uppercase tracking-widest text-sm hover:bg-primary/80 hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/25"
            >
              <span className="material-symbols-outlined text-lg">mail</span>
              {t.ctaEmail}
            </a>
            <a
              href="https://linkedin.com/in/gerald-christopher-andreas-b88636253"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-white/40 hover:bg-white/8 font-metadata uppercase tracking-widest text-sm transition-all duration-300"
            >
              {t.ctaLinkedIn}
              <span className="material-symbols-outlined text-base">arrow_outward</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

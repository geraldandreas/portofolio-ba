import React from "react";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    title: "Keahlian Teknis",
    desc: "Gambaran terstruktur kompetensi teknis dan sertifikasi formal.",
    certsTitle: "Sertifikasi",
    groups: [
      {
        label: "WEB FRONTEND",
        color: "primary",
        items: ["React & Next.js", "TypeScript / Modern JS", "Tailwind CSS v4 & PostCSS", "SWR Data Fetching", "Layout Responsif & Fluid"],
      },
      {
        label: "BACKEND & DATABASE",
        color: "secondary",
        items: ["Supabase (BaaS) Integration", "PostgreSQL & desain relasional", "Pemodelan ERD database", "RESTful API routing"],
      },
      {
        label: "SOFTWARE QA & AGILE",
        color: "tertiary",
        items: ["Koordinasi Scrum", "Sprint Planning & Backlog", "User Acceptance Testing (UAT)", "Extreme Programming (XP)", "Validasi fungsional"],
      },
      {
        label: "SISTEM & JARINGAN",
        color: "outline",
        items: ["Administrasi Linux", "Cisco Networking & CCNA", "Konfigurasi Firewall Fortinet", "Git Version Control"],
      },
    ],
  },
  en: {
    title: "Technical Arsenal",
    desc: "A structured overview of technical competencies and formal certifications.",
    certsTitle: "Certifications",
    groups: [
      {
        label: "WEB FRONTEND",
        color: "primary",
        items: ["React & Next.js", "TypeScript / Modern JS", "Tailwind CSS v4 & PostCSS", "SWR Data Fetching", "Responsive Fluid Layouts"],
      },
      {
        label: "BACKEND & DATABASES",
        color: "secondary",
        items: ["Supabase (BaaS) Integration", "PostgreSQL & relational design", "Database ERD modeling", "RESTful API routing"],
      },
      {
        label: "SOFTWARE QA & AGILE",
        color: "tertiary",
        items: ["Scrum Coordination", "Sprint Planning & Backlogs", "User Acceptance Testing (UAT)", "Extreme Programming (XP)", "Functional validation"],
      },
      {
        label: "SYSTEMS & NETWORK",
        color: "outline",
        items: ["Linux Administration", "Cisco Networking & CCNA", "Fortinet Firewall Configuration", "Git Version Control"],
      },
    ],
  },
};

const colorMap: Record<string, { label: string; dot: string; hover: string }> = {
  primary: { label: "text-primary", dot: "bg-primary", hover: "hover:border-primary/20" },
  secondary: { label: "text-secondary", dot: "bg-secondary", hover: "hover:border-secondary/20" },
  tertiary: { label: "text-tertiary", dot: "bg-tertiary", hover: "hover:border-tertiary/20" },
  outline: { label: "text-on-surface-variant", dot: "bg-outline-variant", hover: "hover:border-outline-variant/30" },
};

export const Skills: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="py-section-gap px-[5vw] bg-surface-container-low reveal-item" id="skills">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

          {/* Left: Title & Certs */}
          <div className="lg:col-span-1">
            <h2 className="font-section-title text-section-title-mobile md:text-5xl font-bold text-on-background mb-8">{t.title}</h2>
            <p className="font-body-lg text-on-surface-variant mb-12">{t.desc}</p>

            <h3 className="font-body-lg text-xl font-bold mb-6 flex items-center gap-2 text-on-background">
              <span className="material-symbols-outlined text-primary" data-icon="workspace_premium">workspace_premium</span>
              {t.certsTitle}
            </h3>

            <div className="space-y-4">
              <div className="bg-surface-container-lowest p-5 rounded-xl border-l-4 border-primary shadow-sm flex items-center gap-4 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold flex-shrink-0">C</div>
                <div>
                  <div className="font-bold text-on-background">Cisco CCNA</div>
                  <div className="font-metadata text-on-surface-variant text-xs mt-1 leading-relaxed">Enterprise Networking, Security, and Automation<br/>(2025)</div>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-xl border-l-4 border-primary shadow-sm flex items-center gap-4 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold flex-shrink-0">C</div>
                <div>
                  <div className="font-bold text-on-background">Cisco CCNA</div>
                  <div className="font-metadata text-on-surface-variant text-xs mt-1 leading-relaxed">Switching, Routing, and Wireless Essentials<br/>(2025)</div>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-xl border-l-4 border-primary shadow-sm flex items-center gap-4 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold flex-shrink-0">C</div>
                <div>
                  <div className="font-bold text-on-background">Cisco CCNA</div>
                  <div className="font-metadata text-on-surface-variant text-xs mt-1 leading-relaxed">Introduction to Networks<br/>(2025)</div>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-xl border-l-4 border-error shadow-sm flex items-center gap-4 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center text-error font-bold flex-shrink-0">H</div>
                <div>
                  <div className="font-bold text-on-background">Huawei Talent Course</div>
                  <div className="font-metadata text-on-surface-variant text-xs mt-1 leading-relaxed">Artificial Intelligence<br/>(2024)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Skill Groups */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.groups.map((group, i) => {
              const c = colorMap[group.color];
              return (
                <div
                  key={i}
                  className={`bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/20 shadow-sm hover:-translate-y-2 hover:shadow-md ${c.hover} transition-all duration-500 group reveal-item`}
                  style={{ transitionDelay: `${(i + 1) * 100}ms` }}
                >
                  <h4 className={`font-metadata tracking-widest mb-6 text-xs font-bold transition-transform duration-300 group-hover:translate-x-1 inline-block ${c.label}`}>
                    {group.label}
                  </h4>
                  <ul className="space-y-3 font-body-md text-on-surface">
                    {group.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-3">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-transform group-hover:scale-125 ${c.dot}`}></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

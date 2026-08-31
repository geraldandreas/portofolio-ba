import React from "react";
import { useLanguage } from "../context/LanguageContext";

interface SidebarProps {
  activeSection: string;
}

const content = {
  id: {
    home: "Beranda",
    capabilities: "Kapabilitas",
    projects: "Proyek",
    experience: "Pengalaman",
    skills: "Keahlian",
    contact: "Kontak",
  },
  en: {
    home: "Home",
    capabilities: "Capabilities",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    contact: "Contact",
  },
};

export const Sidebar: React.FC<SidebarProps> = ({ activeSection }) => {
  const { lang } = useLanguage();
  const t = content[lang];

  const items = [
    { id: "home", label: t.home, icon: "home" },
    { id: "capabilities", label: t.capabilities, icon: "dashboard" },
    { id: "projects", label: t.projects, icon: "history" },
    { id: "experience", label: t.experience, icon: "work" },
    { id: "skills", label: t.skills, icon: "terminal" },
    { id: "contact", label: t.contact, icon: "mail" },
  ];

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full flex-col items-center justify-center py-12 z-40 px-2 pointer-events-none">
      <div className="pointer-events-auto flex flex-col gap-4 bg-surface-container-lowest shadow-[0_4px_20px_rgba(0,0,0,0.03)] p-2 rounded-2xl border border-outline-variant/20">
        {items.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <div key={item.id} className="relative group">
              <a
                href={`#${item.id}`}
                className={`w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-on-primary shadow-sm scale-100"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                }`}
              >
                <span 
                  className={`material-symbols-outlined ${isActive ? "icon-fill" : ""}`}
                  data-icon={item.icon}
                >
                  {item.icon}
                </span>
              </a>
              <span className="nav-label absolute left-full ml-4 top-1/2 -translate-y-1/2 bg-on-background text-on-primary font-metadata px-3 py-1.5 rounded-md whitespace-nowrap shadow-md">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

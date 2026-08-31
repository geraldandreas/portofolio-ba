import React from "react";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    title: "Mari bangun\nsistem yang andal\nbersama.",
    downloadCV: "Unduh CV",
    sendEmail: "Kirim Email",
    viewLinkedIn: "Lihat LinkedIn",
    copyright: "© 2025 Gerald Christopher Andreas. Tangerang, Indonesia.",
  },
  en: {
    title: "Let's build\nreliable systems\ntogether.",
    downloadCV: "Download CV",
    sendEmail: "Send Email",
    viewLinkedIn: "View LinkedIn",
    copyright: "© 2025 Gerald Christopher Andreas. Tangerang, Indonesia.",
  },
};

interface FooterProps {
  onDownloadCV?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onDownloadCV }) => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <footer
      className="relative overflow-hidden bg-on-background px-[5vw] pt-32 pb-16 flex flex-col justify-between z-10"
      id="contact"
    >
      {/* Subtle radial glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto w-full text-center mb-24 relative z-10">
        {/* Headline */}
        <h2 className="font-hero-display text-[clamp(2.8rem,8vw,7rem)] leading-[1.0] font-black text-surface-container-lowest tracking-tighter mb-14 whitespace-pre-line">
          {t.title}
        </h2>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={onDownloadCV}
            className="group px-8 py-4 bg-surface-container-lowest text-on-background rounded-full font-metadata uppercase tracking-widest text-sm hover:bg-surface-container-high hover:scale-105 transition-all duration-300 w-full sm:w-auto shadow-md flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-lg" data-icon="download">download</span>
            {t.downloadCV}
          </button>

          <a
            href="mailto:geraldc.andreas@gmail.com"
            className="group px-8 py-4 bg-primary text-on-primary rounded-full font-metadata uppercase tracking-widest text-sm hover:bg-primary/80 hover:scale-105 transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2 shadow-lg shadow-primary/25"
          >
            <span className="material-symbols-outlined text-lg" data-icon="mail">mail</span>
            {t.sendEmail}
          </a>

          <a
            href="https://linkedin.com/in/gerald-christopher-andreas-b88636253"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 bg-surface-container/20 border border-outline-variant/20 text-surface-container-lowest rounded-full font-metadata uppercase tracking-widest text-sm hover:bg-surface-container/30 hover:scale-105 transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2 backdrop-blur-sm"
          >
            {t.viewLinkedIn}
            <span className="material-symbols-outlined text-lg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" data-icon="arrow_outward">arrow_outward</span>
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 w-full pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body-md text-white/50 text-sm">{t.copyright}</p>
      </div>
    </footer>
  );
};

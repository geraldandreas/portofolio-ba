import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

interface HeaderProps {
  onDownloadCV?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onDownloadCV }) => {
  const { lang, setLang } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-[5vw] py-8 pointer-events-none">
      {/* Logo — Profile Photo (links to About page) */}
      <Link to="/about" className="pointer-events-auto relative flex items-center justify-center w-16 h-16 rounded-full select-none group cursor-pointer">
        {/* Animated ring */}
        <div className="absolute inset-[-4px] rounded-full border border-primary/40 group-hover:inset-[-9px] transition-all duration-500"></div>
        <div className="absolute inset-[-1px] rounded-full border-2 border-primary group-hover:border-primary/70 transition-colors duration-300"></div>
        {/* Photo */}
        <img
          src={`${import.meta.env.BASE_URL}avatar.jpg`}
          alt="Gerald Christopher Andreas"
          className="w-full h-full object-cover object-top rounded-full relative z-10 transition-transform duration-500 group-hover:scale-105"
        />
        {/* Tooltip */}
        <span className="absolute top-full mt-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-on-background text-on-primary font-metadata text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 pointer-events-none shadow-md z-20">
          Tentang Saya
        </span>
      </Link>

      {/* Right side actions */}
      <div className="pointer-events-auto flex items-center gap-3">
        {/* Language Toggle */}
        <div className="flex items-center bg-surface-container-low border border-outline-variant/30 rounded-full p-1 shadow-sm">
          <button
            onClick={() => setLang("id")}
            className={`px-4 py-1.5 rounded-full font-metadata text-xs uppercase tracking-widest transition-all duration-300 ${
              lang === "id"
                ? "bg-on-background text-on-primary shadow"
                : "text-on-surface-variant hover:text-on-background"
            }`}
          >
            ID
          </button>
          <button
            onClick={() => setLang("en")}
            className={`px-4 py-1.5 rounded-full font-metadata text-xs uppercase tracking-widest transition-all duration-300 ${
              lang === "en"
                ? "bg-on-background text-on-primary shadow"
                : "text-on-surface-variant hover:text-on-background"
            }`}
          >
            EN
          </button>
        </div>

        {/* Download CV */}
        <button
          onClick={onDownloadCV}
          className="bg-on-background text-on-primary px-6 py-3 rounded-full font-metadata uppercase tracking-widest hover:bg-primary transition-colors duration-300 shadow-sm"
        >
          {lang === "id" ? "Unduh CV" : "Download CV"}
        </button>
      </div>
    </nav>
  );
};

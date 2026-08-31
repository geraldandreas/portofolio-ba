import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    title: "Kepemimpinan & Organisasi",
    subtitle: "Keterlibatan aktif dalam komunitas akademik dan institusional.",
    orgs: [
      { type: "ORGANISASI", name: "BEM Kema FMIPA Unpad", desc: "Kepala Bidang Komunikasi dan Informasi", tilt: "rotate-[-2deg]", colorClass: "text-primary", bgClass: "bg-surface-container-low", linkId: "bem-kema-fmipa" },
      { type: "ACARA", name: "Unpad Awards", desc: "Kepala Divisi Hubungan Masyarakat", tilt: "rotate-[3deg] mt-5 md:mt-0", colorClass: "text-secondary", bgClass: "bg-surface-container-high", linkId: "unpad-awards" },
      { type: "ACARA", name: "MIPA Awards", desc: "Panitia Penyelenggara (BEM FMIPA)", tilt: "rotate-[1deg] mt-10 md:mt-0", colorClass: "text-tertiary", bgClass: "bg-surface-container-low", linkId: "mipa-awards" },
      { type: "KUNJUNGAN", name: "Kunjungan Institusional ke BSN", desc: "Kolaborasi (BEM FMIPA)", tilt: "rotate-[-1deg] mt-5 md:mt-10", colorClass: "text-primary", bgClass: "bg-surface-container-high", linkId: "kunjungan-bsn" },
      { type: "ORGANISASI", name: "BPM Kema FMIPA Unpad", desc: "Ketua Umum", tilt: "rotate-[2deg] mt-16 md:mt-5", colorClass: "text-secondary", bgClass: "bg-surface-container-low", linkId: "bpm-kema" },
      { type: "ORGANISASI", name: "BEM Kema Unpad", desc: "Staf Hubungan Internal", tilt: "rotate-[-3deg] mt-5 md:mt-0", colorClass: "text-tertiary", bgClass: "bg-surface-container-high", linkId: "bem-kema-unpad" },
    ],
  },
  en: {
    title: "Leadership & Organization",
    subtitle: "Active involvement in academic and institutional communities.",
    orgs: [
      { type: "ORGANIZATION", name: "BEM Kema FMIPA Unpad", desc: "Head of Communication & Information", tilt: "rotate-[-2deg]", colorClass: "text-primary", bgClass: "bg-surface-container-low", linkId: "bem-kema-fmipa" },
      { type: "EVENT", name: "Unpad Awards", desc: "Head Division of Public Affairs", tilt: "rotate-[3deg] mt-5 md:mt-0", colorClass: "text-secondary", bgClass: "bg-surface-container-high", linkId: "unpad-awards" },
      { type: "EVENT", name: "MIPA Awards", desc: "Organizing Committee", tilt: "rotate-[1deg] mt-10 md:mt-0", colorClass: "text-tertiary", bgClass: "bg-surface-container-low", linkId: "mipa-awards" },
      { type: "VISIT", name: "Institutional Visit to BSN", desc: "Collaboration Event", tilt: "rotate-[-1deg] mt-5 md:mt-10", colorClass: "text-primary", bgClass: "bg-surface-container-high", linkId: "kunjungan-bsn" },
      { type: "ORGANIZATION", name: "BPM Kema FMIPA Unpad", desc: "Chairman", tilt: "rotate-[2deg] mt-16 md:mt-5", colorClass: "text-secondary", bgClass: "bg-surface-container-low", linkId: "bpm-kema" },
      { type: "ORGANIZATION", name: "BEM Kema Unpad", desc: "Internal Relations Staff", tilt: "rotate-[-3deg] mt-5 md:mt-0", colorClass: "text-tertiary", bgClass: "bg-surface-container-high", linkId: "bem-kema-unpad" },
    ],
  },
};

export const Leadership: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="py-section-gap px-[5vw] bg-surface-container-lowest overflow-hidden select-none reveal-item">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="font-section-title text-section-title-mobile md:text-5xl font-bold text-on-background">
            {t.title}
          </h2>
          <p className="font-body-lg text-on-surface-variant mt-4 max-w-md mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Cards grid — scattered tilt effect */}
        <div className="flex flex-wrap justify-center gap-5 relative py-10">
          {t.orgs.map((org, i) => (
            <Link
              key={i}
              to={`/organization/${org.linkId}`}
              className={`
                block group p-6 rounded-2xl border border-outline-variant/30 shadow-sm w-64 cursor-pointer
                transform transition-all duration-500 ease-out
                hover:rotate-0 hover:scale-105 hover:shadow-xl hover:border-primary/20
                ${org.bgClass} ${org.tilt}
              `}
            >
              <div className={`font-metadata mb-1 text-[10px] tracking-widest font-bold uppercase ${org.colorClass}`}>
                {org.type}
              </div>
              <h4 className="font-body-lg font-bold text-on-background text-base leading-snug mb-1">
                {org.name}
              </h4>
              <p className="font-metadata text-on-surface-variant text-xs opacity-70">
                {org.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

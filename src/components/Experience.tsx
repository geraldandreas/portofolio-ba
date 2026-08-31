import React from "react";
import { useLanguage } from "../context/LanguageContext";

const content = {
  id: {
    title: "Pengalaman",
    jobs: [
      {
        date: "JUL 2025 – SEP 2025",
        title: "Teknisi Dukungan IT (Magang)",
        company: "PT Karlin Mastrindo · Jakarta, Indonesia",
        bullets: [
          "Melakukan troubleshooting perangkat keras dan perangkat lunak serta memeriksa kesiapan perangkat komputer di lingkungan kantor.",
          "Melakukan instalasi dan konfigurasi sistem operasi Windows serta Microsoft Office.",
          "Melakukan perawatan dan perbaikan dasar perangkat keras komputer.",
          "Mendukung administrasi jaringan menggunakan FortiGate, termasuk konfigurasi dasar routing, NAT, DHCP, dan kebijakan firewall.",
        ],
        colorActive: true,
      },
      {
        date: "FEB 2025 – JUN 2025",
        title: "Asisten Praktikum — Kecerdasan Buatan & Jaringan Komputer",
        company: "Universitas Padjadjaran · Jatinangor, Indonesia",
        bullets: [
          "Membimbing sesi praktikum untuk 40–50 mahasiswa per kelas pada mata kuliah Kecerdasan Buatan dan Jaringan Komputer.",
          "Membantu mahasiswa memahami materi teknis, menyelesaikan tugas praktikum, dan melakukan troubleshooting selama kegiatan laboratorium.",
        ],
        colorActive: false,
      },
    ],
  },
  en: {
    title: "Experience",
    jobs: [
      {
        date: "JUL 2025 – SEP 2025",
        title: "IT Support Technician (Intern)",
        company: "PT Karlin Mastrindo · Jakarta, Indonesia",
        bullets: [
          "Performed hardware and software troubleshooting and assessed computer readiness in an office environment.",
          "Installed and configured Windows operating systems and Microsoft Office.",
          "Conducted basic hardware maintenance and repairs.",
          "Supported network administration using FortiGate, including basic configuration of routing, NAT, DHCP, and firewall policies.",
        ],
        colorActive: true,
      },
      {
        date: "FEB 2025 – JUN 2025",
        title: "Lab Assistant — Artificial Intelligence & Computer Networks",
        company: "Universitas Padjadjaran · Jatinangor, Indonesia",
        bullets: [
          "Guided lab sessions for 40–50 students per class in Artificial Intelligence and Computer Networks courses.",
          "Helped students understand technical material, complete lab assignments, and troubleshoot issues during laboratory activities.",
        ],
        colorActive: false,
      },
    ],
  },
};

export const Experience: React.FC = () => {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    <section className="min-h-screen px-[5vw] py-section-gap bg-surface-container-low relative z-20 reveal-item" id="experience">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-section-title text-section-title-mobile md:text-section-title font-bold text-on-background mb-20">
          {t.title}
        </h2>

        <div className="space-y-16 border-l-2 border-outline-variant pl-8 relative">
          {t.jobs.map((job, i) => (
            <div
              key={i}
              className="relative group reveal-item"
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}
            >
              {/* Timeline node */}
              <div className={`absolute -left-[41px] top-2 w-5 h-5 rounded-full border-4 border-surface-container-low transition-all duration-500 group-hover:scale-125 ${
                job.colorActive
                  ? "bg-primary group-hover:bg-primary-container group-hover:shadow-[0_0_12px_rgba(0,53,197,0.4)]"
                  : "bg-outline-variant group-hover:bg-secondary group-hover:shadow-[0_0_12px_rgba(163,56,0,0.4)]"
              }`}></div>

              <div className={`font-metadata tracking-widest mb-1 text-xs font-bold ${job.colorActive ? "text-primary" : "text-on-surface-variant"}`}>
                {job.date}
              </div>
              <h3 className={`font-body-lg text-xl font-bold text-on-background mb-0.5 transition-colors ${job.colorActive ? "group-hover:text-primary" : "group-hover:text-secondary"}`}>
                {job.title}
              </h3>
              <div className="font-body-md text-on-surface-variant text-sm mb-4 font-semibold">{job.company}</div>
              <ul className="space-y-2 max-w-2xl">
                {job.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-3 font-body-md text-on-surface leading-relaxed text-sm">
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${job.colorActive ? "bg-primary" : "bg-outline-variant"}`}></span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const orgData: Record<string, any> = {
  "bem-kema-fmipa": {
    id: {
      type: "ORGANISASI",
      name: "BEM Kema FMIPA Unpad",
      role: "Kepala Bidang Komunikasi dan Informasi",
      period: "Mar 2024 - Dec 2024",
      desc: "Menjadi Kepala Bidang di Badan Eksekutif Keluarga Mahasiswa Fakultas Matematika dan Ilmu Pengetahuan Alam yang berfokus memimpin Departemen Hubungan Internal, Hubungan Eksternal serta Media dan Informasi sebagai garda terdepan dalam sinergisasi, kolaborasi dan publikasi.",
      items: [
        "Berhasil melaksanakan MIPA Awards yang merupakan acara malam penghargaan terbesar di tingkat fakultas yang dihadiri oleh 50+ mahasiswa dan dosen, melibatkan 10+ kategori penghargaan, serta menggandeng sponsor eksternal dan media publikasi fakultas.",
        "Menginisiasi kolaborasi eksternal yang menghasilkan kunjungan institusional ke Badan Standardisasi Nasional bersama 20+ mahasiswa, memperluas wawasan terkait standar industri dan sertifikasi nasional."
      ]
    },
    en: {
      type: "ORGANIZATION",
      name: "BEM Kema FMIPA Unpad",
      role: "Head of Communication and Information",
      period: "Mar 2024 - Dec 2024",
      desc: "Served as Head of Department in the Faculty Student Executive Board, leading Internal Relations, External Relations, and Media & Information departments as the vanguard for synergization, collaboration, and publication.",
      items: [
        "Successfully executed MIPA Awards, the largest award night at the faculty level attended by 50+ students and lecturers, involving 10+ award categories, and partnering with external sponsors and faculty publication media.",
        "Initiated external collaboration resulting in an institutional visit to the National Standardization Agency with 20+ students, broadening perspectives on industry standards and national certification."
      ]
    }
  },
  "mipa-awards": {
    id: {
      type: "ACARA",
      name: "MIPA Awards",
      role: "Panitia Penyelenggara (via BEM FMIPA)",
      period: "2024",
      desc: "MIPA Awards merupakan acara malam penghargaan terbesar di tingkat fakultas yang dihadiri oleh 50+ mahasiswa dan dosen, melibatkan 10+ kategori penghargaan, serta menggandeng sponsor eksternal dan media publikasi fakultas.",
    },
    en: {
      type: "EVENT",
      name: "MIPA Awards",
      role: "Organizing Committee (via BEM FMIPA)",
      period: "2024",
      desc: "MIPA Awards is the largest award night at the faculty level attended by 50+ students and lecturers, involving 10+ award categories, and partnering with external sponsors and faculty publication media.",
    }
  },
  "unpad-awards": {
    id: {
      type: "ACARA",
      name: "Unpad Awards",
      role: "Kepala Divisi Hubungan Masyarakat",
      period: "Jul 2023 - Des 2023",
      desc: "Memimpin Divisi Hubungan Masyarakat (Humas) dan mengoordinasikan dukungan dari 150 organisasi mahasiswa di seluruh Universitas Padjadjaran selama acara berlangsung.",
    },
    en: {
      type: "EVENT",
      name: "Unpad Awards",
      role: "Head Division of Public Affairs",
      period: "Jul 2023 - Dec 2023",
      desc: "Led the Public Relations Division and coordinated support for 150 student organizations throughout the Universitas Padjadjaran awards event.",
    }
  },
  "kunjungan-bsn": {
    id: {
      type: "KUNJUNGAN",
      name: "Kunjungan Institusional ke BSN",
      role: "Badan Standardisasi Nasional (via BEM FMIPA)",
      period: "2024",
      desc: "Menginisiasi kolaborasi eksternal yang menghasilkan kunjungan institusional ke Badan Standardisasi Nasional bersama 20+ mahasiswa, memperluas wawasan terkait standar industri dan sertifikasi nasional.",
    },
    en: {
      type: "VISIT",
      name: "Institutional Visit to BSN",
      role: "National Standardization Agency (via BEM FMIPA)",
      period: "2024",
      desc: "Initiated external collaboration resulting in an institutional visit to the National Standardization Agency with 20+ students, broadening perspectives on industry standards and national certification.",
    }
  },
  "bpm-kema": {
    id: {
      type: "ORGANISASI",
      name: "BPM Kema FMIPA Unpad",
      role: "Ketua Umum",
      period: "Feb 2023 - Mar 2024",
      desc: "Menjadi Ketua Umum di Badan Perwakilan Mahasiswa Fakultas Matematika dan Ilmu Pengetahuan Alam yang berfokus di bidang legislatif yang memiliki 3 fungsi yakni, advokasi, legislasi serta pengawasan terhadap kinerja Badan Eksekutif.",
      items: [
        "Berhasil menghimpun aspirasi dari sepuluh himpunan yang ada di Fakultas Matematika dan Ilmu Pengetahuan Alam Universitas Padjadjaran, menghasilkan rekomendasi kebijakan fakultas.",
        "Berhasil melakukan amandemen Undang-Undang Pemilu berdasarkan kajian dan kebutuhan."
      ]
    },
    en: {
      type: "ORGANIZATION",
      name: "BPM Kema FMIPA Unpad",
      role: "Chairman",
      period: "Feb 2023 - Mar 2024",
      desc: "Served as Chairman of the Faculty Student Representative Board focusing on legislative affairs with 3 main functions: advocacy, legislation, and supervision of the Executive Board's performance.",
      items: [
        "Successfully gathered aspirations from ten student associations within the Faculty of Mathematics and Natural Sciences, Padjadjaran University, resulting in faculty policy recommendations.",
        "Successfully amended the Election Law based on research and student needs."
      ]
    }
  },
  "bem-kema-unpad": {
    id: {
      type: "ORGANISASI",
      name: "BEM Kema Unpad",
      role: "Staf Hubungan Internal",
      period: "Mar 2023 - Feb 2024",
      desc: "Menjadi staf ahli di Departemen Hubungan Internal Badan Eksekutif Mahasiswa Keluarga Mahasiswa Universitas Padjadjaran yang berfokus untuk menjaga sinergitas mahasiswa dengan pemangku kepentingan.",
      items: [
        "Berhasil melaksanakan kunjungan ke Unpad Pangandaran guna menghimpun aspirasi terkait permasalahan yang ada.",
        "Menjadi Ketua Pelaksana 'Satu Hari Bersama Ibu', yaitu forum antara mahasiswa dengan Rektor Universitas Padjadjaran dan berhasil mengadvokasikan permasalahan yang ada. Sebanyak 10 isu sarana dan prasarana serta kemahasiswaan berhasil diadvokasikan dan berbuah kebijakan kampus."
      ]
    },
    en: {
      type: "ORGANIZATION",
      name: "BEM Kema Unpad",
      role: "Internal Relations Staff",
      period: "Mar 2023 - Feb 2024",
      desc: "Served as expert staff in the Internal Relations Department of the University Student Executive Board, focusing on maintaining student synergy with stakeholders.",
      items: [
        "Successfully executed a visit to Unpad Pangandaran campus to gather aspirations regarding existing issues.",
        "Served as Project Officer for 'Satu Hari Bersama Ibu', a forum between students and the Rector of Padjadjaran University. Successfully advocated 10 issues regarding facilities, infrastructure, and student affairs which resulted in new campus policies."
      ]
    }
  }
};

export const OrganizationDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { lang } = useLanguage();

  const data = id && orgData[id] ? orgData[id][lang] : null;
  const backText = lang === "id" ? "Kembali" : "Back";

  if (!data) {
    return (
      <div className="min-h-screen bg-background text-on-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">404</h1>
          <p className="mb-8">Organization not found</p>
          <button onClick={() => navigate("/")} className="px-6 py-2 bg-primary text-on-primary rounded-full">
            {backText}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-background">
      {/* Top Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 px-[5vw] py-6 flex items-center bg-on-background/90 backdrop-blur-md border-b border-white/10">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-white/40 hover:bg-white/10 transition-all duration-300 font-metadata uppercase tracking-widest text-xs"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          {backText}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-[5vw] bg-on-background relative overflow-hidden min-h-[60vh] flex flex-col justify-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[100px]" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10 w-full">
          <div className="font-metadata text-white/50 tracking-widest uppercase text-xs mb-4">{data.type}</div>
          <h1 className="font-hero-display text-[clamp(2rem,5vw,4rem)] font-black text-white leading-tight mb-4">
            {data.name}
          </h1>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mb-10 font-metadata text-white/50 text-xs uppercase tracking-widest">
            <span className="text-white font-bold">{data.role}</span>
            <span>·</span>
            <span>{data.period}</span>
          </div>

          <p className="font-body-lg text-white/70 leading-relaxed text-lg max-w-3xl mb-8">
            {data.desc}
          </p>

          {data.items && data.items.length > 0 && (
            <ul className="space-y-4 max-w-3xl">
              {data.items.map((item: string, idx: number) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-white/60 mt-1 text-xl">check_circle</span>
                  <span className="font-body-lg text-white/80 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
};

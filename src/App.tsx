import { Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { PortfolioPage } from "./components/PortfolioPage";
import { SimproDetailPage } from "./pages/SimproDetailPage";
import { RuangAmanDetailPage } from "./pages/RuangAmanDetailPage";
import { DKebunDetailPage } from "./pages/DKebunDetailPage";
import { AboutPage } from "./pages/AboutPage";
import { OrganizationDetailPage } from "./pages/OrganizationDetailPage";

function App() {
  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = `${import.meta.env.BASE_URL}Gerald_Christopher_Andreas_CV.pdf`;
    link.download = "Gerald_Christopher_Andreas_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <LanguageProvider>
      <Routes>
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects/simpro" element={<SimproDetailPage />} />
        <Route path="/projects/ruang-aman" element={<RuangAmanDetailPage />} />
        <Route path="/projects/dkebun" element={<DKebunDetailPage />} />
        <Route path="/organization/:id" element={<OrganizationDetailPage />} />
        <Route path="/*" element={<PortfolioPage onDownloadCV={handleDownloadCV} />} />
      </Routes>
    </LanguageProvider>
  );
}

export default App;

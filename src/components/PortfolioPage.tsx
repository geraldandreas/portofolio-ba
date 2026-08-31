import React, { useState, useEffect } from "react";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { Hero } from "./Hero";
import { Capabilities } from "./Capabilities";
import { Projects } from "./Projects";
import { CaseStudies } from "./CaseStudies";
import { Experience } from "./Experience";
import { Leadership } from "./Leadership";
import { Skills } from "./Skills";
import { Footer } from "./Footer";

interface PortfolioPageProps {
  onDownloadCV: () => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onDownloadCV }) => {
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    // Always start at top when entering portfolio page (e.g. after back navigation)
    window.scrollTo({ top: 0, behavior: "instant" });

    const handleScroll = () => {
      const scrollPercent =
        window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      const dot = document.getElementById("scroll-dot");
      if (dot) dot.style.top = `${scrollPercent * 100}%`;

      const sections = ["home", "capabilities", "projects", "experience", "skills", "contact"];
      let currentSection = "home";
      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
            currentSection = sec;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    // Delay IntersectionObserver slightly so all DOM elements are fully painted
    let observer: IntersectionObserver | null = null;
    const timerId = setTimeout(() => {
      const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.08,
      };

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      }, observerOptions);

      const elements = document.querySelectorAll(".reveal-item");
      elements.forEach((el) => observer!.observe(el));
    }, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timerId);
      if (observer) {
        const elements = document.querySelectorAll(".reveal-item");
        elements.forEach((el) => observer!.unobserve(el));
      }
    };
  }, []);

  return (
    <div className="min-h-screen relative bg-background text-on-background select-none">
      <div className="hidden xl:block scroll-indicator">
        <div className="scroll-dot" id="scroll-dot"></div>
      </div>

      <Header onDownloadCV={onDownloadCV} />
      <Sidebar activeSection={activeSection} />
      <BottomNav />

      <main className="w-full">
        <Hero />
        <Capabilities />
        <Projects />
        <CaseStudies />
        <Experience />
        <Leadership />
        <Skills />
        <Footer onDownloadCV={onDownloadCV} />
      </main>
    </div>
  );
};

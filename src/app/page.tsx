import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { AIChatbotWidget } from "@/components/ui/ai-chatbot-widget";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { CustomCursor } from "@/components/ui/custom-cursor";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#030712] text-white selection:bg-[#FFAA40] selection:text-[#007279] font-mono overflow-x-hidden">
      {/* Scroll Progress Bar & Tactile Custom Cursor */}
      <ScrollProgress />
      <CustomCursor />

      {/* Ambient Essential Teal & Yellow Orange Cyber Glows + Grid */}
      <div className="fixed inset-0 cyber-grid-bg pointer-events-none z-0 opacity-40" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] bg-gradient-to-b from-[#007279]/30 via-[#FFAA40]/15 to-transparent blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-10 right-10 w-[700px] h-[700px] bg-[#007279]/15 blur-[160px] pointer-events-none z-0" />

      {/* Structured Cyber Navigation Header */}
      <header className="relative z-50">
        <Navbar />
      </header>

      {/* Main Celestial Command Architecture */}
      <main className="flex-1 w-full relative z-10 flex flex-col">
        {/* Architectural Layer I: Asymmetric Hero Command Dashboard */}
        <HeroSection />

        {/* Architectural Layer II: The Intelligence Bento Box (Stats + Skill Tree Matrix) */}
        <div className="w-full relative border-b border-white/15 bg-[#030712]/80">
          <StatsSection />
          <SkillsSection />
        </div>

        {/* Architectural Layer III: Interactive Realm Spotlight (Projects Matrix) */}
        <ProjectsSection />

        {/* Architectural Layer IV: Chronicles & Codex Grid (Experience + Certificates) */}
        <div className="w-full relative border-b border-white/15 bg-[#030712]/80">
          <ExperienceSection />
          <CertificationsSection />
        </div>

        {/* Architectural Layer V: Transmission Terminal HUD (Contact Section) */}
        <ContactSection />
      </main>

      {/* Structured Cyber Bottom Bar */}
      <footer className="relative z-40">
        <Footer />
      </footer>

      {/* Interactive Cyber Assistant Widget */}
      <div className="relative z-50">
        <AIChatbotWidget />
      </div>
    </div>
  );
}

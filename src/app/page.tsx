import React from "react";
import { Navbar } from "@/components/layout/navbar";
import { HeroSection } from "@/components/sections/hero-section";
import { StatsSection } from "@/components/sections/stats-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { AIChatbotWidget } from "@/components/ui/ai-chatbot-widget";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#05070B] text-white selection:bg-[#D4AF37] selection:text-[#05070B] font-inter">
      {/* Floating Celestial Gold Navigation */}
      <Navbar />

      {/* Main Celestial Chapters */}
      <main className="flex-1 w-full">
        {/* Chapter I: Celestial Hero & Cycling Roles */}
        <HeroSection />

        {/* Chapter II: Impact & Metrics (By The Numbers) */}
        <StatsSection />

        {/* Chapter III: Technical Mastery (The Skill Tree) */}
        <SkillsSection />

        {/* Chapter IV: Realm Select (Featured Projects & GitHub Activity) */}
        <ProjectsSection />

        {/* Chapter V: Historical Chronicles (Experience & Academic Timeline) */}
        <ExperienceSection />

        {/* Chapter VI: Credential Codex (Verified Certificates & Licenses) */}
        <CertificationsSection />

        {/* Chapter VII: Direct Communicator (Initiate Transmission & Coordinates) */}
        <ContactSection />
      </main>

      {/* Interactive Celestial Assistant Widget */}
      <AIChatbotWidget />
    </div>
  );
}

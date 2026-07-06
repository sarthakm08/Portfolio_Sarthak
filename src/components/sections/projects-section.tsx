"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Sparkles, CheckCircle2, Cpu, Terminal, ShieldCheck, Activity, Code2, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/ui/social-icons";

const projectsData = [
  {
    id: "cocomo",
    realm: "midgard",
    realmName: "MIDGARD • ALGORITHMIC AI ENGINE",
    title: "COCOMO Cost Estimator",
    subtitle: "AI-Powered Software Effort & Expenditure Prediction Engine",
    description: "An intelligent project cost estimation platform built upon the Constructive Cost Model (COCOMO). Empowers software engineers by dynamically calculating development effort, staffing schedules, and total financial expenditure with Gemini AI parameter optimization.",
    image: "/cocomo.png",
    technologies: ["React.js", "Gemini API", "JavaScript", "Algorithmic Models", "PDF Engine"],
    contributions: ["Frontend Development", "Backend Architecture", "AI Parameter Tuning"],
    liveUrl: "https://sarveshpatil12p-bot.github.io/cocomo-cost-estimator/",
    githubUrl: "https://github.com/sarthakm08/cocomo-cost-estimator",
    featured: true,
    status: "ACTIVE • VERIFIED MASTERPIECE",
    version: "v2.4-PRO",
  },
  {
    id: "medibuddy",
    realm: "midgard",
    realmName: "MIDGARD • HEALTHCARE AI SYSTEM",
    title: "MediBuddy AI Platform",
    subtitle: "Autonomous Diagnostic & Patient Healthcare Dashboard",
    description: "An advanced AI diagnostic and patient management platform leveraging Google Gemini AI to analyze complex laboratory test reports, interpret X-Ray imaging for preliminary observations, manage medication schedules, and provide a holistic patient vitals overview.",
    image: "/medibuddy.png",
    technologies: ["Next.js 15", "Google Gemini AI", "TypeScript", "Tailwind CSS", "REST APIs"],
    contributions: ["Full Stack Development", "LLM Vision Prompting", "UI/UX Design"],
    liveUrl: "https://medibuddy-lyart.vercel.app",
    githubUrl: "https://github.com/sarthakm08/medibuddy",
    featured: true,
    status: "ACTIVE • CLINICAL VISION LLM",
    version: "v1.0-LIVE",
  },
];

export function ProjectsSection() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("cocomo");
  const selectedProject = projectsData.find((p) => p.id === selectedProjectId) || projectsData[0];

  return (
    <section id="projects" className="relative w-full py-28 px-6 overflow-hidden bg-[#030712] border-b border-white/15">
      {/* Cyber Ambient Glows */}
      <div className="absolute top-1/3 left-1/4 h-[500px] w-[500px] rounded-full bg-[#007279]/15 blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-[#FFAA40]/15 blur-[160px] pointer-events-none" />

      {/* Grid Crosshairs */}
      <div className="absolute top-8 left-8 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute top-8 right-8 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-8 left-8 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-8 right-8 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 border border-[#FFAA40]/50 bg-[#FFAA40]/10 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#FFAA40]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFAA40]" />
            <span>— PROJECT SHOWCASE —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-black tracking-wider text-white sm:text-5xl uppercase"
          >
            FEATURED <span className="text-[#FFAA40] drop-shadow-[0_0_20px_rgba(255,170,64,0.4)]">PROJECTS</span>
          </motion.h2>

          {/* Spotlight Tab Selector */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {projectsData.map((project, idx) => {
              const isSelected = selectedProjectId === project.id;
              return (
                <button
                  key={project.id}
                  onClick={() => setSelectedProjectId(project.id)}
                  className={`group relative w-full sm:w-auto text-left p-4.5 border transition-all duration-300 flex items-center justify-between gap-3 ${isSelected
                    ? "bg-[#FFAA40] text-[#030712] border-[#FFAA40] shadow-[0_0_25px_rgba(255,170,64,0.4)] scale-105 font-black"
                    : "bg-[#060B14]/80 text-white border-white/20 hover:border-[#FFAA40] hover:bg-[#0A1120]"
                    }`}
                >
                  <Terminal className={`h-4 w-4 ${isSelected ? "text-[#030712]" : "text-[#FFAA40]"}`} />
                  <span className="font-cinzel text-xs sm:text-sm font-bold tracking-wider truncate flex-1 uppercase">
                    {project.title}
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 font-bold ${isSelected ? "bg-[#030712] text-[#FFAA40]" : "bg-white/10 text-slate-300"}`}>
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Spotlight Command Console */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedProject.id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className="group relative bg-[#060B14]/95 backdrop-blur-2xl p-8 sm:p-12 border-2 border-[#FFAA40] shadow-[0_0_50px_rgba(255,170,64,0.2)]"
          >
            {/* Cyber Corner brackets */}
            <div className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#FFAA40]" />
            <div className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#FFAA40]" />
            <div className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#FFAA40]" />
            <div className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-[#FFAA40]" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Specs & Features (Span 7) */}
              <div className="lg:col-span-7 space-y-6">
                <span className="bg-[#007279]/20 border border-[#007279]/40 text-[#00A3AC] px-3 py-1 font-bold uppercase tracking-widest text-xs">
                  // SYSTEM STATUS: ONLINE
                </span>

                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">// PROJECT CODE NAME</div>
                  <h3 className="font-cinzel text-2xl sm:text-4xl font-black text-white uppercase tracking-wide mt-1">
                    {selectedProject.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-slate-300 font-mono leading-relaxed bg-black/40 p-5 border border-white/10">
                  {selectedProject.description}
                </p>

                {/* Impact Highlight Box */}
                <div className="bg-gradient-to-r from-[#FFAA40]/15 via-transparent to-transparent border-l-4 border-[#FFAA40] p-4.5">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">// MEASURED IMPACT METRIC</span>
                  <p className="text-sm sm:text-base font-mono font-bold text-[#FFAA40] mt-2 uppercase tracking-wide">
                    {selectedProject.subtitle}
                  </p>
                </div>

                {/* Key Highlights List */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono font-bold text-[#00A3AC] uppercase tracking-widest flex items-center gap-2">
                    <Activity className="h-4 w-4 text-[#00A3AC]" />
                    <span>KEY ARCHITECTURAL FEATURES:</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {selectedProject.contributions.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-white/5 border border-white/10 p-3 text-xs sm:text-sm font-mono text-slate-200">
                        <CheckCircle2 className="h-4 w-4 text-[#FFAA40] shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono font-bold text-[#FFAA40] uppercase tracking-widest flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-[#FFAA40]" />
                    <span>TECH STACK & FRAMEWORKS:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="bg-[#FFAA40]/10 border border-[#FFAA40]/40 px-3.5 py-1.5 text-xs font-mono font-bold text-[#FFAA40] uppercase shadow-[0_0_10px_rgba(255,170,64,0.15)]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-white/10">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive group flex items-center gap-2.5 bg-[#FFAA40] px-8 py-4 text-xs sm:text-sm font-mono tracking-[0.2em] font-bold text-[#007279] shadow-[0_0_25px_rgba(255,170,64,0.4)] transition-all duration-300 hover:bg-white hover:text-[#030712] uppercase"
                    >
                      <span>LAUNCH LIVE REALM</span>
                      <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive flex items-center gap-2.5 border-2 border-white/30 bg-[#030712] px-7 py-4 text-xs sm:text-sm font-mono tracking-[0.2em] font-bold text-white transition-all duration-300 hover:border-[#FFAA40] hover:text-[#FFAA40] uppercase"
                    >
                      <GitHubIcon className="h-4 w-4 fill-current" />
                      <span>SOURCE CODE</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column: Visual HUD Frame (Span 5) */}
              <div className="lg:col-span-5 flex items-center justify-center h-full">
                <div className="relative w-full aspect-square sm:aspect-video lg:aspect-square overflow-hidden border-2 border-[#FFAA40]/50 bg-[#030712] shadow-[0_0_40px_rgba(0,114,121,0.3)] group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#030712]/90 via-transparent to-[#FFAA40]/10 z-10 pointer-events-none" />
                  <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#060B14] via-[#0A1120] to-[#030712] relative">
                    <Cpu className="h-20 w-20 text-[#FFAA40] mb-4 animate-pulse drop-shadow-[0_0_15px_rgba(255,170,64,0.5)]" />
                    <h4 className="font-cinzel text-2xl font-black text-white uppercase tracking-wider">{selectedProject.title}</h4>
                    <p className="text-xs text-[#00A3AC] mt-2 font-mono tracking-widest uppercase font-bold">// DEPLOYED ARTIFICIAL INTELLIGENCE REALM</p>

                    <div className="mt-6 inline-flex items-center gap-2 bg-[#FFAA40]/15 border border-[#FFAA40] px-4 py-1.5 text-xs font-mono font-bold text-[#FFAA40] uppercase">
                      <span>STATUS: ONLINE & OPERATIONAL</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

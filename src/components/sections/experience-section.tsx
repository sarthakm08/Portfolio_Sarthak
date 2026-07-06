"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Sparkles, Code2, Palette, GraduationCap, Calendar, CheckCircle2, Trophy, Award, Terminal, ChevronRight, ShieldCheck, MapPin } from "lucide-react";

const chronicles = [
  {
    id: "sih",
    role: "AI Engineer & Open Source Developer",
    organization: "Smart India Hackathon (SIH) & Summer of Code",
    period: "2024 – Present",
    type: "ENGINEERING & HACKATHONS",
    icon: Code2,
    summary: "Engineered intelligent autonomous web applications and collaborated in competitive national hackathons and open-source programs.",
    highlights: [
      "Architected MediBuddy: AI Healthcare Platform with diagnostic X-Ray analysis & Gemini LLM",
      "Developed COCOMO Cost Estimator: Algorithmic software project estimation & PDF generator",
      "Collaborated in agile open-source workflows during Summer of Code",
      "Integrated complex third-party AI APIs and optimized responsive glassmorphic interfaces",
    ],
    status: "ACTIVE MISSION",
  },
  {
    id: "freelance",
    role: "Freelance Graphic Designer & UI/UX Specialist",
    organization: "FIVERR.COM",
    period: "2023 – Present",
    type: "COMMERCIAL & DESIGN",
    icon: Palette,
    summary: "Designed high-impact visual identities, custom typography systems, and commercial artwork for digital enterprises and creators.",
    highlights: [
      "Crafted over 20+ Music Album Covers & Spotify Album Artworks with modern aesthetics",
      "Designed full brand identity guidelines, logo marks, and typography design tokens",
      "Prototyped high-fidelity web application interfaces and interactive user flows in Figma",
      "Created dynamic social media marketing campaigns and motion graphic layouts",
    ],
    status: "ACTIVE MISSION",
  },
  {
    id: "academic",
    role: "B.Tech CSE (AI & Machine Learning)",
    organization: "Acropolis Institute of Technology and Research",
    period: "2024 – 2028",
    type: "ACADEMIC EXCELLENCE",
    icon: GraduationCap,
    summary: "Pursuing a specialized Bachelor of Technology in Computer Science Engineering focusing on Artificial Intelligence and Machine Learning.",
    highlights: [
      "Current Academic Performance: 6.5 CGPA with distinction in core algorithms",
      "Active participant in technical clubs, hackathons, and AI coding competitions",
      "Coursework: Advanced Data Structures, Machine Learning, Deep Learning, Cloud Computing",
      "Led student teams in developing full-stack web and AI research prototypes",
    ],
    status: "DEGREE IN PROGRESS",
  },
  {
    id: "SCHOOLING",
    role: "12TH BOARDING SCHOOL STUDENT",
    organization: "Himalaya Academy Dewas",
    period: "Year 2023",
    type: "HIGHER SECONDARY STUDIES",
    icon: Award,
    summary: "Completed rigorous senior secondary studies with a focus on Mathematics and Computer Science fundamentals.",
    highlights: [
      "Completed Higher Secondary Education in 2023 from Himalaya Academy Dewas",
      "Achieved Excellent marks in Mathematics and Physics.",
    ],
    status: "COMPLETED MISSION",
  },
];

export function ExperienceSection() {
  const [selectedChronicleId, setSelectedChronicleId] = useState<string>("sih");
  const selectedChronicle = chronicles.find((c) => c.id === selectedChronicleId) || chronicles[0];

  return (
    <section id="experience" className="relative w-full py-28 px-6 overflow-hidden bg-[#030712] border-b border-white/15">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 h-96 w-full max-w-4xl bg-[#FFAA40]/15 blur-[180px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 border border-[#FFAA40]/50 bg-[#FFAA40]/10 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#FFAA40]">
              <Sparkles className="h-3.5 w-3.5 text-[#FFAA40]" />
              <span>- JOURNEY -</span>
            </span>
            <h2 className="mt-4 font-cinzel text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
              MY <span className="text-[#FFAA40] drop-shadow-[0_0_20px_rgba(255,170,64,0.4)]">JOURNEY</span>
            </h2>
          </div>
        </div>

        {/* Dual-Pane Interactive Codex Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-12">
          {/* Left Pane: Milestone Navigation Tree */}
          <div className="lg:col-span-5 space-y-4">
            {chronicles.map((item, idx) => {
              const isSelected = selectedChronicleId === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedChronicleId(item.id)}
                  className={`w-full text-left p-6 transition-all duration-300 relative group border ${isSelected
                    ? "bg-[#FFAA40] text-[#030712] border-[#FFAA40] shadow-[0_0_25px_rgba(255,170,64,0.3)] scale-[1.02]"
                    : "bg-[#060B14]/80 text-white border-white/15 hover:border-[#FFAA40] hover:bg-[#0A1120]"
                    }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className={`inline-block px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider mb-2 border ${isSelected ? "bg-[#030712]/10 text-[#030712] border-[#030712]/20" : "bg-black/60 text-[#FFAA40] border-white/20"
                        }`}>
                        {item.type}
                      </span>
                      <h3 className="font-cinzel text-lg sm:text-xl font-bold uppercase leading-snug">
                        {item.role}
                      </h3>
                      <p className={`text-xs font-mono font-bold mt-1 uppercase ${isSelected ? "text-[#030712]/70" : "text-[#00A3AC]"
                        }`}>
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-col items-end justify-between h-full">
                      <span className={`text-xs font-mono ${isSelected ? "text-[#030712]/60" : "opacity-60"}`}>
                        [{idx + 1}/{chronicles.length}]
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-current/10 pt-3 text-xs font-mono">
                    <span className="uppercase tracking-widest">{item.period}</span>
                    <ChevronRight className={`h-5 w-5 shrink-0 transition-transform ${isSelected ? "translate-x-1 text-[#030712]" : "text-slate-500 group-hover:text-[#FFAA40]"}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed View Terminal */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedChronicle.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-[#060B14]/95 backdrop-blur-2xl p-8 sm:p-10 border-2 border-[#FFAA40] shadow-[0_0_40px_rgba(255,170,64,0.2)] space-y-6"
              >
                {/* Cyber Corner brackets */}
                <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#FFAA40]" />
                <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#FFAA40]" />
                <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#FFAA40]" />
                <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#FFAA40]" />

                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <span className="bg-[#FFAA40]/15 border border-[#FFAA40] text-[#FFAA40] px-3 py-1 text-xs font-mono font-bold uppercase tracking-wider">
                    {selectedChronicle.period}
                  </span>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-[#00A3AC]" />
                    <span className="uppercase">{selectedChronicle.type}</span>
                  </div>
                </div>

                {/* Title & Organization */}
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">// ROLE SPECIFICATION</div>
                  <h3 className="font-cinzel text-2xl sm:text-3xl font-black text-white uppercase mt-1">
                    {selectedChronicle.role}
                  </h3>
                  <div className="text-sm sm:text-base font-bold text-[#FFAA40] font-mono mt-1 uppercase">
                    @ {selectedChronicle.organization}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-300 font-mono leading-relaxed bg-black/40 border border-white/10 p-5">
                  {selectedChronicle.summary}
                </p>

                {/* Key Achievements */}
                <div className="space-y-3 pt-2">
                  <div className="text-xs font-mono font-bold text-[#00A3AC] uppercase tracking-widest">
                    // KEY ACHIEVEMENTS & DELIVERABLES:
                  </div>
                  <div className="grid gap-2.5">
                    {selectedChronicle.highlights.map((ach, i) => (
                      <div key={i} className="flex items-start gap-3 bg-white/5 border border-white/10 p-3 text-xs sm:text-sm font-mono text-slate-200">
                        <CheckCircle2 className="h-4 w-4 text-[#FFAA40] shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Verification Footer */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400 uppercase">
                  <span>LOG ID: CHRONICLE-{selectedChronicle.id.toUpperCase()}</span>
                  <span className="text-[#FFAA40] font-bold">// VERIFIED TIMELINE RECORD</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

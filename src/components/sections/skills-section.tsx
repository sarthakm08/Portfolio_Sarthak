"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Brain, Code2, Palette, Sparkles, Cpu, CheckCircle2, Zap } from "lucide-react";

const skillBranches = [
  {
    id: "ai",
    title: "AI & ML ENGINEERING",
    subtitle: "Intelligence & Algorithms",
    icon: Brain,
    color: "#D4AF37",
    skills: [
      { name: "Python & Data Structures", level: "Advanced", progress: 92 },
      { name: "Gemini API & AI Studio", level: "Expert", progress: 95 },
      { name: "Prompt Engineering", level: "Expert", progress: 98 },
      { name: "Machine Learning Concepts", level: "Advanced", progress: 88 },
      { name: "AI Chatbot Architecture", level: "Advanced", progress: 90 },
    ],
  },
  {
    id: "web",
    title: "FULL STACK WEB",
    subtitle: "Modern App Architecture",
    icon: Code2,
    color: "#3B82F6",
    skills: [
      { name: "Next.js 15 & React", level: "Expert", progress: 95 },
      { name: "TypeScript & JavaScript", level: "Advanced", progress: 92 },
      { name: "Tailwind CSS & Glassmorphism", level: "Expert", progress: 98 },
      { name: "REST APIs & Backend Integration", level: "Advanced", progress: 90 },
      { name: "Git, GitHub & Cloud Deployment", level: "Advanced", progress: 88 },
    ],
  },
  {
    id: "design",
    title: "CREATIVE DESIGN SUITE",
    subtitle: "Visual Excellence & UI/UX",
    icon: Palette,
    color: "#06B6D4",
    skills: [
      { name: "Figma UI/UX Prototyping", level: "Expert", progress: 95 },
      { name: "Adobe Photoshop & Illustrator", level: "Advanced", progress: 88 },
      { name: "Adobe Premiere Pro & After Effects", level: "Proficient", progress: 82 },
      { name: "Visual Identity & Typography", level: "Expert", progress: 94 },
      { name: "Canva Pro & Brand Design", level: "Expert", progress: 98 },
    ],
  },
];

export function SkillsSection() {
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  return (
    <section id="skills" className="relative w-full py-28 px-6 overflow-hidden bg-[#05070B]">
      {/* Background Celestial Glows */}
      <div className="absolute top-1/3 right-10 h-96 w-96 rounded-full bg-[#D4AF37]/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-[#3B82F6]/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-cinzel font-semibold uppercase tracking-widest text-[#D4AF37]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>— TECHNICAL MASTERY —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-bold tracking-wider text-white sm:text-5xl"
          >
            THE SKILL <span className="text-gradient-gold">TREE</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-sm sm:text-base text-slate-400 font-inter"
          >
            An interconnected hierarchy of intelligence, engineering, and visual design. Click or hover any branch to explore specialized competencies.
          </motion.p>
        </div>

        {/* Root Node of the Skill Tree */}
        <div className="flex flex-col items-center mb-12">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="relative flex items-center gap-3 rounded-2xl bg-gradient-to-r from-[#D4AF37]/20 via-[#0F1218] to-[#D4AF37]/20 border-2 border-[#D4AF37] px-8 py-4 shadow-[0_0_35px_rgba(212,175,55,0.3)] backdrop-blur-xl cursor-pointer"
            onClick={() => setSelectedBranch(null)}
          >
            <Cpu className="h-6 w-6 text-[#D4AF37] animate-pulse" />
            <div className="text-left">
              <div className="text-xs font-cinzel tracking-widest text-[#F3E5AB] font-bold">CORE ARCHITECTURE</div>
              <div className="text-lg font-cinzel font-black tracking-wider text-white">AI & WEB CORE MASTERY</div>
            </div>
            <Zap className="h-5 w-5 text-[#D4AF37]" />
          </motion.div>

          {/* Vertical Connecting Line */}
          <div className="h-10 w-0.5 bg-gradient-to-b from-[#D4AF37] to-[#D4AF37]/30 my-2" />

          {/* Horizontal Branching Lines for Desktop */}
          <div className="hidden lg:flex items-center justify-between w-2/3 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent relative mb-8">
            <div className="absolute left-0 -top-1 h-2.5 w-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
            <div className="absolute left-1/2 -top-1 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
            <div className="absolute right-0 -top-1 h-2.5 w-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />
          </div>
        </div>

        {/* 3 Skill Tree Branches Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillBranches.map((branch, idx) => {
            const IconComponent = branch.icon;
            const isSelected = selectedBranch === branch.id;

            return (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                onClick={() => setSelectedBranch(isSelected ? null : branch.id)}
                className={`group relative rounded-3xl bg-[#0F1218]/80 backdrop-blur-xl p-6 sm:p-8 border transition-all duration-500 cursor-pointer ${
                  isSelected
                    ? "border-[#D4AF37] shadow-[0_0_40px_rgba(212,175,55,0.25)] bg-[#151924]"
                    : "border-[#D4AF37]/20 hover:border-[#D4AF37]/60 hover:bg-[#131720]"
                }`}
              >
                {/* Branch Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D4AF37]/15">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-110 transition-transform">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-cinzel text-base sm:text-lg font-bold text-white tracking-wider">
                        {branch.title}
                      </h3>
                      <p className="text-xs text-slate-400 font-inter">{branch.subtitle}</p>
                    </div>
                  </div>
                  <div className="text-xs font-cinzel font-bold text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/30">
                    {branch.skills.length} SKILLS
                  </div>
                </div>

                {/* Skills Progress Bars */}
                <div className="space-y-4">
                  {branch.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm font-medium">
                        <span className="text-slate-200 flex items-center gap-1.5 font-inter">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                          {skill.name}
                        </span>
                        <span className="font-cinzel font-bold text-[#F3E5AB]">
                          {skill.progress}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-black/50 border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + sIdx * 0.1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#997A15] shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer Tip */}
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-cinzel tracking-wider">
                  <span>MASTERY STATUS</span>
                  <span className="text-[#D4AF37] font-semibold">VERIFIED PROFESSIONAL</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

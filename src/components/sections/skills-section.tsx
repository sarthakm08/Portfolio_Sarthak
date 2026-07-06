"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Code2, Palette, Sparkles, CheckCircle2, ChevronRight, Terminal, Layers } from "lucide-react";

interface SkillItem {
  name: string;
  level: string;
  progress: number;
}

interface SkillBranch {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  color: string;
  badge: string;
  skills: SkillItem[];
}

const skillTree: SkillBranch[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning Engineering",
    subtitle: "Architecting intelligent algorithms, LLM integrations & predictive systems",
    icon: Brain,
    color: "#FFAA40",
    badge: "PRIMARY REALM",
    skills: [
      { name: "Python & Data Structures", level: "Advanced", progress: 85 },
      { name: "Gemini API & AI Studio", level: "Expert", progress: 99 },
      { name: "Prompt Engineering", level: "Expert", progress: 90 },
      { name: "Machine Learning Concepts", level: "Beginner", progress: 35 },
      { name: "AI Chatbot Architecture", level: "Intermediate", progress: 50 },
    ],
  },
  {
    id: "web-dev",
    title: "Full Stack Web Development",
    subtitle: "Building modern, responsive, high-performance web applications",
    icon: Code2,
    color: "#007279",
    badge: "CORE ENGINE",
    skills: [
      { name: "Next.js 15 & React", level: "Intermediate", progress: 65 },
      { name: "TypeScript & JavaScript", level: "Intermediate", progress: 60 },
      { name: "Tailwind CSS & Glassmorphism", level: "Intermediate", progress: 68 },
      { name: "REST APIs & Backend Integration", level: "Beginner", progress: 40 },
      { name: "Git, GitHub & Cloud Deployment", level: "Beginner", progress: 70 },
    ],
  },
  {
    id: "ui-ux",
    title: "Creative UI/UX & Brand Design",
    subtitle: "Crafting luxury interfaces, interactive prototypes & visual identities",
    icon: Palette,
    color: "#00A3AC",
    badge: "CREATIVE SUITE",
    skills: [
      { name: "Figma UI/UX Prototyping", level: "Expert", progress: 100 },
      { name: "Adobe Photoshop & Illustrator", level: "Advanced", progress: 90 },
      { name: "Adobe Premiere Pro & After Effects", level: "Proficient", progress: 80 },
      { name: "Visual Identity & Typography", level: "Expert", progress: 80 },
      { name: "Canva Pro & Brand Design", level: "Expert", progress: 100 },
    ],
  },
];

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<string>("all");

  return (
    <section id="skills" className="relative w-full py-24 px-6 overflow-hidden bg-[#030712]">
      {/* Ambient Cyber Glow */}
      <div className="absolute top-1/3 right-1/4 h-96 w-full max-w-4xl bg-[#FFAA40]/15 blur-[180px] pointer-events-none" />

      {/* Crosshair markers */}
      <div className="absolute bottom-6 left-6 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-6 right-6 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 border border-[#FFAA40]/50 bg-[#FFAA40]/10 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#FFAA40]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFAA40]" />
            <span>— SKILLS —</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-black tracking-wider text-white sm:text-5xl uppercase"
          >
            THE <span className="text-[#FFAA40] drop-shadow-[0_0_20px_rgba(255,170,64,0.4)]">SKILL TREE</span>
          </motion.h2>
          <p className="mt-4 text-xs sm:text-sm text-slate-400 font-mono max-w-2xl">
          </p>

          {/* Interactive Realm Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 bg-[#060B14]/80 border border-white/15 overflow-hidden p-1.5">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-5 py-2 text-xs font-mono font-bold tracking-wider transition-all uppercase ${activeTab === "all"
                  ? "bg-[#FFAA40] text-[#030712] shadow-[0_0_15px_rgba(255,170,64,0.4)]"
                  : "text-slate-400 hover:text-white"
                }`}
            >
              // ALL ({skillTree.length})
            </button>
            {skillTree.map((branch) => (
              <button
                key={branch.id}
                onClick={() => setActiveTab(branch.id)}
                className={`px-5 py-2 text-xs font-mono font-bold tracking-wider transition-all uppercase ${activeTab === branch.id
                    ? "bg-[#FFAA40] text-[#030712] shadow-[0_0_15px_rgba(255,170,64,0.4)]"
                    : "text-slate-400 hover:text-white"
                  }`}
              >
                {branch.title.split(" ")[0]} ({branch.skills.length})
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid Skill Branches */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {skillTree
            .filter((b) => activeTab === "all" || b.id === activeTab)
            .map((branch, idx) => {
              const IconComponent = branch.icon;
              const isSelected = activeTab === branch.id;

              return (
                <motion.div
                  key={branch.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className={`group relative bg-[#060B14]/90 backdrop-blur-2xl p-6 sm:p-8 border border-white/15 flex flex-col justify-between space-y-8 ${isSelected
                      ? "border-[#FFAA40] lg:col-span-3"
                      : ""
                    }`}
                >
                  {/* Cyber Corner brackets */}
                  <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                  <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                  <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                  <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />

                  {/* Card Header & Badge */}
                  <div className="space-y-4 border-b border-white/15 pb-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest text-[#00A3AC] uppercase bg-[#007279]/20 border border-[#007279]/40 px-3 py-1">
                        <Terminal className="h-3 w-3" />
                        {branch.badge}
                      </span>
                      <div className="text-xs font-mono font-bold text-[#FFAA40] border border-[#FFAA40]/40 bg-[#FFAA40]/10 px-3 py-1">
                        {branch.skills.length} MODULES
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#FFAA40]/40 bg-[#FFAA40]/10 text-[#FFAA40] group-hover:scale-110 transition-transform">
                        <IconComponent className="h-7 w-7" />
                      </div>
                      <div>
                        <h3 className="font-cinzel text-lg sm:text-xl font-bold text-white tracking-wider uppercase">
                          {branch.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-400 font-mono leading-relaxed">{branch.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Skills Matrix Bars */}
                  <div className={`grid gap-6 ${isSelected ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
                    {branch.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-4 bg-black/40 border border-white/10 hover:border-[#FFAA40]/50 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.4)] backdrop-blur-md space-y-2.5"
                      >
                        <div className="flex items-center justify-between text-xs sm:text-sm font-medium">
                          <span className="text-white flex items-center gap-2 font-mono font-bold truncate">
                            <CheckCircle2 className="h-4 w-4 text-[#FFAA40] shrink-0" />
                            <span className="truncate">{skill.name}</span>
                          </span>
                          <span className="font-mono font-black text-[#FFAA40] shrink-0">
                            {skill.progress}%
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase">
                          <span>PROFICIENCE:</span>
                          <span className="text-[#00A3AC] font-bold">{skill.level}</span>
                        </div>

                        {/* Progress Bar Container */}
                        <div className="h-2 w-full bg-white/10 overflow-hidden p-0.5 border border-white/5">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.progress}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: sIdx * 0.1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-[#007279] via-[#00A3AC] to-[#FFAA40] relative shadow-[0_0_10px_rgba(255,170,64,0.5)]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom System Status */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-400 uppercase">
                    <span className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-[#00A3AC]" />
                      STATUS: OPTIMIZED & ACTIVE
                    </span>
                    <span className="text-[#FFAA40] font-bold">// READY FOR DEPLOYMENT</span>
                  </div>
                </motion.div>
              );
            })}
        </div>
      </div>
    </section>
  );
}

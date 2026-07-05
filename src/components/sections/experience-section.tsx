"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Sparkles, Code2, Palette, GraduationCap, Calendar, CheckCircle2, Trophy, Award } from "lucide-react";

const chronicles = [
  {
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
  },
  {
    role: "Freelance Graphic Designer & UI/UX Specialist",
    organization: "Commercial Clients & Independent Music Artists",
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
  },
  {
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
  },
  {
    role: "Foundational Studies & Higher Secondary",
    organization: "Himalaya Academy Dewas",
    period: "Year 2023",
    type: "FOUNDATIONAL STUDIES",
    icon: Award,
    summary: "Completed rigorous senior secondary studies with a focus on Mathematics and Computer Science fundamentals.",
    highlights: [
      "Completed Higher Secondary Education in 2023 from Himalaya Academy Dewas",
      "Achieved distinction in Mathematics and Computer Science fundamentals",
      "Built early programming foundations in C++ and Object-Oriented Programming",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative w-full py-28 px-6 overflow-hidden bg-[#05070B] border-t border-[#D4AF37]/20">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-full max-w-4xl bg-[#D4AF37]/5 blur-[160px] pointer-events-none" />

      <div className="mx-auto max-w-5xl relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-cinzel font-semibold uppercase tracking-widest text-[#D4AF37]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>— MY JOURNEY —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-bold tracking-wider text-white sm:text-5xl"
          >
            MY <span className="text-gradient-gold">JOURNEY</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-sm sm:text-base text-slate-400 font-inter"
          >
            A chronological timeline tracing my evolution across Artificial Intelligence engineering, commercial graphic design, and academic milestones.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/40 to-transparent" />

          <div className="space-y-12">
            {chronicles.map((item, idx) => {
              const IconComponent = item.icon;
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Center Orb */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 mt-1 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0F1218] border-2 border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.6)]">
                    <IconComponent className="h-4 w-4 text-[#D4AF37]" />
                  </div>

                  {/* Content Box */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:text-left"}`}>
                    <div className="group rounded-3xl bg-[#0F1218]/80 backdrop-blur-xl p-6 sm:p-8 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-500 shadow-xl">
                      {/* Badge & Date */}
                      <div className={`flex flex-wrap items-center gap-2 mb-3 ${isEven ? "sm:justify-end" : "sm:justify-start"}`}>
                        <span className="rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3 py-1 text-[11px] font-cinzel font-bold tracking-widest text-[#D4AF37]">
                          {item.type}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                          <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                          <span>{item.period}</span>
                        </span>
                      </div>

                      {/* Title & Organization */}
                      <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white group-hover:text-[#F3E5AB] transition-colors">
                        {item.role}
                      </h3>
                      <div className="text-sm font-semibold text-[#D4AF37] mt-1 font-inter">
                        {item.organization}
                      </div>

                      {/* Summary */}
                      <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-inter">
                        {item.summary}
                      </p>

                      {/* Highlights */}
                      <div className="mt-5 space-y-2 pt-4 border-t border-white/5">
                        {item.highlights.map((point, hIdx) => (
                          <div
                            key={hIdx}
                            className={`flex items-start gap-2 text-xs text-slate-300 ${
                              isEven ? "sm:flex-row-reverse sm:text-right" : ""
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

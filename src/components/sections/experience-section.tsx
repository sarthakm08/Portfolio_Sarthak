"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Sparkles, Code2, Palette, Calendar, CheckCircle2, Trophy, Music } from "lucide-react";

const experiences = [
  {
    role: "Freelance Graphic Designer & Brand Specialist",
    company: "Independent & Commercial Clients",
    period: "2023 – Present",
    type: "Freelance / Commercial",
    icon: Palette,
    gradient: "from-pink-600 via-purple-600 to-indigo-600",
    glow: "rgba(236, 72, 153, 0.3)",
    summary:
      "Designed high-impact visual identities and commercial artwork for independent music artists, local enterprises, and digital brands.",
    highlights: [
      "Music Album Covers & Spotify Album Artwork",
      "Custom Logo Design & Modern Typography Systems",
      "Full Brand Identity & Marketing Collateral Design",
      "Social Media Campaign Graphics & Motion Layouts",
    ],
  },
  {
    role: "Student AI / Software Developer",
    company: "Smart India Hackathon (SIH) & Summer of Code",
    period: "2024 – Present",
    type: "Hackathon / Open Source",
    icon: Code2,
    gradient: "from-blue-600 via-cyan-600 to-teal-500",
    glow: "rgba(6, 182, 212, 0.3)",
    summary:
      "Engineered intelligent AI-powered web applications and participated in prestigious national hackathons and open-source programs.",
    highlights: [
      "Built MediBuddy: AI Healthcare Platform with X-Ray reading & Gemini LLM",
      "Developed COCOMO Cost Estimator: Software project estimation & automated PDF reporting",
      "Collaborated in agile open-source workflows during Summer of Code",
      "Optimized frontend responsive designs and API integration pipelines",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative w-full py-28 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300 backdrop-blur-md"
          >
            <Briefcase className="h-3.5 w-3.5 text-purple-400" />
            <span>Professional Track Record</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Experience & <span className="text-gradient-purple-blue">Career Milestones</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg"
          >
            A track record of delivering creative visual designs and building cutting-edge AI software solutions.
          </motion.p>
        </div>

        {/* Experience Timeline Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {experiences.map((exp, idx) => {
            const IconComponent = exp.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                whileHover={{ y: -8 }}
                className="glass-card group relative flex flex-col justify-between rounded-3xl p-8 border border-white/10 transition-all duration-500 hover:border-purple-500/40 overflow-hidden"
              >
                {/* Background ambient glow on hover */}
                <div
                  className="absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40 pointer-events-none"
                  style={{ background: exp.glow }}
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                    <div className="flex items-center gap-4">
                      <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr ${exp.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                        <IconComponent className="h-7 w-7 text-white" />
                      </div>
                      <div>
                        <span className="inline-block rounded-full bg-white/5 border border-white/10 px-3 py-0.5 text-[11px] font-bold text-cyan-300 mb-1">
                          {exp.type}
                        </span>
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-xs font-semibold text-slate-400 mt-0.5">{exp.company}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 px-3 py-1 text-xs font-bold text-purple-300">
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="mt-6 text-sm text-slate-300 leading-relaxed">
                    {exp.summary}
                  </p>

                  <div className="mt-6 space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Key Deliverables & Highlights:
                    </h4>
                    {exp.highlights.map((item, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-purple-400 group-hover:text-cyan-300 transition-colors">
                  <span className="flex items-center gap-1.5">
                    <Trophy className="h-4 w-4" />
                    <span>Proven Client & Hackathon Impact</span>
                  </span>
                  <Sparkles className="h-4 w-4 animate-pulse" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

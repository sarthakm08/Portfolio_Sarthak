"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Sparkles, CheckCircle2, ChevronLeft, ChevronRight, Layers, Cpu, FileText, Activity, HeartPulse, Pill, FileSearch } from "lucide-react";

const cocomoSlides = [
  {
    title: "Cost Calculation Dashboard",
    description: "Real-time algorithmic calculation of Effort, Development Time, and Total Staffing Costs using COCOMO models.",
    gradient: "from-blue-900/60 via-[#0F172A] to-purple-900/60",
    badge: "Algorithmic Precision",
  },
  {
    title: "AI-Powered Effort Estimation",
    description: "Integrated Gemini API suggesting parameter adjustments and cost optimization strategies based on project scale.",
    gradient: "from-purple-900/60 via-[#0F172A] to-cyan-900/60",
    badge: "Gemini AI Integration",
  },
  {
    title: "Automated PDF Report Generator",
    description: "One-click generation of comprehensive executive summary PDF reports for stakeholders and client proposals.",
    gradient: "from-cyan-900/60 via-[#0F172A] to-blue-900/60",
    badge: "Instant Export",
  },
];

const medibuddyFeatures = [
  { icon: Activity, title: "Patient Dashboard", desc: "Holistic overview of vitals, health metrics, and medical history." },
  { icon: Pill, title: "Medication Reminder", desc: "Automated alert schedules preventing missed dosages and tracking compliance." },
  { icon: FileSearch, title: "Report Analyzer", desc: "Deep LLM analysis of lab test PDFs simplifying complex medical jargon." },
  { icon: HeartPulse, title: "AI X-Ray Reader", desc: "Vision-based preliminary radiological diagnostic insights using Gemini AI." },
];

export function ProjectsSection() {
  const [cocomoIndex, setCocomoIndex] = useState(0);

  const nextCocomo = () => setCocomoIndex((prev) => (prev + 1) % cocomoSlides.length);
  const prevCocomo = () => setCocomoIndex((prev) => (prev - 1 + cocomoSlides.length) % cocomoSlides.length);

  return (
    <section id="projects" className="relative w-full py-28 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300 backdrop-blur-md"
          >
            <Layers className="h-3.5 w-3.5 text-blue-400" />
            <span>Featured Masterpieces</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Crafted <span className="text-gradient-purple-blue">Projects</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg"
          >
            A deep dive into complex algorithmic software tools and life-saving AI healthcare platforms.
          </motion.p>
        </div>

        {/* Project 1: COCOMO Cost Estimator */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 glass-card rounded-3xl p-8 md:p-12 border border-white/15 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="rounded-full bg-blue-500/20 border border-blue-500/30 px-3 py-1 text-xs font-bold text-blue-300">
                    Software Engineering Tool
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                    Algorithmic Model
                  </span>
                </div>

                <h3 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  COCOMO <span className="text-gradient-purple-blue">Cost Estimator</span>
                </h3>

                <p className="mt-4 text-slate-300 text-base leading-relaxed">
                  An intelligent software project cost estimation platform built upon the Constructive Cost Model (COCOMO). It empowers project managers and software engineers by dynamically calculating development effort, staffing schedules, and total financial expenditure while generating downloadable executive PDF reports.
                </p>

                {/* Role & Tech Badges */}
                <div className="mt-6 space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      My Contributions & Role:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["Frontend Development", "Backend Development", "API Integration"].map((role) => (
                        <span key={role} className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                          <span>{role}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Technologies Used:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["React", "HTML5", "CSS3", "JavaScript", "SQL", "Gemini API", "PDF Generator"].map((tech) => (
                        <span key={tech} className="rounded-xl bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Demo CTA */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                <a
                  href="https://sarveshpatil12p-bot.github.io/cocomo-cost-estimator/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.5)] transition-all duration-300 hover:scale-105"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-purple-400 animate-pulse" />
                  <span>Interactive Calculation Engine</span>
                </span>
              </div>
            </div>

            {/* Right Carousel Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#0a0f24] flex flex-col justify-between p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={cocomoIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.4 }}
                    className={`absolute inset-0 bg-gradient-to-br ${cocomoSlides[cocomoIndex].gradient} p-8 flex flex-col justify-between`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
                        {cocomoSlides[cocomoIndex].badge}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        Slide {cocomoIndex + 1} of {cocomoSlides.length}
                      </span>
                    </div>

                    <div className="my-auto text-center py-6">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-600 shadow-xl mb-4">
                        <FileText className="h-8 w-8 text-white" />
                      </div>
                      <h4 className="font-display text-2xl font-bold text-white">
                        {cocomoSlides[cocomoIndex].title}
                      </h4>
                      <p className="mt-2 text-sm text-slate-300 max-w-md mx-auto">
                        {cocomoSlides[cocomoIndex].description}
                      </p>
                    </div>

                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4, ease: "linear" }}
                        className="h-full bg-gradient-to-r from-blue-400 to-cyan-400"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="absolute bottom-6 right-6 z-20 flex gap-2">
                  <button
                    onClick={prevCocomo}
                    className="interactive flex h-9 w-9 items-center justify-center rounded-full bg-black/50 border border-white/20 text-white hover:bg-black/80 backdrop-blur-md"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextCocomo}
                    className="interactive flex h-9 w-9 items-center justify-center rounded-full bg-black/50 border border-white/20 text-white hover:bg-black/80 backdrop-blur-md"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Project 2: MediBuddy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 glass-card rounded-3xl p-8 md:p-12 border border-white/15 relative overflow-hidden bg-gradient-to-b from-purple-950/20 to-[#0F172A]/80"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            {/* Left Showcase Mockup Grid */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {medibuddyFeatures.map((feat, idx) => {
                  const IconComponent = feat.icon;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.03 }}
                      className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-md transition-colors hover:border-pink-500/40"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 shadow-md mb-3">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-display text-base font-bold text-white">{feat.title}</h4>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">{feat.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right Info Column */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="rounded-full bg-pink-500/20 border border-pink-500/30 px-3 py-1 text-xs font-bold text-pink-300">
                    AI Healthcare Platform
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
                    Google Gemini AI
                  </span>
                </div>

                <h3 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  Medi<span className="text-gradient-pink-purple">Buddy</span>
                </h3>

                <p className="mt-4 text-slate-300 text-base leading-relaxed">
                  An advanced AI-powered diagnostic and patient management healthcare platform. Built to democratize medical insights, MediBuddy leverages Google Gemini AI to analyze complex laboratory reports, read X-Ray imaging for preliminary observations, manage medication schedules, and provide an all-in-one patient health dashboard.
                </p>

                {/* Role & Tech Badges */}
                <div className="mt-6 space-y-4">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      My Contributions & Role:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["Frontend Development", "Backend Development", "API Integration"].map((role) => (
                        <span key={role} className="flex items-center gap-1.5 text-xs font-semibold text-pink-300 bg-pink-500/10 border border-pink-500/20 px-3 py-1 rounded-full">
                          <CheckCircle2 className="h-3.5 w-3.5 text-pink-400" />
                          <span>{role}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Technologies Used:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {["React", "HTML5", "CSS3", "JavaScript", "Gemini API", "Google Gemini AI"].map((tech) => (
                        <span key={tech} className="rounded-xl bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-slate-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Demo CTA */}
              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-4">
                <a
                  href="https://medibuddy-lyart.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(236,72,153,0.5)] transition-all duration-300 hover:scale-105"
                >
                  <span>Launch Live Platform</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5 text-pink-400 animate-pulse" />
                  <span>Active AI Inference Engine</span>
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

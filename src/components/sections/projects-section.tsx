"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Sparkles, CheckCircle2, Cpu } from "lucide-react";
import { GitHubIcon } from "@/components/ui/social-icons";

const projectsData = [
  {
    id: "cocomo",
    realm: "midgard",
    realmName: "MIDGARD • ALGORITHMIC AI",
    title: "COCOMO Cost Estimator",
    subtitle: "AI-Powered Software Effort & Expenditure Prediction Engine",
    description: "An intelligent project cost estimation platform built upon the Constructive Cost Model (COCOMO). Empowers software engineers by dynamically calculating development effort, staffing schedules, and total financial expenditure with Gemini AI parameter optimization.",
    image: "/cocomo.png",
    technologies: ["React.js", "Gemini API", "JavaScript", "Algorithmic Models", "PDF Engine"],
    contributions: ["Frontend Development", "Backend Architecture", "AI Parameter Tuning"],
    liveUrl: "https://sarveshpatil12p-bot.github.io/cocomo-cost-estimator/",
    githubUrl: "https://github.com/sarthakm08/cocomo-cost-estimator",
    featured: true,
  },
  {
    id: "medibuddy",
    realm: "midgard",
    realmName: "MIDGARD • HEALTHCARE AI",
    title: "MediBuddy AI Platform",
    subtitle: "Autonomous Diagnostic & Patient Healthcare Dashboard",
    description: "An advanced AI diagnostic and patient management platform leveraging Google Gemini AI to analyze complex laboratory test reports, interpret X-Ray imaging for preliminary observations, manage medication schedules, and provide a holistic patient vitals overview.",
    image: "/medibuddy.png",
    technologies: ["Next.js 15", "Google Gemini AI", "TypeScript", "Tailwind CSS", "REST APIs"],
    contributions: ["Full Stack Development", "LLM Vision Prompting", "UI/UX Design"],
    liveUrl: "https://medibuddy-lyart.vercel.app",
    githubUrl: "https://github.com/sarthakm08/medibuddy",
    featured: true,
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative w-full py-28 px-6 overflow-hidden bg-[#05070B]">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-10 h-96 w-96 rounded-full bg-[#D4AF37]/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-[#3B82F6]/5 blur-[120px] pointer-events-none" />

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
            <span>— MY WORK —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-bold tracking-wider text-white sm:text-5xl"
          >
            FEATURED <span className="text-gradient-gold">PROJECTS</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-sm sm:text-base text-slate-400 font-inter"
          >
            Explore my featured artificial intelligence and software engineering projects. Each creation represents a unique synthesis of algorithmic models, modern web frameworks, and real-world utility.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="space-y-16">
          {projectsData.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative rounded-3xl bg-[#0F1218]/80 backdrop-blur-2xl p-8 sm:p-10 border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-500 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                {/* Left Column: Details */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-3.5 py-1 text-xs font-cinzel font-bold text-[#D4AF37] tracking-wider">
                      {project.realmName}
                    </span>
                    {project.featured && (
                      <span className="flex items-center gap-1 text-xs font-cinzel font-semibold text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full">
                        <CheckCircle2 className="h-3 w-3 text-green-400" />
                        <span>VERIFIED MASTERPIECE</span>
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-cinzel text-2xl sm:text-4xl font-extrabold text-white group-hover:text-[#F3E5AB] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#D4AF37] mt-1 font-inter">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-inter">
                    {project.description}
                  </p>

                  {/* Contributions & Roles */}
                  <div className="space-y-3 pt-2">
                    <div className="text-xs font-cinzel font-bold text-slate-400 uppercase tracking-widest">
                      MY CONTRIBUTIONS & ARCHITECTURE:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.contributions.map((role) => (
                        <span key={role} className="text-xs font-medium text-slate-200 bg-white/5 border border-white/10 px-3 py-1 rounded-lg">
                          • {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="space-y-3">
                    <div className="text-xs font-cinzel font-bold text-slate-400 uppercase tracking-widest">
                      TECHNOLOGY STACK:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/25 px-3 py-1 text-xs font-semibold text-[#F3E5AB]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    {project.liveUrl !== "#" && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="interactive flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-6 py-3 text-xs sm:text-sm font-cinzel tracking-widest font-bold text-[#05070B] shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-105"
                      >
                        <span>LAUNCH PORTAL</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive flex items-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#0F1218] px-5 py-3 text-xs sm:text-sm font-cinzel tracking-wider font-semibold text-[#D4AF37] transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
                    >
                      <GitHubIcon className="h-4 w-4 fill-current" />
                      <span>EXPLORE CODE</span>
                    </a>
                  </div>
                </div>

                {/* Right Column: Visual Frame */}
                <div className="lg:col-span-5 relative flex items-center justify-center">
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden border-2 border-[#D4AF37]/30 shadow-2xl group-hover:scale-102 transition-transform duration-500 bg-[#0A0D14]">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#05070B]/80 via-transparent to-[#D4AF37]/10 z-10 pointer-events-none" />
                    <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0F1218] to-[#151a26]">
                      <Cpu className="h-16 w-16 text-[#D4AF37]/60 mb-4 animate-pulse" />
                      <h4 className="font-cinzel text-xl font-bold text-white">{project.title}</h4>
                      <p className="text-xs text-[#D4AF37] mt-1 font-cinzel tracking-widest">ACTIVE REALM DEPLOYMENT</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

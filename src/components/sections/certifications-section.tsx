"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Sparkles, CheckCircle2, Palette, Bot, Layout, Code2, ExternalLink, ShieldCheck, X, Terminal, ArrowRight, Calendar } from "lucide-react";

const certifications = [
  {
    id: "cpp",
    title: "C++ Programming Certification",
    issuer: "Algorithmic Foundation & Object-Oriented Design",
    date: "Issued 2024",
    icon: Code2,
    badge: "CORE ENGINEERING",
    description: "Rigorous certification covering advanced C++ syntax, memory management, pointers, object-oriented paradigms, and data structure implementations.",
    credentialId: "CERT-CPP-2024-SM",
  },
  {
    id: "prompt",
    title: "Prompt Engineering & AI Mastery",
    issuer: "Advanced AI Optimization & LLM Tuning",
    date: "Issued 2024",
    icon: Bot,
    badge: "AI SPECIALIST",
    description: "Mastery of structured system prompting, context chaining, few-shot reasoning, and generative behavior optimization for LLM-powered applications.",
    credentialId: "CERT-AI-PROMPT-902",
  },
  {
    id: "canva",
    title: "Canva Designing & Visual Branding",
    issuer: "Certified Creative Mastery Suite",
    date: "Issued 2023",
    icon: Palette,
    badge: "CREATIVE DESIGN",
    description: "Verified expertise in commercial brand identity creation, typography systems, music artwork composition, and social media layout architecture.",
    credentialId: "CERT-DESIGN-CV-441",
  },
  {
    id: "figma",
    title: "Figma UI/UX Interactive Prototyping",
    issuer: "Interactive Design Systems Pro",
    date: "Issued 2024",
    icon: Layout,
    badge: "UI/UX ARCHITECT",
    description: "Comprehensive verification in wireframing, high-fidelity interactive prototyping, design token libraries, and responsive auto-layout systems.",
    credentialId: "CERT-FIGMA-UI-882",
  },
];

export function CertificationsSection() {
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);

  return (
    <section id="certifications" className="relative w-full py-28 px-6 overflow-hidden bg-[#030712] border-b border-white/15">
      {/* Ambient Cyber Glow */}
      <div className="absolute top-1/2 right-10 h-96 w-96 rounded-full bg-[#007279]/20 blur-[180px] pointer-events-none" />

      {/* Grid Crosshair Markers */}
      <div className="absolute top-6 left-6 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute top-6 right-6 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-6 left-6 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-6 right-6 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>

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
            <span>— CERTIFICATES —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-black tracking-wider text-white sm:text-5xl uppercase"
          >
            CERTIFICATES FOR SKILLS BUILDING <span className="text-[#FFAA40] drop-shadow-[0_0_20px_rgba(255,170,64,0.4)]"></span>
          </motion.h2>

          <p className="mt-4 max-w-2xl text-xs sm:text-sm text-slate-400 font-mono">
          </p>
        </div>

        {/* 4-Card Credential Matrix Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, idx) => {
            const IconComponent = cert.icon;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedCert(cert)}
                className="group relative flex flex-col justify-between bg-[#060B14]/90 backdrop-blur-2xl p-6 border border-white/15 transition-all duration-500 hover:border-[#FFAA40] hover:bg-[#0A1120] shadow-2xl cursor-pointer min-h-[320px]"
              >
                {/* Cyber Corner Accents */}
                <div className="absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                <div className="absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                <div className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                <div className="absolute bottom-0 right-0 h-2.5 w-2.5 border-b-2 border-r-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />

                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="flex h-12 w-12 items-center justify-center bg-[#FFAA40]/10 border border-[#FFAA40]/40 text-[#FFAA40] group-hover:scale-110 transition-transform">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold tracking-widest text-[#00A3AC] bg-[#007279]/20 px-2.5 py-1 border border-[#007279]/40 uppercase">
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="font-cinzel text-lg font-bold text-white group-hover:text-[#FFAA40] transition-colors leading-snug uppercase">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono font-bold text-[#FFAA40] mt-1 uppercase">
                    {cert.issuer}
                  </p>

                  <p className="mt-4 text-xs text-slate-300 leading-relaxed font-mono">
                    {cert.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-white/10 mt-6 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{cert.date}</span>
                  </div>
                  <span className="text-[#FFAA40] group-hover:underline flex items-center gap-1 font-bold">
                    VERIFY <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal HUD for Cert Inspection */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg bg-[#060B14] border-2 border-[#FFAA40] p-8 sm:p-10 shadow-[0_0_60px_rgba(255,170,64,0.3)] text-left"
              >
                {/* Modal Cyber Corner Accents */}
                <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#FFAA40]" />
                <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#FFAA40]" />
                <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#FFAA40]" />
                <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#FFAA40]" />

                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 h-9 w-9 bg-white/5 border border-white/15 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-[#FFAA40] transition-all"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="flex items-start gap-4 border-b border-white/15 pb-6">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center bg-[#FFAA40]/15 border border-[#FFAA40] text-[#FFAA40]">
                    <Award className="h-8 w-8" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold text-[#00A3AC] tracking-widest uppercase mb-1">
                      {selectedCert.badge}
                    </div>
                    <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-white leading-tight uppercase">{selectedCert.title}</h3>
                    <p className="text-xs text-[#FFAA40] font-mono font-bold uppercase mt-0.5">{selectedCert.issuer}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-4 text-xs font-mono text-slate-300">
                  <div className="p-4 bg-black/60 border border-white/10 leading-relaxed">
                    {selectedCert.description}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/40 p-3 border border-white/5">
                      <span className="text-slate-500 block text-[10px] uppercase">ISSUED DATE:</span>
                      <span className="text-white font-bold">{selectedCert.date}</span>
                    </div>
                    <div className="bg-black/40 p-3 border border-white/5">
                      <span className="text-slate-500 block text-[10px] uppercase">CREDENTIAL ID:</span>
                      <span className="text-[#FFAA40] font-bold">{selectedCert.credentialId}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs font-mono text-green-400 bg-green-500/10 p-3.5 border border-green-500/20">
                  <span className="flex items-center gap-2 font-bold uppercase">
                    <CheckCircle2 className="h-4 w-4" />
                    STATUS: ACTIVE & CRYPTOGRAPHICALLY VERIFIED
                  </span>
                  <span className="text-slate-400">// AUTHORIZED</span>
                </div>

                <button
                  onClick={() => setSelectedCert(null)}
                  className="mt-6 w-full bg-[#FFAA40] py-3.5 text-xs font-mono font-bold tracking-widest text-[#007279] shadow-[0_0_20px_rgba(255,170,64,0.4)] transition-all hover:bg-white hover:text-[#030712] uppercase"
                >
                  CLOSE VERIFICATION HUD
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

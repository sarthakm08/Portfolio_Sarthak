"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Sparkles, CheckCircle2, Palette, Bot, Layout, Code2, ExternalLink, ShieldCheck, X } from "lucide-react";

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
    <section className="relative w-full py-28 px-6 overflow-hidden bg-[#05070B]">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-10 h-80 w-80 rounded-full bg-[#D4AF37]/5 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-cinzel font-semibold uppercase tracking-widest text-[#D4AF37]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>— CREDENTIAL CODEX —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-bold tracking-wider text-white sm:text-5xl"
          >
            THE <span className="text-gradient-gold">CODEX</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-sm sm:text-base text-slate-400 font-inter"
          >
            Verified certifications and licenses representing continuous pursuit of technical excellence and creative mastery.
          </motion.p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, idx) => {
            const IconComponent = cert.icon;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelectedCert(cert)}
                className="group relative flex flex-col justify-between rounded-3xl bg-[#0F1218]/80 backdrop-blur-xl p-6 border border-[#D4AF37]/20 transition-all duration-300 hover:border-[#D4AF37]/60 hover:bg-[#151a24] shadow-xl cursor-pointer min-h-[300px]"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-110 transition-transform">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-cinzel font-bold tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/30">
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="font-cinzel text-lg font-bold text-white group-hover:text-[#F3E5AB] transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-400 mt-1 font-inter">
                    {cert.issuer}
                  </p>

                  <p className="mt-4 text-xs text-slate-300 leading-relaxed font-inter">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-cinzel tracking-wider text-slate-400 group-hover:text-white transition-colors">
                  <span className="flex items-center gap-1 text-green-400">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>VERIFIED</span>
                  </span>
                  <span className="text-[#D4AF37] group-hover:underline flex items-center gap-1">
                    <span>INSPECT</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal for Cert Inspection */}
        <AnimatePresence>
          {selectedCert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative w-full max-w-md rounded-3xl bg-[#0F1218] border-2 border-[#D4AF37] p-8 shadow-[0_0_50px_rgba(212,175,55,0.3)] text-center"
              >
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37] text-[#D4AF37] mb-4">
                  <Award className="h-8 w-8 animate-pulse" />
                </div>

                <div className="text-xs font-cinzel font-bold text-[#D4AF37] tracking-widest uppercase mb-1">
                  OFFICIAL CREDENTIAL CODEX
                </div>
                <h3 className="font-cinzel text-2xl font-bold text-white">{selectedCert.title}</h3>
                <p className="text-xs text-slate-400 mt-1 font-inter">{selectedCert.issuer}</p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">{selectedCert.date}</p>

                <div className="my-6 p-4 rounded-2xl bg-black/50 border border-white/5 text-left text-xs text-slate-300 font-inter leading-relaxed">
                  {selectedCert.description}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-slate-400 bg-[#D4AF37]/5 p-3 rounded-xl border border-[#D4AF37]/20">
                  <span>ID: {selectedCert.credentialId}</span>
                  <span className="text-green-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Active
                  </span>
                </div>

                <button
                  onClick={() => setSelectedCert(null)}
                  className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] py-3 text-xs font-cinzel font-bold tracking-widest text-[#05070B] shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-transform hover:scale-102"
                >
                  CLOSE CREDENTIAL VIEW
                </button>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Sparkles, CheckCircle, Palette, Bot, Layout, PenTool } from "lucide-react";

const certifications = [
  {
    title: "Canva Designing",
    issuer: "Certified Creative Mastery",
    icon: Palette,
    gradient: "from-purple-600 to-indigo-600",
    glow: "rgba(139, 92, 246, 0.4)",
    description: "Expertise in digital branding, marketing layouts, and visual social media compositions.",
  },
  {
    title: "Prompt Engineering",
    issuer: "Advanced AI Optimization",
    icon: Bot,
    gradient: "from-blue-600 to-cyan-600",
    glow: "rgba(6, 182, 212, 0.4)",
    description: "Mastery of structured prompting, context chaining, and LLM behavior tuning for AI applications.",
  },
  {
    title: "Figma UI/UX Design",
    issuer: "Interactive Design Systems",
    icon: Layout,
    gradient: "from-pink-600 to-rose-600",
    glow: "rgba(236, 72, 153, 0.4)",
    description: "Proficiency in wireframing, high-fidelity prototyping, components, and responsive auto-layouts.",
  },
  {
    title: "Adobe Creative Tools",
    issuer: "Professional Graphic Suite",
    icon: PenTool,
    gradient: "from-amber-500 to-red-600",
    glow: "rgba(245, 158, 11, 0.4)",
    description: "Comprehensive skills across Adobe Photoshop, Illustrator, Premiere Pro, and After Effects.",
  },
];

export function CertificationsSection() {
  return (
    <section className="relative w-full py-16 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-pink-300 backdrop-blur-md"
          >
            <Award className="h-3.5 w-3.5 text-pink-400" />
            <span>Professional Credentials</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Licenses & <span className="text-gradient-purple-blue">Certifications</span>
          </motion.h2>
        </div>

        {/* Certifications Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, idx) => {
            const IconComponent = cert.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card group relative flex flex-col justify-between rounded-3xl p-6 border border-white/10 transition-all duration-300 hover:border-white/30"
                style={{
                  boxShadow: `0 8px 30px 0 rgba(0,0,0,0.3)`,
                }}
              >
                {/* Subtle Hover Glow Background */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-20 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at center, ${cert.glow} 0%, transparent 70%)`,
                  }}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr ${cert.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                      <IconComponent className="h-7 w-7 text-white" />
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-green-500/10 border border-green-500/20 px-2.5 py-1 text-[11px] font-bold text-green-400">
                      <CheckCircle className="h-3 w-3" />
                      <span>Verified</span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mt-0.5">
                    {cert.issuer}
                  </p>

                  <p className="mt-4 text-xs text-slate-300 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] font-semibold text-slate-400 group-hover:text-white transition-colors">
                  <span>Credential ID: Active</span>
                  <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

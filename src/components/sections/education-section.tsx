"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award, CheckCircle2 } from "lucide-react";

export function EducationSection() {
  return (
    <section className="relative w-full py-20 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300 backdrop-blur-md"
          >
            <GraduationCap className="h-3.5 w-3.5 text-blue-400" />
            <span>Academic Excellence</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Education & <span className="text-gradient-purple-blue">Academic Background</span>
          </motion.h2>
        </div>

        {/* Education Showcase Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 glass-card glass-card-hover relative overflow-hidden rounded-3xl p-8 md:p-12 border border-white/15 bg-gradient-to-r from-purple-950/20 via-[#0F172A]/60 to-blue-950/20 shadow-2xl"
        >
          {/* Decorative Glowing Accent Blob */}
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-purple-600/20 blur-3xl pointer-events-none animate-pulse" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 to-blue-600 shadow-xl shadow-purple-500/30">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-cyan-500/20 border border-cyan-500/30 px-3 py-0.5 text-xs font-bold text-cyan-300 mb-2">
                  Undergraduate Degree
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                  B.Tech Computer Science (AI & ML)
                </h3>
                <p className="mt-1 text-base md:text-lg font-medium text-purple-300 flex items-center gap-2">
                  <span>Acropolis Institute of Technology and Research</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-2 bg-white/5 md:bg-transparent p-4 md:p-0 rounded-2xl border border-white/10 md:border-transparent">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Calendar className="h-4 w-4 text-purple-400" />
                <span>2024 – 2028</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                <span>Indore, Madhya Pradesh, India</span>
              </div>
            </div>
          </div>

          {/* Current Standing & Key Focus Areas */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400 mb-2">
                <Award className="h-4 w-4" />
                <span>Current Status</span>
              </div>
              <p className="font-display text-xl font-bold text-white">2nd Year</p>
              <p className="text-sm font-medium text-slate-300 mt-0.5">4th Semester (Active Standing)</p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
                <CheckCircle2 className="h-4 w-4" />
                <span>Specialization</span>
              </div>
              <p className="font-display text-xl font-bold text-white">AI & Machine Learning</p>
              <p className="text-sm font-medium text-slate-300 mt-0.5">Deep Learning & Intelligent Systems</p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-5 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
                <Award className="h-4 w-4" />
                <span>Graduation Goal</span>
              </div>
              <p className="font-display text-xl font-bold text-white">Class of 2028</p>
              <p className="text-sm font-medium text-slate-300 mt-0.5">Targeting High-Impact AI Research</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Code, Palette, Rocket, Target, Music, Award, Laptop } from "lucide-react";

const interests = [
  { icon: Music, label: "Music & Acoustic Composition", color: "from-purple-500 to-indigo-500" },
  { icon: Palette, label: "Digital Art & Album Designing", color: "from-pink-500 to-rose-500" },
  { icon: Code, label: "Full-Stack Web Technologies", color: "from-blue-500 to-cyan-500" },
  { icon: Brain, label: "Artificial Intelligence & LLMs", color: "from-amber-500 to-orange-500" },
];

const timelineEvents = [
  {
    year: "2024 - Present",
    title: "B.Tech in Computer Science (AI & ML)",
    institution: "Acropolis Institute of Technology and Research",
    description:
      "Currently pursuing 2nd Year (4th Semester) with a focus on deep learning algorithms, data structures, and intelligent web systems. Expected graduation in 2028.",
    tag: "Education",
  },
  {
    year: "2024 - 2025",
    title: "Student Developer & Hackathon Enthusiast",
    institution: "Smart India Hackathon (SIH) & Summer of Code",
    description:
      "Developed AI-powered healthcare diagnostics (MediBuddy) and intelligent software engineering tools (COCOMO Cost Estimator). Collaborated in high-paced open-source environments.",
    tag: "Hackathon / Open Source",
  },
  {
    year: "2023 - Present",
    title: "Freelance Graphic Designer & UI/UX Specialist",
    institution: "Independent & Commercial Clients",
    description:
      "Designed high-impact music album covers, brand identities, and commercial logos for local businesses and independent music artists.",
    tag: "Creative Experience",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative w-full py-28 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>Discover My Journey</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            About <span className="text-gradient-purple-blue">Sarthak Malviya</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg"
          >
            Bridging the gap between artificial intelligence engineering and captivating visual aesthetics.
          </motion.p>
        </div>

        {/* Bio Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Main Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card glass-card-hover rounded-3xl p-8 lg:col-span-7 flex flex-col justify-between border border-white/10"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 to-blue-600 shadow-lg shadow-purple-500/30">
                  <Laptop className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">AI & ML Specialist</h3>
                  <p className="text-xs font-medium text-purple-400">Acropolis Institute of Technology and Research</p>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
                <p>
                  I am a second-year undergraduate Computer Science Engineering student specializing in{" "}
                  <strong className="text-white font-semibold">Artificial Intelligence & Machine Learning</strong>, currently in my 4th Semester and expected to graduate in <strong className="text-purple-400">2028</strong>.
                </p>
                <p>
                  My multidisciplinary background allows me to merge technical algorithmic precision with artistic creativity. Whether I am fine-tuning LLM prompts, integrating the Gemini API, or designing an interactive glassmorphic interface, I strive for perfection in every pixel and line of code.
                </p>
                <p>
                  I thrive on solving complex problems at the intersection of <strong className="text-cyan-400">Web Development</strong>, <strong className="text-pink-400">UI/UX Design</strong>, and <strong className="text-blue-400">Creative Technologies</strong>.
                </p>
              </div>
            </div>

            {/* Quick Highlight badges */}
            <div className="mt-8 flex flex-wrap gap-2 pt-6 border-t border-white/10">
              {["Graphic Design", "Web Development", "UI/UX Design", "Artificial Intelligence", "Creative Tech"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/5 border border-white/10 px-3.5 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-purple-500 hover:text-white"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Career Vision Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card glass-card-hover rounded-3xl p-8 lg:col-span-5 flex flex-col justify-between bg-gradient-to-b from-purple-950/20 to-transparent border border-purple-500/20"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 shadow-lg shadow-pink-500/30">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">Career Vision</h3>
                  <p className="text-xs font-medium text-pink-400">Future-Oriented Ambition</p>
                </div>
              </div>

              <blockquote className="mt-6 border-l-2 border-purple-500 pl-4 italic text-slate-300 text-sm sm:text-base leading-relaxed">
                &ldquo;To build innovative AI technologies and establish a successful manufacturing business while creating impactful digital products that empower businesses and elevate human creativity.&rdquo;
              </blockquote>

              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                By combining scalable software architectures with strategic entrepreneurial vision, I aim to lead ventures that transform industries and set new design standards.
              </p>
            </div>

            {/* Interests Grid */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Core Interests & Hobbies
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {interests.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 rounded-xl bg-white/5 border border-white/5 p-2.5 transition-all hover:bg-white/10"
                    >
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr ${item.color}`}>
                        <IconComponent className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-xs font-medium text-slate-300 line-clamp-1">{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Journey Timeline */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center mb-12"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-purple-400">
              Milestones & Growth
            </span>
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl mt-1">
              My Animated Journey
            </h3>
          </motion.div>

          <div className="relative border-l border-white/15 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
            {timelineEvents.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Timeline Node Ring */}
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#050816] border-2 border-purple-500 shadow-[0_0_12px_rgba(139,92,246,0.8)] transition-transform duration-300 group-hover:scale-125">
                  <div className="h-2 w-2 rounded-full bg-cyan-400" />
                </div>

                <div className="glass-card glass-card-hover rounded-2xl p-6 border border-white/10 transition-all duration-300 group-hover:border-purple-500/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-purple-500/20 border border-purple-500/30 px-3 py-1 text-xs font-bold text-purple-300">
                      {event.year}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {event.tag}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                    {event.title}
                  </h4>
                  <p className="text-xs font-medium text-cyan-400">{event.institution}</p>
                  
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

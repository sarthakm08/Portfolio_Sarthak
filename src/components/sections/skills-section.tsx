"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Layout, Palette, Brain, Database, Sparkles, CheckCircle2 } from "lucide-react";

const skillCategories = [
  {
    id: "all",
    label: "All Skills",
    icon: Sparkles,
    color: "from-purple-500 to-blue-500",
  },
  {
    id: "programming",
    label: "Programming",
    icon: Code,
    color: "from-blue-600 to-cyan-500",
    skills: [
      { name: "Python", level: "Advanced", progress: 90 },
      { name: "C++", level: "Proficient", progress: 85 },
      { name: "JavaScript", level: "Advanced", progress: 92 },
      { name: "Data Structures & Algorithms", level: "Proficient", progress: 85 },
    ],
  },
  {
    id: "web",
    label: "Web Development",
    icon: Layout,
    color: "from-cyan-500 to-teal-500",
    skills: [
      { name: "React.js", level: "Advanced", progress: 95 },
      { name: "Next.js 15", level: "Advanced", progress: 90 },
      { name: "HTML5 & CSS3", level: "Expert", progress: 98 },
      { name: "Responsive Design", level: "Expert", progress: 95 },
      { name: "REST APIs", level: "Advanced", progress: 88 },
      { name: "Tailwind CSS", level: "Expert", progress: 95 },
    ],
  },
  {
    id: "ai",
    label: "AI & Machine Learning",
    icon: Brain,
    color: "from-purple-600 to-pink-500",
    skills: [
      { name: "Gemini API Integration", level: "Advanced", progress: 92 },
      { name: "Google AI Studio", level: "Advanced", progress: 90 },
      { name: "Prompt Engineering", level: "Expert", progress: 95 },
      { name: "AI Chatbot Development", level: "Advanced", progress: 88 },
    ],
  },
  {
    id: "design",
    label: "Graphic & UI/UX Design",
    icon: Palette,
    color: "from-pink-500 to-rose-500",
    skills: [
      { name: "Figma UI/UX", level: "Expert", progress: 95 },
      { name: "Adobe Photoshop", level: "Advanced", progress: 90 },
      { name: "Adobe Illustrator", level: "Advanced", progress: 85 },
      { name: "Canva", level: "Expert", progress: 98 },
      { name: "Adobe Premiere Pro", level: "Proficient", progress: 80 },
      { name: "Adobe After Effects", level: "Proficient", progress: 78 },
    ],
  },
  {
    id: "backend",
    label: "Backend & Tools",
    icon: Database,
    color: "from-amber-500 to-orange-500",
    skills: [
      { name: "Git & GitHub", level: "Advanced", progress: 90 },
      { name: "Firebase", level: "Advanced", progress: 85 },
      { name: "SQL Databases", level: "Proficient", progress: 82 },
      { name: "API Integration", level: "Advanced", progress: 90 },
      { name: "PDF Generation", level: "Advanced", progress: 88 },
    ],
  },
];

export function SkillsSection() {
  const [activeTab, setActiveTab] = useState("all");

  const activeCategory = skillCategories.find((cat) => cat.id === activeTab);
  
  const displayedSkills = activeTab === "all"
    ? skillCategories
        .filter((cat) => cat.id !== "all")
        .flatMap((cat) =>
          (cat.skills || []).map((skill) => ({ ...skill, categoryLabel: cat.label, categoryColor: cat.color }))
        )
    : (activeCategory?.skills || []).map((skill) => ({ ...skill, categoryLabel: activeCategory?.label, categoryColor: activeCategory?.color }));

  return (
    <section id="skills" className="relative w-full py-28 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Technical & Creative Arsenal</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            My Multidisciplinary <span className="text-gradient-purple-blue">Skills</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg"
          >
            From low-level data structures and neural networks to visual branding and high-fidelity UI prototypes.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {skillCategories.map((cat) => {
            const IconComponent = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`interactive relative flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "text-white shadow-lg scale-105"
                    : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSkillTab"
                    className={`absolute inset-0 rounded-full bg-gradient-to-r ${cat.color} -z-10 shadow-[0_0_20px_rgba(139,92,246,0.5)]`}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
                <IconComponent className={`h-4 w-4 ${isActive ? "text-white" : "text-purple-400"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div layout className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence>
            {displayedSkills.map((skill, idx) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: (idx % 8) * 0.05 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-card group relative rounded-2xl p-5 border border-white/10 transition-all duration-300 hover:border-purple-500/50 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
                      {skill.categoryLabel}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="h-3 w-3 text-cyan-400" />
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                    {skill.name}
                  </h3>
                </div>

                {/* Animated Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between text-xs font-medium text-slate-400 mb-1.5">
                    <span>Proficiency</span>
                    <span>{skill.progress}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full bg-gradient-to-r ${skill.categoryColor || "from-purple-500 to-blue-500"} shadow-[0_0_8px_#8b5cf6]`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

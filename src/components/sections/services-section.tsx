"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Layout, 
  Globe, 
  Code2, 
  Palette, 
  Award, 
  Bot, 
  Cpu, 
  Video, 
  Film, 
  Share2, 
  Sparkles, 
  ArrowUpRight 
} from "lucide-react";

const services = [
  {
    title: "UI/UX Design",
    description: "Crafting intuitive, user-centered wireframes and high-fidelity interactive prototypes that convert visitors into loyal customers.",
    icon: Layout,
    gradient: "from-purple-600 to-indigo-600",
    glow: "rgba(139, 92, 246, 0.35)",
  },
  {
    title: "Web Design & Development",
    description: "Building responsive, modern, and high-performing websites tailored to elevate your digital presence and brand identity.",
    icon: Globe,
    gradient: "from-blue-600 to-cyan-600",
    glow: "rgba(59, 130, 246, 0.35)",
  },
  {
    title: "Frontend Development",
    description: "Developing blazing-fast client interfaces with Next.js 15, React, TypeScript, and smooth Framer Motion micro-animations.",
    icon: Code2,
    gradient: "from-cyan-500 to-teal-500",
    glow: "rgba(6, 182, 212, 0.35)",
  },
  {
    title: "Graphic Design",
    description: "Creating visually striking digital artwork, marketing flyers, posters, and creative layouts that capture audience attention.",
    icon: Palette,
    gradient: "from-pink-500 to-rose-600",
    glow: "rgba(236, 72, 153, 0.35)",
  },
  {
    title: "Logo & Brand Identity",
    description: "Designing memorable typography, vector logos, and comprehensive brand style guides that establish authority.",
    icon: Award,
    gradient: "from-amber-500 to-red-600",
    glow: "rgba(245, 158, 11, 0.35)",
  },
  {
    title: "AI Chatbot Development",
    description: "Customizing and deploying intelligent conversational LLM agents powered by Google Gemini and advanced prompt chains.",
    icon: Bot,
    gradient: "from-purple-600 to-pink-600",
    glow: "rgba(192, 132, 252, 0.35)",
  },
  {
    title: "API Integration",
    description: "Seamlessly connecting third-party REST endpoints, databases, payment gateways, and AI models into cohesive web apps.",
    icon: Cpu,
    gradient: "from-blue-600 to-indigo-700",
    glow: "rgba(99, 102, 241, 0.35)",
  },
  {
    title: "Video Editing",
    description: "Editing crisp cinematic sequences, color grading, audio synchronization, and narrative pacing for promotional content.",
    icon: Video,
    gradient: "from-rose-500 to-orange-500",
    glow: "rgba(244, 63, 94, 0.35)",
  },
  {
    title: "Motion Graphics",
    description: "Animate titles, vector graphics, and kinetic typography in Adobe After Effects to bring static designs to life.",
    icon: Film,
    gradient: "from-violet-600 to-purple-800",
    glow: "rgba(139, 92, 246, 0.35)",
  },
  {
    title: "Social Media Design",
    description: "Designing cohesive Instagram carousels, YouTube thumbnails, and LinkedIn banner kits optimized for high engagement.",
    icon: Share2,
    gradient: "from-teal-500 to-cyan-600",
    glow: "rgba(20, 184, 166, 0.35)",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative w-full py-28 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>What I Offer</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Professional <span className="text-gradient-purple-blue">Services</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg"
          >
            Delivering end-to-end creative and technical solutions that transform ideas into extraordinary digital reality.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.15 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`glass-card group relative flex flex-col justify-between rounded-3xl p-8 border border-white/10 transition-all duration-500 hover:border-white/30 ${
                  idx === 9 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                {/* Background Hover Glow */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-20 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top right, ${service.glow} 0%, transparent 70%)`,
                  }}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr ${service.gradient} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-400 transition-colors group-hover:bg-white/10 group-hover:text-white">
                      <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  <h3 className="mt-8 font-display text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-cyan-300 transition-colors">
                  <span>Custom Solution</span>
                  <span className="underline decoration-purple-500 underline-offset-4">Explore Service →</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

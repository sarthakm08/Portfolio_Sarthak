"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ArrowRight, Sparkles, Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import { Hero3DSphere } from "@/components/3d/hero-3d-sphere";

const passions = [
  "Graphic Design",
  "Web Development",
  "Artificial Intelligence",
  "Creative Technologies",
  "Problem Solving",
];

export function HeroSection() {
  const [currentPassionIndex, setCurrentPassionIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPassionIndex((prev) => (prev + 1) % passions.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 pt-28 pb-16 md:pt-36"
    >
      {/* 3D Rotating Sphere & Particles */}
      <Hero3DSphere />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-12 lg:flex-row lg:gap-8">
        {/* Left Column: Text & CTAs */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300 shadow-[0_0_20px_rgba(139,92,246,0.3)] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400 animate-pulse" />
            <span>Available for Freelance & AI Projects</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl xl:text-7xl"
          >
            Hi, I&apos;m <br className="hidden sm:block" />
            <span className="text-gradient-purple-blue">Sarthak Malviya</span>
          </motion.h1>

          {/* Subheading Roles */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base font-medium text-slate-300 sm:text-lg md:text-xl"
          >
            Computer Science Engineer (AI & ML) <span className="text-purple-400">•</span> Graphic Designer{" "}
            <span className="text-blue-400">•</span> Frontend Developer{" "}
            <span className="text-cyan-400">•</span> UI/UX Designer{" "}
            <span className="text-pink-400">•</span> AI Developer
          </motion.p>

          {/* Typing Animation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex h-10 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-md"
          >
            <span className="text-sm text-slate-400 sm:text-base">I&apos;m passionate about:</span>
            <div className="relative overflow-hidden font-display text-sm font-bold text-cyan-400 sm:text-base">
              <AnimatePresence mode="wait">
                <motion.span
                  key={passions[currentPassionIndex]}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="inline-block"
                >
                  {passions[currentPassionIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Buttons CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href="/resume.pdf"
              download="Sarthak_Malviya_Resume.pdf"
              className="interactive group relative flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.5)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(6,182,212,0.7)]"
            >
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="interactive group flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-lg transition-all duration-300 hover:border-purple-500 hover:bg-white/10"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="interactive flex items-center gap-2 rounded-full border border-transparent px-5 py-3.5 text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex items-center gap-5"
          >
            <span className="text-xs font-semibold tracking-wider uppercase text-slate-500">
              Connect:
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/sarthakm08"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:scale-110 hover:border-purple-500 hover:bg-purple-600 hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.5)]"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sarthak-malviya-6ab2aa321"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:scale-110 hover:border-blue-500 hover:bg-blue-600 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:sarthakmalviya6577@gmail.com"
                className="interactive flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all hover:scale-110 hover:border-cyan-500 hover:bg-cyan-600 hover:text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Animated Glass Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          {/* Outer Glowing Blob Ring */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-purple-600 via-blue-600 to-pink-500 opacity-60 blur-2xl animate-pulse-glow" />

          {/* Animated Rotating Border Ring */}
          <div className="relative h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 rounded-full p-[3px] bg-gradient-to-tr from-purple-500 via-cyan-400 to-pink-500 shadow-2xl">
            {/* Glass Container */}
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0F172A] border-4 border-white/10 backdrop-blur-2xl">
              {/* Portrait Image */}
              <img
                src="/profile.png"
                alt="Sarthak Malviya Portrait"
                className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-110"
              />
              
              {/* Subtle Glass Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating Tech Badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-2 -left-4 sm:bottom-4 sm:-left-8 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-xl shadow-xl"
          >
            <div className="h-3 w-3 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />
            <span className="text-xs font-bold tracking-wide text-white">AI / ML Engineer</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -top-2 -right-4 sm:top-6 sm:-right-8 flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-xl shadow-xl"
          >
            <div className="h-3 w-3 rounded-full bg-purple-400 shadow-[0_0_10px_#c084fc]" />
            <span className="text-xs font-bold tracking-wide text-white">Graphic Designer</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Mouse Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[11px] font-medium tracking-widest uppercase text-slate-400">
          Scroll to Explore
        </span>
        <a
          href="#about"
          className="interactive flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/20 p-1 transition-colors hover:border-purple-400"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-1.5 rounded-full bg-gradient-to-b from-purple-400 to-cyan-400 shadow-[0_0_8px_#a78bfa]"
          />
        </a>
      </motion.div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Mail, FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

const roles = [
  "AI & Machine Learning Engineer",
  "Full Stack Web Developer",
  "Creative UI/UX Designer",
  "Creative Technologist",
  "Problem Solver",
];

export function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-6 pt-32 pb-20 md:pt-40"
    >
      {/* Subtle Background Celestial Glows */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-[#D4AF37]/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 h-80 w-80 rounded-full bg-[#3B82F6]/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-12 lg:flex-row lg:gap-12">
        {/* Left Column: Text & CTAs */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-cinzel tracking-widest font-semibold text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.2)] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
            </span>
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </motion.div>

          {/* Chapter Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-3 font-cinzel text-sm sm:text-base tracking-[0.3em] text-[#D4AF37]/80 uppercase font-semibold"
          >
            — CHAPTER I —
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-cinzel text-4xl font-black tracking-wider text-white sm:text-6xl xl:text-7xl drop-shadow-[0_0_35px_rgba(212,175,55,0.25)]"
          >
            SARTHAK <br className="hidden sm:block" />
            <span className="text-gradient-gold">MALVIYA</span>
          </motion.h1>

          {/* Cycling Roles Typing Effect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex h-12 items-center gap-2 rounded-2xl border border-[#D4AF37]/25 bg-[#0F1218]/80 px-5 py-2.5 backdrop-blur-md shadow-lg"
          >
            <Sparkles className="h-4 w-4 text-[#D4AF37] shrink-0 animate-pulse" />
            <div className="relative overflow-hidden font-cinzel text-sm sm:text-base md:text-lg font-bold tracking-wider text-[#F3E5AB]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[currentRoleIndex]}
                  initial={{ y: 25, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -25, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="inline-block"
                >
                  {roles[currentRoleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-300 font-inter"
          >
            Crafting intelligent solutions through AI — exploring the intersection of{" "}
            <span className="text-[#D4AF37] font-semibold">Machine Learning</span>,{" "}
            <span className="text-white font-semibold">Next.js</span>, and{" "}
            <span className="text-[#F3E5AB] font-semibold">Creative UI/UX Design</span> to build tomorrow&apos;s technology today.
          </motion.p>

          {/* Buttons CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a
              href="#skills"
              className="interactive group relative flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#C5A059] to-[#D4AF37] px-7 py-3.5 text-xs sm:text-sm font-cinzel tracking-widest font-bold text-[#05070B] shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(212,175,55,0.7)]"
            >
              <span>VIEW SKILLS</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="interactive group flex items-center gap-2 rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/5 px-7 py-3.5 text-xs sm:text-sm font-cinzel tracking-widest font-semibold text-[#D4AF37] backdrop-blur-lg transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              <Mail className="h-4 w-4" />
              <span>CONTACT ME</span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="interactive flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-xs sm:text-sm font-cinzel tracking-wider font-medium text-slate-300 transition-colors hover:text-white hover:border-white/40"
            >
              <FileText className="h-4 w-4" />
              <span>RESUME</span>
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex items-center gap-5"
          >
            <span className="text-xs font-cinzel font-semibold tracking-widest uppercase text-slate-400">
              CONNECT WITH ME:
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/sarthakm08"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0F1218] text-[#D4AF37] transition-all hover:scale-110 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 hover:text-white hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sarthak-malviya-6ab2aa321"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0F1218] text-[#D4AF37] transition-all hover:scale-110 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 hover:text-white hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href="mailto:sarthakmalviya6577@gmail.com"
                className="interactive flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#0F1218] text-[#D4AF37] transition-all hover:scale-110 hover:border-[#D4AF37] hover:bg-[#D4AF37]/20 hover:text-white hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Celestial Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          {/* Outer Gold Ring Glow */}
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#D4AF37] via-[#997A15] to-[#D4AF37] opacity-25 blur-3xl animate-pulse-glow" />

          {/* Animated Gold Ring */}
          <div className="relative h-72 w-72 sm:h-80 sm:w-80 md:h-96 md:w-96 rounded-full p-[2px] bg-gradient-to-tr from-[#D4AF37] via-[#F3E5AB]/40 to-[#997A15] shadow-[0_0_50px_rgba(212,175,55,0.2)]">
            {/* Glass Container */}
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0F1218] border-4 border-[#D4AF37]/20 backdrop-blur-2xl">
              {/* Portrait Image */}
              <img
                src="/profile.jpg"
                alt="Sarthak Malviya Portrait"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
              
              {/* Subtle Gold Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070B]/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating Celestial Chips */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-2 -left-4 sm:bottom-4 sm:-left-8 flex items-center gap-2.5 rounded-xl border border-[#D4AF37]/40 bg-[#0F1218]/90 px-4 py-2.5 backdrop-blur-xl shadow-2xl shadow-black"
          >
            <div className="h-2.5 w-2.5 rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]" />
            <span className="text-xs font-cinzel font-bold tracking-wider text-white">AI / ML Engineer</span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -top-2 -right-4 sm:top-6 sm:-right-8 flex items-center gap-2.5 rounded-xl border border-[#D4AF37]/40 bg-[#0F1218]/90 px-4 py-2.5 backdrop-blur-xl shadow-2xl shadow-black"
          >
            <div className="h-2.5 w-2.5 rounded-full bg-[#F3E5AB] shadow-[0_0_10px_#F3E5AB]" />
            <span className="text-xs font-cinzel font-bold tracking-wider text-white">UI/UX & Web Dev</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

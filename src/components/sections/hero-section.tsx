"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useSpring } from "framer-motion";
import { ArrowRight, Sparkles, Mail, FileText, Terminal, Cpu, Clock, ShieldCheck, Zap } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

const roles = [
  "AI & Machine Learning Engineer",
  "Full Stack Web Developer",
  "Creative UI/UX Designer",
  "Creative Technologist",
  "Problem Solver",
];

interface NavItem {
  label: string;
  id: string;
}

/**
 * 3D Adaptive Navigation Pill
 * Smart navigation with scroll detection and hover expansion
 */
export const PillBase: React.FC = () => {
  const [activeSection, setActiveSection] = useState("about");
  const [expanded, setExpanded] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevSectionRef = useRef("about");

  const navItems: NavItem[] = [
    { label: "Home", id: "about" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Journey", id: "experience" },
    { label: "Certificates", id: "certifications" },
    { label: "Contact", id: "contact" },
  ];

  // Spring animations for smooth motion
  const pillWidth = useSpring(160, { stiffness: 220, damping: 25, mass: 1 });
  const pillShift = useSpring(0, { stiffness: 220, damping: 25, mass: 1 });

  // Handle hover expansion
  useEffect(() => {
    if (hovering) {
      setExpanded(true);
      const maxWidth = typeof window !== "undefined" && window.innerWidth < 640 ? Math.min(window.innerWidth - 24, 380) : 620;
      pillWidth.set(maxWidth);
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    } else {
      hoverTimeoutRef.current = setTimeout(() => {
        setExpanded(false);
        pillWidth.set(160);
      }, 600);
    }

    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [hovering, pillWidth]);

  const handleMouseEnter = () => {
    setHovering(true);
  };

  const handleMouseLeave = () => {
    setHovering(false);
  };

  const handleSectionClick = (sectionId: string) => {
    setIsTransitioning(true);
    prevSectionRef.current = sectionId;
    setActiveSection(sectionId);

    // Collapse the pill after selection
    setHovering(false);

    // Smooth scroll to section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else if (sectionId === "about" || sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Reset transition state after animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, 400);
  };

  const activeItem = navItems.find((item) => item.id === activeSection) || navItems[0];

  return (
    <motion.nav
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative rounded-full select-none cursor-pointer border border-[#FFAA40]/30 backdrop-blur-2xl bg-[#060B14]/80 transition-colors duration-500"
      style={{
        width: pillWidth,
        height: "56px",
        background: `
          linear-gradient(135deg, 
            rgba(10, 17, 32, 0.88) 0%, 
            rgba(6, 11, 20, 0.92) 30%, 
            rgba(3, 7, 18, 0.95) 60%, 
            rgba(6, 11, 20, 0.92) 85%, 
            rgba(10, 17, 32, 0.88) 100%
          )
        `,
        boxShadow: expanded
          ? `
            0 0 35px rgba(255, 170, 64, 0.25),
            0 10px 30px rgba(0, 0, 0, 0.85),
            0 20px 50px rgba(0, 163, 172, 0.15),
            inset 0 1px 1px rgba(255, 255, 255, 0.2),
            inset 0 -2px 6px rgba(0, 163, 172, 0.4),
            inset 2px 2px 8px rgba(255, 170, 64, 0.15),
            inset -2px 2px 8px rgba(0, 163, 172, 0.15),
            inset 0 0 20px rgba(6, 11, 20, 0.9)
          `
          : isTransitioning
            ? `
            0 0 40px rgba(255, 170, 64, 0.4),
            0 8px 25px rgba(0, 0, 0, 0.8),
            inset 0 1px 2px rgba(255, 255, 255, 0.25),
            inset 0 -2px 8px rgba(255, 170, 64, 0.4),
            inset 0 0 25px rgba(0, 163, 172, 0.25)
          `
            : `
            0 0 25px rgba(0, 163, 172, 0.2),
            0 8px 24px rgba(0, 0, 0, 0.75),
            0 16px 32px rgba(0, 0, 0, 0.5),
            inset 0 1px 1px rgba(255, 255, 255, 0.15),
            inset 0 -2px 6px rgba(0, 0, 0, 0.8),
            inset 2px 2px 8px rgba(0, 163, 172, 0.15),
            inset -2px 2px 8px rgba(255, 170, 64, 0.1),
            inset 0 0 15px rgba(6, 11, 20, 0.8)
          `,
        x: pillShift,
        overflow: "hidden",
        transition: "box-shadow 0.3s ease-out",
      }}
    >
      {/* Primary top edge ridge - cyan to orange neon glow */}
      <div
        className="absolute inset-x-0 top-0 rounded-t-full pointer-events-none"
        style={{
          height: "1.5px",
          background:
            "linear-gradient(90deg, rgba(0, 163, 172, 0) 0%, rgba(0, 163, 172, 0.8) 15%, rgba(255, 255, 255, 0.9) 50%, rgba(255, 170, 64, 0.9) 85%, rgba(255, 170, 64, 0) 100%)",
          filter: "blur(0.3px)",
        }}
      />

      {/* Top hemisphere light catch */}
      <div
        className="absolute inset-x-0 top-0 rounded-full pointer-events-none"
        style={{
          height: "55%",
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 170, 64, 0.05) 30%, rgba(0, 163, 172, 0.02) 60%, rgba(0, 0, 0, 0) 100%)",
        }}
      />

      {/* Directional light - top left */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(255, 170, 64, 0.18) 0%, rgba(0, 163, 172, 0.08) 30%, rgba(0, 0, 0, 0) 65%)",
        }}
      />

      {/* Premium gloss reflection - main */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          left: expanded ? "18%" : "15%",
          top: "16%",
          width: expanded ? "140px" : "60px",
          height: "12px",
          background:
            "radial-gradient(ellipse at center, rgba(255, 255, 255, 0.35) 0%, rgba(255, 170, 64, 0.18) 40%, rgba(0, 0, 0, 0) 100%)",
          filter: "blur(4px)",
          transform: "rotate(-12deg)",
          transition: "all 0.3s ease",
        }}
      />

      {/* Secondary gloss accent - only show when expanded */}
      {expanded && (
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            right: "22%",
            top: "20%",
            width: "80px",
            height: "10px",
            background:
              "radial-gradient(ellipse at center, rgba(0, 163, 172, 0.35) 0%, rgba(255, 255, 255, 0.15) 60%, rgba(0, 0, 0, 0) 100%)",
            filter: "blur(3px)",
            transform: "rotate(8deg)",
          }}
        />
      )}

      {/* Left edge illumination - only show when expanded */}
      {expanded && (
        <div
          className="absolute inset-y-0 left-0 rounded-l-full pointer-events-none"
          style={{
            width: "35%",
            background:
              "linear-gradient(90deg, rgba(255, 170, 64, 0.25) 0%, rgba(255, 170, 64, 0.08) 40%, rgba(0, 0, 0, 0) 100%)",
          }}
        />
      )}

      {/* Right edge glow - only show when expanded */}
      {expanded && (
        <div
          className="absolute inset-y-0 right-0 rounded-r-full pointer-events-none"
          style={{
            width: "35%",
            background:
              "linear-gradient(270deg, rgba(0, 163, 172, 0.25) 0%, rgba(0, 163, 172, 0.08) 40%, rgba(0, 0, 0, 0) 100%)",
          }}
        />
      )}

      {/* Bottom curvature - deep shadow */}
      <div
        className="absolute inset-x-0 bottom-0 rounded-b-full pointer-events-none"
        style={{
          height: "50%",
          background:
            "linear-gradient(0deg, rgba(3, 7, 18, 0.85) 0%, rgba(6, 11, 20, 0.50) 30%, rgba(0, 0, 0, 0) 100%)",
        }}
      />

      {/* Bottom edge contact shadow */}
      <div
        className="absolute inset-x-0 bottom-0 rounded-b-full pointer-events-none"
        style={{
          height: "20%",
          background: "linear-gradient(0deg, rgba(0, 163, 172, 0.25) 0%, rgba(0, 0, 0, 0) 100%)",
          filter: "blur(2px)",
        }}
      />

      {/* Inner diffuse glow */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          boxShadow: "inset 0 0 35px rgba(255, 170, 64, 0.08), inset 0 0 15px rgba(0, 163, 172, 0.08)",
          opacity: 0.8,
        }}
      />

      {/* Micro edge definition */}
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          boxShadow: "inset 0 0 0 1px rgba(255, 170, 64, 0.35), inset 0 0 0 2px rgba(0, 163, 172, 0.15)",
        }}
      />

      {/* Navigation items container */}
      <div
        ref={containerRef}
        className="relative z-10 h-full flex items-center justify-center px-6"
      >
        {/* Collapsed state - show only active section with smooth text transitions */}
        {!expanded && (
          <div className="flex items-center relative gap-2.5">
            <div className="h-2 w-2 rounded-full bg-[#FFAA40] animate-pulse shadow-[0_0_8px_#FFAA40]" />
            <AnimatePresence mode="wait">
              {activeItem && (
                <motion.span
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                  transition={{
                    duration: 0.35,
                    ease: [0.4, 0.0, 0.2, 1],
                  }}
                  className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-white"
                  style={{
                    textShadow: "0 0 15px rgba(255, 170, 64, 0.5), 0 2px 4px rgba(0, 0, 0, 0.8)",
                  }}
                >
                  {activeItem.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Expanded state - show all sections with stagger */}
        {expanded && (
          <div className="flex items-center justify-evenly w-full gap-1 sm:gap-2">
            {navItems.map((item, index) => {
              const isActive = item.id === activeSection;

              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.2,
                    ease: "easeOut",
                  }}
                  onClick={() => handleSectionClick(item.id)}
                  className={`relative cursor-pointer transition-all duration-300 font-mono text-xs font-bold tracking-wider uppercase px-3.5 py-2 rounded-full border ${isActive
                    ? "bg-[#FFAA40] text-[#030712] border-[#FFAA40] shadow-[0_0_20px_rgba(255,170,64,0.5)] scale-105 font-extrabold"
                    : "bg-white/5 text-slate-300 border-white/10 hover:border-[#FFAA40]/50 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  {item.label}
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const clockInterval = setInterval(updateClock, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(clockInterval);
    };
  }, []);

  return (
    <section
      id="about"
      className="relative flex min-h-[92vh] w-full flex-col justify-center overflow-hidden px-6 pt-28 pb-16 md:pt-36 border-b border-white/15 bg-[#030712]"
      style={{
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "SF Pro", Poppins, sans-serif',
      }}
    >
      {/* Subtle Background Cyber Glows */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[850px] rounded-full bg-gradient-to-tr from-[#007279]/30 via-[#FFAA40]/15 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-[#FFAA40]/15 blur-[140px] pointer-events-none" />

      {/* Grid Crosshair Markers */}
      <div className="absolute top-24 left-6 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute top-24 right-6 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-8 left-6 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-8 right-6 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Top Command Status Bar & Redesigned 3D Adaptive Toolbar */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col lg:flex-row items-center justify-between gap-6 border-b border-white/15 pb-6 text-xs font-mono"
        >
          {/* Left: System Status Badge */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-start">
            <span className="inline-flex items-center gap-2 border border-[#FFAA40]/50 bg-[#FFAA40]/10 px-3.5 py-1.5 text-[#FFAA40] font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(255,170,64,0.2)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 shadow-[0_0_8px_#22c55e]"></span>
              </span>
              SYSTEM ONLINE
            </span>
            <span className="hidden xl:inline-block text-slate-400 font-semibold uppercase tracking-wider">
            </span>
          </div>

          {/* Center: Redesigned 3D Adaptive Navigation Pill Toolbar */}
          <div className="flex items-center justify-center z-30 py-2 lg:py-0">
            <PillBase />
          </div>

          {/* Right: IST Clock & Remote Ready Status */}
          <div className="flex items-center gap-4 text-slate-300 font-semibold w-full lg:w-auto justify-end">
            <div className="flex items-center gap-1.5 border border-white/15 bg-white/5 px-3.5 py-1.5">
              <Clock className="h-3.5 w-3.5 text-[#00A3AC]" />
              <span>IST : <strong className="text-white font-mono">{currentTime || "00:00:00"}</strong></span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 border border-white/15 bg-white/5 px-3.5 py-1.5 text-[#FFAA40]">
              <Zap className="h-3.5 w-3.5" />
              <span>OPEN TO WORK</span>
            </div>
          </div>
        </motion.div>

        {/* Asymmetric Split Command Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column (Span 7): Sandwiched Typography & Action Dock */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
          >
            {/* Massive Sandwiched Typography Stack */}
            <div className="space-y-2 w-full">
              <div className="text-[8px] sm:text-xs font-mono font-bold tracking-[0.3em] text-[#00A3AC] uppercase">
              </div>
              <h1 className="font-cinzel font-black tracking-tight text-white text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] uppercase select-none drop-shadow-2xl">
                <br />
                <span className="text-[#FFAA40] drop-shadow-[0_0_20px_rgba(255,170,64,0.35)]">Welcome</span>
              </h1>
            </div>

            {/* Cycling Role Pill */}
            <div className="flex items-center gap-3 bg-[#060B14]/90 border border-[#00A3AC]/30 px-5 py-3 shadow-[0_0_30px_rgba(0,163,172,0.2)]">
              <Terminal className="h-5 w-5 text-[#00A3AC] shrink-0 animate-pulse" />
              <div className="relative overflow-hidden font-mono text-xs sm:text-sm md:text-base font-bold tracking-[0.15em] text-white uppercase">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[currentRoleIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="inline-block"
                  >
                    {roles[currentRoleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Bio Paragraph */}
            <p className="text-xs sm:text-sm md:text-base leading-relaxed text-slate-300 font-mono max-w-xl">
              Crafting intelligent algorithmic solutions through AI — exploring the intersection of{" "}
              <span className="text-[#FFAA40] font-bold">Machine Learning</span>,{" "}
              <span className="text-[#00A3AC] font-bold">Next.js 15</span>, and{" "}
              <span className="text-white font-bold">Creative UI/UX Design</span> to build tomorrow&apos;s luxury interfaces today.
            </p>

            {/* Action Command Dock */}
            <div className="pt-4 flex flex-wrap items-center gap-4 w-full">
              <a
                href="#skills"
                className="interactive group relative flex items-center gap-2.5 bg-[#FFAA40] px-7 py-4 text-xs sm:text-sm font-mono tracking-[0.2em] font-bold text-[#030712] shadow-[0_0_25px_rgba(255,170,64,0.4)] transition-all duration-300 hover:bg-white hover:scale-[1.02] uppercase"
              >
                <span>EXPLORE SKILL TREE</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="interactive group flex items-center gap-2.5 border-2 border-[#FFAA40] bg-black/60 px-7 py-4 text-xs sm:text-sm font-mono tracking-[0.2em] font-bold text-[#FFAA40] transition-all duration-300 hover:bg-[#FFAA40] hover:text-[#030712] uppercase"
              >
                <Mail className="h-4 w-4" />
                <span>INITIATE CONTACT</span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex items-center gap-2 border border-white/20 bg-white/5 px-6 py-4 text-xs sm:text-sm font-mono tracking-[0.2em] font-bold text-slate-200 transition-colors hover:border-white hover:bg-white/10 hover:text-white uppercase"
              >
                <FileText className="h-4 w-4" />
                <span>RESUME CV</span>
              </a>
            </div>

            {/* Social Connectivity Matrix */}
            <div className="pt-4 border-t border-white/15 flex items-center gap-4 w-full">
              <span className="text-xs font-mono font-bold tracking-[0.2em] uppercase text-slate-400">
                // CONNECT DIRECTLY:
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/sarthakm08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive flex h-10 w-10 items-center justify-center border border-white/20 bg-[#030712] text-white transition-all hover:border-[#FFAA40] hover:text-[#FFAA40] hover:scale-110 hover:shadow-[0_0_20px_rgba(255,170,64,0.3)]"
                  aria-label="GitHub Profile"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sarthak-malviya-6ab2aa321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="interactive flex h-10 w-10 items-center justify-center border border-white/20 bg-[#030712] text-white transition-all hover:border-[#FFAA40] hover:text-[#FFAA40] hover:scale-110 hover:shadow-[0_0_20px_rgba(255,170,64,0.3)]"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href="mailto:sarthakmalviya6577@gmail.com"
                  className="interactive flex h-10 w-10 items-center justify-center border border-white/20 bg-[#030712] text-white transition-all hover:border-[#FFAA40] hover:text-[#FFAA40] hover:scale-110 hover:shadow-[0_0_20px_rgba(255,170,64,0.3)]"
                  aria-label="Email Direct"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Span 5): Cyber HUD Portrait & System Diagnostics */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            <div className="group relative w-full max-w-sm bg-[#060B14]/90 backdrop-blur-2xl p-6 border border-white/20 hover:border-[#FFAA40] transition-all duration-500 shadow-2xl space-y-6">
              {/* Cyber Corner brackets */}
              <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#FFAA40]" />
              <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#FFAA40]" />
              <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#FFAA40]" />
              <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#FFAA40]" />

              {/* Header Badge */}
              <div className="flex items-center justify-between border-b border-white/15 pb-3 text-xs font-mono">
                <span className="text-[#FFAA40] font-bold uppercase tracking-wider">// AGENT IDENTITY</span>
                <span className="text-slate-400 uppercase">ID: SM-2026-AI</span>
              </div>

              {/* Portrait Image Frame */}
              <div className="relative aspect-square w-full overflow-hidden border border-white/15 bg-black/60 shadow-inner group-hover:border-[#FFAA40]/50 transition-colors">
                <img
                  src="/profile.jpg"
                  alt="Sarthak Malviya Portrait"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60" />

                {/* HUD Scanning Line Effect */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,163,172,0.1)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none opacity-30" />

                {/* Overlaid Cyber Badges */}
                <div className="absolute bottom-3 left-3 bg-[#FFAA40]/15 border border-[#FFAA40]/40 px-3 py-1 text-[10px] font-mono font-bold text-[#FFAA40] uppercase tracking-widest">
                  AI & ML SPECIALIST
                </div>
                <div className="absolute top-3 right-3 bg-[#007279]/20 border border-[#007279]/40 px-3 py-1 text-[10px] font-mono font-bold text-[#00A3AC] uppercase tracking-widest">

                </div>
              </div>



              <div className="flex items-center justify-between bg-black/50 border border-white/10 p-2.5">
                <span className="text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#00A3AC]" />
                  <span>NAME:</span>
                </span>
                <span className="text-white font-bold tracking-wider truncate">Sarthak Malviya</span>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { Code2, Mail, Heart, ArrowUp, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/15 bg-[#030712] px-6 py-12 backdrop-blur-2xl">
      {/* Grid crosshair markers at top corners */}
      <div className="absolute -top-1.5 left-6 sm:left-12 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute -top-1.5 right-6 sm:right-12 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute -top-1.5 left-1/3 text-white/40 font-mono text-xs hidden lg:block pointer-events-none select-none">+</div>
      <div className="absolute -top-1.5 right-1/3 text-white/40 font-mono text-xs hidden lg:block pointer-events-none select-none">+</div>

      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          {/* Brand Logo & Tagline */}


          {/* Center Info (Like reference image bottom bar) */}
          <div className="flex flex-col items-center justify-center text-center font-mono text-xs tracking-[0.2em] uppercase text-slate-300 gap-1 border border-white/10 bg-[#060B14] px-6 py-4">
            <span className="text-[#00A3AC] font-bold">INDIA</span>
            <span className="text-[10px] text-slate-400">BHOPAL / INDORE • MP</span>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center gap-3 md:items-end">
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#FFAA40]">
              CONNECT WITH ME:
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/sarthakm08"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex h-10 w-10 items-center justify-center border border-white/20 bg-[#060B14] text-slate-200 transition-all duration-300 hover:border-[#FFAA40] hover:bg-[#FFAA40] hover:text-[#007279] hover:scale-110"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/sarthak-malviya-6ab2aa321"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex h-10 w-10 items-center justify-center border border-white/20 bg-[#060B14] text-slate-200 transition-all duration-300 hover:border-[#FFAA40] hover:bg-[#FFAA40] hover:text-[#007279] hover:scale-110"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href="mailto:sarthakmalviya6577@gmail.com"
                className="interactive flex h-10 w-10 items-center justify-center border border-white/20 bg-[#060B14] text-slate-200 transition-all duration-300 hover:border-[#FFAA40] hover:bg-[#FFAA40] hover:text-[#007279] hover:scale-110"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-white/10" />

        {/* Copyright & Built With (matching LUNEX STUDIO bottom bar style) */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row font-mono tracking-wider">
          <p>© {new Date().getFullYear()} <span className="text-white font-bold">SARTHAK MALVIYA</span> • ALL RIGHTS RESERVED.</p>

          <p className="flex items-center gap-2 text-[11px] text-slate-300 uppercase">
            <span>BUILT WITH</span>
            <Heart className="h-3.5 w-3.5 fill-[#FFAA40] text-[#FFAA40] animate-pulse" />
            <span>NEXT.JS + REACT + TAILWIND CSS</span>
          </p>

          <button
            onClick={scrollToTop}
            className="interactive group flex items-center gap-2 border border-white/20 bg-white/5 px-4 py-2 text-xs font-mono font-bold text-white transition-colors hover:bg-[#FFAA40] hover:text-[#007279] hover:border-[#FFAA40]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

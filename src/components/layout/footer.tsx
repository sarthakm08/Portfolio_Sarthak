"use client";

import React from "react";
import { Code2, Mail, Heart, ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#050816]/80 px-6 py-12 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          {/* Brand Logo & Tagline */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <a
              href="#home"
              className="interactive flex items-center gap-2 text-2xl font-bold tracking-tight text-white"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <span className="font-display tracking-wider">
                SARTHAK<span className="text-gradient-purple-blue">.AI</span>
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm text-slate-400">
              Multidisciplinary Computer Science Engineer specializing in AI/ML, Web Development, and Premium Graphic Design.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center gap-3 md:items-end">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Connect With Me
            </span>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/sarthakm08"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-300 transition-all duration-300 hover:scale-110 hover:bg-blue-600 hover:border-blue-500 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                aria-label="GitHub"
              >
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/sarthak-malviya-6ab2aa321"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-300 transition-all duration-300 hover:scale-110 hover:bg-blue-600 hover:border-blue-500 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-5 w-5" />
              </a>
              <a
                href="mailto:sarthakmalviya6577@gmail.com"
                className="interactive flex h-10 w-10 items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-300 transition-all duration-300 hover:scale-110 hover:bg-cyan-600 hover:border-cyan-500 hover:text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Copyright & Built With */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Sarthak Malviya. All rights reserved.</p>
          
          <p className="flex items-center gap-1.5 font-medium text-slate-300">
            <span>Built with</span>
            <Heart className="h-3.5 w-3.5 fill-cyan-400 text-cyan-400 animate-pulse" />
            <span>using Next.js + React + Tailwind CSS</span>
          </p>

          <button
            onClick={scrollToTop}
            className="interactive group flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

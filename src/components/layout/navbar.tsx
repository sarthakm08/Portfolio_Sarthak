"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText, Sparkles } from "lucide-react";

const navItems = [
  { name: "ABOUT", href: "#about" },
  { name: "SKILLS", href: "#skills" },
  { name: "REALMS", href: "#projects" },
  { name: "CHRONICLES", href: "#experience" },
  { name: "CODEX", href: "#certifications" },
  { name: "CONTACT", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#030712]/85 backdrop-blur-2xl border-b border-white/15">
      {/* Subtle top/bottom grid crosshair markers */}
      <div className="absolute -bottom-1.5 left-6 sm:left-12 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute -bottom-1.5 right-6 sm:right-12 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute -bottom-1.5 left-1/3 text-white/40 font-mono text-xs hidden lg:block pointer-events-none select-none">+</div>
      <div className="absolute -bottom-1.5 right-1/3 text-white/40 font-mono text-xs hidden lg:block pointer-events-none select-none">+</div>

      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        {/* Left: Brand Logo */}
        <a
          href="#about"
          className="interactive flex items-center gap-2.5 text-lg font-bold tracking-widest text-white group"
        >
          <div className="flex h-8 w-8 items-center justify-center bg-[#FFAA40]/10 border border-[#FFAA40]/40 group-hover:bg-[#FFAA40]/20 transition-all">
            <Sparkles className="h-4 w-4 text-[#FFAA40]" />
          </div>
          <span className="font-cinzel tracking-[0.2em] font-extrabold text-white group-hover:text-[#FFAA40] transition-colors uppercase text-sm sm:text-base">
            SARTHAK MALVIYA
          </span>
        </a>

        {/* Middle-Left: Info Email & Phone (like INFO@LUNEX.AGENCY in reference) */}
        <div className="hidden xl:flex flex-col text-[11px] font-mono tracking-widest text-slate-300">
          <a href="mailto:sarthakmalviya6577@gmail.com" className="hover:text-[#FFAA40] transition-colors font-semibold uppercase">
            SARTHAKMALVIYA6577@GMAIL.COM
          </a>
          <a href="tel:+919399127560" className="text-slate-400 hover:text-white transition-colors">
            +91 9399127560
          </a>
        </div>

        {/* Far Right Actions: Resume & Let's Talk */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive flex items-center gap-1.5 border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-mono tracking-widest text-slate-200 transition-all duration-300 hover:bg-white/10 hover:border-white hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>RESUME</span>
          </a>
          <a
            href="#contact"
            className="interactive flex items-center justify-center border border-white/20 bg-white/10 px-5 py-2 text-xs font-mono tracking-[0.2em] font-bold text-white transition-all duration-300 hover:bg-[#FFAA40] hover:text-[#007279] hover:border-[#FFAA40] hover:shadow-[0_0_25px_rgba(255,170,64,0.4)]"
          >
            <span>LET&apos;S TALK</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="interactive flex h-10 w-10 items-center justify-center border border-white/20 bg-[#060B14] text-[#FFAA40] transition-colors hover:bg-white/10 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 z-40 bg-[#030712]/95 backdrop-blur-2xl p-6 shadow-2xl md:hidden border-b border-white/15"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 text-sm font-mono tracking-widest uppercase transition-all border-l-2 ${
                      isActive
                        ? "bg-[#FFAA40]/10 text-[#FFAA40] border-[#FFAA40] font-bold"
                        : "text-slate-300 hover:bg-white/5 hover:text-white border-transparent"
                    }`}
                  >
                    <span>{item.name} ,</span>
                    {isActive && <div className="h-2 w-2 bg-[#FFAA40] shadow-[0_0_8px_#FFAA40]" />}
                  </a>
                );
              })}
              <div className="mt-4 border-t border-white/15 pt-4 flex flex-col gap-3">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 border border-white/20 bg-white/5 py-3 text-xs font-mono tracking-widest text-white hover:bg-white/10"
                >
                  <FileText className="h-4 w-4" />
                  <span>RESUME</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 border border-[#FFAA40] bg-[#FFAA40] py-3 text-xs font-mono tracking-widest font-bold text-[#007279] shadow-[0_0_20px_rgba(255,170,64,0.4)]"
                >
                  <span>LET&apos;S TALK</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


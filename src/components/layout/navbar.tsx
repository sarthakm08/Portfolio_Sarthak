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
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl px-6 py-3.5 transition-all duration-300 ${
          scrolled
            ? "bg-[#0A0D14]/90 backdrop-blur-xl border border-[#D4AF37]/30 shadow-[0_4px_30px_rgba(0,0,0,0.8)]"
            : "bg-[#0A0D14]/50 backdrop-blur-md border border-[#D4AF37]/15"
        }`}
      >
        {/* Logo */}
        <a
          href="#about"
          className="interactive flex items-center gap-2.5 text-lg font-bold tracking-widest text-white group"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.3)] group-hover:scale-105 transition-transform">
            <Sparkles className="h-4 w-4 text-[#D4AF37]" />
          </div>
          <span className="font-cinzel tracking-[0.15em] text-[#D4AF37] group-hover:text-[#F3E5AB] transition-colors">
            SARTHAK MALVIYA
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.name}
                href={item.href}
                className="interactive relative px-4 py-2 text-[11px] tracking-[0.14em] font-cinzel font-medium transition-colors duration-200"
              >
                <span
                  className={`relative z-10 transition-colors ${
                    isActive ? "text-[#D4AF37] font-bold" : "text-slate-400 hover:text-[#F3E5AB]"
                  }`}
                >
                  {item.name}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 shadow-[0_0_12px_rgba(212,175,55,0.25)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Actions: Resume & Hire Me */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="interactive flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/5 px-3.5 py-1.5 text-xs font-cinzel tracking-wider text-[#D4AF37] transition-all duration-300 hover:bg-[#D4AF37]/15 hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>RESUME</span>
          </a>
          <a
            href="#contact"
            className="interactive flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C5A059] px-4 py-1.5 text-xs font-cinzel tracking-widest font-bold text-[#05070B] shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all duration-300 hover:scale-105 hover:from-[#F3E5AB] hover:to-[#D4AF37]"
          >
            <span>HIRE ME</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="interactive flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F1218] border border-[#D4AF37]/30 text-[#D4AF37] transition-colors hover:bg-[#D4AF37]/10 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-4 right-4 z-40 rounded-2xl bg-[#0F1218]/95 backdrop-blur-2xl p-6 shadow-2xl md:hidden border border-[#D4AF37]/30"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-cinzel tracking-widest font-medium transition-all ${
                      isActive
                        ? "bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/40 font-bold"
                        : "text-slate-300 hover:bg-white/5 hover:text-[#D4AF37]"
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && <div className="h-2 w-2 rounded-full bg-[#D4AF37] shadow-[0_0_8px_#D4AF37]" />}
                  </a>
                );
              })}
              <div className="mt-4 border-t border-[#D4AF37]/20 pt-4 flex flex-col gap-2.5">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF37]/40 bg-[#D4AF37]/5 py-2.5 text-xs font-cinzel tracking-wider text-[#D4AF37]"
                >
                  <FileText className="h-4 w-4" />
                  <span>RESUME</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] py-3 text-xs font-cinzel tracking-widest font-bold text-[#05070B] shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                >
                  <span>HIRE ME</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}


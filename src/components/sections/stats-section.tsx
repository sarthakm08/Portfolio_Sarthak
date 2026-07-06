"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, Infinity as InfinityIcon, Code2, Award, GraduationCap, Zap, Activity } from "lucide-react";

const celestialStats = [
  {
    valueDisplay: "∞",
    isCounter: false,
    label: "CURIOSITY & PASSION",
    sublabel: "Never stops learning, experimenting & building intelligent algorithms",
    icon: InfinityIcon,
    span: "col-span-1 md:col-span-1 lg:col-span-2",
    tag: "DRIVING FORCE",
  },
  {
    target: 3,
    suffix: "+",
    isCounter: true,
    label: "FEATURED MASTERPIECES",
    sublabel: "COCOMO Estimator & MediBuddy AI Healthcare",
    icon: Code2,
    span: "col-span-1 md:col-span-1 lg:col-span-2",
    tag: "LIVE REALMS",
  },
  {
    target: 4,
    suffix: "+",
    isCounter: true,
    label: "VERIFIED CERTIFICATES",
    sublabel: "C++ Programming, AI Mastery, Canva Pro & Figma UI/UX",
    icon: Award,
    span: "col-span-1 md:col-span-1 lg:col-span-2",
    tag: "OFFICIAL CREDENTIALS",
  },
  {
    valueDisplay: "6.5",
    suffix: "",
    isCounter: false,
    label: "ACADEMIC CGPA",
    sublabel: "B.Tech CSE (AI & Machine Learning) at Acropolis (AITR) 2024–2028",
    icon: GraduationCap,
    span: "col-span-1 md:col-span-1 lg:col-span-2",
    tag: "ACADEMIC STATUS",
  },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const incrementTime = 30;
    const steps = duration / incrementTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-cinzel text-5xl sm:text-6xl lg:text-7xl font-black text-[#FFAA40] drop-shadow-[0_0_25px_rgba(255,170,64,0.4)]">
      {count}
      {suffix && <span className="text-3xl text-[#FFAA40]/80 ml-1 font-semibold">{suffix}</span>}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative w-full py-20 px-6 overflow-hidden bg-[#030712]">
      {/* Ambient Cyber Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-full max-w-5xl bg-[#007279]/15 blur-[160px] pointer-events-none" />

      {/* Crosshair markers */}
      <div className="absolute top-6 left-6 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute top-6 right-6 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-6 left-6 sm:left-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>
      <div className="absolute bottom-6 right-6 sm:right-16 text-white/40 font-mono text-xs pointer-events-none select-none">+</div>

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 border border-[#FFAA40]/50 bg-[#FFAA40]/10 px-4 py-1.5 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#FFAA40]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FFAA40]" />
            <span>— PERFORMANCE —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-black tracking-wider text-white sm:text-5xl uppercase"
          >
            THE <span className="text-[#FFAA40] drop-shadow-[0_0_20px_rgba(255,170,64,0.4)]">NUMBERS</span>
          </motion.h2>

          <p className="mt-4 max-w-2xl text-xs sm:text-sm text-slate-400 font-mono">
          </p>
        </div>

        {/* Bento Grid HUD */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
          {celestialStats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`group relative bg-[#060B14]/90 backdrop-blur-2xl p-6 sm:p-8 border border-white/15 transition-all duration-500 hover:border-[#FFAA40] hover:bg-[#0A1120] flex flex-col justify-between gap-6 ${stat.span}`}
              >
                {/* Cyber Corner Accents */}
                <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
                <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />

                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-[#00A3AC] uppercase bg-[#007279]/20 px-2.5 py-1 border border-[#007279]/40">
                    {stat.tag}
                  </span>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#FFAA40]/10 border border-[#FFAA40]/40 text-[#FFAA40] group-hover:scale-110 transition-all">
                    <IconComponent className="h-5 w-5" />
                  </div>
                </div>

                {/* Metric Display */}
                <div className="my-auto py-2 flex items-center justify-start">
                  {stat.isCounter && stat.target ? (
                    <Counter target={stat.target} suffix={stat.suffix || ""} />
                  ) : (
                    <span className="font-cinzel text-5xl sm:text-6xl lg:text-7xl font-black text-[#FFAA40] drop-shadow-[0_0_25px_rgba(255,170,64,0.4)]">
                      {stat.valueDisplay}
                      {stat.suffix && <span className="text-3xl text-[#FFAA40]/80 ml-1 font-semibold">{stat.suffix}</span>}
                    </span>
                  )}
                </div>

                {/* Label & Sublabel */}
                <div className="space-y-1.5">
                  <h3 className="text-sm sm:text-base font-mono font-bold text-white uppercase tracking-wider">
                    {stat.label}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono leading-relaxed">
                    {stat.sublabel}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

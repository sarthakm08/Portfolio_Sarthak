"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, Infinity as InfinityIcon, Code2, Award, GraduationCap } from "lucide-react";

const celestialStats = [
  {
    valueDisplay: "∞",
    isCounter: false,
    label: "CURIOSITY",
    sublabel: "Never stops learning & building",
    icon: InfinityIcon,
  },
  {
    target: 3,
    suffix: "+",
    isCounter: true,
    label: "PROJECTS BUILT",
    sublabel: "Across AI, ML, Web & Design",
    icon: Code2,
  },
  {
    target: 4,
    suffix: "+",
    isCounter: true,
    label: "CERTIFICATIONS",
    sublabel: "In AI, ML, & C++ Programming",
    icon: Award,
  },
  {
    valueDisplay: "6.5",
    suffix: "",
    isCounter: false,
    label: "ACADEMIC CGPA",
    sublabel: "B.Tech CSE (AI & ML) at AITR",
    icon: GraduationCap,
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
    <span ref={ref} className="font-cinzel text-4xl font-extrabold text-[#D4AF37] sm:text-5xl lg:text-6xl drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
      {count}
      <span className="text-[#F3E5AB]">{suffix}</span>
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative w-full py-20 px-6 overflow-hidden bg-[#05070B] border-y border-[#D4AF37]/20">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-full max-w-4xl bg-[#D4AF37]/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-cinzel font-semibold uppercase tracking-widest text-[#D4AF37]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>— KEY NUMBERS —</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-bold tracking-wider text-white sm:text-4xl lg:text-5xl"
          >
            KEY <span className="text-gradient-gold">NUMBERS</span>
          </motion.h2>
        </div>

        {/* 4 Square Celestial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {celestialStats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl bg-[#0F1218]/80 backdrop-blur-xl p-8 text-center border border-[#D4AF37]/20 flex flex-col items-center justify-between gap-4 transition-all duration-300 hover:border-[#D4AF37]/60 hover:bg-[#151922] hover:shadow-[0_10px_30px_rgba(212,175,55,0.15)] min-h-[220px]"
              >
                {/* Subtle Gold Corner Accent */}
                <div className="absolute top-0 right-0 h-8 w-8 overflow-hidden pointer-events-none">
                  <div className="absolute -top-4 -right-4 h-8 w-8 rotate-45 bg-[#D4AF37]/20 group-hover:bg-[#D4AF37]/50 transition-colors" />
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] group-hover:scale-110 group-hover:bg-[#D4AF37]/20 transition-all">
                  <IconComponent className="h-6 w-6" />
                </div>

                <div className="my-1">
                  {stat.isCounter && stat.target ? (
                    <Counter target={stat.target} suffix={stat.suffix || ""} />
                  ) : (
                    <span className="font-cinzel text-4xl font-extrabold text-[#D4AF37] sm:text-5xl lg:text-6xl drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                      {stat.valueDisplay}
                      {stat.suffix && <span className="text-2xl sm:text-3xl text-[#F3E5AB] ml-1 font-semibold">{stat.suffix}</span>}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-cinzel font-bold text-white uppercase tracking-widest">
                    {stat.label}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 font-inter">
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

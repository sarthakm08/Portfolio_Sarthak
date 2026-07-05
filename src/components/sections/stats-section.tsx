"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Users, Award, Cpu, Clock, Sparkles } from "lucide-react";

const stats = [
  { label: "Projects Completed", value: 15, suffix: "+", icon: Trophy, color: "from-purple-500 to-indigo-500" },
  { label: "Clients Served", value: 10, suffix: "+", icon: Users, color: "from-blue-500 to-cyan-500" },
  { label: "Hackathons Participated", value: 5, suffix: "+", icon: Award, color: "from-pink-500 to-rose-500" },
  { label: "Technologies Learned", value: 20, suffix: "+", icon: Cpu, color: "from-amber-500 to-orange-500" },
  { label: "Years of Learning", value: 3, suffix: "+", icon: Clock, color: "from-cyan-500 to-teal-500" },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000; // 2 seconds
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
    <span ref={ref} className="font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
      {count}
      <span className="text-gradient-purple-blue">{suffix}</span>
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative w-full py-20 px-6 overflow-hidden bg-gradient-to-r from-[#050816] via-[#0F172A] to-[#050816] border-y border-white/10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>Impact & Metrics</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-display text-2xl font-bold text-white sm:text-4xl"
          >
            By The <span className="text-gradient-purple-blue">Numbers</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className={`glass-card rounded-3xl p-6 text-center border border-white/10 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:border-purple-500/40 ${
                  idx === 4 ? "col-span-2 sm:col-span-1" : ""
                }`}
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr ${stat.color} shadow-lg shadow-purple-500/20`}>
                  <IconComponent className="h-6 w-6 text-white" />
                </div>
                <div className="mt-2">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-slate-400 uppercase tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

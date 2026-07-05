"use client";

import React from "react";
import { Sparkles } from "lucide-react";

const toolsRow1 = [
  { name: "Next.js 15", category: "Framework", color: "text-white" },
  { name: "React 19", category: "Frontend", color: "text-cyan-400" },
  { name: "Python", category: "AI / ML", color: "text-amber-400" },
  { name: "C++", category: "Programming", color: "text-blue-400" },
  { name: "JavaScript", category: "Language", color: "text-yellow-400" },
  { name: "TypeScript", category: "Language", color: "text-blue-500" },
  { name: "Tailwind CSS", category: "Styling", color: "text-cyan-300" },
  { name: "Google Gemini", category: "AI LLM", color: "text-purple-400" },
];

const toolsRow2 = [
  { name: "Figma", category: "UI/UX Design", color: "text-pink-400" },
  { name: "Adobe Photoshop", category: "Graphic Design", color: "text-blue-400" },
  { name: "Adobe Illustrator", category: "Vector Art", color: "text-orange-400" },
  { name: "Canva", category: "Visual Layout", color: "text-purple-400" },
  { name: "Premiere Pro", category: "Video Editing", color: "text-violet-400" },
  { name: "After Effects", category: "Motion FX", color: "text-indigo-400" },
  { name: "Git & GitHub", category: "Version Control", color: "text-slate-300" },
  { name: "Firebase & SQL", category: "Backend Dev", color: "text-amber-500" },
];

export function ToolsMarquee() {
  return (
    <section className="relative w-full py-20 overflow-hidden bg-[#050816]">
      <div className="mx-auto max-w-6xl px-6 text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Continuous Mastery
        </span>
        <h3 className="font-display text-2xl font-bold text-white sm:text-3xl mt-1">
          Tools & <span className="text-gradient-purple-blue">Technologies Ecosystem</span>
        </h3>
      </div>

      {/* Row 1: Forward Marquee */}
      <div className="relative flex w-full overflow-hidden py-3 select-none">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#050816] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#050816] to-transparent z-10 pointer-events-none" />

        <div className="flex shrink-0 animate-[marquee_35s_linear_infinite] items-center gap-4 pr-4">
          {[...toolsRow1, ...toolsRow1, ...toolsRow1].map((tool, idx) => (
            <div
              key={idx}
              className="glass-card flex items-center gap-3 rounded-full border border-white/10 px-6 py-3 transition-transform hover:scale-105 hover:border-purple-500/50"
            >
              <Sparkles className="h-4 w-4 text-purple-400" />
              <span className={`font-display text-base font-bold ${tool.color}`}>{tool.name}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white/5 px-2 py-0.5 rounded-md">
                {tool.category}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Reverse Marquee */}
      <div className="relative flex w-full overflow-hidden py-3 mt-2 select-none">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#050816] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#050816] to-transparent z-10 pointer-events-none" />

        <div className="flex shrink-0 animate-[marquee-reverse_40s_linear_infinite] items-center gap-4 pr-4">
          {[...toolsRow2, ...toolsRow2, ...toolsRow2].map((tool, idx) => (
            <div
              key={idx}
              className="glass-card flex items-center gap-3 rounded-full border border-white/10 px-6 py-3 transition-transform hover:scale-105 hover:border-cyan-500/50"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <span className={`font-display text-base font-bold ${tool.color}`}>{tool.name}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white/5 px-2 py-0.5 rounded-md">
                {tool.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

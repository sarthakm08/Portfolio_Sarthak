"use client";

import React from "react";

export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-40">
      {/* Primary Blue Blob */}
      <div className="absolute -top-[20%] -left-[10%] h-[600px] w-[600px] rounded-full bg-blue-600/15 blur-[140px] animate-aurora" />
      
      {/* Secondary Indigo Blob */}
      <div className="absolute top-[30%] -right-[15%] h-[700px] w-[700px] rounded-full bg-indigo-600/15 blur-[160px] animate-aurora" style={{ animationDelay: "-5s" }} />
      
      {/* Accent Cyan Blob */}
      <div className="absolute -bottom-[20%] left-[20%] h-[650px] w-[650px] rounded-full bg-cyan-500/10 blur-[150px] animate-aurora" style={{ animationDelay: "-10s" }} />

      {/* Subtle Slate Blob */}
      <div className="absolute top-[60%] right-[30%] h-[500px] w-[500px] rounded-full bg-slate-500/10 blur-[180px] animate-float-slow" />
      
      {/* Grid pattern overlay for tech aesthetic */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" 
      />
    </div>
  );
}

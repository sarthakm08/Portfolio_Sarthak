"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

export function CinematicHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrameId: number;

    const updateLoop = () => {
      if (video.duration && !video.paused) {
        const current = video.currentTime;
        const duration = video.duration;
        const fadeDuration = 0.5; // 0.5 seconds fade in/out

        if (current < fadeDuration) {
          // Fade in
          setOpacity(current / fadeDuration);
        } else if (duration - current < fadeDuration) {
          // Fade out
          setOpacity((duration - current) / fadeDuration);
        } else {
          setOpacity(1);
        }
      }
      animationFrameId = requestAnimationFrame(updateLoop);
    };

    const handlePlay = () => {
      animationFrameId = requestAnimationFrame(updateLoop);
    };

    const handleEnded = () => {
      setOpacity(0);
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch(() => {});
        }
      }, 100);
    };

    video.addEventListener("play", handlePlay);
    video.addEventListener("ended", handleEnded);

    // Initial play attempt
    video.play().catch(() => {});

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-[#FFFFFF] text-[#000000] selection:bg-[#000000] selection:text-[#FFFFFF] font-inter">
      {/* Background Video Layer (z-0) */}
      <div 
        className="absolute right-0 bottom-0 left-0 z-0 overflow-hidden pointer-events-none"
        style={{ top: "300px" }}
      >
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          muted
          playsInline
          className="w-full h-full object-cover transition-opacity duration-150"
          style={{ opacity: Math.max(0, Math.min(1, opacity)) }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF] via-transparent to-[#FFFFFF]" />
      </div>

      {/* Navigation Bar (z-10) */}
      <header className="relative z-10 w-full">
        <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full">
          {/* Logo */}
          <a href="#home" className="font-instrument text-3xl tracking-tight text-[#000000] font-normal">
            Sarthak<sup>®</sup>
          </a>

          {/* Menu Items */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#home" className="text-[#000000] font-medium transition-colors hover:text-black">
              Home
            </a>
            <a href="#skills" className="text-[#6F6F6F] transition-colors hover:text-[#000000]">
              Studio
            </a>
            <a href="#about" className="text-[#6F6F6F] transition-colors hover:text-[#000000]">
              About
            </a>
            <a href="#projects" className="text-[#6F6F6F] transition-colors hover:text-[#000000]">
              Journal
            </a>
            <a href="#contact" className="text-[#6F6F6F] transition-colors hover:text-[#000000]">
              Reach Us
            </a>
          </div>

          {/* CTA Button */}
          <a
            href="#about"
            className="rounded-full px-6 py-2.5 text-sm bg-[#000000] text-[#FFFFFF] font-medium transition-transform duration-300 hover:scale-[1.03] shadow-md"
          >
            Begin
          </a>
        </nav>
      </header>

      {/* Hero Section Content (z-10) */}
      <div 
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 pb-40"
        style={{ paddingTop: "calc(8rem - 75px)" }}
      >
        <h1
          className="text-5xl sm:text-7xl md:text-8xl max-w-7xl font-normal font-instrument text-[#000000] animate-fade-rise"
          style={{ lineHeight: 0.95, letterSpacing: "-2.46px" }}
        >
          Newbie <span className="italic text-[#6F6F6F]">Master Developer.</span>
        </h1>

        <p className="text-base sm:text-lg max-w-2xl mt-8 leading-relaxed text-[#6F6F6F] animate-fade-rise-delay font-inter">
          Building projects while emphasizing more on productivity than creativity.
        </p>

        <a
          href="#projects"
          className="inline-flex items-center justify-center rounded-full px-14 py-5 text-base mt-12 bg-[#000000] text-[#FFFFFF] font-medium transition-transform duration-300 hover:scale-[1.03] shadow-xl animate-fade-rise-delay-2"
        >
          Begin Journey
        </a>
      </div>

      {/* Smooth Transition Divider into Dark Theme below */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent via-[#050816]/60 to-[#050816] z-20 pointer-events-none" />
    </section>
  );
}

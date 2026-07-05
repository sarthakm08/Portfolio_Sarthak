"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, Sparkles, MessageSquareHeart } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Founder & Creative Director",
    company: "Vanguard Studio",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    review:
      "Sarthak delivered an extraordinary visual brand identity and Spotify album artwork that exceeded our highest expectations. His fusion of artistic intuition and technical design speed is unmatched.",
    rating: 5,
    tag: "Client Review",
  },
  {
    name: "Dr. Rajesh Sharma",
    role: "Hackathon Mentor & Professor",
    company: "AI & ML Department",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    review:
      "During the Smart India Hackathon and software projects, Sarthak demonstrated brilliant algorithmic problem-solving. His work on MediBuddy and LLM integration showcased maturity beyond his years.",
    rating: 5,
    tag: "Academic / SIH Mentor",
  },
  {
    name: "Your Name Here",
    role: "Future Valued Partner",
    company: "Next Big Venture",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    review:
      "Are you looking for an AI developer or graphic designer who will transform your product into an award-winning digital masterpiece? Let's collaborate and build something legendary together!",
    rating: 5,
    tag: "Open For Collaboration",
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative w-full py-28 px-6 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-blue-300 backdrop-blur-md"
          >
            <MessageSquareHeart className="h-3.5 w-3.5 text-cyan-400" />
            <span>Client & Mentor Praise</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl"
          >
            Testimonials & <span className="text-gradient-purple-blue">Endorsements</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-base text-slate-400 sm:text-lg"
          >
            Feedback from commercial clients, hackathon mentors, and future project partners.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testi, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card group relative flex flex-col justify-between rounded-3xl p-8 border border-white/10 transition-all duration-300 hover:border-blue-500/50 shadow-xl"
            >
              <div>
                {/* Top Bar */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] font-semibold text-blue-300">
                    {testi.tag}
                  </span>
                </div>

                <Quote className="h-8 w-8 text-blue-500/40 mb-3" />

                <p className="text-sm sm:text-base text-slate-300 italic leading-relaxed">
                  &ldquo;{testi.review}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-8 flex items-center gap-4 pt-6 border-t border-white/10">
                <img
                  src={testi.avatar}
                  alt={testi.name}
                  className="h-12 w-12 rounded-full object-cover border-2 border-blue-500/40"
                />
                <div>
                  <h4 className="font-display text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                    {testi.name}
                  </h4>
                  <p className="text-xs font-medium text-cyan-400">{testi.role}</p>
                  <p className="text-[11px] text-slate-400">{testi.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

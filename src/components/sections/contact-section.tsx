"use client";

import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Download, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  Loader2, 
  MessageSquare,
  ShieldCheck,
  ArrowUpRight
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

export function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setStatus("loading");
    try {
      await emailjs.send(
        "service_n7bwh5u",
        "template_rsgc9cr",
        {
          from_name: formState.name,
          from_email: formState.email,
          subject: formState.subject || "Portfolio Inquiry",
          message: formState.message,
          to_name: "Sarthak Malviya",
        },
        "9e04ZQ2jbDz248wLF"
      );
      setStatus("success");
      setFormState({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="relative w-full py-28 px-6 overflow-hidden bg-[#05070B] border-t border-[#D4AF37]/20">
      {/* Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-96 w-full max-w-4xl bg-[#D4AF37]/5 blur-[160px] pointer-events-none" />

      <div className="mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-cinzel font-semibold uppercase tracking-widest text-[#D4AF37]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>— DIRECT COMMUNICATOR —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-bold tracking-wider text-white sm:text-5xl"
          >
            INITIATE <span className="text-gradient-gold">TRANSMISSION</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 max-w-2xl text-sm sm:text-base text-slate-400 font-inter"
          >
            Open for high-impact AI & ML engineering collaborations, full-stack software development, and commercial graphic design inquiries.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Coordinates */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="rounded-3xl bg-[#0F1218]/90 backdrop-blur-2xl p-8 border border-[#D4AF37]/25 shadow-2xl space-y-6">
              <div className="border-b border-[#D4AF37]/20 pb-4">
                <h3 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  DIRECT COORDINATES
                </h3>
                <p className="text-xs text-[#D4AF37] font-inter mt-1">AVAILABLE FOR GLOBAL REMOTE & SITE INQUIRIES</p>
              </div>

              {/* Email */}
              <a
                href="mailto:sarthakmalviya6577@gmail.com"
                className="group flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#D4AF37]/50 transition-all duration-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] group-hover:scale-110 transition-transform">
                  <Mail className="h-6 w-6" />
                </div>
                <div className="overflow-hidden">
                  <div className="text-[11px] font-cinzel text-slate-400 font-semibold tracking-wider">PRIMARY EMAIL</div>
                  <div className="text-xs sm:text-sm font-mono font-medium text-white group-hover:text-[#F3E5AB] transition-colors truncate">
                    sarthakmalviya6577@gmail.com
                  </div>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+919399127560"
                className="group flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-white/5 hover:border-[#D4AF37]/50 transition-all duration-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37] group-hover:scale-110 transition-transform">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-[11px] font-cinzel text-slate-400 font-semibold tracking-wider">DIRECT LINE</div>
                  <div className="text-xs sm:text-sm font-mono font-medium text-white group-hover:text-[#F3E5AB] transition-colors">
                    +91 9399127560
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-black/40 border border-white/5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#D4AF37]">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-[11px] font-cinzel text-slate-400 font-semibold tracking-wider">GEOGRAPHIC BASE</div>
                  <div className="text-xs sm:text-sm font-medium text-white">
                    Bhopal / Indore, Madhya Pradesh, India
                  </div>
                </div>
              </div>

              {/* Social Networks & Resume */}
              <div className="pt-4 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/sarthakm08"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
                    aria-label="GitHub Profile"
                  >
                    <GitHubIcon className="h-5 w-5 fill-current" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/sarthak-malviya-6ab2aa321"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedInIcon className="h-5 w-5 fill-current" />
                  </a>
                </div>

                <a
                  href="/resume.pdf"
                  download
                  className="interactive flex items-center gap-2 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 px-5 py-2.5 text-xs font-cinzel font-bold text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#05070B] transition-all"
                >
                  <Download className="h-4 w-4" />
                  <span>DOWNLOAD RESUME</span>
                </a>
              </div>
            </div>

            {/* Verification Note */}
            <div className="p-4 rounded-2xl bg-[#D4AF37]/5 border border-[#D4AF37]/20 flex items-center gap-3 text-xs text-slate-300 font-inter">
              <ShieldCheck className="h-5 w-5 text-[#D4AF37] shrink-0" />
              <span>All transmissions are secured via encryption and responded to within 24 hours.</span>
            </div>
          </motion.div>

          {/* Right Column: Transmission Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#0F1218]/90 backdrop-blur-2xl p-8 sm:p-10 border border-[#D4AF37]/30 shadow-2xl space-y-6"
            >
              <div className="border-b border-[#D4AF37]/20 pb-4 mb-2">
                <h3 className="font-cinzel text-xl font-bold text-white tracking-wider">
                  TRANSMISSION FORM
                </h3>
                <p className="text-xs text-slate-400 font-inter mt-1">Please specify your requirements or collaboration ideas below.</p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-cinzel font-bold tracking-wider text-[#D4AF37] mb-2">
                    YOUR NAME / IDENTIFIER *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="e.g. Alexander Vance"
                    className="w-full rounded-2xl border border-white/10 bg-black/50 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none transition-colors font-inter"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-cinzel font-bold tracking-wider text-[#D4AF37] mb-2">
                    RETURN EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="e.g. alexander@enterprise.com"
                    className="w-full rounded-2xl border border-white/10 bg-black/50 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none transition-colors font-inter"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-cinzel font-bold tracking-wider text-[#D4AF37] mb-2">
                  INQUIRY SUBJECT / REALM
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="e.g. AI Application Architecture / Full Stack Role / UI/UX Design"
                  className="w-full rounded-2xl border border-white/10 bg-black/50 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none transition-colors font-inter"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-cinzel font-bold tracking-wider text-[#D4AF37] mb-2">
                  TRANSMISSION CONTENT *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Detail your project goals, technical constraints, timeline, or interview availability..."
                  className="w-full rounded-2xl border border-white/10 bg-black/50 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none transition-colors resize-none font-inter"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={status === "loading" || status === "success"}
                  className={`interactive group relative flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-xs sm:text-sm font-cinzel font-bold tracking-widest text-[#05070B] shadow-xl transition-all duration-300 ${
                    status === "success"
                      ? "bg-green-500 text-black shadow-green-500/30"
                      : "bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:scale-[1.01] hover:shadow-[0_0_35px_rgba(212,175,55,0.6)]"
                  }`}
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>ENCRYPTING & TRANSMITTING...</span>
                    </>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      <span>TRANSMISSION RECEIVED SUCCESSFUL!</span>
                    </>
                  ) : (
                    <>
                      <span>TRANSMIT MESSAGE NOW</span>
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </button>
              </div>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-xs font-cinzel font-bold text-green-400 bg-green-500/10 border border-green-500/20 py-3 rounded-xl tracking-wider"
                >
                  ✨ TRANSMISSION RECEIVED. SARTHAK WILL RESPOND PROMPTLY.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-xs font-cinzel font-bold text-red-400 bg-red-500/10 border border-red-500/20 py-3 rounded-xl tracking-wider"
                >
                  ⚠️ TRANSMISSION FAILED. PLEASE DIRECTLY EMAIL SARTHAKMALVIYA6577@GMAIL.COM.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer Copyright Bar */}
        <div className="mt-24 pt-8 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-cinzel tracking-wider gap-4">
          <div>
            © 2026 <span className="text-[#D4AF37] font-bold">SARTHAK MALVIYA</span> • ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <span>BUILT WITH NEXT.JS 15 & TAILWIND v4</span>
            <span className="text-[#D4AF37]">CELESTIAL LUXURY EDITION</span>
          </div>
        </div>
      </div>
    </section>
  );
}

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
  Terminal,
  ShieldCheck,
  ShieldAlert,
  Cpu,
  ArrowRight
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

const personalDetails = {
  email: "sarthakmalviya6577@gmail.com",
  phone: "+91 9399127560",
  location: "Indore, Madhya Pradesh, India",
  resume: "/resume.pdf",
  socials: {
    github: "https://github.com/sarthakm08",
    linkedin: "https://www.linkedin.com/in/sarthak-malviya-6ab2aa321",
  },
};

export function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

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
    <section id="contact" className="relative w-full py-28 px-6 overflow-hidden bg-[#030712] border-b border-white/15">
      {/* Cyber Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-96 w-full max-w-4xl bg-[#FFAA40]/15 blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-[#007279]/20 blur-[160px] pointer-events-none" />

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
            <span>— LETS CONNECT —</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 font-cinzel text-3xl font-black tracking-wider text-white sm:text-5xl uppercase"
          >
            LET'S CONNECT THROUGH <span className="text-[#FFAA40] drop-shadow-[0_0_20px_rgba(255,170,64,0.4)]">EMAIL</span>
          </motion.h2>

          <p className="mt-4 max-w-2xl text-xs sm:text-sm text-slate-400 font-mono">
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Coordinates Dock (Span 5) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative bg-[#060B14]/90 backdrop-blur-2xl p-8 border border-white/15 transition-all duration-500 hover:border-[#FFAA40] shadow-2xl space-y-6 lg:col-span-5"
          >
            <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
            <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
            <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />
            <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-white/30 group-hover:border-[#FFAA40] transition-colors" />

            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#00A3AC] mb-1">
                <span>// ESTABLISH DIRECT CONNECTION</span>
              </div>
              <h3 className="font-cinzel text-2xl font-bold text-white uppercase">MISSION CONTROL</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-400 font-mono leading-relaxed">
                Whether initializing a classified collaboration, presenting a high-impact infrastructure contract, or requesting technical architectural consultation — my communication channels are open.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <a
                href={`mailto:${personalDetails.email}`}
                className="group flex items-center gap-4 p-4 bg-black/60 border border-white/10 hover:border-[#FFAA40] transition-all duration-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#FFAA40]/10 border border-[#FFAA40]/40 text-[#FFAA40] group-hover:scale-110 transition-transform">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">// DIRECT EMAIL TRANSMISSION</span>
                  <div className="text-xs sm:text-sm font-mono font-bold text-white group-hover:text-[#FFAA40] transition-colors truncate">
                    {personalDetails.email}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-[#FFAA40] group-hover:translate-x-1 transition-all shrink-0" />
              </a>

              <a
                href={`tel:${personalDetails.phone}`}
                className="group flex items-center gap-4 p-4 bg-black/60 border border-white/10 hover:border-[#FFAA40] transition-all duration-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#FFAA40]/10 border border-[#FFAA40]/40 text-[#FFAA40] group-hover:scale-110 transition-transform">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                    PRIMARY MAIL CHANNEL
                  </span>
                  <span className="font-mono text-sm font-bold text-white group-hover/item:text-[#FFAA40] transition-colors truncate block">
                    sarthakmalviya6577@gmail.com
                  </span>
                </div>
              </a>

              {/* Location Dock */}
              <div className="flex items-center gap-4 p-4 bg-black/60 border border-white/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#FFAA40]/10 border border-[#FFAA40]/40 text-[#FFAA40]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                    OPERATIONAL BASE
                  </span>
                  <span className="font-mono text-sm font-bold text-white block">
                    INDORE, MP • INDIA
                  </span>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="flex items-center gap-4 p-4 bg-black/60 border border-white/10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#FFAA40]/10 border border-[#FFAA40]/40 text-[#FFAA40]">
                  <Terminal className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">
                    TRANSMISSION STATUS
                  </span>
                  <span className="font-mono text-xs font-bold text-[#00A3AC] block uppercase tracking-wider">
                    ONLINE • READY FOR INQUIRIES
                  </span>
                </div>
              </div>
            </div>

            {/* Social Communications Network */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block">
                // EXTERNAL CHANNELS
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/sarthakm08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center bg-white/5 border border-white/15 text-white hover:border-[#FFAA40] hover:text-[#FFAA40] transition-all"
                  aria-label="GitHub"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sarthak-malviya-6ab2aa321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center bg-white/5 border border-white/15 text-white hover:border-[#FFAA40] hover:text-[#FFAA40] transition-all"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
                <a
                  href="mailto:sarthakmalviya6577@gmail.com"
                  className="interactive flex items-center gap-2 bg-[#FFAA40]/10 border border-[#FFAA40] px-5 py-3 text-xs font-mono font-bold tracking-wider text-[#FFAA40] hover:bg-[#FFAA40] hover:text-[#007279] transition-all uppercase shadow-[0_0_15px_rgba(255,170,64,0.2)]"
                >
                  <span>DIRECT DISPATCH</span>
                  <Send className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Encrypted Note */}
            <div className="p-4 bg-[#060B14]/80 border border-white/10 flex items-center gap-3 text-xs text-slate-300 font-mono">
              <ShieldAlert className="h-4 w-4 text-[#00A3AC] shrink-0" />
              <span>ALL TRANSMISSIONS ARE SECURED & LOGGED FOR RAPID ARCHITECTURAL RESPONSE.</span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Command Terminal Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="group relative bg-[#060B14]/95 backdrop-blur-2xl border-2 border-white/20 hover:border-[#FFAA40] transition-all duration-500 shadow-2xl overflow-hidden">
              {/* Cyber Corner brackets */}
              <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-white/40 group-hover:border-[#FFAA40] transition-colors z-20" />
              <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-white/40 group-hover:border-[#FFAA40] transition-colors z-20" />
              <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-white/40 group-hover:border-[#FFAA40] transition-colors z-20" />
              <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-white/40 group-hover:border-[#FFAA40] transition-colors z-20" />

              <div className="bg-gradient-to-r from-black via-[#060B14] to-black p-6 border-b border-white/15 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="text-xs font-mono font-bold tracking-widest text-slate-400 uppercase">
                  // DATA ENCRYPTION FORM v2.0
                </div>
                <div className="flex items-center gap-1.5 text-[#FFAA40]">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider">SECURED</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono font-bold tracking-wider text-[#FFAA40] mb-2 uppercase">
                      //SENDER NAME *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="E.G., COMMANDER SHEPARD / JOHN DOE"
                      className="w-full border border-white/15 bg-black/80 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#FFAA40] focus:outline-none transition-colors font-mono"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono font-bold tracking-wider text-[#FFAA40] mb-2 uppercase">
                      //EMAIL ID *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="SHEPARD@ALLIANCE-NAVY.COM"
                      className="w-full border border-white/15 bg-black/80 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#FFAA40] focus:outline-none transition-colors font-mono"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono font-bold tracking-wider text-[#FFAA40] mb-2 uppercase">
                      //SUBJECT *
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formState.subject}
                      onChange={handleChange}
                      placeholder="ARCHITECTURAL CONSULTATION / PROJECT INQUIRY"
                      className="w-full border border-white/15 bg-black/80 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#FFAA40] focus:outline-none transition-colors font-mono"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono font-bold tracking-wider text-[#FFAA40] mb-2 uppercase">
                      //MESSAGE *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formState.message}
                      onChange={handleChange}
                      placeholder="ENTER FULL SYSTEM SPECIFICATIONS, ARCHITECTURAL REQUIREMENTS, OR GENERAL INQUIRIES HERE..."
                      className="w-full border border-white/15 bg-black/80 px-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:border-[#FFAA40] focus:outline-none transition-colors resize-none font-mono"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "loading" || status === "success"}
                    className={`interactive group relative flex w-full items-center justify-center gap-2.5 py-4 text-xs sm:text-sm font-mono font-bold tracking-widest text-[#007279] shadow-xl transition-all duration-300 uppercase ${status === "success"
                      ? "bg-green-500 text-black shadow-green-500/30"
                      : "bg-[#FFAA40] shadow-[0_0_25px_rgba(255,170,64,0.4)] hover:bg-white hover:text-[#030712] hover:scale-[1.01]"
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
                    className="text-center text-xs font-mono font-bold text-green-400 bg-green-500/10 border border-green-500/20 py-3 tracking-wider uppercase"
                  >
                    ✨ TRANSMISSION RECEIVED. SARTHAK WILL RESPOND PROMPTLY.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-xs font-mono font-bold text-red-400 bg-red-500/10 border border-red-500/20 py-3 tracking-wider uppercase"
                  >
                    ⚠️ TRANSMISSION FAILED. PLEASE DIRECTLY EMAIL SARTHAKMALVIYA6577@GMAIL.COM.
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

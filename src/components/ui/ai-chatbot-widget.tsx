"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles, User, CornerDownLeft, Zap, ShieldCheck, MessageSquare } from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  time: string;
}

const quickQuestions = [
  "What are Sarthak's core skills?",
  "Tell me about MediBuddy & COCOMO",
  "How can I contact or hire Sarthak?",
  "What is his academic CGPA & college?",
];

const getAIResponse = (query: string): string => {
  const q = query.toLowerCase();
  if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("know")) {
    return "Sarthak specializes in AI & ML Engineering (Python, Gemini API, Prompt Engineering), Full Stack Web Development (Next.js 15, React, TypeScript, Tailwind v4), and Creative UI/UX Design (Figma, Adobe Suite, Canva Pro).";
  } else if (q.includes("medibuddy") || q.includes("cocomo") || q.includes("project") || q.includes("build")) {
    return "His featured masterpieces include 'MediBuddy' — an autonomous AI healthcare platform with X-Ray diagnostics using Gemini LLM, and 'COCOMO Cost Estimator' — an algorithmic software effort & cost prediction engine!";
  } else if (q.includes("hire") || q.includes("contact") || q.includes("email") || q.includes("reach") || q.includes("work") || q.includes("phone")) {
    return "You can reach Sarthak directly via email at sarthakmalviya6577@gmail.com or phone at +91 9399127560! He is actively open for high-impact AI/ML engineering, full-stack, and design roles.";
  } else if (q.includes("cgpa") || q.includes("college") || q.includes("study") || q.includes("academic") || q.includes("vit") || q.includes("btech") || q.includes("acropolis")) {
    return "Sarthak is pursuing B.Tech in Computer Science Engineering (AI & Machine Learning) at Acropolis Institute of Technology and Research (2024 to 2028) with an academic CGPA of 6.5.";
  } else {
    return "Thank you for inquiring! Sarthak is a multidisciplinary CSE AI & ML student passionate about engineering intelligent algorithms and luxury digital interfaces. Explore his skill tree or featured realms above to see his live work!";
  }
};

export function AIChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "bot",
      text: "Greetings! I am Sarthak's AI Assistant. How may I guide your exploration of his technical and creative realm today?",
      time: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSend = async (userText: string) => {
    if (!userText.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: userText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const currentHistory = [...messages, newMsg];
    setMessages(currentHistory);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userText,
          history: messages,
        }),
      });

      let botResponseText = "";
      if (res.ok) {
        const data = await res.json();
        botResponseText = data.reply || getAIResponse(userText);
      } else {
        botResponseText = getAIResponse(userText);
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: botResponseText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const fallbackText = getAIResponse(userText);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: fallbackText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#FFAA40] p-3.5 sm:px-5 sm:py-3.5 text-[#007279] shadow-[0_0_30px_rgba(255,170,64,0.5)] border-2 border-[#007279] transition-all duration-300 font-mono font-bold tracking-wider uppercase hover:bg-white hover:text-[#030712]"
        aria-label="Open AI Assistant"
      >
        <div className="relative flex items-center justify-center">
          <MessageSquare className="h-5 w-5 animate-bounce" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
        </div>
        <span className="hidden sm:inline">CYBER ASSISTANT // CHAT</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[90vw] max-w-[400px] sm:w-[400px] h-[540px] max-h-[80vh] bg-[#060B14]/95 backdrop-blur-2xl border-2 border-[#FFAA40] shadow-[0_0_50px_rgba(255,170,64,0.35)] flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#060B14] via-[#0A1120] to-[#060B14] border-b border-[#FFAA40]/40">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center bg-[#FFAA40]/20 border border-[#FFAA40] text-[#FFAA40]">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-cinzel text-sm font-bold text-white tracking-widest uppercase">
                    SARTHAK AI
                  </h3>
                  <p className="text-[10px] text-[#FFAA40] font-mono tracking-widest uppercase">// CYBER ASSISTANT</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:flex items-center gap-1 text-[10px] text-green-400 font-mono bg-green-500/10 px-2 py-0.5 border border-green-500/20 uppercase">
                  <ShieldCheck className="h-3 w-3" /> ONLINE
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-8 w-8 items-center justify-center bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-[#FFAA40]/20">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center border text-xs font-mono font-bold ${
                      msg.sender === "user"
                        ? "bg-[#007279]/20 border-[#007279]/40 text-[#00A3AC]"
                        : "bg-[#FFAA40]/20 border-[#FFAA40]/40 text-[#FFAA40]"
                    }`}
                  >
                    {msg.sender === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </div>

                  <div
                    className={`max-w-[80%] rounded p-3 text-xs font-mono leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#007279] text-white shadow-md border border-[#00A3AC]/40"
                        : "bg-[#0A1120] border border-[#FFAA40]/30 text-slate-200 shadow-md"
                    }`}
                  >
                    {msg.text}
                    <span className={`block text-[9px] mt-1 ${msg.sender === "user" ? "text-cyan-200 text-right" : "text-slate-500"}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center bg-[#FFAA40]/20 border border-[#FFAA40]/40 text-[#FFAA40]">
                    <Bot className="h-4 w-4 animate-spin" />
                  </div>
                  <div className="bg-[#0A1120] border border-[#FFAA40]/30 p-3 text-xs text-[#FFAA40] flex items-center gap-1.5 font-mono uppercase">
                    <span>PROCESSING QUERY</span>
                    <span className="animate-pulse">...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="px-4 pb-2 flex gap-2 overflow-x-auto scrollbar-none">
              {quickQuestions.map((q, index) => (
                <button
                  key={index}
                  onClick={() => handleSend(q)}
                  className="shrink-0 bg-[#FFAA40]/10 border border-[#FFAA40]/30 px-3 py-1 text-[11px] font-mono text-[#FFC278] hover:bg-[#FFAA40]/25 transition-colors"
                >
                  + {q}
                </button>
              ))}
            </div>

            <div className="p-3 border-t border-[#FFAA40]/30 bg-[#060B14]">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend(input);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about my AI/ML stack..."
                  disabled={isTyping}
                  className="flex-1 bg-black/60 border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#FFAA40] focus:outline-none font-mono"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="flex h-9 w-9 items-center justify-center bg-[#FFAA40] text-[#007279] font-bold disabled:opacity-40 transition-transform hover:scale-105 hover:bg-white hover:text-[#030712]"
                  aria-label="Send Message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

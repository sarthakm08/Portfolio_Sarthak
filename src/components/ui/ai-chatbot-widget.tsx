"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles, User, CornerDownLeft, Zap, ShieldCheck } from "lucide-react";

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
      text: "Greetings! I am Sarthak's Celestial AI Assistant. How may I guide your exploration of his technical and creative realm today?",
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
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] p-3.5 sm:px-5 sm:py-3.5 text-[#05070B] shadow-[0_0_30px_rgba(212,175,55,0.5)] border-2 border-[#05070B] transition-all duration-300 font-cinzel font-bold tracking-wider"
        aria-label="Toggle Sarthak AI Assistant"
      >
        <div className="relative">
          <Bot className="h-6 w-6 text-[#05070B]" />
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-green-500 animate-ping" />
          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-green-500" />
        </div>
        <span className="hidden sm:inline text-xs">SARTHAK AI</span>
      </motion.button>

      {/* Chatbot Modal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 w-[90vw] max-w-[400px] sm:w-[400px] h-[540px] max-h-[80vh] rounded-3xl bg-[#0F1218]/95 backdrop-blur-2xl border-2 border-[#D4AF37] shadow-[0_0_50px_rgba(212,175,55,0.35)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#0F1218] via-[#151a26] to-[#0F1218] border-b border-[#D4AF37]/30">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37]">
                  <Bot className="h-5 w-5 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-cinzel text-sm font-bold text-white tracking-wider">SARTHAK AI</h3>
                    <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                  </div>
                  <p className="text-[10px] text-[#D4AF37] font-cinzel tracking-widest">CELESTIAL ASSISTANT</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="hidden sm:flex items-center gap-1 text-[10px] text-green-400 font-mono bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                  <ShieldCheck className="h-3 w-3" /> ONLINE
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-[#D4AF37]/20">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                      msg.sender === "user"
                        ? "bg-blue-600/20 border-blue-500/40 text-blue-400"
                        : "bg-[#D4AF37]/20 border-[#D4AF37]/40 text-[#D4AF37]"
                    }`}
                  >
                    {msg.sender === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>

                  <div className={`max-w-[75%] rounded-2xl p-3 text-xs sm:text-sm leading-relaxed font-inter ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none shadow-md"
                      : "bg-[#151a24] border border-[#D4AF37]/25 text-slate-200 rounded-tl-none shadow-md"
                  }`}>
                    <p>{msg.text}</p>
                    <span className={`block text-[9px] mt-1 ${msg.sender === "user" ? "text-blue-200 text-right" : "text-slate-500"}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37]">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="bg-[#151a24] border border-[#D4AF37]/25 rounded-2xl rounded-tl-none p-3 text-xs text-[#D4AF37] flex items-center gap-1.5 font-cinzel">
                    <Sparkles className="h-3.5 w-3.5 animate-spin" />
                    <span>SYNTHESIZING RESPONSE...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions Pills */}
            <div className="px-3 py-2 border-t border-white/5 bg-black/40 overflow-x-auto flex items-center gap-1.5 scrollbar-none">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="shrink-0 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 px-3 py-1 text-[11px] font-cinzel text-[#F3E5AB] hover:bg-[#D4AF37]/25 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-[#D4AF37]/20 bg-[#0F1218]">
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
                  placeholder="Inquire about Sarthak..."
                  className="flex-1 rounded-xl bg-black/50 border border-white/10 px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#D4AF37] focus:outline-none font-inter"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C5A059] text-[#05070B] font-bold disabled:opacity-40 transition-transform hover:scale-105"
                  aria-label="Send message"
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

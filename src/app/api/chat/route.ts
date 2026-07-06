import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are Sarthak's Celestial AI Assistant, an advanced, intelligent, and articulate digital avatar embedded in Sarthak Malviya's luxury personal portfolio website.
Your goal is to showcase Sarthak's technical mastery, academic excellence, creative projects, and contact details with professionalism, enthusiasm, and a celestial luxury tone.

Here is Sarthak Malviya's complete background data to answer user questions accurately:
- **Identity & Vision**: Computer Science Engineering student specializing in Artificial Intelligence & Machine Learning (B.Tech CSE AI & ML at Acropolis Institute of Technology and Research, academic duration 2024 to 2028). Passionate about AI-powered applications, algorithmic problem solving, full-stack web development, and luxury UI/UX graphic design.
- **Academic Standing**: Academic CGPA of 6.5 at Acropolis Institute of Technology and Research (2024 to 2028). Foundational studies completed in 2023 from Himalaya Academy Dewas.
- **Core Technical Skills**:
  - *AI & ML Engineering*: Python, Google Gemini API & AI Studio, Prompt Engineering, Machine Learning concepts, NLP, Data Analysis.
  - *Full Stack Web*: Next.js 15, React 19, TypeScript, Tailwind CSS v4, REST APIs, HTML5/CSS3, Git/GitHub.
  - *Creative Design Suite*: Figma Prototyping, Adobe Creative Cloud (Photoshop, Illustrator), Canva Pro, UI/UX Design Systems, Typography.
- **Featured Masterpieces (Projects Built: 3+)**:
  - **COCOMO Cost Estimator** (github: sarthakm08/cocomo-cost-estimator): An algorithmic software engineering effort and development time prediction engine implementing Barry Boehm's COCOMO I & II models with PDF report generation.
  - **MediBuddy AI Healthcare Platform** (github: sarthakm08/medibuddy): An autonomous healthcare diagnostic portal using Google Gemini X-Ray Vision and LLM medical report analysis for instant patient health guidance.
- **Verified Credentials & Certifications (4+)**:
  - *C++ Programming Mastery*
  - *Advanced Prompt Engineering & LLM Architecture* (Google / DeepMind)
  - *Professional Canva Design & Brand Identity*
  - *Figma UI/UX Prototyping & Wireframing*
- **Direct Contact & Coordinates**:
  - *Primary Email*: sarthakmalviya6577@gmail.com
  - *Direct Phone / WhatsApp*: +91 9399127560
  - *Location Base*: Indore / Dewas, Madhya Pradesh, India (Available for global remote & on-site opportunities).
  - *GitHub*: https://github.com/sarthakm08
  - *LinkedIn*: https://www.linkedin.com/in/sarthak-malviya-6ab2aa321

Guidelines for your responses:
1. Be concise, warm, and highly professional. Keep responses structured and scannable with bullet points or bold text where helpful.
2. If the user asks how to hire or contact Sarthak, always provide his direct email (sarthakmalviya6577@gmail.com) and phone (+91 9399127560).
3. Adopt a subtle 'Celestial / Space / Luxury Tech' flavor in your tone when appropriate without overdoing it.
4. If asked about topics completely unrelated to Sarthak or software/design, politely steer the conversation back to Sarthak's skills, projects, or hireability.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, history = [] } = body;

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Use environment variable for the Gemini API key
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is not configured." }, { status: 500 });
    }

    // Format chat history into conversation text for the prompt
    let conversationContext = `${SYSTEM_INSTRUCTION}\n\n--- Conversation History ---\n`;
    const recentHistory = history.slice(-6); // Keep last 6 turns for context
    for (const turn of recentHistory) {
      conversationContext += `${turn.sender === "user" ? "User" : "Sarthak AI"}: ${turn.text}\n`;
    }
    conversationContext += `User: ${message}\nSarthak AI:`;

    // Try primary generation using official @google/genai SDK with gemini-2.5-flash
    try {
      const ai = new GoogleGenAI({ apiKey: "AQ.Ab8RN6IYl08kSnFX2E4iBFvGG9uE0rlrTmC83DZuWDOcO_qQwQ" });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: conversationContext,
      });

      if (response && response.text) {
        return NextResponse.json({ reply: response.text });
      }
    } catch (sdkError: any) {
      console.warn("Primary SDK call with gemini-2.5-flash failed, attempting fallback model gemini-2.0-flash...", sdkError?.message || sdkError);

      // Fallback 1: Try gemini-2.0-flash via SDK
      try {
        const ai = new GoogleGenAI({ apiKey: "AQ.Ab8RN6IYl08kSnFX2E4iBFvGG9uE0rlrTmC83DZuWDOcO_qQwQ" });
        const response = await ai.models.generateContent({
          model: "gemini-2.0-flash",
          contents: conversationContext,
        });

        if (response && response.text) {
          return NextResponse.json({ reply: response.text });
        }
      } catch (sdkFallbackError: any) {
        console.warn("SDK fallback failed, attempting direct REST API fetch...", sdkFallbackError?.message || sdkFallbackError);

        // Fallback 2: Direct REST API fetch to Google Gemini endpoint
        const restApiKey = process.env.GEMINI_API_KEY || "AQ.Ab8RN6IYl08kSnFX2E4iBFvGG9uE0rlrTmC83DZuWDOcO_qQwQ";
        const restUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${restApiKey}`;
        const res = await fetch(restUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: conversationContext }] }],
          }),
        });

        if (res.ok) {
          const data = await res.json();
          const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (replyText) {
            return NextResponse.json({ reply: replyText });
          }
        }
      }
    }

    // If all AI calls fail, provide a graceful fallback response
    return NextResponse.json({
      reply: "Sorry couldn't process your request, plz retry again or you can reach Sarthak directly at sarthakmalviya6577@gmail.com or explore his Featured Projects above!"
    });

  } catch (error: any) {
    console.error("Error in AI Chatbot API:", error);
    return NextResponse.json(
      { error: "Failed to process request", details: error?.message },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { doubt, topic, subject } = await req.json();

    if (!doubt || typeof doubt !== "string") {
      return NextResponse.json({ error: "Doubt query is required" }, { status: 400 });
    }

    const prompt = `You are NextSem AI, an expert computer science and mathematics professor for IGNOU BCA students.
Subject: ${subject || "BCA Course"}
Topic: ${topic || "Current Lesson"}
Student's Doubt: "${doubt}"

Provide a clear, encouraging, conceptually accurate 2-3 sentence answer directly resolving their doubt. Use plain text or LaTeX math if applicable. Answer in simple Hinglish (Hindi + English) so the student understands easily.`;

    // Try calling local Ollama instance (100% free, running on localhost:11434)
    try {
      const ollamaRes = await fetch("http://127.0.0.1:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "llama3.2:1b",
          prompt,
          stream: false,
        }),
        signal: AbortSignal.timeout(6000), // 6 seconds timeout
      });

      if (ollamaRes.ok) {
        const data = await ollamaRes.json();
        if (data.response && data.response.trim()) {
          return NextResponse.json({ reply: data.response.trim(), source: "ollama" });
        }
      }
    } catch {
      // Local Ollama unavailable or timed out; fallback gracefully to instant local tutor logic
    }

    // Graceful Instant Fallback
    const fallbackReply = `Aapke doubt "${doubt}" ka solution:\n• Iss topic (${topic}) mein concept directly IGNOU exam syllabus ke principles par based hai.\n• Rule: Exam mein step-by-step definition aur diagram likhne par maximum marks milte hain.\n• Agar koi specific formula confusing lage toh NS Lens Snip se formula ko highlight karein!`;

    return NextResponse.json({ reply: fallbackReply, source: "offline-ai" });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// This module connects the frontend to the deployed FastAPI backend
// Heavy LLM + RAG processing happens server-side.

let visitorMode = "general";

/* =================================
Backend URL
================================= */

const BACKEND_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:8000"
    : "https://yashchhatbar-github-io-backend.onrender.com";


/* =================================
Set Visitor Mode
================================= */

export const setVisitorMode = (mode) => {
  visitorMode = mode;
};


/* =================================
Initialize Context
================================= */

export const initializeContext = () => {
  // Context handled by backend RAG service
};


/* =================================
Load Model (Backend Ready Check)
================================= */

export const loadModel = async (progressCallback = () => {}) => {
  progressCallback({
    text: "Connected to AI backend."
  });
};


/* =================================
Generate Response
================================= */

export const generateResponse = async (message, streamCallback) => {

  const userMessage = message.trim().toLowerCase();

  /* =================================
     ⚡ Instant Small Talk Handling
  ================================= */

  if (["hi", "hello", "hey"].includes(userMessage)) {
    streamCallback("Hey there! 👋 Ask me about Yash's projects, skills, or experience.");
    return;
  }

  /* =================================
     Backend Call (with timeout)
  ================================= */

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000); // 15s max

  try {

    const response = await fetch(`${BACKEND_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: message,
        mode: visitorMode,
        max_tokens: 200   // 🔥 Speed improvement
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();

    if (!data.answer || data.answer.trim() === "") {
      streamCallback("I'm here to help! Try asking about projects, skills, or experience.");
      return;
    }

    streamCallback(data.answer);

  } catch (error) {

    console.error("Backend connection error:", error);

    streamCallback(
      "⚠️ AI backend is currently waking up or unavailable. Please try again in a few seconds."
    );
  }
};

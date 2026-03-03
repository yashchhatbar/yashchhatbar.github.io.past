// This module connects the frontend to the deployed FastAPI backend
// Heavy LLM + RAG processing happens server-side.

let visitorMode = "general";

// 🔥 IMPORTANT: Production Backend URL
const BACKEND_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:8000"
    : "https://yashchhatbar-github-io-backend.onrender.com";

export const setVisitorMode = (mode) => {
  visitorMode = mode;
};

export const initializeContext = () => {
  // Context is handled fully by backend RAG service
};

export const loadModel = async (progressCallback = () => {}) => {
  progressCallback({
    text: "Connected to AI backend successfully."
  });
};

export const generateResponse = async (message, streamCallback) => {
  try {
    const userMessage = message;

    const response = await fetch(`${BACKEND_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: userMessage,
        mode: visitorMode
      })
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();

    // Since backend returns full answer (not streaming),
    // we send it directly to UI
    streamCallback(data.answer);

  } catch (error) {
    console.error("Backend connection error:", error);
    streamCallback("⚠️ AI backend is currently unavailable. Please try again later.");
  }
};

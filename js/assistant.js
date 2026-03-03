/* ================================
Backend URL
================================ */

const BACKEND_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:8000"
    : "https://yashchhatbar-github-io-backend.onrender.com";

/* ================================
Scroll chat automatically
================================ */

const scrollChat = () => {
  const container = document.getElementById("ai-messages");
  if (!container) return;

  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
};

/* ================================
Clean AI Output
================================ */

const cleanAIResponse = (text) => {
  if (!text) return "";

  let cleaned = text
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/`/g, "")
    .replace(/#{1,6}/g, "")
    .replace(/^\d+\.\s*/gm, "")
    .replace(/^\-\s*/gm, "")
    .replace(/^\•\s*/gm, "")
    .replace(/\n{2,}/g, "\n")
    .trim();

  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  cleaned = sentences.slice(0, 2).join(" ");

  return cleaned.replace(/\n/g, "<br>");
};

/* ================================
Inject Assistant UI
================================ */

const injectAssistantUI = () => {
  const wrapper = document.createElement("div");
  wrapper.id = "ai-assistant-wrapper";

  wrapper.innerHTML = `
<div id="ai-assistant-window">
<div class="assistant-header">
<i class="fas fa-robot"></i> AI Portfolio Assistant
<button class="assistant-close" id="ai-close">
<i class="fas fa-times"></i>
</button>
</div>

<div class="assistant-messages" id="ai-messages"></div>

<div class="assistant-input-area">
<input id="ai-input" placeholder="Ask about projects, skills..." autocomplete="off"/>
<button id="ai-send">Send</button>
</div>
</div>

<button id="ai-assistant-toggle">
<i class="icon-chat fas fa-comment-dots"></i>
<i class="icon-close fas fa-chevron-down"></i>
</button>
`;

  document.body.appendChild(wrapper);
  setupEvents();
};

/* ================================
Welcome Message
================================ */

const sendWelcomeMessage = () => {
  const container = document.getElementById("ai-messages");
  if (!container) return;

  container.insertAdjacentHTML(
    "beforeend",
    `
<div class="chat-bubble ai">
👋 Hi! I'm Yash's AI assistant.<br><br>
Ask me anything about projects, skills, experience or contact.
</div>
`
  );
};

/* ================================
Suggestion Helper
================================ */

window.askSuggestion = (q) => {
  const input = document.getElementById("ai-input");
  if (!input) return;

  input.value = q;
  document.getElementById("ai-send").click();
};

/* ================================
Events
================================ */

const setupEvents = () => {
  const toggleBtn = document.getElementById("ai-assistant-toggle");
  const closeBtn = document.getElementById("ai-close");
  const sendBtn = document.getElementById("ai-send");
  const input = document.getElementById("ai-input");
  const wrapper = document.getElementById("ai-assistant-wrapper");

  if (!toggleBtn || !closeBtn || !sendBtn || !input || !wrapper) return;

  toggleBtn.addEventListener("click", () => {
    wrapper.classList.toggle("open");
  });

  closeBtn.addEventListener("click", () => {
    wrapper.classList.remove("open");
  });

  sendBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (!value) return;

    processQuestion(value);
    input.value = "";
  });

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const value = input.value.trim();
      if (!value) return;

      processQuestion(value);
      input.value = "";
    }
  });

  sendWelcomeMessage();
};

/* ================================
Process Question
================================ */

const processQuestion = async (question) => {
  const container = document.getElementById("ai-messages");
  if (!container) return;

  container.insertAdjacentHTML(
    "beforeend",
    `<div class="chat-bubble user">${question}</div>`
  );

  scrollChat();

  const bubble = document.createElement("div");
  bubble.className = "chat-bubble ai";
  container.appendChild(bubble);

  bubble.innerHTML = `<div class="typing"><span></span><span></span><span></span></div>`;

  try {
    const response = await fetch(`${BACKEND_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: question, mode: "general" }),
    });

    if (!response.ok) throw new Error("Backend error");

    const data = await response.json();
    bubble.innerHTML = cleanAIResponse(data.answer);
  } catch (error) {
    bubble.innerHTML = "⚠️ AI assistant is temporarily unavailable.";
  }

  scrollChat();
};

/* ================================
Initialize
================================ */

document.addEventListener("DOMContentLoaded", () => {
  injectAssistantUI();
});

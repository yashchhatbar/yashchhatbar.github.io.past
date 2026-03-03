/* ================================
Backend URL
================================ */

const BACKEND_URL =
  window.location.hostname === "localhost"
    ? "http://localhost:8000"
    : "https://yashchhatbar-github-io-backend.onrender.com";


/* ================================
Knowledge JSON Files
================================ */

const KNOWLEDGE_FILES = {
  projects: "knowledge/projects.json",
  skills: "knowledge/skills.json",
  experience: "knowledge/experience.json",
  about: "knowledge/about.json",
  contact: "knowledge/contact.json",
};

let knowledgeCache = {};
let visitorMode = "general";


/* ================================
Scroll Chat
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
Load Knowledge
================================ */

const loadKnowledge = async () => {
  for (const key in KNOWLEDGE_FILES) {
    try {
      const res = await fetch(KNOWLEDGE_FILES[key]);
      knowledgeCache[key] = res.ok ? await res.json() : {};
    } catch {
      knowledgeCache[key] = {};
    }
  }
};


/* ================================
Welcome Message
================================ */

const sendWelcomeMessage = () => {
  const container = document.getElementById("ai-messages");
  if (!container) return;

  container.innerHTML = `
    <div class="chat-bubble ai">
      👋 Hi! I'm Yash's AI assistant.<br><br>
      Who are you?
      <div class="assistant-suggestions">
        <button class="suggestion-btn" onclick="setMode('recruiter')">👔 Recruiter</button>
        <button class="suggestion-btn" onclick="setMode('developer')">💻 Developer</button>
        <button class="suggestion-btn" onclick="setMode('student')">🎓 Student</button>
      </div>
    </div>
  `;
};


/* ================================
Mode Selection
================================ */

window.setMode = (mode) => {
  visitorMode = mode;

  const container = document.getElementById("ai-messages");
  if (!container) return;

  container.insertAdjacentHTML("beforeend", `
    <div class="chat-bubble ai">
      Great! Ask about:
      <div class="assistant-suggestions">
        <button class="suggestion-btn" onclick="askSuggestion('Show me your projects')">Projects</button>
        <button class="suggestion-btn" onclick="askSuggestion('What skills do you have')">Skills</button>
        <button class="suggestion-btn" onclick="askSuggestion('Explain your experience')">Experience</button>
        <button class="suggestion-btn" onclick="askSuggestion('Tell me about yourself')">About</button>
        <button class="suggestion-btn" onclick="askSuggestion('How can I contact you')">Contact</button>
      </div>
    </div>
  `);

  scrollChat();
};


/* ================================
Suggestion Helper
================================ */

window.askSuggestion = (q) => {
  const input = document.getElementById("ai-input");
  if (!input) return;

  input.value = q;

  // Directly call processQuestion for reliability
  processQuestion(q);

  input.value = "";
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
Typing Bubble
================================ */

const createTypingBubble = () => {
  const div = document.createElement("div");
  div.className = "chat-bubble ai";
  div.innerHTML = `<div class="typing"><span></span><span></span><span></span></div>`;
  return div;
};


/* ================================
Process Question
================================ */

const processQuestion = async (question) => {

  const q = question.toLowerCase();
  const container = document.getElementById("ai-messages");
  if (!container) return;

  container.insertAdjacentHTML(
    "beforeend",
    `<div class="chat-bubble user">${question}</div>`
  );

  scrollChat();

  /* ============================
     Instant Small Talk
  ============================ */

  if (["hi", "hello", "hey"].includes(q.trim())) {
    container.insertAdjacentHTML(
      "beforeend",
      `<div class="chat-bubble ai">
        Hey there! 👋 Ask me about my projects, skills, or experience.
      </div>`
    );
    scrollChat();
    return;
  }

  /* ============================
     Instant Portfolio Handling
  ============================ */

  if (q.includes("project")) {
    container.insertAdjacentHTML(
      "beforeend",
      `<div class="chat-bubble ai">
        Here are some of my key projects:
        <br><br>
        • Face De-duplication & User Authentication  
        • Sales Data Analysis (SQL + Power BI)  
        • Placement Analysis Dashboard  
        • AI Interview Simulation Assistant  
        <br><br>
        Would you like details about any specific project?
      </div>`
    );
    scrollChat();
    return;
  }

  if (q.includes("skill")) {
    container.insertAdjacentHTML(
      "beforeend",
      `<div class="chat-bubble ai">
        My core skills include:
        <br><br>
        • Python (ML, APIs, Data Analysis)  
        • SQL & Data Warehousing  
        • Machine Learning (Regression, Classification, Clustering)  
        • Power BI & Data Visualization  
        • LLM Integration & RAG Systems
      </div>`
    );
    scrollChat();
    return;
  }

  if (q.includes("experience")) {
    container.insertAdjacentHTML(
      "beforeend",
      `<div class="chat-bubble ai">
        I have hands-on experience building AI systems, data pipelines, dashboards,
        and full-stack ML integrations — including model serving and deployment.
      </div>`
    );
    scrollChat();
    return;
  }

  if (q.includes("contact")) {
    container.insertAdjacentHTML(
      "beforeend",
      `<div class="chat-bubble ai">
        You can reach me via:
        <br><br>
        📧 Email: yashchhatbar@example.com  
        💼 LinkedIn: linkedin.com/in/yashchhatbar  
        💻 GitHub: github.com/yashchhatbar
      </div>`
    );
    scrollChat();
    return;
  }

  /* ============================
     AI Backend Fallback
  ============================ */

  const typingBubble = createTypingBubble();
  container.appendChild(typingBubble);
  scrollChat();

  try {
    const response = await fetch(`${BACKEND_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: question,
        mode: visitorMode,
        max_tokens: 150
      })
    });

    if (!response.ok) throw new Error();

    const data = await response.json();
    typingBubble.innerHTML = cleanAIResponse(data.answer);

  } catch {
    typingBubble.innerHTML =
      "⚠️ AI assistant is temporarily unavailable.";
  }

  scrollChat();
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
};


/* ================================
Expose Globally (CRITICAL FIX)
================================ */

window.processQuestion = processQuestion;


/* ================================
Initialize
================================ */

document.addEventListener("DOMContentLoaded", async () => {
  await loadKnowledge();
  injectAssistantUI();
  sendWelcomeMessage();
});

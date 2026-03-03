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
        Hey there! 👋 Ask me about my projects, skills, experience, or contact details.
      </div>`
    );
    scrollChat();
    return;
  }

  /* ============================
     PROJECTS (Dynamic)
  ============================ */

  if (q.includes("project")) {

    const projects = knowledgeCache.projects?.projects || [];

    let html = `<div class="chat-bubble ai"><strong>Here are my key projects:</strong><br><br>`;

    projects.slice(0, 5).forEach(p => {
      html += `
        <strong>${p.name}</strong><br>
        ${p.problem}<br>
        <em>Tech:</em> ${p.tech.join(", ")}<br><br>
      `;
    });

    html += `Would you like details about any specific one?</div>`;

    container.insertAdjacentHTML("beforeend", html);
    scrollChat();
    return;
  }

  /* ============================
     SKILLS (Dynamic)
  ============================ */

  if (q.includes("skill")) {

    const skills = knowledgeCache.skills?.skills || {};

    let html = `<div class="chat-bubble ai"><strong>My Skills:</strong><br><br>`;

    Object.keys(skills).forEach(category => {
      html += `<strong>${category.replace(/_/g, " ")}</strong>:<br>`;
      html += `${skills[category].join(", ")}<br><br>`;
    });

    html += `</div>`;

    container.insertAdjacentHTML("beforeend", html);
    scrollChat();
    return;
  }

  /* ============================
     EXPERIENCE (Dynamic)
  ============================ */

  if (q.includes("experience")) {

    const experience = knowledgeCache.experience?.experience || [];

    let html = `<div class="chat-bubble ai"><strong>Professional Experience:</strong><br><br>`;

    experience.forEach(exp => {
      html += `
        <strong>${exp.role}</strong> – ${exp.company}<br>
        <em>${exp.period}</em><br>
        ${exp.details}<br><br>
      `;
    });

    html += `</div>`;

    container.insertAdjacentHTML("beforeend", html);
    scrollChat();
    return;
  }

  /* ============================
     ABOUT (Dynamic)
  ============================ */

  if (q.includes("about")) {

    const about = knowledgeCache.about?.about;

    if (about) {
      container.insertAdjacentHTML(
        "beforeend",
        `<div class="chat-bubble ai">
          <strong>${about.name}</strong><br>
          ${about.title}<br><br>
          Focus Areas: ${about.focus.join(", ")}<br><br>
          Goal: ${about.goal}
        </div>`
      );
    }

    scrollChat();
    return;
  }

  /* ============================
     CONTACT (Dynamic)
  ============================ */

  if (q.includes("contact")) {

    const contact = knowledgeCache.contact?.contact;

    if (contact) {
      container.insertAdjacentHTML(
        "beforeend",
        `<div class="chat-bubble ai">
          📧 Email: ${contact.email}<br>
          💼 LinkedIn: <a href="${contact.linkedin}" target="_blank">${contact.linkedin}</a><br>
          💻 GitHub: <a href="${contact.github}" target="_blank">${contact.github}</a>
        </div>`
      );
    }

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

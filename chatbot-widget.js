// chatbot-widget.js
//
// Draws the chat bubble + window on your site and talks to /api/chatbot.
//
// HOW IT WORKS:
// 1. Builds the bubble + chat window, adds them to every page.
// 2. Visitor picks a language, types a message.
// 3. Sends the conversation to /api/chatbot, shows the reply.
// 4. If anything fails, shows your contact info instead of breaking.

// ============================================================
// SETTINGS — edit these anytime, nothing else needs to change
// ============================================================
// Inline chat-bubble icon instead of a staff photo — a visitor should see
// at a glance that this is an automated assistant they can ask questions,
// not a direct line to a specific person.
const AVATAR_ICON = `<svg class="msc-avatar-icon" viewBox="0 0 24 24" fill="none" stroke="#C9A14A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H9l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 13.5v-8Z"/><circle cx="8.3" cy="9.5" r="1" fill="#C9A14A" stroke="none"/><circle cx="12" cy="9.5" r="1" fill="#C9A14A" stroke="none"/><circle cx="15.7" cy="9.5" r="1" fill="#C9A14A" stroke="none"/></svg>`;
const BOT_NAME = "Ask ME Shield";
// Mike and Jane are fictional names for the AI assistant (the visitor is told so). Photos are optional: put agent-mike.jpg
// and agent-jane.jpg in the site folder and they replace the drawn faces automatically.
const person = (bg, hair, front, suit, trim, hairBack) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/>${hairBack || ""}<path d="M6 64c2-13 14-19 26-19s24 6 26 19z" fill="${suit}"/><path d="M26 45l6 10 6-10z" fill="#fff"/>${trim}<rect x="28" y="36" width="8" height="10" rx="3" fill="#7A4A30"/><circle cx="32" cy="27" r="11.5" fill="#8D5A3B"/>${front}</svg>`)}`;
const AGENTS = {
  Mike: { name: "Mike", photo: "agent-mike.jpg", art: person("#16345f", "", '<path d="M20.5 26c0-10 6-14.5 11.5-14.5S43.5 16 43.5 26c-3-4.5-8-5.5-11.5-5.5S23.5 21.500 20.500 26z" fill="#1b1209"/><circle cx="27.500" cy="28" r="1.200" fill="#1b1209"/><circle cx="36.500" cy="28" r="1.200" fill="#1b1209"/><path d="M28.500 33c2 1.800 5 1.800 7 0" stroke="#4a2a18" stroke-width="1.200" fill="none" stroke-linecap="round"/>', "#0B1F3A", '<path d="M31 47h2l1 7-2 2-2-2z" fill="#C9A14A"/>') },
  Jane: { name: "Jane", photo: "agent-jane.jpg", art: person("#1d3b66", "", '<path d="M20.500 27c0-10 5.500-15.500 11.500-15.500S43.500 17 43.500 27c-2.500-5-7-7-11.500-7S23 22 20.500 27z" fill="#1b1209"/><circle cx="27.500" cy="28" r="1.200" fill="#1b1209"/><circle cx="36.500" cy="28" r="1.200" fill="#1b1209"/><path d="M28.500 33c2 1.800 5 1.800 7 0" stroke="#4a2a18" stroke-width="1.200" fill="none" stroke-linecap="round"/>', "#C9A14A", '<path d="M18 30c-1-12 5-19 14-19s15 7 14 19c0 8 2 12 4 15-5 0-8-1-10-4 0-5-1-8-8-8s-8 3-8 8c-2 3-5 4-10 4 2-3 4-7 4-15z" fill="#1b1209"/>') },
};
const agentImg = (a, cls) => `<img class="${cls}" src="${a.art}" data-photo="${a.photo}" alt="" width="64" height="64">`;
const BOT_SUBTITLE = "Insurance · Tax · IBC · Immigration";
const CONTACT_PHONE_LINK = "tel:+14072672652";
// ============================================================

(function () {
  "use strict";

  // ---------- 1. STYLES (simple, clean — Brevo-style) ----------
  const style = document.createElement("style");
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

    .msc-bubble {
      position: fixed; bottom: 22px; right: 20px; width: 58px; height: 58px;
      border-radius: 50%;
      background: #0B1F3A;
      box-shadow: 0 4px 16px rgba(11,31,58,0.3);
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; border: none; z-index: 999999; padding: 0; overflow: visible;
      transition: transform 0.2s ease;
    }
    .msc-bubble:hover { transform: scale(1.05); }

    /* A visitor with a question has to notice the bubble is there. It gives a
       short wave — a nudge and a tilt, not a jitter — a few seconds after the
       page settles, then again now and then while nobody has opened it. The
       ring behind it pulses once with each wave so it reads from the corner
       of the eye. It stops for good the moment the chat is opened, and it
       never runs for anyone who asked for reduced motion. */
    @keyframes msc-wave {
      0%, 60%, 100% { transform: translateY(0) rotate(0); }
      8%            { transform: translateY(-9px) rotate(-9deg); }
      16%           { transform: translateY(0)    rotate(8deg); }
      24%           { transform: translateY(-5px) rotate(-6deg); }
      32%           { transform: translateY(0)    rotate(5deg); }
      40%           { transform: translateY(-2px) rotate(0); }
    }
    @keyframes msc-ring {
      0%   { box-shadow: 0 0 0 0 rgba(201,161,74,.55), 0 4px 16px rgba(11,31,58,0.3); }
      70%  { box-shadow: 0 0 0 16px rgba(201,161,74,0), 0 4px 16px rgba(11,31,58,0.3); }
      100% { box-shadow: 0 0 0 0 rgba(201,161,74,0),   0 4px 16px rgba(11,31,58,0.3); }
    }
    .msc-bubble.msc-wave { animation: msc-wave 2.2s ease-in-out, msc-ring 2.2s ease-out; }
    .msc-bubble:hover, .msc-bubble:focus-visible { animation: none; }
    @media (prefers-reduced-motion: reduce) { .msc-bubble.msc-wave { animation: none; } }
    .msc-bubble svg.msc-avatar-icon { width: 30px; height: 30px; }
    .msc-bubble .msc-bubble-img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; display: block; box-shadow: inset 0 0 0 2px #C9A14A; }
    .msc-bubble .msc-badge {
      position: absolute; bottom: -1px; right: -1px; width: 18px; height: 18px;
      background: #C9A14A; border: 2px solid #fff; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
    }
    .msc-bubble .msc-badge svg { width: 9px; height: 9px; }

    .msc-tooltip {
      position: fixed; bottom: 90px; right: 20px; max-width: 200px;
      background: #fff; color: #0B1F3A; padding: 10px 14px; border-radius: 12px;
      font-size: 12.5px; font-weight: 600; line-height: 1.4;
      box-shadow: 0 6px 20px rgba(11,31,58,0.18); z-index: 999997;
      opacity: 0; transform: translateY(8px); pointer-events: none;
      transition: opacity .4s ease, transform .4s ease;
    }
    .msc-tooltip.msc-show { opacity: 1; transform: translateY(0); pointer-events: auto; cursor: pointer; }
    .msc-tooltip::after {
      content: ''; position: absolute; bottom: -6px; right: 24px;
      width: 12px; height: 12px; background: #fff; transform: rotate(45deg);
      box-shadow: 3px 3px 6px rgba(11,31,58,0.06);
    }

    .msc-window {
      position: fixed; bottom: 90px; right: 20px; width: 320px;
      max-width: calc(100vw - 40px); height: 460px; max-height: 70vh;
      background: #fff; border-radius: 14px;
      box-shadow: 0 12px 40px rgba(11,31,58,0.22);
      display: none; flex-direction: column; overflow: hidden; z-index: 999998;
      opacity: 0; transform: translateY(14px);
      transition: opacity .22s ease, transform .22s ease;
      font-family: 'Inter', sans-serif;
    }
    .msc-window.msc-open { display: flex; opacity: 1; transform: translateY(0); }

    .msc-header {
      background: #0B1F3A; color: #fff; padding: 16px 16px 14px;
      display: flex; align-items: center; gap: 11px;
    }
    .msc-avatar { width: 36px; height: 36px; border-radius: 50%; flex-shrink: 0; background: rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; }
    .msc-avatar svg.msc-avatar-icon { width: 20px; height: 20px; }
    .msc-title { flex: 1; min-width: 0; }
    .msc-title strong { font-size: 14.5px; font-weight: 700; display: block; }
    .msc-subtitle { font-size: 10.5px; color: #A8B4C8; margin-top: 1px; }
    .msc-close {
      background: none; border: none; color: #ffffffaa; width: 24px; height: 24px;
      border-radius: 50%; font-size: 16px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
    }
    .msc-close:hover { background: rgba(255,255,255,.1); }

    .msc-lang-screen {
      flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 14px; padding: 28px 24px; text-align: center;
    }
    .msc-lang-screen p { font-size: 13px; color: #666; line-height: 1.5; }
    .msc-lang-btn {
      width: 100%; padding: 11px 14px; border-radius: 8px; border: 1px solid #E0E0E0;
      background: #fff; color: #0B1F3A; font-family: 'Inter', sans-serif; font-weight: 600;
      font-size: 13.5px; cursor: pointer; transition: all .15s ease;
    }
    .msc-lang-btn:hover { border-color: #C9A14A; background: #FAF7F0; }

    .msc-body { flex: 1; overflow-y: auto; padding: 14px; display: none; flex-direction: column; gap: 2px; background: #F7F8FA; }
    .msc-body.msc-open { display: flex; }
    .msc-row { display: flex; flex-direction: column; margin-bottom: 10px; }
    .msc-row.msc-user { align-items: flex-end; }
    .msc-row.msc-bot { align-items: flex-start; }
    .msc-msg { max-width: 82%; padding: 9px 12px; border-radius: 12px; font-size: 13.5px; line-height: 1.5; white-space: pre-wrap; }
    .msc-msg.msc-bot { background: #fff; color: #222; border-bottom-left-radius: 3px; box-shadow: 0 1px 3px rgba(0,0,0,.06); }
    .msc-msg.msc-user { background: #0B1F3A; color: #fff; border-bottom-right-radius: 3px; }
    .msc-link {
      display: inline-block; margin-top: 6px; padding: 5px 12px; border-radius: 14px;
      background: #C9A14A; color: #fff !important; font-size: 12px; font-weight: 700;
      text-decoration: none;
    }
    .msc-link:hover { background: #B08838; }
    .msc-time { font-size: 9.5px; color: #ADB5BD; margin-top: 3px; padding: 0 3px; }
    .msc-row.msc-user .msc-time { text-align: right; }

    .msc-typing { align-self: flex-start; display: flex; gap: 4px; padding: 10px 12px; background: #fff; border-radius: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.06); }
    .msc-typing span { width: 5px; height: 5px; border-radius: 50%; background: #C9A14A; animation: msc-blink 1.3s infinite; }
    .msc-typing span:nth-child(2) { animation-delay: .2s; }
    .msc-typing span:nth-child(3) { animation-delay: .4s; }
    @keyframes msc-blink { 0%, 80%, 100% { opacity: .25; } 40% { opacity: 1; } }

    .msc-input-row { display: none; border-top: 1px solid #EEE; padding: 10px; gap: 8px; background: #fff; }
    .msc-input-row.msc-open { display: flex; }
    .msc-input-row input { flex: 1; border: 1px solid #E0E0E0; border-radius: 20px; padding: 9px 14px; font-size: 13.5px; font-family: 'Inter', sans-serif; outline: none; }
    .msc-input-row input:focus { border-color: #C9A14A; }
    .msc-input-row button { background: #0B1F3A; border: none; color: #fff; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .msc-input-row button svg { width: 15px; height: 15px; }

    .msc-footer { display: none; padding: 6px 12px 9px; background: #fff; border-top: 1px solid #f2f2f2; text-align: center; }
    .msc-footer.msc-open { display: block; }
    .msc-footer .msc-disc { font-size: 9px; color: #BBB; margin-bottom: 4px; }
    .msc-contact-link { font-size: 11px; font-weight: 600; color: #0B1F3A; text-decoration: underline; }
    .msc-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }

    /* ---- 2026-12 design pass: roomier window, clearer header, quick replies, phone sheet, focus and motion ---- */
    .msc-window { width: 330px; height: 440px; max-height: calc(100vh - 120px); border-radius: 18px; border: 1px solid rgba(11,31,58,.08); box-shadow: 0 18px 50px rgba(11,31,58,.28); }
    .msc-header { background: linear-gradient(135deg, #0B1F3A 0%, #16345f 100%); border-bottom: 3px solid #C9A14A; padding: 12px 14px 11px; }
    .msc-avatar { width: 42px; height: 42px; background: rgba(201,161,74,.18); box-shadow: inset 0 0 0 1.5px rgba(201,161,74,.55); }
    .msc-title strong { font-family: Georgia, 'Times New Roman', serif; font-size: 16px; letter-spacing: .1px; }
    .msc-subtitle { display: flex; align-items: center; gap: 6px; font-size: 11.5px; color: #C7D2E4; }
    .msc-subtitle::before { content: ''; width: 8px; height: 8px; border-radius: 50%; background: #3DDC97; box-shadow: 0 0 0 3px rgba(61,220,151,.22); flex: 0 0 auto; }
    .msc-close { width: 32px; height: 32px; font-size: 22px; color: #fff; }
    .msc-body { padding: 16px 14px; gap: 4px; background: linear-gradient(#F7F8FA, #F1F3F7); scroll-behavior: smooth; }
    .msc-msg { font-size: 14px; line-height: 1.55; padding: 10px 13px; border-radius: 16px; }
    .msc-msg.msc-bot { border-bottom-left-radius: 4px; border: 1px solid #E8EBF0; }
    .msc-msg.msc-user { border-bottom-right-radius: 4px; background: linear-gradient(135deg, #0B1F3A, #16345f); }
    .msc-msg strong { font-weight: 700; color: #0B1F3A; }
    .msc-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 8px; }
    .msc-chip { font: 600 12.5px/1.2 'Inter', sans-serif; color: #0B1F3A; background: #fff; border: 1.5px solid #C9A14A; border-radius: 999px; padding: 7px 12px; min-height: 36px; cursor: pointer; transition: background .15s ease, transform .15s ease; }
    .msc-chip:hover { background: #FAF3E1; }
    .msc-chip:active { transform: scale(.97); }
    .msc-input-row { padding: 10px 12px; gap: 8px; }
    .msc-input-row input { font-size: 15px; min-height: 42px; min-width: 0; width: 100%; }
    .msc-input-row button { width: 42px; height: 42px; background: #0B1F3A; }
    .msc-window button:focus-visible, .msc-bubble:focus-visible, .msc-input-row input:focus-visible, .msc-contact-link:focus-visible { outline: 3px solid #C9A14A; outline-offset: 2px; }
    @media (max-width: 520px) {
      /* A phone keeps the same corner window as a computer, just sized to fit above the chat button. */
      .msc-window { right: 12px; bottom: 84px; width: calc(100vw - 24px); max-width: 320px; height: min(420px, 62vh); max-height: calc(100vh - 110px); border-radius: 16px; }
      .msc-input-row input { font-size: 16px; }
    }
    .msc-avatar { overflow: hidden; padding: 0; }
    .msc-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .msc-switch { background: rgba(255,255,255,.12); border: 0; color: #fff; width: 32px; height: 32px; border-radius: 50%; font-size: 15px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
    .msc-switch:hover { background: rgba(255,255,255,.22); }
    .msc-switch[hidden] { display: none; }
    .msc-switch { padding: 0; overflow: hidden; }
    .msc-switch img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .msc-langbtn { background: rgba(255,255,255,.12); border: 0; color: #fff; min-width: 38px; height: 32px; padding: 0 8px; border-radius: 16px; font: 700 12px 'Inter', sans-serif; letter-spacing: .04em; cursor: pointer; }
    .msc-langbtn:hover { background: rgba(255,255,255,.22); }
    .msc-note { align-self: center; max-width: 92%; text-align: center; font-size: 10.5px; line-height: 1.4; color: #7a7a7a; margin: 0 0 4px; }
    .msc-agents { display: flex; gap: 12px; width: 100%; }
    .msc-agent-card { flex: 1; background: #fff; border: 1.5px solid #E0E0E0; border-radius: 14px; padding: 14px 8px 12px; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 8px; font: 700 14px 'Inter', sans-serif; color: #0B1F3A; transition: border-color .15s ease, background .15s ease; }
    .msc-agent-card:hover { border-color: #C9A14A; background: #FAF7F0; }
    .msc-agent-card img { width: 76px; height: 76px; border-radius: 50%; object-fit: cover; box-shadow: 0 0 0 3px #C9A14A55; }
    .msc-agent-card small { font-weight: 500; font-size: 11.5px; color: #666; }
    .msc-fiction { font-size: 11.5px !important; color: #7a7a7a !important; }
    @media (prefers-reduced-motion: reduce) {
      .msc-window, .msc-chip, .msc-tooltip { transition: none; }
      .msc-bubble, .msc-bubble.msc-wave, .msc-badge, .msc-typing span { animation: none !important; }
      .msc-body { scroll-behavior: auto; }
    }
  `;
  document.head.appendChild(style);

  // ---------- 2. HTML ----------
  const checkBadge = `<svg viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="#0B1F3A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <div class="msc-tooltip" id="mscTooltip">Need help? Chat with us</div>
    <button class="msc-bubble" id="mscBubble" type="button" aria-label="Open chat" aria-expanded="false" aria-controls="mscWindow">
      <span id="mscBubbleFace" style="display:contents">${AVATAR_ICON}</span>
      <div class="msc-badge" aria-hidden="true">${checkBadge}</div>
    </button>

    <div class="msc-window" id="mscWindow">
      <div class="msc-header">
        <div class="msc-avatar" id="mscAvatar">${AVATAR_ICON}</div>
        <div class="msc-title">
          <strong id="mscName">${BOT_NAME}</strong>
          <div class="msc-subtitle" id="mscSub">${BOT_SUBTITLE}</div>
        </div>
        <button class="msc-langbtn" id="mscLangBtn" type="button">HT</button>
        <button class="msc-switch" id="mscSwitch" type="button" hidden>⇄</button>
        <button class="msc-close" id="mscClose" type="button" aria-label="Close chat">&times;</button>
      </div>

      <div class="msc-body" id="mscBody"></div>
      <div class="msc-input-row" id="mscInputRow">
        <label for="mscInput" class="msc-sr-only">Chat message</label>
        <input type="text" id="mscInput" placeholder="Type your message..." autocomplete="off">
        <button id="mscSend" type="button" aria-label="Send chat message">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </div>
      <div class="msc-footer" id="mscFooter">
        <div class="msc-disc" id="mscDisc"></div>
        <a href="${CONTACT_PHONE_LINK}" class="msc-contact-link" id="mscContactLink">Contact Miguelson directly</a>
      </div>
    </div>
  `;
  document.body.appendChild(wrapper);

  // ---------- 3. LOGIC ----------
  // The chat opens straight away in the visitor's language: the one they picked in the chat before, else the site's current language.
  let lang = "en";
  try {
    const savedLang = localStorage.getItem("msc-lang") || localStorage.getItem("me-shield-lang");
    if (savedLang === "ht" || savedLang === "en") lang = savedLang;
    else if (document.documentElement.lang === "ht") lang = "ht";
  } catch (e) { if (document.documentElement.lang === "ht") lang = "ht"; }
  let history = [];

  const bubble = document.getElementById("mscBubble");
  const win = document.getElementById("mscWindow");
  const closeBtn = document.getElementById("mscClose");
  const body = document.getElementById("mscBody");
  const inputRow = document.getElementById("mscInputRow");
  const input = document.getElementById("mscInput");
  const sendBtn = document.getElementById("mscSend");
  const footer = document.getElementById("mscFooter");
  const disc = document.getElementById("mscDisc");

  win.setAttribute("role", "dialog");
  win.setAttribute("aria-label", BOT_NAME);
  body.setAttribute("aria-live", "polite");
  body.setAttribute("aria-relevant", "additions");

  const TEXT = {
    en: {
      chips: ["Tax preparation", "Insurance quote", "Immigration forms", "Infinite Banking (IBC)", "Talk to Miguelson"],
      greeting: n => `Hi there! I'm Agent ${n}, ME Shield's AI assistant. I can help with Insurance, Tax Prep, Business Filing, Immigration Forms, or Infinite Banking (IBC), anytime, day or night. What can I help with?`,
      placeholder: "Type your message...",
      langNow: "You can switch language with the EN/HT button.",
      langSwitched: "Now chatting in English.",
      langLabel: "Switch to Kreyòl Ayisyen",
      tip: n => `Hi! I'm Agent ${n}. Need help? Chat with me`,
      fiction: "Mike and Jane are fictional names with AI-generated pictures. They are AI assistants, not real people.",
      agentTitle: n => `Agent ${n}`,
      agentRole: "AI assistant",
      switchTo: n => `Switch to Agent ${n}`,
      switched: n => `You are now chatting with Agent ${n}, ME Shield's AI assistant. Same help, new name.`,
      disclaimer: "Educational information only — not personalized advice. AI assistant; the agent names are fictional.",
      contact: "Contact Miguelson directly",
      error: "Sorry, I'm having trouble right now. Please contact Miguelson directly at info@meshieldfinancial.com or (407) 267-2652."
    },
    ht: {
      chips: ["Preparasyon taks", "Kotasyon asirans", "Fòm imigrasyon", "Infinite Banking (IBC)", "Pale ak Miguelson"],
      greeting: n => `Bonjou! Mwen se Ajan ${n}, asistan AI ME Shield la. Mwen ka ede w ak Asirans, Preparasyon Taks, Anrejistreman Biznis, Fòm Imigrasyon, oswa Infinite Banking (IBC), nenpòt lè. Kijan mwen ka ede w?`,
      placeholder: "Ekri mesaj ou...",
      langNow: "Ou ka chanje lang ak bouton EN/HT a.",
      langSwitched: "Kounye a n ap pale an Kreyòl Ayisyen.",
      langLabel: "Switch to English",
      tip: n => `Bonjou! Mwen se Ajan ${n}. Bezwen èd? Pale avè m`,
      fiction: "Mike ak Jane se non fiktif, ak foto kreye ak AI. Yo se asistan AI, yo pa vrè moun.",
      agentTitle: n => `Ajan ${n}`,
      agentRole: "Asistan AI",
      switchTo: n => `Chanje pou Ajan ${n}`,
      switched: n => `Kounye a ou ap pale ak Ajan ${n}, asistan AI ME Shield la. Menm èd, nouvo non.`,
      disclaimer: "Enfòmasyon edikasyonèl sèlman — se pa konsèy pèsonalize. Asistan AI; non ajan yo fiktif.",
      contact: "Kontakte Miguelson dirèkteman",
      error: "Padon, mwen gen yon pwoblèm kounye a. Tanpri kontakte Miguelson dirèkteman nan info@meshieldfinancial.com oswa (407) 267-2652."
    }
  };

  // ---------- The bubble waves ----------
  // Waves shortly after the page settles, then every 45 seconds, so someone
  // who is reading and hesitating sees it without being pestered. Once the
  // chat has been opened this visitor is done being nudged.
  let waveTimer = null;
  function wave() {
    if (win.classList.contains("msc-open")) return;
    bubble.classList.remove("msc-wave");
    void bubble.offsetWidth;            // restart the animation
    bubble.classList.add("msc-wave");
  }
  function stopWaving() {
    clearInterval(waveTimer);
    waveTimer = null;
    bubble.classList.remove("msc-wave");
  }
  bubble.addEventListener("animationend", () => bubble.classList.remove("msc-wave"));
  if (!sessionStorage.getItem("msc-opened")) {
    setTimeout(wave, 4500);
    waveTimer = setInterval(wave, 45000);
  }

  bubble.addEventListener("click", () => {
    win.classList.toggle("msc-open");
    bubble.setAttribute("aria-expanded", win.classList.contains("msc-open") ? "true" : "false");
    if (win.classList.contains("msc-open")) {
      startChat();
      stopWaving();
      // Count once per visit, not once per click. Before this, closing and
      // reopening the widget during the same visit added 1 to the dashboard
      // counter every single time — so "chatbot opens" was really counting
      // clicks, not visitors who opened it.
      let alreadyCountedThisVisit = false;
      try {
        alreadyCountedThisVisit = sessionStorage.getItem("msc-opened") === "1";
        sessionStorage.setItem("msc-opened", "1");
      } catch (e) {}
      if (!alreadyCountedThisVisit) {
        // Fire and forget, never blocks or breaks the chat.
        fetch("/api/track-chat-open", { method: "POST" }).catch(() => {});
      }
    }
  });
  closeBtn.addEventListener("click", () => {
    win.classList.remove("msc-open");
    bubble.setAttribute("aria-expanded", "false");
    bubble.focus();
  });

  // ---------- Gentle one-time tooltip ----------
  // Shows once, a few seconds after the page loads, so new visitors notice
  // the chat exists — then fades away and never shows again for that visitor.
  const tooltip = document.getElementById("mscTooltip");
  if (tooltip && !sessionStorage.getItem("msc-tooltip-shown")) {
    setTimeout(() => {
      tooltip.classList.add("msc-show");
      sessionStorage.setItem("msc-tooltip-shown", "1");
    }, 3000);
    setTimeout(() => tooltip.classList.remove("msc-show"), 9000); // fades on its own
  }
  if (tooltip) {
    tooltip.addEventListener("click", () => {
      tooltip.classList.remove("msc-show");
      win.classList.add("msc-open");
      startChat();
      stopWaving();
      try { sessionStorage.setItem("msc-opened", "1"); } catch (e) {}
    });
  }


  // Mike (man) and Jane (woman) are two names for the same AI assistant. The visitor picks one; the choice is remembered
  // and can be changed with the ⇄ button. Set AGENT_CHOICE to false to keep one agent only (Mike).
  const AGENT_CHOICE = true;
  let agent = "Mike";
  try { const saved = localStorage.getItem("msc-agent"); if (saved === "Jane" || saved === "Mike") agent = saved; } catch (e) {}
  const agentScreen = document.getElementById("mscAgentScreen");
  const nameEl = document.getElementById("mscName"), subEl = document.getElementById("mscSub"), avatarEl = document.getElementById("mscAvatar"), switchBtn = document.getElementById("mscSwitch");
  const other = () => (agent === "Mike" ? "Jane" : "Mike");

  function upgradePhotos(root) { // a real photo file, when present, replaces the drawn face
    root.querySelectorAll("img[data-photo]").forEach(img => {
      const test = new Image();
      test.onload = () => { img.src = test.src; };
      test.src = img.dataset.photo;
    });
  }
  const bubbleFace = document.getElementById("mscBubbleFace");
  const langBtn = document.getElementById("mscLangBtn");
  const inputEl = document.getElementById("mscInput");
  function applyAgent() {
    const a = AGENTS[agent], t = TEXT[lang], o = AGENTS[other()];
    nameEl.textContent = t.agentTitle(a.name);
    subEl.textContent = t.agentRole;
    avatarEl.innerHTML = agentImg(a, "msc-avatar-img");
    upgradePhotos(avatarEl);
    // The launcher shows the agent's face, so the visitor meets the agent before opening the chat.
    bubbleFace.innerHTML = agentImg(a, "msc-bubble-img");
    upgradePhotos(bubbleFace);
    bubble.setAttribute("aria-label", (lang === "ht" ? "Louvri chat ak " : "Open chat with ") + t.agentTitle(a.name));
    switchBtn.hidden = !AGENT_CHOICE;
    switchBtn.innerHTML = agentImg(o, "");
    upgradePhotos(switchBtn);
    switchBtn.setAttribute("aria-label", t.switchTo(o.name));
    switchBtn.title = t.switchTo(o.name);
    const tip = document.getElementById("mscTooltip");
    if (tip) tip.textContent = t.tip(a.name);
  }
  function applyLang() {
    const t = TEXT[lang];
    inputEl.placeholder = t.placeholder;
    disc.textContent = t.disclaimer;
    document.getElementById("mscContactLink").textContent = t.contact;
    langBtn.textContent = lang === "ht" ? "EN" : "HT";
    langBtn.setAttribute("aria-label", t.langLabel);
    langBtn.title = t.langLabel;
    const chips = document.getElementById("mscChips");
    if (chips) { chips.remove(); showChips(); }
    applyAgent();
  }

  let started = false;
  function startChat() {
    if (started) return;
    started = true;
    body.classList.add("msc-open");
    inputRow.classList.add("msc-open");
    footer.classList.add("msc-open");
    applyLang();
    const fic = document.createElement("div");
    fic.className = "msc-note";
    fic.id = "mscFicNote";
    fic.textContent = TEXT[lang].fiction;
    body.appendChild(fic);
    const hello = TEXT[lang].greeting(AGENTS[agent].name);
    addMessage(hello, "bot");
    history.push({ role: "assistant", content: hello });
    showChips();
    body.scrollTop = 0;
  }

  switchBtn.addEventListener("click", () => {
    agent = other();
    try { localStorage.setItem("msc-agent", agent); } catch (e) {}
    applyAgent();
    const note = TEXT[lang].switched(AGENTS[agent].name);
    addMessage(note, "bot");
    history.push({ role: "assistant", content: note });
    input.focus();
  });

  langBtn.addEventListener("click", () => {
    lang = lang === "ht" ? "en" : "ht";
    try { localStorage.setItem("msc-lang", lang); } catch (e) {}
    applyLang();
    const fic = document.getElementById("mscFicNote"); if (fic) fic.textContent = TEXT[lang].fiction;
    const note = TEXT[lang].langSwitched;
    addMessage(note, "bot");
    history.push({ role: "assistant", content: note });
    input.focus();
  });

  // The agent's face is on the launcher from the first moment, before the chat is opened.
  applyAgent();
  applyLang();
  started = false;

  // Quick replies under the greeting: one tap sends the question. They disappear once the visitor starts typing or taps one.
  function showChips() {
    const box = document.createElement("div");
    box.className = "msc-chips";
    box.id = "mscChips";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", lang === "ht" ? "Kesyon rapid" : "Quick questions");
    TEXT[lang].chips.forEach(label => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "msc-chip";
      b.textContent = label;
      b.addEventListener("click", () => { input.value = label; sendMessage(); });
      box.appendChild(b);
    });
    body.appendChild(box);
    body.scrollTop = body.scrollHeight;
  }
  function clearChips() { const c = document.getElementById("mscChips"); if (c) c.remove(); }

  function timeNow() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  // Turns any "https://..." link in the AI's reply into a clickable,
  // readable button instead of showing the raw URL as plain text.
  function linkify(text) {
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>").replace(
      /(https?:\/\/[^\s]+)/g,
      (url) => {
        const clean = url.replace(/[.,)]+$/, ""); // trim trailing punctuation
        const label = "Learn more →";
        return `<a href="${clean}" target="_blank" rel="noopener" class="msc-link">${label}</a>`;
      }
    );
  }

  function addMessage(text, type) {
    const row = document.createElement("div");
    row.className = "msc-row msc-" + type;
    const msg = document.createElement("div");
    msg.className = "msc-msg msc-" + type;
    if (type === "bot") {
      msg.innerHTML = linkify(text); // bot replies may contain links
    } else {
      msg.textContent = text; // visitor's own message, shown as-is
    }
    const time = document.createElement("div");
    time.className = "msc-time";
    time.textContent = timeNow();
    row.appendChild(msg);
    row.appendChild(time);
    body.appendChild(row);
    body.scrollTop = body.scrollHeight;
  }

  function showTyping() {
    const el = document.createElement("div");
    el.className = "msc-typing";
    el.id = "mscTyping";
    el.innerHTML = "<span></span><span></span><span></span>";
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }
  function hideTyping() {
    const el = document.getElementById("mscTyping");
    if (el) el.remove();
  }

  async function sendMessage() {
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    clearChips();
    addMessage(text, "user");
    history.push({ role: "user", content: text });
    showTyping();

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, language: lang, agent: AGENTS[agent].name })
      });
      const data = await res.json();
      hideTyping();
      addMessage(data.reply, "bot");
      history.push({ role: "assistant", content: data.reply });
    } catch (err) {
      hideTyping();
      addMessage(TEXT[lang].error, "bot");
    }
  }

  sendBtn.addEventListener("click", sendMessage);
  input.addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); sendMessage(); } });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && win.classList.contains("msc-open")) { win.classList.remove("msc-open"); bubble.setAttribute("aria-expanded", "false"); bubble.focus(); } });

  document.getElementById("mscContactLink").addEventListener("click", function (e) {
    if (typeof window.BrevoConversations === "function") {
      e.preventDefault();
      window.BrevoConversations("openChat", true);
    }
  });
})();

// chat_any.js: the AI chat (cx1_chat.js) on every practice page that is not the complexity quiz (Benzi TG 29.12.2026 05:01Z:
// «שימי לכל התרגולים באתר»). It touches no page logic: whenever a wrong-answer message is on the page it puts the chat button
// into it, and on a click it sends what the pupil sees (task, code, own answer, the message) with the question.
"use strict";
(function () {
  const UNIT = document.currentScript.dataset.unit, LANG = document.currentScript.dataset.lang, MAX_CTX = 3800;
  const $ = (id) => document.getElementById(id);
  const txt = (e) => (e ? (e.innerText || e.textContent || "").replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/💬 לא הבנתי, תסביר לי/g, "").replace(/\n{3,}/g, "\n\n").trim() : "");
  const shown = (e) => e && e.offsetParent !== null;
  const nth = (id) => { const w = $(id); if (!w || !shown(w)) return ""; const i = [...w.children].findIndex((b) => b.classList.contains("on")); return i < 0 ? "" : "-" + (i + 1); };
  const WRONG = ".say.wrong, .say.hint, .ffb, .whatq .fb:not(.ok):not(.muted), #cfb .fb:not(.ok):not(.muted)";
  let lastTf = "";                                         // true / false: the page does not mark which one was pressed
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest(".tfb"); if (b) lastTf = txt(b); }, true);
  // a table or a row of inputs with what the pupil typed in it
  function filled(root) {
    if (!root || !shown(root)) return "";
    const c = root.cloneNode(true), a = root.querySelectorAll("input,select,textarea"), b = c.querySelectorAll("input,select,textarea");
    a.forEach((e, i) => b[i].replaceWith(document.createTextNode("[" + (e.value || "ריק") + "]")));
    c.querySelectorAll(".chatbtn, .ffb").forEach((e) => e.remove());
    c.querySelectorAll("button").forEach((e) => e.append(e.classList.contains("on") ? " (נבחר) " : e.classList.contains("bad") ? "  ← התלמיד בחר\n" : e.classList.contains("opt") ? "\n" : " "));
    c.querySelectorAll("td,th").forEach((e) => e.append(" | ")); c.querySelectorAll("tr,div,p").forEach((e) => e.append("\n"));
    return c.textContent.replace(/[\u200e\u200f\u2066-\u2069]/g, "").replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
  }
  function context(msg) {
    const p = [], add = (h, s) => { if (s) p.push(h + ":\n" + s); };
    const card = msg.closest(".qcard");
    if (card) {
      add("השאלה", txt(card.querySelector(".tt"))); add("הקוד", txt(card.querySelector("pre")));
      add("התשובות", [...card.querySelectorAll(".opt")].map((o) => txt(o) + (o.classList.contains("bad") ? "  ← התלמיד בחר" : "") + (o.classList.contains("right") ? "  ← הנכונה" : "")).join("\n"));
    } else {
      const ed = $("code"), isEd = ed && ed.tagName === "TEXTAREA";
      add("הדף", txt(document.querySelector("h1"))); add("המשימה", (txt($("exTitle")) + "\n" + txt($("exText"))).trim() || txt($("task")));
      if (isEd) add("הפעולה שצריך לכתוב", txt($("sig")));
      if (isEd) add("שורות נתונות, נעולות, לפני הקוד של התלמיד", txt($("given")));
      add(isEd ? "הקוד שהתלמיד כתב" : "הקוד", isEd ? (ed.value.length > 2300 ? ed.value.slice(0, 2300) + "\n… (הקוד ארוך, כאן רק תחילתו)" : ed.value) : ed ? [...ed.querySelectorAll(".ln")].map((l) => l.textContent).join("\n") || txt(ed) : "");
      const fr = document.querySelector(".frame.ask");
      add("המקום שבו התלמיד עובד (בסוגריים מרובעים: מה שהוא הקליד)", filled(msg.closest(".whatq")) || filled(fr) || filled($("work")) || filled($("whatq")));
      if (fr && fr.querySelector(".tfb") && !msg.closest(".whatq")) add("התלמיד לחץ על", lastTf);
    }
    const res = isEdPage() ? txt($("res")) : txt(msg);
    add("מה שהאתר ענה לתלמיד", res || (isEdPage() ? "עוד לא בדק את הקוד" : ""));
    return p.join("\n\n").slice(0, MAX_CTX);
  }
  const isEdPage = () => { const e = $("code"); return !!(e && e.tagName === "TEXTAREA" && $("check")); };
  function openFor(m, card, ask) {
    if (!window.openChat) return;
    const qi = card ? +card.id.replace(/\D/g, "") + 1 : 0, lg = document.querySelector("#langSw .on");
    const id = (UNIT + nth("tabs") + nth("exTabs") + nth("partTabs") + nth("lvTabs") + (qi ? "-q" + qi : "")).toLowerCase();
    window.openChat({ i: qi - 1, quiz: id, ctx: context(m), pick: 0, seen: !!(card && card.querySelector(".opt.right")), lang: (lg ? lg.dataset.lang : LANG) === "java" ? "java" : "cs",
      fresh: ask ? () => context(m) : null,
      title: card ? "שיחה על שאלה " + qi : "שיחה על התרגיל", about: card ? "את שאלה " + qi : ask ? "את התרגיל" : "את הטעות בתרגיל" });
  }
  // a page where code is written: one button that is always there, beside «בדוק», before the first check too (Benzi TG 29.12.2026 06:53Z)
  function always() {
    const c = $("check"); if (!c || $("askAi")) return;
    const b = document.createElement("button"); b.type = "button"; b.id = "askAi"; b.className = "chatbtn"; b.style.marginTop = "0"; b.textContent = "💬 לא הבנתי, תסביר לי";
    b.onclick = (e) => { e.stopPropagation(); openFor(document.body, null, true); };
    c.after(b);
  }
  function put() {
    if (isEdPage()) return always();
    const inFrame = [...document.querySelectorAll(".ffb")].some(shown);
    document.querySelectorAll(WRONG).forEach((m) => {
      if (m.querySelector(".chatbtn") || !m.textContent.trim() || (inFrame && m.id === "say")) return;
      const b = document.createElement("button"); b.type = "button"; b.className = "chatbtn"; b.textContent = "💬 לא הבנתי, תסביר לי";
      b.onclick = (e) => { e.stopPropagation(); openFor(m, m.closest(".qcard"), false); };
      const d = document.createElement("div"); d.append(b); m.append(d);
    });
  }
  window.__bidi = window.__bidi || ((s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]))
    .replace(/O\([^)]*\)|[A-Za-z_][\w.]*(?:\([^()א-ת]*\)|\[[^\]א-ת]*\])*(?:\s*[-+*\/%=<>!&|]+\s*[\w.]+(?:\([^()א-ת]*\)|\[[^\]א-ת]*\])*)*/g, (m) => /^(amp|lt|gt|quot)$/.test(m) ? m : `<span class="ltr" dir="ltr">${m}</span>`));
  new MutationObserver(put).observe(document.body, { childList: true, subtree: true }); put();
  // apart from the page: if the chat does not load, the practice itself is untouched
  addEventListener("load", () => { import("./cx1_chat.js?v=4").catch((e) => console.warn("chat", e)); });
  window.__chatContext = () => { const m = document.querySelector(WRONG); return m ? context(m) : ""; };
})();

// cx1_chat.js: «לשוחח על הטעות» (Benzi TG 29.12.2026 04:31Z). A sheet over the quiz page. The pupil writes, the page creates
// asks/{id} in Firestore, and firebase/benz_chat.py on Lucy's PC writes the answer into the same document.
// The page never talks to the AI itself and holds no key. The account code of the page (account_snippet) made the Firebase app.
import { getApps } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore, collection, doc, addDoc, onSnapshot, query, where, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
// the same text helper as chat_any.js, for a page that has no practice on it (the project tracker)
window.__bidi = window.__bidi || ((s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]))
  .replace(/O\([^)]*\)|[A-Za-z_][\w.]*(?:\([^()א-ת]*\)|\[[^\]א-ת]*\])*(?:\s*[-+*\/%=<>!&|]+\s*[\w.]+(?:\([^()א-ת]*\)|\[[^\]א-ת]*\])*)*/g, (m) => /^(amp|lt|gt|quot)$/.test(m) ? m : `<span class="ltr" dir="ltr">${m}</span>`));
const MAX = 2000, WAIT_MS = 40000;
const app = getApps()[0], auth = getAuth(app), db = getFirestore(app);
const el = (t, cls, text) => { const e = document.createElement(t); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
let user = null, open = false, cur = null, stop = null, rows = [], waitTimer = 0, late = false, sending = false;
// the button itself is the first question: the mistake is explained at once, without typing (Benzi TG 29.12.2026 07:08Z)
const AUTO = "לא הבנתי, תסביר לי"; let auto = false; const asked = {};

const back = el("div", "chatback"), box = el("div", "chatbox");
back.hidden = true; box.setAttribute("role", "dialog"); box.setAttribute("aria-labelledby", "chatTitle");
const head = el("div", "chathead"), title = el("b"), x = el("button", "chatx", "✕");
title.id = "chatTitle"; x.type = "button"; x.setAttribute("aria-label", "סגירת השיחה"); head.append(title, x);
const list = el("div", "chatlist"); list.setAttribute("aria-live", "polite");
const form = el("form", "chatform"), inp = el("textarea"), send = el("button", "btn main", "שליחה");
inp.rows = 2; inp.maxLength = MAX; inp.placeholder = "מה לא ברור לכם בשאלה?"; inp.setAttribute("aria-label", "ההודעה שלכם"); send.type = "submit";
form.append(inp, send);
box.append(head, list, form, el("div", "chatnote", "עונה בינה מלאכותית, והיא יכולה לטעות. המורה יכול לקרוא את השיחה. אל תכתבו פרטים אישיים."));
back.append(box); document.body.append(back);

function paint() {
  list.textContent = "";
  const say = (cls, s) => { const m = el("div", "msg " + cls); m.innerHTML = window.__bidi(s); list.append(m); };
  if (!rows.length && user) say(auto || sending ? "ai wait" : "ai", auto || sending ? "חושב…" : cur && cur.first ? "כתבו «" + cur.first + "» כדי להתחיל." : "כתבו מה לא ברור.");
  for (const r of rows) { say("me", r.text); if (r.done) say("ai", r.answer || ""); }
  const waiting = rows.some((r) => !r.done);
  if (waiting) say("ai wait", late ? (cur && cur.first ? "התשובה מתעכבת. אפשר לחכות או לשלוח שוב." : "התשובה מתעכבת. אפשר לחכות, או לחזור לרמז ולנסות שוב.") : "חושב…");
  if (!user) say("ai", "כדי לשוחח צריך להתחבר עם חשבון גוגל, בכפתור שבראש הדף.");
  send.disabled = inp.disabled = !user || sending || (waiting && !late);
  list.scrollTop = list.scrollHeight;
}
function listen() {
  if (stop) { stop(); stop = null; }
  rows = []; late = false; clearTimeout(waitTimer);
  if (!cur || !user) return;
  stop = onSnapshot(query(collection(db, "asks"), where("uid", "==", user.uid), where("quiz", "==", cur.quiz)), (s) => {
    const ms = (d) => (d.at && d.at.toMillis ? d.at.toMillis() : Infinity);
    rows = s.docs.map((d) => d.data()).sort((a, b) => ms(a) - ms(b));
    clearTimeout(waitTimer); late = false;
    if (rows.some((r) => !r.done)) waitTimer = setTimeout(() => { late = true; if (cur) paint(); }, WAIT_MS);
    paint();
    if (auto) { auto = false; const k = sig(); // an exam that was started in the last day goes on from where it stopped; the worker remembers a day too
      const going = cur.first && rows.some((r) => Date.now() - ms(r) < 864e5);
      if (!going && !rows.some((r) => !r.done) && asked[cur.quiz] !== k) ask(cur.first || AUTO, k); else paint(); }
  }, (e) => { auto = false; console.warn("chat read", e.code, e.message); });
}
// the same code and the same answer are explained once; after a change the button asks again
const sig = () => [cur.lang, cur.pick, cur.seen, cur.fresh ? cur.fresh() : cur.ctx || ""].join("|");
window.openChat = (c) => { cur = c; auto = true; title.textContent = "💬 " + (c.title || "שיחה על שאלה " + (c.i + 1)); inp.placeholder = c.first ? "התשובה שלכם" : "מה לא ברור לכם בשאלה?"; back.hidden = false; document.body.classList.add("chatopen"); mark(); listen(); paint(); if (user && matchMedia("(min-width:900px)").matches) inp.focus({ preventScroll: true }); };
// the question the talk is about stays on the page, marked and in view, and the pupil can go on using it
function mark() {
  document.querySelectorAll(".chatcur").forEach((e) => e.classList.remove("chatcur"));
  if (!cur) return;
  const c = cur.card || document.getElementById("q" + cur.i); if (!c) return;
  c.classList.add("chatcur"); const bar = document.querySelector(".topnav"), top = bar && /sticky|fixed/.test(getComputedStyle(bar).position) ? bar.offsetHeight : 0;
  scrollTo({ top: Math.max(0, c.getBoundingClientRect().top + scrollY - top - 8), behavior: "smooth" });
}
// an answer or a language switch draws the cards again: mark the new one, without moving the page
new MutationObserver(() => { if (!cur || cur.card || document.querySelector(".chatcur")) return; const c = document.getElementById("q" + cur.i); if (c) c.classList.add("chatcur"); }).observe(document.querySelector("main") || document.body, { childList: true, subtree: true });
function close() { back.hidden = true; auto = false; document.body.classList.remove("chatopen"); if (stop) { stop(); stop = null; } clearTimeout(waitTimer); cur = null; mark(); }
x.onclick = close;
addEventListener("keydown", (e) => { if (e.key === "Escape" && cur) close(); });
// the box grows with a long answer (Shira, Benzi TG 29.12.2026 12:30Z)
function grow() { inp.style.height = "auto"; inp.style.height = inp.value ? Math.min(inp.scrollHeight + 4, Math.round(innerHeight * .35)) + "px" : ""; }
inp.addEventListener("input", grow);
inp.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } };
form.onsubmit = (e) => { e.preventDefault(); const text = inp.value.trim(); if (text && !send.disabled) ask(text); };
async function ask(text, key) {
  if (!cur || !user || sending) return;
  const q = cur.quiz; sending = true; send.disabled = true;
  if (cur.fresh) { try { cur.ctx = cur.fresh(); } catch (err) { console.warn("chat ctx", err); } }
  try {
    await addDoc(collection(db, "asks"), { uid: user.uid, quiz: cur.quiz, pick: cur.pick, seen: cur.seen, lang: cur.lang, text: text.slice(0, MAX), at: serverTimestamp(), done: false, ...(cur.ctx ? { ctx: cur.ctx } : {}) });
    if (key) asked[q] = key; else { inp.value = ""; grow(); }
  } catch (err) { console.warn("chat send", err.code, err.message); sending = false; paint(); const m = el("div", "msg ai", err.code === "permission-denied" ? "הצ׳אט סגור כרגע." + (cur && cur.first ? "" : " אפשר להמשיך עם הרמזים.") : "ההודעה לא נשלחה. בדקו שיש אינטרנט ונסו שוב."); list.append(m); list.scrollTop = list.scrollHeight; return; }
  sending = false; if (cur) { paint(); if (!key) inp.focus(); }     // no keyboard jumping up on a phone after the button
};
onAuthStateChanged(auth, (u) => { user = u; if (cur) { listen(); paint(); } });
// the button is on the page only while the chat is open for the class: settings/chat.open, readable by everyone
onSnapshot(doc(db, "settings", "chat"), (d) => { open = d.exists() && d.data().open === true; document.body.classList.toggle("chaton", open); document.body.classList.toggle("examon", open && d.data().exam === true); }, () => {});

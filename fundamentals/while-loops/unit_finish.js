// unit_finish.js: one finish code for a whole unit (Benzi TG 29.12.2026 09:29Z «רק בסוף כל התרגולים של ה-while מקבלים קוד»).
// All the quizzes answered and every write-the-code exercise solved: the pupil writes a full name and gets
// <right answers in the quizzes>-XXX-XXX, handed in on Classroom. The teacher checks it with cx1_code.py "<name>" <code> <unit>.
// It only reads what the pages already keep in localStorage, so it changes nothing in them. engine.py fills UNIT.
"use strict";
(function () {
  const U = {"id": "while-loops", "title": "לולאות while", "ans": [[3, 2, 1, 1, 0, 0, 1, 2], [3, 1, 1, 2, 3, 1, 2, 0], [1, 0, 3, 1, 0, 1, 0, 1], [3, 3, 2, 3, 0, 1, 0, 3]], "key": "unit-while-loops|4", "tasks": ["countdown", "evendigits", "saving", "palin", "up", "toten", "factors", "weave", "dropmin"]}, FKEY = "benzteach-" + U.id + "-finish", ALPHA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const PAGES = [["quiz.html", "תרגול ⭐"], ["quiz2.html", "תרגול ⭐⭐"], ["quiz3.html", "תרגול ⭐⭐⭐"], ["quiz4.html", "תרגול ⭐⭐⭐⭐"]].slice(0, U.ans.length).concat([["code.html", "כתיבת קוד"]]);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const read = (k) => { try { return JSON.parse(localStorage.getItem("benzteach-" + U.id + k) || "{}") || {}; } catch (e) { return {}; } };
  function normName(n) { return (n || "").normalize("NFC").replace(/[^\p{L}\p{N} ]/gu, " ").toLowerCase().split(/\s+/).filter(Boolean).sort().join(" "); }
  function finishCode(name, right) {
    const s = normName(name) + "|" + U.key + "|" + right + "|benz-teach"; let h = 0x811c9dc5, out = "";
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    for (let i = 0; i < 6; i++) { out += ALPHA[h & 31]; h = h >>> 5; }
    return right + "-" + out.slice(0, 3) + "-" + out.slice(3);
  }
  function state() {   // {right, total, open: pages that still have something to do}
    let right = 0, total = 0; const open = [];
    U.ans.forEach((L, l) => { const a = read("-level-" + (l + 1)); total += L.length; right += L.filter((k, i) => a[i] === k).length; if (L.some((k, i) => !Number.isInteger(a[i]))) open.push(l); });
    const cs = read("-cs"), java = read("-java"); if (!U.tasks.every((t) => (cs[t] && cs[t].ok) || (java[t] && java[t].ok))) open.push(U.ans.length);
    // done of all: every answered question and every solved exercise is one step
    const ans = U.ans.map((L, l) => { const a = read("-level-" + (l + 1)); return L.filter((k, i) => Number.isInteger(a[i])).length; }).reduce((x, y) => x + y, 0);
    const sol = U.tasks.filter((t) => (cs[t] && cs[t].ok) || (java[t] && java[t].ok)).length;
    return { right, total, open, done: ans + sol, all: total + U.tasks.length };
  }
  const steps = document.getElementById("score") || document.getElementById("prog"), box = document.createElement("div"); box.id = "finish"; steps.after(box);
  const meter = document.createElement("div"); meter.className = "tmeter"; meter.id = "unitMeter";
  meter.innerHTML = '<div class="mtxt"></div><div class="mbar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div>'; steps.before(meter);
  const here = Math.max(0, PAGES.findIndex((p) => location.pathname.endsWith(p[0])));
  let last = "";
  const show = (h) => { if (h !== last) { box.innerHTML = h; last = h; return true; } return false; };
  function render() {
    const s = state(); let name = ""; try { name = localStorage.getItem(FKEY) || ""; } catch (e) {}
    const pc = s.done === s.all ? 100 : Math.min(99, Math.round(100 * s.done / s.all));
    meter.classList.toggle("full", pc === 100); meter.querySelector("i").style.width = pc + "%"; meter.querySelector(".mbar").setAttribute("aria-valuenow", pc);
    meter.querySelector(".mtxt").innerHTML = pc === 100 ? `🏆 100% · סיימתם את הנושא <bdi>${esc(U.title)}</bdi>` : `ההתקדמות בנושא <bdi>${esc(U.title)}</bdi>: ${pc}% · קוד הסיום מופיע ב-100%`;
    if (s.open.includes(here)) { show(""); return; }
    if (s.open.length) {
      show(`<div class="finish"><div>✓ סיימתם את הדף הזה. כדי לקבל את קוד הסיום למטלה בקלאסרום נשאר לסיים: ${s.open.map((l) => `<a href="${PAGES[l][0]}">${PAGES[l][1]}</a>`).join(", ")}.</div><div class="fnote">עובדים על הכל באותו מכשיר ובאותו דפדפן.</div></div>`); return;
    }
    if (name) {
      if (show(`<div class="finish"><div>🏆 סיימתם את כל התרגולים של <bdi>${esc(U.title)}</bdi>: ${s.right} תשובות נכונות מתוך ${s.total}. קוד הסיום של <b>${esc(name)}</b>:</div>
        <div class="fcode" dir="ltr" id="fCode">${finishCode(name, s.right)}</div>
        <div class="fnote">כתבו במטלה בקלאסרום, בהודעה, את <b>השם המלא</b> ואת <b>הקוד</b>, בדיוק כמו שהם כאן.</div><button class="linkbtn" id="fChange">זה לא השם שלי</button></div>`))
        document.getElementById("fChange").onclick = () => { try { localStorage.removeItem(FKEY); } catch (e) {} render(); };
      return;
    }
    if (show(`<div class="finish"><div>🏆 סיימתם את כל התרגולים של <bdi>${esc(U.title)}</bdi>! כתבו את השם המלא שלכם (כמו בקלאסרום) כדי לקבל קוד סיום:</div>
      <input class="outin" id="fName" placeholder="שם פרטי ושם משפחה" autocomplete="name"><button class="btn main" id="fGo">קבלת קוד סיום</button><div class="fnote" id="fMsg"></div></div>`))
      document.getElementById("fGo").onclick = () => {
        const n = document.getElementById("fName").value.trim().replace(/\s+/g, " ");
        if (normName(n).split(" ").length < 2) { document.getElementById("fMsg").textContent = "כתבו שם פרטי ושם משפחה."; return; }
        try { localStorage.setItem(FKEY, n); } catch (e) {} render();
      };
  }
  // both kinds of page rewrite their progress line after every answer
  new MutationObserver(render).observe(steps, { childList: true, characterData: true, subtree: true });
  addEventListener("storage", render); render();
})();

// code_color.js: colours in the code, shown and typed (Benzi TG 29.12.2026 06:56Z: «אפשר להוסיף צבעים בקוד עצמו פעולה בצבע שונה»).
// Shown code: the text inside pre / .code .ln gets coloured spans; inputs, blanks and marks inside it are not touched.
// Typed code: a coloured copy lies under the text box, whose own letters are transparent. If this file does not load,
// nothing is transparent and the page is as before. C# and Java share one list of words.
"use strict";
(function () {
  const KW = new Set(("abstract as base bool boolean break byte case catch char class const continue default do double else enum extends false final finally float for foreach get if implements in instanceof int interface internal is long namespace new null object out override package private protected public readonly ref return sealed set short static string struct super switch this throw throws true try using var virtual void while import").split(" "));
  const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d+(?:\.\d+)?[fdLmM]?\b)|([A-Za-z_]\w*)/g;
  const SOFT = new Set(["get", "set", "object", "base", "in", "out", "is", "as", "ref", "default", "final", "var"]);   // names in the other language
  function parts(s) {
    const out = []; let at = 0, m; TOK.lastIndex = 0;
    while ((m = TOK.exec(s))) {
      let c = m[1] ? "cc" : m[2] ? "cs" : m[3] ? "cn" : "";
      if (m[4]) {
        const call = /^\s*\(/.test(s.slice(TOK.lastIndex, TOK.lastIndex + 12)), dot = s[m.index - 1] === ".";
        if (KW.has(m[4]) && !(dot && m[4] !== "this") && !(SOFT.has(m[4]) && call && m[4] !== "base")) c = "ck";
        else if (call && !/\bnew\s+$/.test(s.slice(Math.max(0, m.index - 8), m.index))) c = "cf";
        else if (/^[A-Z]/.test(m[4]) && /[a-z]/.test(m[4])) c = dot ? "" : "ct";
      }
      if (!c) continue;
      if (m.index > at) out.push(["", s.slice(at, m.index)]);
      out.push([c, m[0]]); at = m.index + m[0].length;
    }
    if (at < s.length) out.push(["", s.slice(at)]);
    return out;
  }
  function draw(s) {
    const f = document.createDocumentFragment();
    for (const [c, t] of parts(s)) { if (!c) { f.append(t); continue; } const e = document.createElement("span"); e.className = c; e.textContent = t; f.append(e); }
    return f;
  }
  // ---- shown code
  const SEL = "pre, .code .ln, #given", DONE = ".cc,.cs,.cn,.ck,.cf,.ct,.kw,.fn,.nu,.st,.ffb,.fb,.edlayer,button,select,textarea,[data-plain]";
  function shown() {
    document.querySelectorAll(SEL).forEach((box) => {
      if (box.closest("[data-plain],.edlayer") || box.dataset.cc === box.textContent) return;
      const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), list = [];
      while (w.nextNode()) if (w.currentNode.data.trim() && !w.currentNode.parentElement.closest(DONE)) list.push(w.currentNode);
      for (const n of list) { const f = draw(n.data); if (f.childElementCount) n.replaceWith(f); }
      box.dataset.cc = box.textContent;
    });
  }
  // ---- typed code
  const ta = document.getElementById("code");
  if (ta && ta.tagName === "TEXTAREA" && ta.classList.contains("editor")) {
    const box = document.createElement("div"), lay = document.createElement("div"), inn = document.createElement("div");
    box.className = "edbox"; lay.className = "edlayer"; lay.setAttribute("aria-hidden", "true");
    ta.parentNode.insertBefore(box, ta); lay.append(inn); box.append(lay, ta);
    const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    let last = null;
    const move = () => { inn.style.transform = "translate(" + -ta.scrollLeft + "px," + -ta.scrollTop + "px)"; };
    const paint = () => { const v = ta.value; if (v !== last) { inn.replaceChildren(draw(v + "\n")); last = v; } move(); };
    const fit = () => {
      const c = getComputedStyle(ta);
      for (const k of ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "tabSize", "paddingTop", "paddingLeft"]) lay.style[k] = c[k];
      if (ios) lay.style.paddingLeft = parseFloat(c.paddingLeft) + 3 + "px";      // Safari on iOS adds 3px inside every text box
      paint();
    };
    // the page puts code into the box without an event (another exercise, reset): paint in the same moment
    const own = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value");
    Object.defineProperty(ta, "value", { configurable: true, get() { return own.get.call(ta); }, set(v) { own.set.call(ta, v); paint(); } });
    ta.addEventListener("input", paint); ta.addEventListener("scroll", move, { passive: true });
    new ResizeObserver(fit).observe(ta); setInterval(paint, 400);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    fit(); box.classList.add("on");
  }
  let due = 0;
  new MutationObserver(() => { if (!due) due = requestAnimationFrame(() => { due = 0; shown(); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  shown();
  window.__ccParts = parts;
})();

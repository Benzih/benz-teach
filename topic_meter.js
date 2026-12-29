// topic_meter.js: a progress meter on every topic card of a section page (Benzi TG 29.12.2026 09:32Z «תעשי מד התקדמות על כל נושא»).
// It only reads what the practice pages keep in localStorage. build.py writes TOPICS: id -> parts, each {n, ...} with
//   q: key         a quiz: {question number: picked answer}
//   c: [keys]      write-the-code: {exercise: {ok}} in one or two languages, solved in either counts once; skip = not required
//   s: key         a list of solved exercises
//   m: key         several quizzes under one key: {level: {question number: answer}}
// code = the page that shows the finish code of the topic when everything is done.
"use strict";
(function () {
  const TOPICS = {"recursion-1": {"parts": [{"s": "benzteach-recursion1-solved", "n": 5}, {"s": "benzteach-recursion1-p2-solved", "n": 5}, {"s": "benzteach-recursion1-p3-solved", "n": 10}, {"s": "benzteach-recursion1-p4-solved", "n": 10}, {"c": ["benzteach-recursion1-code", "benzteach-recursion1-code-java"], "n": 18, "skip": "sumdig"}]}, "complexity-1": {"parts": [{"q": "benzteach-complexity1-level-1", "n": 10}, {"q": "benzteach-complexity1-level-2", "n": 12}, {"q": "benzteach-complexity1-level-3", "n": 13}], "code": "quiz.html"}, "for-loops": {"parts": [{"s": "benzteach-for1-solved", "n": 13}, {"c": ["benzteach-forloops2-cs", "benzteach-forloops2-java"], "n": 10}]}, "arrays-1": {"parts": [{"c": ["benzteach-arrays1-cs", "benzteach-arrays1-java"], "n": 10}], "code": "code.html"}, "lists-1": {"parts": [{"c": ["benzteach-lists1-cs", "benzteach-lists1-java"], "n": 12}]}, "conditions": {"parts": [{"q": "benzteach-conditions-level-1", "n": 8}, {"q": "benzteach-conditions-level-2", "n": 8}, {"q": "benzteach-conditions-level-3", "n": 8}, {"c": ["benzteach-conditions-cs", "benzteach-conditions-java"], "n": 5}], "code": "quiz.html"}, "while-loops": {"parts": [{"q": "benzteach-while-loops-level-1", "n": 8}, {"q": "benzteach-while-loops-level-2", "n": 8}, {"q": "benzteach-while-loops-level-3", "n": 8}, {"q": "benzteach-while-loops-level-4", "n": 8}, {"c": ["benzteach-while-loops-cs", "benzteach-while-loops-java"], "n": 9}], "code": "quiz.html"}, "nested-loops": {"parts": [{"q": "benzteach-nested-loops-level-1", "n": 8}, {"q": "benzteach-nested-loops-level-2", "n": 8}, {"q": "benzteach-nested-loops-level-3", "n": 8}, {"c": ["benzteach-nested-loops-cs", "benzteach-nested-loops-java"], "n": 5}], "code": "quiz.html"}, "strings": {"parts": [{"q": "benzteach-strings-level-1", "n": 8}, {"q": "benzteach-strings-level-2", "n": 8}, {"q": "benzteach-strings-level-3", "n": 8}, {"c": ["benzteach-strings-cs", "benzteach-strings-java"], "n": 5}], "code": "quiz.html"}, "methods": {"parts": [{"q": "benzteach-methods-level-1", "n": 8}, {"q": "benzteach-methods-level-2", "n": 8}, {"q": "benzteach-methods-level-3", "n": 8}, {"c": ["benzteach-methods-cs", "benzteach-methods-java"], "n": 5}], "code": "quiz.html"}, "queue": {"parts": [{"q": "benzteach-queue-level-1", "n": 8}, {"q": "benzteach-queue-level-2", "n": 8}, {"q": "benzteach-queue-level-3", "n": 8}, {"c": ["benzteach-queue-cs", "benzteach-queue-java"], "n": 4}], "code": "quiz.html"}, "linked-list": {"parts": [{"q": "benzteach-linked-list-level-1", "n": 8}, {"q": "benzteach-linked-list-level-2", "n": 8}, {"q": "benzteach-linked-list-level-3", "n": 8}, {"c": ["benzteach-linked-list-cs", "benzteach-linked-list-java"], "n": 5}], "code": "quiz.html"}, "binary-tree": {"parts": [{"q": "benzteach-binary-tree-level-1", "n": 8}, {"q": "benzteach-binary-tree-level-2", "n": 8}, {"q": "benzteach-binary-tree-level-3", "n": 8}, {"c": ["benzteach-binary-tree-cs", "benzteach-binary-tree-java"], "n": 5}], "code": "quiz.html"}, "classes": {"parts": [{"q": "benzteach-classes-level-1", "n": 8}, {"q": "benzteach-classes-level-2", "n": 8}, {"q": "benzteach-classes-level-3", "n": 8}, {"c": ["benzteach-classes-cs", "benzteach-classes-java"], "n": 4}], "code": "quiz.html"}, "class-arrays": {"parts": [{"q": "benzteach-class-arrays-level-1", "n": 8}, {"q": "benzteach-class-arrays-level-2", "n": 8}, {"q": "benzteach-class-arrays-level-3", "n": 8}, {"c": ["benzteach-class-arrays-cs", "benzteach-class-arrays-java"], "n": 4}], "code": "quiz.html"}, "inheritance": {"parts": [{"q": "benzteach-inheritance-level-1", "n": 8}, {"q": "benzteach-inheritance-level-2", "n": 8}, {"q": "benzteach-inheritance-level-3", "n": 8}, {"c": ["benzteach-inheritance-cs", "benzteach-inheritance-java"], "n": 4}], "code": "quiz.html"}, "polymorphism": {"parts": [{"q": "benzteach-polymorphism-level-1", "n": 8}, {"q": "benzteach-polymorphism-level-2", "n": 8}, {"q": "benzteach-polymorphism-level-3", "n": 8}, {"c": ["benzteach-polymorphism-cs", "benzteach-polymorphism-java"], "n": 4}], "code": "quiz.html"}};
  let from = (k) => localStorage.getItem(k);
  const read = (k) => { try { return JSON.parse(from(k) || "null") || {}; } catch (e) { return {}; } };
  const picked = (o) => Object.keys(o).filter((k) => /^\d+$/.test(k) && Number.isInteger(o[k])).length;
  function done(p) {
    let d = 0;
    if (p.q) d = picked(read(p.q));
    else if (p.c) { const ok = new Set(); p.c.forEach((k) => { const o = read(k); Object.keys(o).forEach((x) => { if (o[x] && o[x].ok && !(p.skip && x.startsWith(p.skip))) ok.add(x); }); }); d = ok.size; }
    else if (p.s) { const a = read(p.s); d = Array.isArray(a) ? new Set(a).size : 0; }
    else if (p.m) { const o = read(p.m); d = Object.keys(o).reduce((t, l) => t + (o[l] && typeof o[l] === "object" ? picked(o[l]) : 0), 0); }
    return Math.min(d, p.n);
  }
  function sum(T) {
    const n = T.parts.reduce((a, p) => a + p.n, 0), d = T.parts.reduce((a, p) => a + done(p), 0);
    return { n, d, pc: d === n ? 100 : Math.min(99, Math.round(100 * d / n)) };
  }
  // the teacher page counts a pupil's saved keys with the same rule: get(key) -> the stored text or null
  window.btTopic = (id, get) => { const was = from; from = get; try { return sum(TOPICS[id]); } finally { from = was; } };
  window.btTopicIds = Object.keys(TOPICS);
  function render() {
    document.querySelectorAll(".topic[data-topic]").forEach((card) => {
      const T = TOPICS[card.dataset.topic]; if (!T) return;
      const { n, d, pc } = sum(T);
      let m = card.querySelector(".tmeter");
      if (!m) { m = document.createElement("div"); m.className = "tmeter"; m.innerHTML = '<div class="mtxt"></div><div class="mbar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div>'; card.querySelector("p").after(m); }
      m.classList.toggle("full", d === n);
      m.querySelector(".mbar").setAttribute("aria-valuenow", pc); m.querySelector("i").style.width = pc + "%";
      const t = m.querySelector(".mtxt"); t.textContent = d === n ? "🏆 100% · סיימתם את הנושא. " : `התקדמות: ${pc}% · ${d} מתוך ${n}`;
      if (d === n && T.code) { const a = document.createElement("a"); a.href = card.dataset.topic + "/" + T.code; a.textContent = "לקוד הסיום"; t.append(a); }
    });
  }
  render(); addEventListener("storage", render); addEventListener("pageshow", render);
  [1500, 4000, 8000].forEach((t) => setTimeout(render, t));     // signing in brings the progress of the account a little later
})();

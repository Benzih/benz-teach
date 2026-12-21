// cx1_tasks.js — the complexity (סיבוכיות) write-the-code exercises and their grader. DRAFT (21.12.2026), not published.
// Benzi: «שאלות כאלה שהם צריכים לכתוב את הקוד וזה יגיד להם זה אם זה טוב או לא טוב כמו ב leet code».
// Same engine and the same conventions as arr1_tasks.js / rec1_tasks.js (CsMini, C# + Java, LX for code words in Hebrew).
// The difference: every exercise has a REQUIRED complexity. After the small tests pass, the grader runs big inputs and
// compares CsMini's step count (ticks = loop iterations + method calls + allocated array cells, see csmini.js makeRunner)
// with a budget that a solution of the required complexity fits in, and a slower one does not.
"use strict";
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EXL = (...l) => `<div class="exl" dir="ltr">${l.join("<br>")}</div>`;
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const BIG_N = 1500;   // n*n/2 ~ 1.1M steps: under CsMini's 3M cap, so a quadratic solution gets its real step count
// tests: [args, expected, isBase, hint]. big: [{args(), label, exp, budget}] - run only after every small test passed.
const EX = [
 { id: "sum", cx: "O(n)", title: "1. סכום איברי המערך — O(n)",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr ומחזירה את סכום כל האיברים שבו. אם המערך ריק, יוחזר 0.<br>הסיבוכיות הנדרשת: <b>${C("O(n)")}</b>, כאשר n הוא אורך המערך.${EXL("{3, 5, 2} → 10", "{} → 0")}`,
   rt: "int", ps: "int[] arr", name: "sum",
   tests: [[[[]], 0, 1, "במערך ריק אין איברים, והסכום הוא 0. התחילו את הסכום מ-0."], [[[7]], 7, 1], [[[1, 2, 3, 4]], 10], [[[-3, 7, 0]], 4], [[[10, 20, 30, 40, 50]], 150]],
   big: [{ args: () => [range(BIG_N, (i) => i % 7)], label: `מערך באורך ${BIG_N}`, exp: range(BIG_N, (i) => i % 7).reduce((a, b) => a + b, 0), budget: 2 * BIG_N + 20 }],
   step: `מתחילים מסכום 0, ועוברים פעם אחת על כל המקומות במערך, מ-0 ועד ${C("arr.length - 1")} כולל.`,
   slow: "מספיק לעבור על המערך פעם אחת. לולאה בתוך לולאה היא כבר O(n²)." },
 { id: "pair", cx: "O(n)", title: "2. זוג שסכומו k במערך ממוין — O(n)",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr <b>ממוין בסדר עולה</b> ומספר k. היא מחזירה true אם יש במערך שני איברים <b>במקומות שונים</b> שסכומם k, ואחרת false.<br>הסיבוכיות הנדרשת: <b>${C("O(n)")}</b>. לולאה בתוך לולאה (כל זוג) היא O(n²), ולא תעבור.${EXL("{1, 3, 4, 6, 9}, k = 10 → true   (1 + 9, 4 + 6)", "{1, 3, 4, 6, 9}, k = 2 → false")}`,
   rt: "boolean", ps: "int[] arr, int k", name: "hasPairSum",
   tests: [[[[], 5], false, 1, "במערך ריק אין זוגות. ודאו שהקוד לא פונה לאיבר שלא קיים."], [[[5], 10], false, 1, "יש רק איבר אחד, ואסור לחבר איבר לעצמו. שני המקומות חייבים להיות שונים."],
           [[[1, 3, 4, 6, 9], 10], true], [[[1, 3, 4, 6, 9], 2], false, 0, "1 + 1 הוא 2, אבל זה אותו איבר פעמיים. שני המקומות חייבים להיות שונים."],
           [[[2, 2], 4], true, 0, "שני איברים שווים במקומות שונים הם זוג חוקי."], [[[1, 3, 4, 6, 9], 15], true, 0, "הזוג כאן הוא שני האיברים האחרונים. ודאו שהלולאה מגיעה עד הקצה."],
           [[[-5, -1, 0, 4, 8], 3], true], [[[-5, -1, 0, 4, 8], 100], false]],
   big: [{ args: () => [range(BIG_N, (i) => 2 * i), 2 * BIG_N - 1], label: `מערך ממוין באורך ${BIG_N}, בלי זוג מתאים`, exp: false, budget: 2 * BIG_N + 20 },
         { args: () => [range(BIG_N, (i) => 2 * i), 4 * BIG_N - 6], label: `מערך ממוין באורך ${BIG_N}, הזוג בסוף`, exp: true, budget: 2 * BIG_N + 20 }],
   step: `שני מצביעים: lo מתחיל ב-0 ו-hi מתחיל ב-${C("arr.length - 1")}. כל עוד ${C("lo &lt; hi")}: אם הסכום שווה ל-k מחזירים true; אם הוא קטן מ-k מקדמים את lo; אם הוא גדול מ-k מורידים את hi.`,
   slow: `השתמשו בכך שהמערך ממוין: שני מצביעים, אחד מההתחלה ואחד מהסוף. בכל צעד אחד מהם זז, ולכן יש לכל היותר n צעדים.` },
 { id: "digits", cx: "O(log n)", title: "3. מספר הספרות — O(log n)",
   text: `הפעולה מקבלת מספר שלם n שאינו שלילי ומחזירה כמה ספרות יש בו. למספר 0 יש ספרה אחת.<br>הסיבוכיות הנדרשת: <b>${C("O(log n)")}</b>. כל חלוקה ב-10 מורידה ספרה אחת, ולכן מספר הצעדים הוא כמספר הספרות.${EXL("4825 → 4", "0 → 1")}`,
   rt: "int", ps: "int n", name: "countDigits",
   tests: [[[0], 1, 1, "למספר 0 יש ספרה אחת. לולאת while (n > 0) לא נכנסת בכלל כש-n הוא 0, אז צריך לטפל בו (או להשתמש ב-do-while)."], [[7], 1, 1], [[10], 2, 0, "10 הוא מספר עם שתי ספרות. בדקו את התנאי: האם עוצרים מוקדם מדי?"],
           [[99], 2], [[100], 3], [[4825], 4], [[99999], 5]],
   // a linear scan to n must FINISH on the first big input (1M steps, under the 3M cap) so it is reported as slow, not as stuck
   big: [{ args: () => [1000000], label: "countDigits(1000000)", exp: 7, budget: 40 },
         { args: () => [1000000000], label: "countDigits(1000000000)", exp: 10, budget: 40 },
         { args: () => [2147483647], label: "countDigits(2147483647)", exp: 10, budget: 40,
           tip: `2147483647 הוא המספר הגדול ביותר ב-int. אם הקוד מכפיל משתנה ב-10 עד שהוא עובר את n, הכפל גולש מעבר ל-int והלולאה לא נגמרת. חלקו את n ב-10 במקום.` }],
   step: "סופרים כמה פעמים אפשר לחלק את n ב-10 עד שהוא נהיה 0. כל חלוקה היא ספרה אחת.",
   slow: "אל תעברו על כל המספרים מ-1 עד n: זה O(n). חלקו את n ב-10 בכל צעד, ואז מספר הצעדים הוא מספר הספרות, כלומר O(log n)." },
 { id: "repeat", cx: "O(n)", title: "4. האם יש ערך שחוזר — O(n) עם מערך מונים",
   text: `הפעולה מקבלת מערך arr שכל איבריו הם מספרים שלמים <b>בין 0 ל-99</b>. היא מחזירה true אם יש ערך שמופיע במערך יותר מפעם אחת, ואחרת false.<br>הסיבוכיות הנדרשת: <b>${C("O(n)")}</b>. רמז: מערך מונים ${C("new int[100]")}, שבו ${C("count[v]")} סופר כמה פעמים הופיע הערך v.${EXL("{4, 1, 7} → false", "{4, 1, 4} → true")}`,
   rt: "boolean", ps: "int[] arr", name: "hasRepeat",
   tests: [[[[]], false, 1], [[[5]], false, 1], [[[0, 0]], true, 0, "הערך 0 חוזר. ודאו שהמונה של 0 נבדק כמו כל ערך אחר."],
           [[[99, 1, 99]], true, 0, `הערך 99 הוא המקום האחרון במערך המונים, ולכן צריך מערך בגודל 100: ${C("new int[100]")}.`],
           [[[3, 1, 2]], false], [[[4, 1, 4]], true, 0, "האיברים השווים לא צמודים זה לזה. בדיקה של שכנים בלבד לא מספיקה."], [[[7, 7, 7]], true],
           [[range(100, (i) => 99 - i)], false, 0, "כל 100 הערכים מופיעים פעם אחת בדיוק, אז אין ערך שחוזר."]],
   big: [{ args: () => [range(100, (i) => i)], label: "100 ערכים שונים (0 עד 99)", exp: false, budget: 450 },
         { args: () => [range(100, (i) => i).concat([37])], label: "0 עד 99, ואז 37 שוב בסוף", exp: true, budget: 450 }],
   step: `מערך מונים ${C("int[] count = new int[100]")}. עוברים פעם אחת על arr: לכל ערך v מוסיפים 1 ל-${C("count[v]")}, ואם המונה כבר היה גדול מ-0, מחזירים true. בסוף מחזירים false.`,
   slow: `השוואה של כל זוג היא O(n²). במקום לחפש, זכרו מה כבר ראיתם: ${C("count[v]")} אומר מיד אם הערך v כבר הופיע.` },
];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Two languages, exactly as arr1_tasks.js: Java names camelCase, C# PascalCase, bool/boolean, .Length/.length.
const DEFAULT_LANG = "cs";
const LANGS = { cs: "C#", java: "Java" };
const langOf = (v) => (v === "cs" || v === "java" ? v : DEFAULT_LANG);
const nameIn = (n, lang) => (langOf(lang) === "java" ? n[0].toLowerCase() : n[0].toUpperCase()) + n.slice(1);
const tyIn = (t, lang) => (langOf(lang) === "java" ? t.replace(/\bbool\b/g, "boolean") : t.replace(/\bboolean\b/g, "bool"));
function LX(s, lang) {
  s = String(s);
  if (langOf(lang) === "java") s = s.replace(/\.Length\b/g, ".length");
  else s = s.replace(/\.length\b(?!\()/g, ".Length");
  for (const e of EX) s = s.split(e.name + "(").join(nameIn(e.name, lang) + "(");
  return s;
}
const fname = (ex, lang) => nameIn(ex.name, lang);
const sigOf = (ex, lang) => `${tyIn(ex.rt, lang)} ${fname(ex, lang)}(${tyIn(ex.ps, lang)})`;
const skeleton = (ex, lang) => `public static ${sigOf(ex, lang)}\n{\n    \n}\n`;
const TOTAL = EX.length;
function fmt(v) {
  if (Array.isArray(v)) return "{" + v.map(fmt).join(", ") + "}";
  if (typeof v === "boolean") return v ? "true" : "false";
  return String(v);
}
const short = (v) => { const t = fmt(v); return t.length > 60 ? t.slice(0, 40) + " … }" : t; };
const call = (ex, args, lang) => fname(ex, lang) + "(" + args.map(short).join(", ") + ")";
const same = (got, exp) => Array.isArray(exp) ? Array.isArray(got) && got.length === exp.length && got.every((x, i) => same(x, exp[i])) : got === exp;
const copy = (a) => a.map((x) => (Array.isArray(x) ? x.slice() : x));
const num = (n) => Number(n).toLocaleString("en-US");
const KIND = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה מהמערך", mem: "מערך גדול מדי", null: "null", noret: "לא הוחזר ערך", crash: "שגיאה" };

// Returns {ok, html, slow}. Pure function of the code: the page and the tests both use it.
function grade(ex, code, lang) {
  lang = langOf(lang); const JAVA = lang === "java";
  const fn = fname(ex, lang), bad = (m) => ({ ok: false, html: '<div class="say wrong">' + m + "</div>" });
  let comp;
  try { comp = CsMini.compile(code, JAVA ? { lang: "java" } : undefined); }
  catch (e) {
    if (e && e.cs) return bad(`❌ הקוד לא מתקמפל${e.line ? " (שורה " + e.line + ")" : ""}:<br><b>${esc(e.message)}</b>`);
    return bad("❌ הקוד לא מתקמפל: " + esc(e && e.message || e));
  }
  const m = comp.methods[fn];
  if (!m) return bad(`❌ לא מצאתי פעולה בשם <code class="ltr">${fn}</code>. השם צריך להיות בדיוק כך (אותיות גדולות וקטנות חשובות).`);
  const canon = (t) => tyIn(t, "cs");
  const want = ex.ps.split(",").map((s) => canon(s.trim().split(/\s+/)[0]));
  if (m.params.length !== want.length || m.params.some((q, i) => canon(q.type) !== want[i]) || canon(m.rt) !== canon(ex.rt))
    return bad(`❌ החתימה של הפעולה צריכה להיות <code class="ltr">${sigOf(ex, lang)}</code>.`);
  let run;
  try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let firstFail = null;
  for (const [args, exp, isBase, tip] of ex.tests) {
    const a = copy(args), r = run(fn, a);
    let pass = false, gotTxt;
    if (r.ok) {
      pass = same(r.value, exp); gotTxt = r.value === undefined ? "לא הוחזר ערך" : fmt(r.value);
      if (a.some((x, i) => Array.isArray(x) && !same(x, args[i]))) { pass = false; gotTxt += " (והמערך השתנה)"; }
    } else gotTxt = KIND[r.kind] || r.kind;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr">${esc(call(ex, args, lang))}</td><td class="ltr">${esc(fmt(exp))}</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !firstFail) firstFail = { r, args, exp, isBase, tip };
  }
  // big inputs: only when every small test passed (a wrong answer is reported as wrong, not as slow)
  // a big input that never ends counts as SLOW only if no earlier big input was solved in time; after one was, it is a bug
  let slowFail = null, anyFast = false;
  if (!firstFail) for (const b of ex.big) {
    const args = b.args(), r = run(fn, copy(args));
    const right = r.ok && same(r.value, b.exp), fast = r.ok && r.ticks <= b.budget;
    const pass = right && fast;
    if (pass) anyFast = true;
    const gotTxt = !r.ok ? (r.kind === "loop" ? `יותר מ-${num(3000000)} צעדים` : KIND[r.kind] || r.kind) : `${fmt(r.value)} · ${num(r.ticks)} צעדים`;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td>${esc(LX(b.label, lang))}</td><td class="ltr">${esc(fmt(b.exp))} · עד ${num(b.budget)} צעדים</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !slowFail) slowFail = { b, r, right, stuck: !r.ok && r.kind === "loop" && anyFast };
  }
  const table = `<div class="tscroll"><table class="trace"><tr><th>קריאה</th><th>צריך להחזיר</th><th>הפעולה שלכם החזירה</th></tr>${rows.join("")}</table></div>`;
  if (!firstFail && !slowFail) return { ok: true, html: `<div class="say go">✓ כל הבדיקות עברו, גם בזמן: הפתרון שלכם ב-<span class="ltr" dir="ltr">${ex.cx}</span>. כל הכבוד!</div>` + table };
  if (!firstFail) {
    const s = slowFail;
    if (s.stuck) return { ok: false, html: `<div class="say wrong">✗ על הקלט ${esc(LX(s.b.label, lang))} הלולאה לא נגמרת, למרות שעל קלט גדול אחר הפעולה הייתה מהירה.<br>💡 ${LX(s.b.tip || "משהו בתנאי של הלולאה לא משתנה כמו שצריך. בדקו גלישה מעבר לגבולות int.", lang)}</div>` + table };
    if (s.r.ok && !s.right) return { ok: false, html: `<div class="say wrong">✗ על הקלט הגדול (${esc(LX(s.b.label, lang))}) צריך לחזור <span class="ltr">${esc(fmt(s.b.exp))}</span>, והפעולה החזירה <span class="ltr">${esc(fmt(s.r.value))}</span>.<br>💡 ${LX(ex.step, lang)}</div>` + table };
    if (!s.r.ok && s.r.kind !== "loop") return { ok: false, html: `<div class="say wrong">✗ על הקלט הגדול (${esc(LX(s.b.label, lang))}) הפעולה נכשלה: ${esc(KIND[s.r.kind] || s.r.kind)}.<br>💡 ${LX(ex.step, lang)}</div>` + table };
    const did = s.r.ok ? `ביצעה ${num(s.r.ticks)} צעדים` : `ביצעה יותר מ-${num(3000000)} צעדים ונעצרה`;
    return { ok: false, slow: true, html: `<div class="say wrong">⏱️ התשובות נכונות, אבל הפתרון איטי מדי. על ${esc(LX(s.b.label, lang))} הפעולה ${did}, ופתרון ב-<span class="ltr" dir="ltr">${ex.cx}</span> צריך לכל היותר ${num(s.b.budget)}.<br>💡 ${LX(ex.slow, lang)}<br><span class="muted">צעד = סיבוב אחד של לולאה, קריאה אחת לפעולה, או תא אחד במערך חדש.</span></div>` + table };
  }
  const f = firstFail; let hint;
  if (!f.r.ok && f.r.kind === "stack") hint = "🔁 הרקורסיה לא נעצרת. בדקו את תנאי העצירה, ושכל קריאה מתקרבת אליו.";
  else if (!f.r.ok && f.r.kind === "loop") hint = "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה בתוך הלולאה.";
  else if (!f.r.ok && f.r.kind === "index") hint = `📏 פניתם למקום שלא קיים במערך. המקומות במערך הם מ-0 ועד ${C("arr.length - 1")} בלבד.`;
  else if (!f.r.ok && f.r.kind === "noret") hint = JAVA ? "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-Java זו שגיאת קומפילציה: «missing return statement»."
                                                    : "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-C# זו שגיאת קומפילציה: «not all code paths return a value».";
  else if (!f.r.ok && f.r.kind === "div0") hint = "יש חלוקה ב-0. בדקו מה המכנה בקריאה הזו.";
  else if (f.tip) hint = "💡 " + f.tip;
  else hint = "💡 " + ex.step;
  hint = LX(hint, lang);
  return { ok: false, html: `<div class="say wrong">✗ <span class="ltr">${esc(call(ex, f.args, lang))}</span> צריך להחזיר <span class="ltr">${esc(fmt(f.exp))}</span>.<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, TOTAL, grade, fname, esc, fmt, skeleton, sigOf, LX, LANGS, DEFAULT_LANG, langOf };

// made by units/engine.py from units/methods.py and cx1_tasks.js: change it there
"use strict";
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EX = [
 {
  "id": "average",
  "stars": 1,
  "title": "1. ממוצע מעל 60 ⭐",
  "text": "הפעולה מקבלת שלושה ציונים שלמים ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם הממוצע שלהם הוא 60 לפחות, ואחרת <code class=\"ltr\" dir=\"ltr\">false</code>.<div class=\"exl\" dir=\"ltr\">passed(50, 60, 70) → true<br>passed(59, 60, 60) → false</div>",
  "rt": "boolean",
  "ps": "int a, int b, int c",
  "name": "passed",
  "step": "ממוצע של 60 לפחות פירושו סכום של 180 לפחות. כך אין צורך לחלק ואין בעיה של חלוקה בשלמים.",
  "tests": [
   [
    [
     50,
     60,
     70
    ],
    true,
    0
   ],
   [
    [
     59,
     60,
     60
    ],
    false,
    0,
    "הסכום הוא 179, והממוצע קצת פחות מ-60."
   ],
   [
    [
     100,
     100,
     0
    ],
    true,
    0
   ],
   [
    [
     60,
     60,
     60
    ],
    true,
    0,
    "בדיוק 60 נחשב."
   ],
   [
    [
     0,
     0,
     100
    ],
    false,
    0
   ]
  ],
  "big": []
 },
 {
  "id": "sumbetween",
  "stars": 1,
  "title": "2. סכום בין שני מספרים ⭐",
  "text": "הפעולה מקבלת שני מספרים שלמים, <code class=\"ltr\" dir=\"ltr\">a</code> ו-<code class=\"ltr\" dir=\"ltr\">b</code>, כאשר a קטן מ-b או שווה לו. היא מחזירה את סכום כל המספרים מ-a עד b, כולל שניהם.<div class=\"exl\" dir=\"ltr\">sumBetween(3, 6) → 18<br>sumBetween(5, 5) → 5</div>",
  "rt": "int",
  "ps": "int a, int b",
  "name": "sumBetween",
  "step": "לולאה מ-a עד b כולל, ובכל סיבוב מוסיפים את i לסכום.",
  "tests": [
   [
    [
     3,
     6
    ],
    18,
    0
   ],
   [
    [
     5,
     5
    ],
    5,
    0
   ],
   [
    [
     1,
     10
    ],
    55,
    0
   ],
   [
    [
     -3,
     3
    ],
    0,
    0
   ],
   [
    [
     -4,
     -2
    ],
    -9,
    0
   ]
  ],
  "big": []
 },
 {
  "id": "isprime",
  "stars": 2,
  "title": "3. האם המספר ראשוני ⭐⭐",
  "text": "הפעולה מקבלת מספר שלם חיובי <code class=\"ltr\" dir=\"ltr\">n</code> ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם הוא ראשוני, ואחרת <code class=\"ltr\" dir=\"ltr\">false</code>. המספר 1 אינו ראשוני.<div class=\"exl\" dir=\"ltr\">isPrime(7) → true<br>isPrime(9) → false</div>",
  "rt": "boolean",
  "ps": "int n",
  "name": "isPrime",
  "step": "אם n קטן מ-2 מחזירים false. עוברים על d מ-2 ועד לפני n: אם n מתחלק ב-d מחזירים false. רק אחרי שהלולאה נגמרה מחזירים true.",
  "tests": [
   [
    [
     7
    ],
    true,
    0
   ],
   [
    [
     9
    ],
    false,
    0,
    "9 מתחלק ב-3. אל תחזירו true לפני שבדקתם את כל המחלקים."
   ],
   [
    [
     1
    ],
    false,
    0,
    "1 אינו ראשוני."
   ],
   [
    [
     2
    ],
    true,
    0,
    "2 הוא הראשוני הקטן ביותר."
   ],
   [
    [
     4
    ],
    false,
    0
   ],
   [
    [
     35
    ],
    false,
    0
   ],
   [
    [
     97
    ],
    true,
    0
   ]
  ],
  "big": []
 },
 {
  "id": "countprimes",
  "stars": 2,
  "title": "4. פעולה שנעזרת בפעולה ⭐⭐",
  "text": "הפעולה מקבלת שני מספרים שלמים חיוביים, <code class=\"ltr\" dir=\"ltr\">a</code> ו-<code class=\"ltr\" dir=\"ltr\">b</code>, ומחזירה כמה מספרים <b>מושלמים</b> יש מ-a עד b כולל. מספר מושלם שווה לסכום המחלקים שלו שקטנים ממנו, למשל 6 = 1 + 2 + 3. מומלץ לכתוב פעולת עזר שבודקת מספר אחד.<div class=\"exl\" dir=\"ltr\">countPerfect(1, 10) → 1   (6)<br>countPerfect(1, 100) → 2   (6, 28)</div>",
  "rt": "int",
  "ps": "int a, int b",
  "name": "countPerfect",
  "step": "פעולת העזר מחברת את כל המחלקים של n שקטנים ממנו ובודקת אם הסכום שווה ל-n. הפעולה הראשית עוברת מ-a עד b וסופרת.",
  "tests": [
   [
    [
     1,
     10
    ],
    1,
    0
   ],
   [
    [
     1,
     100
    ],
    2,
    0
   ],
   [
    [
     6,
     6
    ],
    1,
    0,
    "גם הקצוות נבדקים."
   ],
   [
    [
     1,
     1
    ],
    0,
    0,
    "ל-1 אין מחלקים שקטנים ממנו, ולכן הוא לא מושלם."
   ],
   [
    [
     7,
     27
    ],
    0,
    0
   ],
   [
    [
     1,
     500
    ],
    3,
    0
   ]
  ],
  "big": []
 },
 {
  "id": "nextpal",
  "stars": 3,
  "title": "5. הפלינדרום הבא ⭐⭐⭐",
  "text": "מספר הוא פלינדרום אם הוא נקרא אותו דבר משני הצדדים, למשל 1331 או 7. הפעולה מקבלת מספר שלם חיובי <code class=\"ltr\" dir=\"ltr\">n</code> ומחזירה את הפלינדרום הקטן ביותר ש<b>גדול</b> מ-n.<div class=\"exl\" dir=\"ltr\">nextPalindrome(123) → 131<br>nextPalindrome(9) → 11</div>",
  "rt": "int",
  "ps": "int n",
  "name": "nextPalindrome",
  "step": "כתבו פעולת עזר שהופכת מספר. בפעולה הראשית מתחילים מ-<code class=\"ltr\" dir=\"ltr\">n + 1</code> ומתקדמים ב-1 עד שהמספר שווה להיפוך שלו.",
  "tests": [
   [
    [
     123
    ],
    131,
    0
   ],
   [
    [
     9
    ],
    11,
    0
   ],
   [
    [
     131
    ],
    141,
    0,
    "צריך מספר שגדול מ-n, גם אם n עצמו הוא פלינדרום."
   ],
   [
    [
     1
    ],
    2,
    0
   ],
   [
    [
     99
    ],
    101,
    0
   ],
   [
    [
     999
    ],
    1001,
    0
   ],
   [
    [
     1221
    ],
    1331,
    0
   ]
  ],
  "big": []
 }
];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Two languages, exactly as arr1_tasks.js: Java names camelCase, C# PascalCase, bool/boolean, .Length/.length.
const DEFAULT_LANG = "java";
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
  if (typeof v === "string") return '"' + v + '"';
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
  if (!firstFail && !slowFail) return { ok: true, html: `<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>` + table };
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

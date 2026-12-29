// made by units/engine.py from units/conditions.py and forc_tasks.js: change it there
"use strict";
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EX = [
 {
  "id": "bigger",
  "stars": 1,
  "title": "1. הגדול מבין שניים ⭐",
  "vars": [
   "a",
   "b"
  ],
  "types": [
   "int",
   "int"
  ],
  "sample": [
   3,
   8
  ],
  "forbid": [],
  "text": "נתונים שני מספרים שלמים a ו-b. הדפיסו את הגדול מביניהם. אם הם שווים, הדפיסו את אחד מהם.<div class=\"exl\" dir=\"ltr\">a = 3, b = 8  →  8<br>a = 5, b = 5  →  5</div>",
  "step": "אם <code class=\"ltr\" dir=\"ltr\">a &gt; b</code> מדפיסים את a, ואחרת מדפיסים את b.",
  "tests": [
   [
    [
     3,
     8
    ],
    8,
    0
   ],
   [
    [
     8,
     3
    ],
    8,
    0
   ],
   [
    [
     5,
     5
    ],
    5,
    0,
    "כשהמספרים שווים מדפיסים את אחד מהם, פעם אחת."
   ],
   [
    [
     -4,
     -9
    ],
    -4,
    0,
    "גם במספרים שליליים: מינוס 4 גדול ממינוס 9."
   ],
   [
    [
     0,
     -1
    ],
    0,
    0
   ]
  ]
 },
 {
  "id": "ticket",
  "stars": 1,
  "title": "2. מחיר כרטיס ⭐",
  "vars": [
   "age"
  ],
  "types": [
   "int"
  ],
  "sample": [
   4
  ],
  "forbid": [],
  "text": "נתון גיל age. הדפיסו את מחיר הכרטיס לקולנוע: עד גיל 5 (כולל) המחיר 0, מגיל 6 עד 17 המחיר 20, מגיל 18 עד 64 המחיר 40, ומגיל 65 ומעלה המחיר 25.<div class=\"exl\" dir=\"ltr\">age = 4  →  0<br>age = 17  →  20<br>age = 70  →  25</div>",
  "step": "בודקים מהגיל הקטן לגדול עם <code class=\"ltr\" dir=\"ltr\">else if</code>, ובכל שלב מדפיסים את המחיר המתאים.",
  "tests": [
   [
    [
     4
    ],
    0,
    0
   ],
   [
    [
     5
    ],
    0,
    0,
    "גיל 5 עדיין חינם."
   ],
   [
    [
     6
    ],
    20,
    0,
    "מגיל 6 משלמים 20."
   ],
   [
    [
     17
    ],
    20,
    0
   ],
   [
    [
     18
    ],
    40,
    0,
    "מגיל 18 משלמים 40."
   ],
   [
    [
     64
    ],
    40,
    0
   ],
   [
    [
     65
    ],
    25,
    0,
    "מגיל 65 המחיר הוא 25."
   ],
   [
    [
     90
    ],
    25,
    0
   ],
   [
    [
     0
    ],
    0,
    0
   ]
  ]
 },
 {
  "id": "triangle",
  "stars": 2,
  "title": "3. האם זה משולש? ⭐⭐",
  "vars": [
   "a",
   "b",
   "c"
  ],
  "types": [
   "int",
   "int",
   "int"
  ],
  "sample": [
   3,
   4,
   5
  ],
  "forbid": [],
  "text": "נתונים שלושה מספרים שלמים a, b, c. הדפיסו yes אם אפשר לבנות מהם משולש, ואחרת הדפיסו no. אפשר לבנות משולש רק אם הסכום של <b>כל</b> שתי צלעות גדול מהצלע השלישית.<div class=\"exl\" dir=\"ltr\">a = 3, b = 4, c = 5  →  yes<br>a = 1, b = 2, c = 8  →  no</div>",
  "step": "שלושה תנאים שמחוברים עם <code class=\"ltr\" dir=\"ltr\">&amp;&amp;</code>, אחד לכל זוג צלעות.",
  "tests": [
   [
    [
     3,
     4,
     5
    ],
    "yes",
    0
   ],
   [
    [
     1,
     2,
     8
    ],
    "no",
    0
   ],
   [
    [
     8,
     1,
     2
    ],
    "no",
    0,
    "הצלע הארוכה יכולה להיות גם הראשונה. בדקו את כל שלושת הזוגות."
   ],
   [
    [
     2,
     9,
     3
    ],
    "no",
    0,
    "הצלע הארוכה יכולה להיות גם האמצעית."
   ],
   [
    [
     2,
     3,
     5
    ],
    "no",
    0,
    "הסכום צריך להיות גדול ממש, ולא שווה."
   ],
   [
    [
     5,
     5,
     5
    ],
    "yes",
    0
   ]
  ]
 },
 {
  "id": "middle",
  "stars": 2,
  "title": "4. המספר האמצעי ⭐⭐",
  "vars": [
   "a",
   "b",
   "c"
  ],
  "types": [
   "int",
   "int",
   "int"
  ],
  "sample": [
   7,
   2,
   5
  ],
  "forbid": [],
  "text": "נתונים שלושה מספרים שלמים <b>שונים</b> זה מזה. הדפיסו את האמצעי: זה שיש אחד קטן ממנו ואחד גדול ממנו.<div class=\"exl\" dir=\"ltr\">a = 7, b = 2, c = 5  →  5<br>a = 1, b = 2, c = 3  →  2</div>",
  "step": "a הוא האמצעי אם הוא בין b ל-c: או <code class=\"ltr\" dir=\"ltr\">b &lt; a &amp;&amp; a &lt; c</code>, או <code class=\"ltr\" dir=\"ltr\">c &lt; a &amp;&amp; a &lt; b</code>. בודקים כך גם את b, ואם אף אחד מהם לא האמצעי, זה c.",
  "tests": [
   [
    [
     7,
     2,
     5
    ],
    5,
    0
   ],
   [
    [
     1,
     2,
     3
    ],
    2,
    0
   ],
   [
    [
     3,
     2,
     1
    ],
    2,
    0
   ],
   [
    [
     2,
     1,
     3
    ],
    2,
    0
   ],
   [
    [
     2,
     3,
     1
    ],
    2,
    0
   ],
   [
    [
     1,
     3,
     2
    ],
    2,
    0
   ],
   [
    [
     3,
     1,
     2
    ],
    2,
    0
   ],
   [
    [
     -5,
     0,
     -9
    ],
    -5,
    0
   ]
  ]
 },
 {
  "id": "days",
  "stars": 3,
  "title": "5. כמה ימים בחודש? ⭐⭐⭐",
  "vars": [
   "month",
   "year"
  ],
  "types": [
   "int",
   "int"
  ],
  "sample": [
   4,
   2025
  ],
  "forbid": [],
  "text": "נתונים חודש month (1 עד 12) ושנה year. הדפיסו כמה ימים יש בחודש. בחודשים 4, 6, 9, 11 יש 30 ימים. בחודש 2 יש 28 ימים, ובשנה מעוברת 29. בשאר החודשים יש 31. שנה היא מעוברת אם היא מתחלקת ב-4 ולא ב-100, או אם היא מתחלקת ב-400.<div class=\"exl\" dir=\"ltr\">month = 4, year = 2025  →  30<br>month = 2, year = 2024  →  29<br>month = 2, year = 1900  →  28</div>",
  "step": "קודם מטפלים בחודש 2: <code class=\"ltr\" dir=\"ltr\">year % 4 == 0 &amp;&amp; year % 100 != 0 || year % 400 == 0</code>. אחר כך בחודשים של 30 ימים, ובסוף, ב-<code class=\"ltr\" dir=\"ltr\">else</code>, מדפיסים 31.",
  "tests": [
   [
    [
     4,
     2025
    ],
    30,
    0
   ],
   [
    [
     1,
     2025
    ],
    31,
    0
   ],
   [
    [
     6,
     2025
    ],
    30,
    0
   ],
   [
    [
     9,
     2025
    ],
    30,
    0
   ],
   [
    [
     11,
     2025
    ],
    30,
    0
   ],
   [
    [
     12,
     2025
    ],
    31,
    0
   ],
   [
    [
     2,
     2025
    ],
    28,
    0
   ],
   [
    [
     2,
     2024
    ],
    29,
    0,
    "2024 מתחלקת ב-4 ולא ב-100, ולכן היא מעוברת."
   ],
   [
    [
     2,
     1900
    ],
    28,
    0,
    "1900 מתחלקת ב-100 ולא ב-400, ולכן היא לא מעוברת."
   ],
   [
    [
     2,
     2000
    ],
    29,
    0,
    "2000 מתחלקת ב-400, ולכן היא מעוברת."
   ]
  ]
 }
];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Two languages, as in the arrays unit: Java (default) and C#. Java prints with System.out.println and prints booleans as
// true / false; C# prints with Console.WriteLine and prints them as True / False.
const DEFAULT_LANG = "java";
const LANGS = { cs: "C#", java: "Java" };
const langOf = (v) => (v === "cs" || v === "java" ? v : DEFAULT_LANG);
const PRINT = { java: "System.out.println", cs: "Console.WriteLine" };
// code words inside a Hebrew text / hint / title, in the active language
function LX(s, lang) {
  s = String(s);
  if (langOf(lang) === "java") return s.replace(/\bMath\.(Abs|Max|Min|Pow|Sqrt)\b/g, (w, f) => "Math." + f.toLowerCase()).split("Console.WriteLine").join("System.out.println");
  return s.replace(/\bMath\.(abs|max|min|pow|sqrt)\b/g, (w, f) => "Math." + f[0].toUpperCase() + f.slice(1)).split("System.out.println").join("Console.WriteLine")
    .replace(/>(true|false)</g, (w, b) => ">" + b[0].toUpperCase() + b.slice(1) + "<").replace(/→ {2}(true|false)\b/g, (w, b) => "→  " + b[0].toUpperCase() + b.slice(1))
    .replace(/\bString\b/g, "string").replace(/\bboolean\b/g, "bool");
}
const fname = () => "__solve";   // the hidden wrapper, never shown
// the locked lines above the editor: the input variables with values (the sample, or one test's values)
const NOTE = "// בבדיקה הערכים מתחלפים";
const tyIn = (t, lang) => (langOf(lang) === "cs" ? { String: "string", boolean: "bool" }[t] || t : t);
const lit = (v, t) => (t === "String" ? '"' + v + '"' : t === "char" ? "'" + v + "'" : t === "double" && Number.isInteger(v) ? v + ".0" : String(v));
const givenLines = (ex, vals, lang) => ex.vars.map((v, i) => `${tyIn(ex.types[i], lang)} ${v} = ${lit((vals || ex.sample)[i], ex.types[i])};`);
const skeleton = (ex, lang) => `// כתבו כאן את הקוד, ובסוף הדפיסו את התשובה\n// ${PRINT[langOf(lang)]}(...)\n\n`;
const TOTAL = EX.length;
// what the right program prints for an expected value, in this language
const outOf = (v, lang) => (typeof v === "boolean" ? (langOf(lang) === "cs" ? (v ? "True" : "False") : (v ? "true" : "false")) : String(v));
const valsTxt = (ex, vals) => ex.vars.map((v, i) => `${v} = ${lit(vals[i], ex.types[i])}`).join(", ");
function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/"(\\.|[^"\\])*"/g, '""').replace(/'(\\.|[^'\\])'/g, "' '"); }
const HEAD_LINES = 2;   // the wrapper's lines before the student's first line
const wrap = (ex, code, lang) => `public static void __solve(${ex.vars.map((v, i) => tyIn(ex.types[i], lang) + " " + v).join(", ")})\n{\n${code}\n}\n`;

// Returns {ok, html}. Pure function of the code: the page and the tests both use it.
function grade(ex, code, lang) {
  lang = langOf(lang); const JAVA = lang === "java";
  const bad = (m) => ({ ok: false, html: '<div class="say wrong">' + LX(m, lang) + "</div>" });
  const clean = stripComments(code);
  if (/\b(class|static|void)\b/.test(clean) || /\bmain\s*\(/.test(clean))
    return bad("❌ כתבו רק את הקוד עצמו, בלי class ובלי main. הנתונים כבר מוגדרים למעלה, והקוד שלכם בא מיד אחריהם.");
  let comp;
  try { comp = CsMini.compile(wrap(ex, code, lang), JAVA ? { lang: "java" } : undefined); }
  catch (e) {
    const ln = e && e.line ? e.line - HEAD_LINES : 0, n = code.split("\n").length;
    let m = String(e && e.message || e).split("__solve").join("הקוד");
    if (/void/.test(m) && /מחזירה|להחזיר/.test(m)) m = "כאן לא כותבים return עם ערך. את התשובה מדפיסים עם System.out.println";
    for (const v of ex.vars) if (m === `המשתנה ${v} כבר הוגדר`) m = `המשתנה ${v} כבר מוגדר למעלה, בנתונים. משתמשים בו כמו שהוא, בלי להגדיר אותו שוב`;
    if (e && e.cs) return bad(`❌ הקוד לא מתקמפל${ln >= 1 && ln <= n ? " (שורה " + ln + ")" : ""}:<br><b>${esc(m)}</b>`);
    return bad("❌ הקוד לא מתקמפל: " + esc(m));
  }
  const m = comp.methods.__solve;
  for (const [op, msg] of ex.forbid || []) if (clean.includes(op)) return bad("❌ " + msg + ".");
  if (m.recursive || Object.keys(comp.methods).length > 1) return bad("❌ כתבו רק את הקוד עצמו, בלי class ובלי main. הנתונים כבר מוגדרים למעלה, והקוד שלכם בא מיד אחריהם.");
  let run;
  try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let firstFail = null;
  for (const [vals, exp, isBase, tip] of ex.tests) {
    const r = run("__solve", vals.map((v, i) => (ex.types[i] === "char" ? v.charCodeAt(0) : v))), want = outOf(exp, lang);
    const lines = r.out ? r.out.replace(/\s+$/, "").split("\n").map((l) => l.replace(/\s+$/, "")) : [];
    const printed = lines.length === 1 && lines[0] === "" ? [] : lines;
    let pass = false, gotTxt, why = "";
    if (!r.ok) gotTxt = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה", mem: "זיכרון", null: "null", crash: "שגיאה" }[r.kind] || r.kind;
    else if (!printed.length) { gotTxt = "לא הודפס כלום"; why = "none"; }
    else if (printed.length > 1) { gotTxt = printed.slice(0, 4).join(" ⏎ ") + (printed.length > 4 ? " …" : ""); why = "many"; }
    else { gotTxt = printed[0]; pass = printed[0] === want; }
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr">${esc(valsTxt(ex, vals))}</td><td class="ltr">${esc(want)}</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && (!firstFail || (why === "many" && firstFail.why !== "many"))) firstFail = { r, vals, want, isBase, tip, why };   // printing many lines is the root cause: say it first
  }
  const table = `<div class="tscroll"><table class="trace"><tr><th>הנתונים</th><th>צריך להדפיס</th><th>הקוד שלכם הדפיס</th></tr>${rows.join("")}</table></div>`;
  if (!firstFail) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const f = firstFail; let hint;
  if (!f.r.ok && f.r.kind === "loop") hint = "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה בתוך הלולאה. בדקו מה מתקדם בכל סיבוב, ושההתקדמות באמת מקרבת לסוף.";
  else if (!f.r.ok && f.r.kind === "div0") hint = ex.div0 ? "➗ " + ex.div0 : "➗ יש חלוקה ב-0 (או שארית של חלוקה ב-0). בדקו מה המכנה בבדיקה הזו.";
  else if (!f.r.ok) hint = "הקוד נעצר עם שגיאה בזמן הריצה. " + ex.step;
  else if (f.why === "none") hint = `🖨️ לא הודפס כלום. בסוף הקוד מדפיסים את התשובה עם ${C("System.out.println(...)")}.` + (f.tip ? " 💡 " + f.tip : "");
  else if (f.why === "many") hint = `🖨️ הודפס יותר משורה אחת. מדפיסים רק את התשובה, פעם אחת.`;
  else if (f.tip) hint = "💡 " + f.tip;
  else if (f.isBase && ex.base) hint = "💡 המקרה הפשוט ביותר נכשל. " + ex.base;
  else hint = "💡 " + (f.isBase ? "" : "המקרים הפשוטים עובדים, אבל המקרה הכללי לא. ") + ex.step;
  hint = LX(hint, lang);
  const what = `כאשר <span class="ltr">${esc(valsTxt(ex, f.vals))}</span> צריך להדפיס <span class="ltr">${esc(f.want)}</span>.`;
  return { ok: false, html: `<div class="say wrong">✗ ${what}<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, TOTAL, grade, esc, skeleton, LX, LANGS, DEFAULT_LANG, givenLines, NOTE, outOf, PRINT, wrap, fname };

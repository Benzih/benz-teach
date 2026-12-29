// made by units/engine.py from units/nested-loops.py and forc_tasks.js: change it there
"use strict";
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EX = [
 {
  "id": "table",
  "stars": 1,
  "title": "1. סכום לוח הכפל ⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   2
  ],
  "forbid": [],
  "text": "נתון מספר שלם חיובי n. הדפיסו את סכום כל המספרים בלוח הכפל בגודל n על n.<div class=\"exl\" dir=\"ltr\">n = 2  →  9   (1 + 2 + 2 + 4)<br>n = 1  →  1</div>",
  "step": "שתי לולאות מ-1 עד n, ובפנימית מוסיפים <code class=\"ltr\" dir=\"ltr\">i * j</code> לסכום.",
  "tests": [
   [
    [
     2
    ],
    9,
    0
   ],
   [
    [
     1
    ],
    1,
    0
   ],
   [
    [
     3
    ],
    36,
    0
   ],
   [
    [
     4
    ],
    100,
    0
   ],
   [
    [
     10
    ],
    3025,
    0
   ]
  ]
 },
 {
  "id": "stars",
  "stars": 1,
  "title": "2. כמה כוכביות במשולש ⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   4
  ],
  "forbid": [],
  "text": "במשולש כוכביות יש כוכבית אחת בשורה הראשונה, שתיים בשנייה, וכן הלאה עד n כוכביות בשורה ה-n. הדפיסו כמה כוכביות יש במשולש. פתרו בעזרת לולאה בתוך לולאה.<div class=\"exl\" dir=\"ltr\">n = 4  →  10<br>n = 1  →  1</div>",
  "step": "הפנימית רצה מ-1 עד i, ובכל סיבוב מוסיפים 1 למונה.",
  "tests": [
   [
    [
     4
    ],
    10,
    0
   ],
   [
    [
     1
    ],
    1,
    0
   ],
   [
    [
     3
    ],
    6,
    0
   ],
   [
    [
     10
    ],
    55,
    0
   ],
   [
    [
     0
    ],
    0,
    0,
    "כש-n הוא 0 אין שורות, והתשובה היא 0."
   ]
  ]
 },
 {
  "id": "dice",
  "stars": 2,
  "title": "3. שתי קוביות ⭐⭐",
  "vars": [
   "s"
  ],
  "types": [
   "int"
  ],
  "sample": [
   4
  ],
  "forbid": [],
  "text": "מטילים שתי קוביות משחק רגילות, אחת אדומה ואחת כחולה. נתון סכום s. הדפיסו בכמה דרכים אפשר לקבל אותו. אדומה 1 וכחולה 2 היא דרך אחרת מאדומה 2 וכחולה 1.<div class=\"exl\" dir=\"ltr\">s = 4  →  3   (1+3, 2+2, 3+1)<br>s = 13  →  0</div>",
  "step": "שתי לולאות מ-1 עד 6. אם <code class=\"ltr\" dir=\"ltr\">a + b == s</code> מוסיפים 1 למונה.",
  "tests": [
   [
    [
     4
    ],
    3,
    0
   ],
   [
    [
     13
    ],
    0,
    0
   ],
   [
    [
     7
    ],
    6,
    0
   ],
   [
    [
     2
    ],
    1,
    0
   ],
   [
    [
     12
    ],
    1,
    0
   ],
   [
    [
     1
    ],
    0,
    0
   ],
   [
    [
     9
    ],
    4,
    0,
    "בקובייה אין יותר מ-6."
   ]
  ]
 },
 {
  "id": "primes",
  "stars": 2,
  "title": "4. כמה מספרים ראשוניים ⭐⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   10
  ],
  "forbid": [],
  "text": "נתון מספר שלם חיובי n. הדפיסו כמה מספרים ראשוניים יש מ-2 עד n, כולל n. מספר ראשוני מתחלק רק ב-1 ובעצמו.<div class=\"exl\" dir=\"ltr\">n = 10  →  4   (2, 3, 5, 7)<br>n = 1  →  0</div>",
  "step": "לכל מספר מ-2 עד n סופרים כמה מחלקים יש לו. אם יש בדיוק שניים, הוא ראשוני. זכרו לאפס את מונה המחלקים לכל מספר.",
  "tests": [
   [
    [
     10
    ],
    4,
    0
   ],
   [
    [
     1
    ],
    0,
    0,
    "עד 1 אין אף מספר ראשוני. גם 1 עצמו אינו ראשוני."
   ],
   [
    [
     2
    ],
    1,
    0,
    "2 הוא ראשוני, וגם n עצמו נספר."
   ],
   [
    [
     11
    ],
    5,
    0,
    "גם n עצמו נספר."
   ],
   [
    [
     30
    ],
    10,
    0
   ],
   [
    [
     9
    ],
    4,
    0,
    "9 אינו ראשוני: הוא מתחלק ב-3."
   ]
  ]
 },
 {
  "id": "triples",
  "stars": 3,
  "title": "5. שלשות ישרות זווית ⭐⭐⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   5
  ],
  "forbid": [],
  "text": "נתון מספר שלם חיובי n. הדפיסו כמה שלשות של מספרים שלמים חיוביים a, b, c מקיימות <code class=\"ltr\" dir=\"ltr\">a * a + b * b == c * c</code>, כאשר a קטן מ-b, b קטן מ-c, ו-c הוא לכל היותר n.<div class=\"exl\" dir=\"ltr\">n = 5  →  1   (3, 4, 5)<br>n = 13  →  3   (3 4 5, 6 8 10, 5 12 13)</div>",
  "step": "שלוש לולאות: a מ-1, b מ-<code class=\"ltr\" dir=\"ltr\">a + 1</code>, c מ-<code class=\"ltr\" dir=\"ltr\">b + 1</code> עד n. אם השוויון נכון, מוסיפים 1 למונה.",
  "tests": [
   [
    [
     5
    ],
    1,
    0
   ],
   [
    [
     13
    ],
    3,
    0,
    "סופרים כל שלשה פעם אחת: 3 4 5 ו-4 3 5 הן אותה שלשה, ולכן מתחילים את b מ-<code class=\"ltr\" dir=\"ltr\">a + 1</code>."
   ],
   [
    [
     4
    ],
    0,
    0
   ],
   [
    [
     1
    ],
    0,
    0
   ],
   [
    [
     10
    ],
    2,
    0
   ],
   [
    [
     20
    ],
    6,
    0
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

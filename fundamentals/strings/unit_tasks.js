// made by units/engine.py from units/strings.py and forc_tasks.js: change it there
"use strict";
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EX = [
 {
  "id": "countc",
  "stars": 1,
  "title": "1. כמה פעמים מופיע התו ⭐",
  "vars": [
   "s",
   "c"
  ],
  "types": [
   "String",
   "char"
  ],
  "sample": [
   "banana",
   "a"
  ],
  "forbid": [],
  "text": "נתונים מחרוזת s ותו c. הדפיסו כמה פעמים c מופיע ב-s.<div class=\"exl\" dir=\"ltr\">s = &quot;banana&quot;, c = &#x27;a&#x27;  →  3<br>s = &quot;&quot;, c = &#x27;a&#x27;  →  0</div>",
  "step": "לולאה על כל המקומות במחרוזת. אם התו שבמקום i שווה ל-c, מוסיפים 1 למונה.",
  "tests": [
   [
    [
     "banana",
     "a"
    ],
    3,
    0
   ],
   [
    [
     "",
     "a"
    ],
    0,
    0,
    "במחרוזת ריקה אין תווים, והתשובה היא 0."
   ],
   [
    [
     "banana",
     "b"
    ],
    1,
    0
   ],
   [
    [
     "banana",
     "x"
    ],
    0,
    0
   ],
   [
    [
     "zzz",
     "z"
    ],
    3,
    0
   ]
  ]
 },
 {
  "id": "reverse",
  "stars": 1,
  "title": "2. מהסוף להתחלה ⭐",
  "vars": [
   "s"
  ],
  "types": [
   "String"
  ],
  "sample": [
   "hello"
  ],
  "forbid": [],
  "text": "נתונה מחרוזת s שאינה ריקה. הדפיסו אותה מהסוף להתחלה, בשורה אחת.<div class=\"exl\" dir=\"ltr\">s = &quot;hello&quot;  →  olleh</div>",
  "step": "בונים מחרוזת חדשה: מתחילים מריקה, ובכל סיבוב שמים את התו הבא <b>לפני</b> מה שכבר יש. בסוף מדפיסים.",
  "tests": [
   [
    [
     "hello"
    ],
    "olleh",
    0
   ],
   [
    [
     "a"
    ],
    "a",
    0
   ],
   [
    [
     "ab"
    ],
    "ba",
    0
   ],
   [
    [
     "noon"
    ],
    "noon",
    0
   ],
   [
    [
     "abc123"
    ],
    "321cba",
    0
   ]
  ]
 },
 {
  "id": "palindrome",
  "stars": 2,
  "title": "3. פלינדרום ⭐⭐",
  "vars": [
   "s"
  ],
  "types": [
   "String"
  ],
  "sample": [
   "level"
  ],
  "forbid": [],
  "text": "נתונה מחרוזת s. הדפיסו yes אם היא נקראת אותו דבר משני הצדדים, ואחרת no.<div class=\"exl\" dir=\"ltr\">s = &quot;level&quot;  →  yes<br>s = &quot;hello&quot;  →  no</div>",
  "step": "משווים את התו במקום i לתו במקום <code class=\"ltr\" dir=\"ltr\">s.length() - 1 - i</code>. אם מצאתם זוג שונה אחד, התשובה היא no.",
  "tests": [
   [
    [
     "level"
    ],
    "yes",
    0
   ],
   [
    [
     "hello"
    ],
    "no",
    0
   ],
   [
    [
     "noon"
    ],
    "yes",
    0
   ],
   [
    [
     "a"
    ],
    "yes",
    0
   ],
   [
    [
     "ab"
    ],
    "no",
    0
   ],
   [
    [
     "abca"
    ],
    "no",
    0,
    "הראשון והאחרון שווים, אבל השניים שבאמצע שונים. בדקו את כל הזוגות."
   ],
   [
    [
     "abcda"
    ],
    "no",
    0
   ]
  ]
 },
 {
  "id": "words",
  "stars": 2,
  "title": "4. כמה מילים ⭐⭐",
  "vars": [
   "s"
  ],
  "types": [
   "String"
  ],
  "sample": [
   "good morning"
  ],
  "forbid": [],
  "text": "נתון משפט s. בין המילים יש רווח <b>אחד או יותר</b>, ואין רווחים בהתחלה ובסוף. הדפיסו כמה מילים יש בו. אם s ריקה, הדפיסו 0.<div class=\"exl\" dir=\"ltr\">s = &quot;good morning&quot;  →  2<br>s = &quot;one  two&quot;  →  2</div>",
  "step": "מילה חדשה מתחילה בתו שאינו רווח, כשהוא התו הראשון או כשלפניו יש רווח. סופרים כמה פעמים זה קורה.",
  "tests": [
   [
    [
     "good morning"
    ],
    2,
    0
   ],
   [
    [
     "one  two"
    ],
    2,
    0,
    "כאן יש שני רווחים רצופים, אבל רק שתי מילים."
   ],
   [
    [
     "hi"
    ],
    1,
    0
   ],
   [
    [
     ""
    ],
    0,
    0,
    "במחרוזת ריקה אין מילים."
   ],
   [
    [
     "a b c d"
    ],
    4,
    0
   ],
   [
    [
     "a   b"
    ],
    2,
    0
   ]
  ]
 },
 {
  "id": "nodouble",
  "stars": 3,
  "title": "5. כמה תווים שונים ⭐⭐⭐",
  "vars": [
   "s"
  ],
  "types": [
   "String"
  ],
  "sample": [
   "banana"
  ],
  "forbid": [],
  "text": "נתונה מחרוזת s. הדפיסו כמה תווים <b>שונים</b> יש בה.<div class=\"exl\" dir=\"ltr\">s = &quot;banana&quot;  →  3   (b, a, n)<br>s = &quot;aaaa&quot;  →  1</div>",
  "step": "עוברים על כל תו, ובלולאה פנימית בודקים אם הוא כבר הופיע לפניו. סופרים רק תו שלא הופיע לפני כן.",
  "tests": [
   [
    [
     "banana"
    ],
    3,
    0
   ],
   [
    [
     "aaaa"
    ],
    1,
    0
   ],
   [
    [
     "abc"
    ],
    3,
    0
   ],
   [
    [
     ""
    ],
    0,
    0
   ],
   [
    [
     "abab"
    ],
    2,
    0,
    "a מופיע שוב, אבל לא ליד ה-a הראשון. בדיקה של שכנים בלבד לא מספיקה."
   ],
   [
    [
     "mississippi"
    ],
    4,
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

// made by units/engine.py from units/while-loops.py and forc_tasks.js: change it there
"use strict";
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EX = [
 {
  "id": "countdown",
  "stars": 1,
  "title": "1. כמה סיבובים עד 1 ⭐",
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
  "text": "נתון מספר שלם חיובי n. בכל צעד מחלקים אותו ב-2 (חלוקה בשלמים). הדפיסו כמה צעדים צריך עד שמגיעים ל-1.<div class=\"exl\" dir=\"ltr\">n = 10  →  3   (5, 2, 1)<br>n = 1  →  0</div>",
  "step": "מונה שמתחיל ב-0. כל עוד <code class=\"ltr\" dir=\"ltr\">n &gt; 1</code> מחלקים את n ב-2 ומוסיפים 1 למונה.",
  "tests": [
   [
    [
     10
    ],
    3,
    0
   ],
   [
    [
     1
    ],
    0,
    0,
    "כש-n הוא 1 כבר הגענו, והתשובה היא 0."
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
     16
    ],
    4,
    0
   ],
   [
    [
     1000
    ],
    9,
    0
   ]
  ]
 },
 {
  "id": "evendigits",
  "stars": 1,
  "title": "2. כמה ספרות זוגיות ⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   2348
  ],
  "forbid": [],
  "text": "נתון מספר שלם חיובי n. הדפיסו כמה מהספרות שלו זוגיות. גם 0 היא ספרה זוגית.<div class=\"exl\" dir=\"ltr\">n = 2348  →  3<br>n = 135  →  0</div>",
  "step": "כל עוד <code class=\"ltr\" dir=\"ltr\">n &gt; 0</code>: בודקים אם הספרה האחרונה <code class=\"ltr\" dir=\"ltr\">n % 10</code> מתחלקת ב-2, ואז מוחקים אותה עם <code class=\"ltr\" dir=\"ltr\">n = n / 10</code>.",
  "tests": [
   [
    [
     2348
    ],
    3,
    0
   ],
   [
    [
     135
    ],
    0,
    0
   ],
   [
    [
     4
    ],
    1,
    0
   ],
   [
    [
     1000
    ],
    3,
    0,
    "גם 0 היא ספרה זוגית."
   ],
   [
    [
     7
    ],
    0,
    0
   ],
   [
    [
     2222
    ],
    4,
    0
   ]
  ]
 },
 {
  "id": "saving",
  "stars": 2,
  "title": "3. חוסכים לאופניים ⭐⭐",
  "vars": [
   "price",
   "start",
   "week"
  ],
  "types": [
   "int",
   "int",
   "int"
  ],
  "sample": [
   500,
   100,
   150
  ],
  "forbid": [],
  "text": "אופניים עולים price שקלים. כבר יש לכם start שקלים, ובכל שבוע אתם מוסיפים week שקלים (week גדול מ-0). הדפיסו אחרי כמה שבועות יהיה לכם מספיק כסף.<div class=\"exl\" dir=\"ltr\">price = 500, start = 100, week = 150  →  3<br>price = 200, start = 300, week = 10  →  0</div>",
  "step": "כל עוד הסכום קטן מהמחיר, מוסיפים לו week ומגדילים את מונה השבועות.",
  "tests": [
   [
    [
     500,
     100,
     150
    ],
    3,
    0
   ],
   [
    [
     200,
     300,
     10
    ],
    0,
    0,
    "כבר יש מספיק כסף, ולכן לא צריך לחכות בכלל."
   ],
   [
    [
     200,
     200,
     10
    ],
    0,
    0,
    "הסכום שווה בדיוק למחיר, וזה מספיק."
   ],
   [
    [
     100,
     0,
     25
    ],
    4,
    0,
    "אחרי 4 שבועות יש בדיוק 100, וזה מספיק."
   ],
   [
    [
     101,
     0,
     25
    ],
    5,
    0
   ]
  ]
 },
 {
  "id": "palin",
  "stars": 2,
  "title": "4. אותו מספר משני הצדדים ⭐⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   1331
  ],
  "forbid": [],
  "text": "נתון מספר שלם חיובי n. הדפיסו yes אם הוא נקרא אותו דבר מימין ומשמאל, ואחרת no.<div class=\"exl\" dir=\"ltr\">n = 1331  →  yes<br>n = 1231  →  no</div>",
  "step": "שומרים עותק של n, הופכים את העותק בעזרת <code class=\"ltr\" dir=\"ltr\">r = r * 10 + m % 10</code>, ובסוף משווים את r ל-n.",
  "tests": [
   [
    [
     1331
    ],
    "yes",
    0
   ],
   [
    [
     1231
    ],
    "no",
    0
   ],
   [
    [
     5
    ],
    "yes",
    0
   ],
   [
    [
     100
    ],
    "no",
    0,
    "ההפוך של 100 הוא 1, ולכן התשובה היא no."
   ],
   [
    [
     12
    ],
    "no",
    0
   ],
   [
    [
     12321
    ],
    "yes",
    0
   ]
  ]
 },
 {
  "id": "up",
  "stars": 3,
  "title": "5. ספרות עולות ⭐⭐⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   1479
  ],
  "forbid": [],
  "text": "נתון מספר שלם חיובי n. הדפיסו yes אם הספרות שלו <b>עולות ממש</b> משמאל לימין, כלומר כל ספרה גדולה מזו שלפניה, ואחרת no. למספר עם ספרה אחת התשובה היא yes.<div class=\"exl\" dir=\"ltr\">n = 1479  →  yes<br>n = 1449  →  no<br>n = 321  →  no</div>",
  "step": "עוברים על הספרות מהסוף. זוכרים את הספרה הקודמת שראינו (מתחילים מ-10), וכל ספרה חדשה צריכה להיות קטנה ממנה.",
  "tests": [
   [
    [
     1479
    ],
    "yes",
    0
   ],
   [
    [
     1449
    ],
    "no",
    0,
    "יש שתי ספרות שוות זו ליד זו, וזו לא עלייה ממש."
   ],
   [
    [
     321
    ],
    "no",
    0
   ],
   [
    [
     7
    ],
    "yes",
    0
   ],
   [
    [
     9
    ],
    "yes",
    0,
    "למספר עם ספרה אחת התשובה היא yes, גם כשהיא 9."
   ],
   [
    [
     12354
    ],
    "no",
    0
   ],
   [
    [
     21345
    ],
    "no",
    0,
    "הבעיה כאן היא בשתי הספרות הראשונות. ודאו שהלולאה מגיעה עד אליהן."
   ],
   [
    [
     123456789
    ],
    "yes",
    0
   ]
  ]
 },
 {
  "id": "toten",
  "stars": 4,
  "title": "6. מספר בינארי לעשרוני ⭐⭐⭐⭐",
  "vars": [
   "b"
  ],
  "types": [
   "int"
  ],
  "sample": [
   1101
  ],
  "forbid": [],
  "text": "נתון מספר חיובי b שכל הספרות שלו הן 0 או 1: זה מספר בכתיב בינארי. הדפיסו את הערך שלו בכתיב הרגיל, העשרוני. הספרה הימנית שווה 1, זו שלידה 2, אחר כך 4, 8 וכן הלאה.<div class=\"exl\" dir=\"ltr\">b = 1101  →  13   (8 + 4 + 1)<br>b = 10  →  2</div>",
  "step": "עוברים על הספרות מימין. משתנה p מתחיל מ-1 ומוכפל ב-2 בכל סיבוב, ולסכום מוסיפים את הספרה כפול p.",
  "tests": [
   [
    [
     1101
    ],
    13,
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
     1
    ],
    1,
    0
   ],
   [
    [
     1000000
    ],
    64,
    0,
    "גם ספרה שהיא 0 מזיזה אותנו מקום אחד שמאלה, ולכן p צריך לגדול בכל סיבוב."
   ],
   [
    [
     111111111
    ],
    511,
    0
   ]
  ]
 },
 {
  "id": "factors",
  "stars": 4,
  "title": "7. כמה גורמים ראשוניים ⭐⭐⭐⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   12
  ],
  "forbid": [],
  "text": "כל מספר שלם גדול מ-1 אפשר לכתוב כמכפלה של מספרים ראשוניים. נתון n שגדול מ-1. הדפיסו כמה מספרים יש במכפלה הזו, כולל כאלה שחוזרים כמה פעמים.<div class=\"exl\" dir=\"ltr\">n = 12  →  3   (2 * 2 * 3)<br>n = 7  →  1<br>n = 100  →  4   (2 * 2 * 5 * 5)</div>",
  "step": "מתחילים מ-d שהוא 2. כל עוד <code class=\"ltr\" dir=\"ltr\">n &gt; 1</code>: אם n מתחלק ב-d, מחלקים אותו ומוסיפים 1 למונה. אם לא, מגדילים את d.",
  "tests": [
   [
    [
     12
    ],
    3,
    0
   ],
   [
    [
     7
    ],
    1,
    0,
    "7 הוא ראשוני, ולכן יש במכפלה רק מספר אחד."
   ],
   [
    [
     100
    ],
    4,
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
     64
    ],
    6,
    0,
    "2 חוזר כאן שש פעמים. אחרי חלוקה בודקים שוב את אותו d."
   ],
   [
    [
     91
    ],
    2,
    0
   ],
   [
    [
     2310
    ],
    5,
    0
   ]
  ]
 },
 {
  "id": "weave",
  "stars": 4,
  "title": "8. שוזרים שני מספרים ⭐⭐⭐⭐",
  "vars": [
   "a",
   "b"
  ],
  "types": [
   "int",
   "int"
  ],
  "sample": [
   135,
   246
  ],
  "forbid": [],
  "text": "נתונים שני מספרים שלמים חיוביים a ו-b, עם אותו מספר ספרות ובלי אפסים. הדפיסו מספר אחד, שבו הספרות שלהם מתחלפות: הראשונה של a, הראשונה של b, השנייה של a, השנייה של b, וכן הלאה.<div class=\"exl\" dir=\"ltr\">a = 135, b = 246  →  123456<br>a = 7, b = 9  →  79</div>",
  "step": "בונים את התוצאה מהסוף: בכל סיבוב מוסיפים קודם את הספרה האחרונה של b ואז את של a. משתנה p מוכפל ב-10 אחרי כל ספרה.",
  "tests": [
   [
    [
     135,
     246
    ],
    123456,
    0
   ],
   [
    [
     7,
     9
    ],
    79,
    0,
    "קודם הספרה של a, ואחריה הספרה של b."
   ],
   [
    [
     12,
     12
    ],
    1122,
    0
   ],
   [
    [
     9999,
     1111
    ],
    91919191,
    0
   ],
   [
    [
     21,
     43
    ],
    2413,
    0
   ]
  ]
 },
 {
  "id": "dropmin",
  "stars": 4,
  "title": "9. בלי הספרה הקטנה ⭐⭐⭐⭐",
  "vars": [
   "n"
  ],
  "types": [
   "int"
  ],
  "sample": [
   5283
  ],
  "forbid": [],
  "text": "נתון מספר שלם חיובי n, שאין בו אפסים ויש בו לפחות שתי ספרות. מחקו ממנו את הספרה הקטנה ביותר, והדפיסו את המספר שנשאר. אם היא מופיעה כמה פעמים, מחקו רק את <b>הימנית</b> שבהן.<div class=\"exl\" dir=\"ltr\">n = 5283  →  583<br>n = 3131  →  313<br>n = 74  →  7</div>",
  "step": "צריך שתי לולאות. הראשונה עובדת על עותק של n ומוצאת את הספרה הקטנה ביותר. השנייה בונה מספר חדש מהספרות, עם משתנה שמוכפל ב-10, ומדלגת פעם אחת על הספרה הזו.",
  "tests": [
   [
    [
     5283
    ],
    583,
    0
   ],
   [
    [
     3131
    ],
    313,
    0,
    "מוחקים רק את הספרה 1 הימנית. השנייה נשארת."
   ],
   [
    [
     74
    ],
    7,
    0
   ],
   [
    [
     19
    ],
    9,
    0
   ],
   [
    [
     2222
    ],
    222,
    0,
    "כל הספרות שוות, ומוחקים רק אחת מהן."
   ],
   [
    [
     987654
    ],
    98765,
    0
   ],
   [
    [
     123456
    ],
    23456,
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

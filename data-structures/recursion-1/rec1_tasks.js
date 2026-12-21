// rec1_tasks.js — the 10 recursion/loop exercises and the grader. Used by the student page (code.html)
// AND the teacher page (code-teacher.html), which re-grades each student's stored code with this same function.
"use strict";
// Exercises: «תרגיל 1 ברקורסיה ולולאות» (Benzi's 11th grade, Herzog, Dec 2025). Each is written twice: recursion and loop.
// tests: [args, expected, isBase]. forbid: operators the exercise does not allow (checked on the student's code).
const EX = [
 { id: "sum", title: "1. סכום 1 עד n", text: "הפעולה מקבלת מספר שלם חיובי n ומחזירה את הסכום 1+2+…+n.<br>למשל: עבור 5 יוחזר 15.",
   rt: "int", ps: "int n", name: "Sum", tests: [[[1], 1, 1], [[2], 3], [[5], 15], [[10], 55]],
   base: "מה הסכום כש-n=1? זה תנאי העצירה.", step: "הסכום עד n הוא n ועוד הסכום עד n-1." },
 { id: "fact", title: "2. עצרת", text: "הפעולה מקבלת מספר שלם n≥0 ומחזירה את n! (1·2·…·n).<br>שימו לב: 0! = 1.",
   rt: "int", ps: "int n", name: "Factorial", tests: [[[0], 1, 1], [[1], 1, 1], [[5], 120], [[10], 3628800]],
   base: "כמה זה 0! ? (התשובה היא 1, לא 0)", step: "n! = n · (n-1)!" },
 { id: "digits", title: "3. מספר הספרות", text: "הפעולה מקבלת מספר שלם חיובי n ומחזירה כמה ספרות יש בו.<br>למשל: עבור 12345 יוחזר 5.",
   rt: "int", ps: "int n", name: "NumOfDigits", tests: [[[7], 1, 1], [[10], 2], [[12345], 5], [[1000000], 7]],
   base: "למספר קטן מ-10 יש ספרה אחת.", step: "n/10 מוריד את ספרת האחדות. מספר הספרות של n = 1 + מספר הספרות של n/10." },
 { id: "frac", title: "4. החלק השברי", text: "הפעולה מקבלת מספר ממשי num≥0 ומחזירה את החלק השברי שלו, בעזרת חיסור של 1 בלבד.<br>למשל: עבור 3.25 יוחזר 0.25.",
   rt: "double", ps: "double num", name: "FractionalPart", tests: [[[0.5], 0.5, 1], [[3.25], 0.25], [[7.75], 0.75], [[1.0], 0]], dbl: true,
   base: "אם num קטן מ-1, הוא כבר החלק השברי.", step: "החלק השברי של num שווה לחלק השברי של num-1.", forbid: [["(int)", "בלי המרה ל-int: רק חיסור של 1"], ["%", "בלי %: רק חיסור של 1"]] },
 { id: "odds", title: "5. מכפלת האי-זוגיים", text: "הפעולה מקבלת מספר שלם חיובי n ומחזירה את מכפלת כל המספרים האי-זוגיים מ-1 עד n.<br>למשל: עבור 7 יוחזר 1·3·5·7 = 105, וגם עבור 8 יוחזר 105.",
   rt: "int", ps: "int n", name: "OddsProduct", tests: [[[1], 1, 1], [[2], 1], [[7], 105], [[8], 105], [[11], 10395]],
   base: "עבור n=1 (או n קטן מ-1) המכפלה היא 1.", step: "אם n זוגי, דלגו אליו: התשובה כמו עבור n-1. אם n אי-זוגי: n כפול התשובה עבור n-2." },
 { id: "mult", title: "6. כפל בעזרת חיבור", text: "הפעולה מקבלת שני מספרים שלמים n ו-m≥0 ומחזירה את n·m, <b>בלי להשתמש בכפל</b>, רק בחיבור.",
   rt: "int", ps: "int n, int m", name: "Mult", tests: [[[5, 0], 0, 1], [[5, 1], 5], [[7, 6], 42], [[0, 9], 0], [[-3, 4], -12]],
   base: "כמה זה n·0?", step: "n·m = n + n·(m-1).", forbid: [["*", "אסור להשתמש ב-* בתרגיל הזה: רק חיבור"]] },
 { id: "quot", title: "7. מנה בעזרת חיסור", text: "הפעולה מקבלת שני מספרים שלמים n≥0 ו-m>0 ומחזירה את המנה השלמה n/m, <b>בלי חילוק ובלי %</b>, רק בחיסור.<br>למשל: עבור 17 ו-5 יוחזר 3.",
   rt: "int", ps: "int n, int m", name: "Quotient", tests: [[[3, 5], 0, 1], [[5, 5], 1], [[17, 5], 3], [[100, 7], 14]],
   base: "אם n קטן מ-m, כמה פעמים m נכנס ב-n?", step: "מחסרים m פעם אחת, ומוסיפים 1 למנה של מה שנשאר.", forbid: [["/", "אסור להשתמש ב-/ בתרגיל הזה: רק חיסור"], ["%", "אסור להשתמש ב-% בתרגיל הזה: רק חיסור"]] },
 { id: "rem", title: "8. שארית בעזרת חיסור", text: "הפעולה מקבלת שני מספרים שלמים n≥0 ו-m>0 ומחזירה את השארית n%m, <b>בלי חילוק ובלי %</b>, רק בחיסור.<br>למשל: עבור 17 ו-5 יוחזר 2.",
   rt: "int", ps: "int n, int m", name: "Remainder", tests: [[[3, 5], 3, 1], [[5, 5], 0], [[17, 5], 2], [[100, 7], 2]],
   base: "אם n קטן מ-m, מה השארית?", step: "השארית של n שווה לשארית של n-m.", forbid: [["/", "אסור להשתמש ב-/ בתרגיל הזה: רק חיסור"], ["%", "אסור להשתמש ב-% בתרגיל הזה: רק חיסור"]] },
 { id: "diff", title: "9. ההפרש הגדול בין ספרות סמוכות", text: "הפעולה מקבלת מספר שלם חיובי ומחזירה את ההפרש הגדול ביותר (בערך מוחלט) בין שתי ספרות סמוכות בו. למספר חד-ספרתי יוחזר 0.<br>למשל: ב-1928 ההפרשים הם 8, 7, 6, לכן יוחזר 8.",
   rt: "int", ps: "int num", name: "BiggestDiff", tests: [[[7], 0, 1], [[19], 8], [[90], 9], [[1928], 8], [[9312], 6], [[5555], 0], [[31415], 4]],
   base: "למספר חד-ספרתי אין שתי ספרות סמוכות: מחזירים 0.", step: "ההפרש בין שתי הספרות האחרונות הוא Math.Abs(num%10 - num/10%10). השוו אותו (Math.Max) לתשובה עבור num/10." },
 { id: "sumdig", title: "10. סכום ספרות חוזר (רשות)", optional: true, text: "הפעולה מקבלת מספר שלם חיובי ומחשבת את סכום הספרות שלו, שוב ושוב, עד שנשארת ספרה אחת. היא מחזירה את הספרה הזו.<br>למשל: 98 ← 17 ← 8, לכן יוחזר 8. מותר לכתוב פעולת עזר.",
   rt: "int", ps: "int n", name: "SumOfDigits", tests: [[[7], 7, 1], [[98], 8], [[12345], 6], [[999999], 9]],
   base: "מספר חד-ספרתי (קטן מ-10) הוא כבר התשובה.", step: "חשבו את סכום הספרות פעם אחת (אפשר בפעולת עזר), והפעילו את הפעולה שוב על התוצאה." },
];
const PARTS = [["Rec", "ברקורסיה", "הפעולה חייבת לקרוא לעצמה, בלי לולאות"], ["Loop", "בלולאה", "בלי רקורסיה: עם לולאה (for / while)"]];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Two languages (Benzi TG 21.12 06:57Z: «כפתור החלפה בין גאווה לסי שארפ», the class has students in both).
// The exercises are written once (C# names, PascalCase); Java gets the same name in camelCase, boolean for bool,
// arr.length / Math.abs for arr.Length / Math.Abs - in signatures, starter code, hints and the compiler dialect.
const DEFAULT_LANG = "cs";
const LANGS = { cs: "C#", java: "Java" };
const langOf = (v) => (v === "cs" || v === "java" ? v : DEFAULT_LANG);
const nameIn = (n, lang) => (langOf(lang) === "java" ? n[0].toLowerCase() : n[0].toUpperCase()) + n.slice(1);
const tyIn = (t, lang) => (langOf(lang) === "java" ? t.replace(/\bbool\b/g, "boolean") : t.replace(/\bboolean\b/g, "bool"));
const MATH = [["Abs", "abs"], ["Max", "max"], ["Min", "min"]];
// code words inside a Hebrew text / hint, in the active language
function LX(s, lang) {
  s = String(s);
  if (langOf(lang) === "java") { s = s.replace(/\.Length\b/g, ".length"); for (const [c, j] of MATH) s = s.split("Math." + c + "(").join("Math." + j + "(").split("Math." + c + ")").join("Math." + j + ")"); }
  else { s = s.replace(/\.length\b(?!\()/g, ".Length"); for (const [c, j] of MATH) s = s.split("Math." + j + "(").join("Math." + c + "(").split("Math." + j + ")").join("Math." + c + ")"); }
  return s;
}
const fname = (ex, pi, lang) => nameIn(ex.name, lang) + PARTS[pi][0];
const sigOf = (ex, pi, lang) => `${tyIn(ex.rt, lang)} ${fname(ex, pi, lang)}(${tyIn(ex.ps, lang)})`;
const skeleton = (ex, pi, lang) => `public static ${sigOf(ex, pi, lang)}\n{\n    \n}\n`;
const pkey = (ex, pi) => ex.id + ":" + pi;
function fmt(v) { if (typeof v === "number" && !Number.isInteger(v)) return String(Math.round(v * 1e9) / 1e9); if (typeof v === "boolean") return v ? "true" : "false"; return String(v); }
function call(ex, pi, args, lang) { return fname(ex, pi, lang) + "(" + args.map(fmt).join(", ") + ")"; }
function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/"(\\.|[^"\\])*"/g, '""'); }
function same(ex, got, exp) { if (ex.dbl) return typeof got === "number" && Math.abs(got - exp) < 1e-9; return got === exp; }

// Returns {ok, html}. Pure function of the code: the page and the tests both use it.
function grade(ex, pi, code, lang) {
  lang = langOf(lang); const JAVA = lang === "java";
  const fn = fname(ex, pi, lang), bad = (m) => ({ ok: false, html: '<div class="say wrong">' + m + "</div>" });
  let comp;
  try { comp = CsMini.compile(code, JAVA ? { lang: "java" } : undefined); }
  catch (e) {
    if (e && e.cs) return bad(`❌ הקוד לא מתקמפל${e.line ? " (שורה " + e.line + ")" : ""}:<br><b>${esc(e.message)}</b>`);
    return bad("❌ הקוד לא מתקמפל: " + esc(e && e.message || e));
  }
  const m = comp.methods[fn];
  if (!m) return bad(`❌ לא מצאתי פעולה בשם <code class="ltr">${fn}</code>. השם צריך להיות בדיוק כך (אותיות גדולות וקטנות חשובות).`);
  const canon = (t) => tyIn(t, "cs");   // CsMini reports boolean as bool
  const want = ex.ps.split(",").map((s) => canon(s.trim().split(/\s+/)[0]));
  if (m.params.length !== want.length || m.params.some((q, i) => canon(q.type) !== want[i]) || canon(m.rt) !== canon(ex.rt))
    return bad(`❌ החתימה של הפעולה צריכה להיות <code class="ltr">${sigOf(ex, pi, lang)}</code>.`);
  const clean = stripComments(code);
  for (const [op, msg] of ex.forbid || []) if (clean.includes(op)) return bad("❌ " + msg + ".");
  if (pi === 0 && !m.recursive) return bad("❌ הפעולה לא קוראת לעצמה. בחלק הזה צריך לפתור ברקורסיה: איפה הקריאה ל-" + fn + " בתוך " + fn + "?");
  if (pi === 0 && m.hasLoop) return bad("❌ בחלק הזה פותרים ברקורסיה, בלי לולאה בתוך " + fn + ". (לולאה בפעולת עזר מותרת.)");
  if (pi === 1 && m.recursive) return bad("❌ בחלק הזה פותרים בלולאה, בלי שהפעולה תקרא לעצמה.");
  if (pi === 1 && !m.usesLoop) return bad("❌ בחלק הזה צריך לולאה (for או while).");
  let run;
  try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let firstFail = null;
  for (const [args, exp, isBase] of ex.tests) {
    const r = run(fn, args.slice());
    let pass = false, gotTxt;
    if (r.ok) { pass = same(ex, r.value, exp); gotTxt = r.value === undefined ? "לא הוחזר ערך" : fmt(r.value); }
    else gotTxt = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה מהמערך", mem: "מערך גדול מדי", null: "null", noret: "לא הוחזר ערך", crash: "שגיאה" }[r.kind] || r.kind;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr">${esc(call(ex, pi, args, lang))}</td><td class="ltr">${esc(fmt(exp))}</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !firstFail) firstFail = { r, args, exp, isBase };
  }
  const table = `<div class="tscroll"><table class="trace"><tr><th>קריאה</th><th>צריך להחזיר</th><th>הפעולה שלכם החזירה</th></tr>${rows.join("")}</table></div>`;
  if (!firstFail) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const f = firstFail; let hint;
  if (!f.r.ok && f.r.kind === "stack") hint = pi === 0 ? "🔁 הרקורסיה לא נעצרת. בדקו את תנאי העצירה, ושכל קריאה מתקרבת אליו (למשל n-1 ולא n). " + ex.base : "הקוד נכנס לעומק גדול מדי.";
  else if (!f.r.ok && f.r.kind === "loop") hint = "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה בתוך הלולאה.";
  else if (!f.r.ok && f.r.kind === "noret") hint = JAVA ? "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-Java זו שגיאת קומפילציה: «missing return statement»."
                                                    : "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-C# זו שגיאת קומפילציה: «not all code paths return a value».";
  else if (!f.r.ok && f.r.kind === "div0") hint = "יש חלוקה ב-0. בדקו מה המכנה בקריאה הזו.";
  else if (f.isBase) hint = "💡 המקרה הפשוט ביותר נכשל. " + ex.base;
  else hint = "💡 המקרים הפשוטים עובדים, אבל הצעד הכללי לא. " + ex.step;
  hint = LX(hint, lang);
  return { ok: false, html: `<div class="say wrong">✗ <span class="ltr">${esc(call(ex, pi, f.args, lang))}</span> צריך להחזיר ${esc(fmt(f.exp))}.<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, PARTS, grade, fname, pkey, esc, fmt, skeleton, sigOf, LX, LANGS, DEFAULT_LANG };

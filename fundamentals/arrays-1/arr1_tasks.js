// arr1_tasks.js — the 8 array exercises and the grader (Benzi TG 20.12.2026 11:38Z: «עוד אחד על מערכים, עם תרגילים
// מעורבים של גם כמו ברקורסיה וגם כמו בלולאות»). Used by the student page (arrays-1/code.html) AND the teacher page
// (arrays-1/code-teacher.html), which re-grades each student's stored code with this same function.
// In JAVA since 20.12 12:43Z (Benzi: «רק תעבירי את זה ליסודות לא מבני נתונים» - fundamentals = the 10th-grade class, which
// works in Java): the unit lives in fundamentals/arrays-1, grade() compiles with CsMini's Java dialect.
// Same engine and the same rules as rec1_tasks.js; the difference: each exercise says which parts it has
// (parts: [1] = loop only, [0] = recursion only, [0, 1] = both).
"use strict";
// One isolated code piece between Hebrew words (lesson 15.12: never inside ( ), never beside : or /).
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EXL = (...l) => `<div class="exl" dir="ltr">${l.join("<br>")}</div>`;
// tests: [args, expected, isBase, hint]. hint = what to say when THIS test is the first one that fails.
// mut: the method is void and changes the array; the test compares the array after the call.
const EX = [
 { id: "sum", parts: [1], title: "1. סכום איברי המערך",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr ומחזירה את סכום כל האיברים שבו.<br>למשל, עבור המערך הזה יוחזר 10${EXL("{3, 5, 2} → 10")}`,
   rt: "int", ps: "int[] arr", name: "sum",
   tests: [[[[7]], 7, 1], [[[1, 2, 3, 4]], 10], [[[-3, 7, 0]], 4], [[[10, 20, 30, 40, 50]], 150]],
   base: "במערך עם איבר אחד, הסכום הוא האיבר הזה.", step: `מתחילים מסכום 0, ועוברים על כל המקומות במערך, מ-0 ועד ${C("arr.length - 1")} כולל.` },
 { id: "bigger", parts: [1], title: "2. כמה גדולים מ-x",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr ומספר שלם x, ומחזירה כמה איברים במערך <b>גדולים</b> מ-x.<br>למשל, כאשר x הוא 5 יוחזר 2${EXL("{1, 5, 7, 9, 5} → 2")}`,
   rt: "int", ps: "int[] arr, int x", name: "countBigger",
   tests: [[[[1, 5, 7, 9, 5], 5], 2, 0, "איבר ששווה ל-x לא נספר. גדול פירושו גדול ממש, לא גדול או שווה."], [[[8, 9], 1], 2], [[[2, 3], 10], 0], [[[-1, -5, 0], -2], 2]],
   base: "", step: "מונה שמתחיל ב-0, ועולה ב-1 על כל איבר שגדול מ-x." },
 { id: "max", parts: [1], title: "3. האיבר הגדול ביותר",
   text: `הפעולה מקבלת מערך <b>לא ריק</b> של מספרים שלמים arr ומחזירה את הערך הגדול ביותר במערך.<br>למשל, עבור המערך הזה יוחזר 9${EXL("{4, 9, 2, 9, 1} → 9")}`,
   rt: "int", ps: "int[] arr", name: "max",
   tests: [[[[6]], 6, 1], [[[4, 9, 2, 9, 1]], 9], [[[1, 2, 3, 8]], 8, 0, `האיבר האחרון לא נבדק? הלולאה צריכה להגיע עד המקום ${C("arr.length - 1")} כולל.`],
           [[[-5, -2, -9]], -2, 0, `כשכל האיברים שליליים, מקסימום שמתחיל מ-0 נשאר 0. התחילו אותו מהאיבר הראשון ${C("arr[0]")} במקום מ-0.`]],
   base: "במערך עם איבר אחד, הוא הגדול ביותר.", step: `המקסימום מתחיל מ-${C("arr[0]")}. עוברים על שאר האיברים, ואם מצאתם איבר גדול ממנו, מעדכנים.` },
 { id: "sumfrom", parts: [0], title: "4. סכום מהמקום i ועד הסוף",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr ומספר i, ומחזירה את סכום האיברים מהמקום i ועד סוף המערך. אם i שווה לאורך המערך, יוחזר 0.<br>למשל, כאשר i הוא 1 יוחזר 4${EXL("{4, 1, 3} → 4")}`,
   rt: "int", ps: "int[] arr, int i", name: "sumFrom",
   tests: [[[[4, 1, 3], 3], 0, 1], [[[4, 1, 3], 2], 3], [[[4, 1, 3], 0], 8], [[[5, -2, 7, 1], 1], 6]],
   base: `כאשר i שווה ל-${C("arr.length")} אין יותר איברים, והסכום הוא 0. זה תנאי העצירה.`, step: `הסכום מהמקום i הוא ${C("arr[i]")} ועוד הסכום מהמקום ${C("i + 1")} והלאה.` },
 { id: "find", parts: [0], title: "5. חיפוש במערך",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr, מספר x ומספר i. היא מחזירה את המקום הראשון במערך שבו x מופיע, מהמקום i והלאה. אם x לא מופיע, יוחזר ${C("-1")}.<br>למשל, כאשר x הוא 7 ו-i הוא 0 יוחזר 1${EXL("{3, 7, 5, 7} → 1")}`,
   rt: "int", ps: "int[] arr, int x, int i", name: "find",
   tests: [[[[3, 7, 5, 7], 7, 4], -1, 1], [[[3, 7, 5, 7], 3, 0], 0, 1], [[[3, 7, 5, 7], 7, 2], 3],
           [[[3, 7, 5, 7], 7, 0], 1, 0, "יש להחזיר את המקום הראשון שבו x מופיע, ולא את האחרון."], [[[3, 7, 5, 7], 4, 0], -1, 0, `כש-x לא נמצא מגיעים לסוף המערך, ושם צריך להחזיר ${C("-1")}.`]],
   base: `שני תנאי עצירה. אם i שווה ל-${C("arr.length")}, המספר x לא נמצא ומחזירים ${C("-1")}. אם ${C("arr[i]")} שווה ל-x, מחזירים את i.`,
   step: `אחרת ממשיכים לחפש מהמקום ${C("i + 1")}, ומחזירים בדיוק את מה שהקריאה הזו מחזירה, בלי לחבר לו כלום.` },
 { id: "sorted", parts: [0, 1], title: "6. האם המערך ממוין",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr ומספר i, ומחזירה true אם מהמקום i ועד סוף המערך כל איבר קטן מהאיבר שאחריו או שווה לו. אחרת יוחזר false.<br>אפשר להניח ש-i הוא מקום במערך. למשל, כאשר i הוא 0${EXL("{1, 3, 3, 8} → true", "{1, 5, 2, 9} → false")}`,
   rt: "boolean", ps: "int[] arr, int i", name: "isSorted",
   tests: [[[[5], 0], true, 1], [[[1, 2, 3], 2], true, 1],
           [[[1, 3, 3, 8], 0], true, 0, "שני איברים שווים זה ליד זה הם בסדר, כי כל איבר צריך להיות קטן מהבא אחריו או שווה לו. בדקו את סימן ההשוואה."],
           [[[9, 1, 2, 3], 1], true, 0, "הבדיקה מתחילה מהמקום i, ולא מתחילת המערך. משווים כל איבר לאיבר שאחריו."],
           [[[1, 5, 2, 9], 0], false, 0, "הזוג הראשון תקין, ובכל זאת התשובה false. אל תחזירו true מוקדם מדי. מחזירים true רק אחרי שכל הזוגות נבדקו."],
           [[[4, 2, 6], 0], false], [[[1, 2, 3, 0], 0], false, 0, "האיבר האחרון לא נבדק מול האיבר שלפניו."]],
   base: "כאשר i הוא המקום האחרון במערך, אין זוג לבדוק ומחזירים true.",
   step: `בודקים את הזוג ${C("arr[i]")} ו-${C("arr[i + 1]")}. אם הוא לא בסדר, מחזירים false. אם הוא בסדר, התשובה היא התשובה מהמקום ${C("i + 1")} והלאה.` },
 { id: "reverse", parts: [0, 1], mut: true, title: "7. היפוך קטע במערך",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr ושני מקומות lo ו-hi. היא <b>הופכת את הסדר</b> של האיברים מהמקום lo ועד המקום hi, בתוך המערך עצמו, ולא מחזירה דבר.<br>למשל, כאשר lo הוא 1 ו-hi הוא 3 המערך משתנה כך${EXL("{1, 2, 3, 4, 5} → {1, 4, 3, 2, 5}")}`,
   rt: "void", ps: "int[] arr, int lo, int hi", name: "reverse",
   tests: [[[[1, 2, 3], 1, 1], [1, 2, 3], 1], [[[1, 2, 3], 2, 1], [1, 2, 3], 1], [[[1, 2], 0, 1], [2, 1]], [[[1, 2, 3, 4, 5], 1, 3], [1, 4, 3, 2, 5]],
           [[[1, 2, 3, 4, 5, 6], 0, 5], [6, 5, 4, 3, 2, 1]], [[[7, 8, 9, 10, 11], 0, 4], [11, 10, 9, 8, 7]]],
   unchanged: `המערך חזר בדיוק כמו שהיה. כנראה כל זוג הוחלף פעמיים. עוצרים כשנפגשים באמצע, כלומר ממשיכים רק כל עוד ${C("lo &lt; hi")}.`,
   base: `כאשר ${C("lo &gt;= hi")} אין מה להפוך, והפעולה פשוט מסתיימת ב-return.`,
   step: `מחליפים בין ${C("arr[lo]")} ל-${C("arr[hi]")} בעזרת משתנה עזר, ואז ממשיכים עם ${C("lo + 1")} ועם ${C("hi - 1")}.` },
 { id: "distinct", parts: [1], title: "8. האם כל האיברים שונים",
   text: `הפעולה מקבלת מערך של מספרים שלמים arr ומחזירה true אם כל האיברים במערך שונים זה מזה. אם יש איבר שמופיע יותר מפעם אחת, יוחזר false.<br>למשל${EXL("{4, 1, 7} → true", "{4, 1, 4} → false")}`,
   rt: "boolean", ps: "int[] arr", name: "allDifferent",
   tests: [[[[5]], true, 1, `במערך עם איבר אחד כל האיברים שונים. אולי השוויתם איבר לעצמו? הלולאה הפנימית מתחילה מ-${C("i + 1")}.`],
           [[[4, 1, 7]], true, 0, `אולי השוויתם איבר לעצמו? הלולאה הפנימית מתחילה מ-${C("i + 1")}.`],
           [[[4, 1, 4]], false, 0, "האיברים השווים לא צמודים זה לזה. צריך להשוות כל זוג במערך, ולא רק שכנים."],
           [[[2, 9, 9]], false], [[[3, 8, 6, 1, 8]], false], [[[1, 2, 3, 4, 5, 6]], true, 0, "אל תחזירו true מתוך הלולאה. מחזירים true רק אחרי שכל הזוגות נבדקו."]],
   base: "", step: `לולאה בתוך לולאה. לכל i משווים את ${C("arr[i]")} לכל ${C("arr[j]")}, כאשר j מתחיל מ-${C("i + 1")}. אם מצאתם שניים שווים, מחזירים false. אחרי הלולאות מחזירים true.` },
];
const PARTS = [["Rec", "ברקורסיה", "הפעולה חייבת לקרוא לעצמה, בלי לולאות"], ["Loop", "בלולאה", "בלי רקורסיה, עם לולאת for או while"]];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Two languages (Benzi TG 21.12 06:57Z: «כפתור החלפה בין גאווה לסי שארפ», the class has students in both).
// The exercises are written once (Java names, camelCase); C# gets the same name in PascalCase, bool for boolean,
// arr.Length / Math.Abs for arr.length / Math.abs - in signatures, starter code, hints and the compiler dialect.
const DEFAULT_LANG = "java";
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
const fname = (ex, pi, lang) => nameIn(ex.name, lang) + (ex.parts.length > 1 ? PARTS[pi][0] : "");
const sigOf = (ex, pi, lang) => `${tyIn(ex.rt, lang)} ${fname(ex, pi, lang)}(${tyIn(ex.ps, lang)})`;
const skeleton = (ex, pi, lang) => `public static ${sigOf(ex, pi, lang)}\n{\n    \n}\n`;
const pkey = (ex, pi) => ex.id + ":" + pi;
const TOTAL = EX.reduce((a, e) => a + e.parts.length, 0);
function fmt(v) {
  if (Array.isArray(v)) return "{" + v.map(fmt).join(", ") + "}";
  if (typeof v === "number" && !Number.isInteger(v)) return String(Math.round(v * 1e9) / 1e9);
  if (typeof v === "boolean") return v ? "true" : "false";
  return String(v);
}
function call(ex, pi, args, lang) { return fname(ex, pi, lang) + "(" + args.map(fmt).join(", ") + ")"; }
function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/"(\\.|[^"\\])*"/g, '""'); }
function same(got, exp) {
  if (Array.isArray(exp)) return Array.isArray(got) && got.length === exp.length && got.every((x, i) => same(x, exp[i]));
  return got === exp;
}
const copy = (a) => a.map((x) => (Array.isArray(x) ? x.slice() : x));

// Returns {ok, html}. Pure function of the code: the page and the tests both use it.
function grade(ex, pi, code, lang) {
  lang = langOf(lang); const JAVA = lang === "java";
  const fn = fname(ex, pi, lang), bad = (m) => ({ ok: false, html: '<div class="say wrong">' + m + "</div>" });
  if (!ex.parts.includes(pi)) return bad("❌ לתרגיל הזה אין חלק כזה.");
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
  if (pi === 0 && m.hasLoop) return bad("❌ בחלק הזה פותרים ברקורסיה, בלי לולאה בתוך " + fn + ".");
  if (pi === 1 && m.recursive) return bad("❌ בחלק הזה פותרים בלולאה, בלי שהפעולה תקרא לעצמה.");
  if (pi === 1 && !m.usesLoop) return bad("❌ בחלק הזה צריך לולאת for או while שעוברת על המערך.");
  let run;
  try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let firstFail = null;
  for (const [args, exp, isBase, tip] of ex.tests) {
    const a = copy(args), r = run(fn, a);
    let pass = false, gotTxt, changed = false;
    if (r.ok && ex.mut) { pass = same(a[0], exp); gotTxt = fmt(a[0]); }
    else if (r.ok) {
      pass = same(r.value, exp); gotTxt = r.value === undefined ? "לא הוחזר ערך" : fmt(r.value);
      changed = a.some((x, i) => Array.isArray(x) && !same(x, args[i]));
      if (changed) { pass = false; gotTxt += " (והמערך השתנה)"; }
    }
    else gotTxt = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה מהמערך", mem: "מערך גדול מדי", null: "null", noret: "לא הוחזר ערך", crash: "שגיאה" }[r.kind] || r.kind;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr">${esc(call(ex, pi, args, lang))}</td><td class="ltr">${esc(fmt(exp))}</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !firstFail) firstFail = { r, args, exp, isBase, tip, changed, after: a };
  }
  const table = `<div class="tscroll"><table class="trace"><tr><th>קריאה</th><th>${ex.mut ? "המערך צריך להיות" : "צריך להחזיר"}</th><th>${ex.mut ? "המערך אצלכם" : "הפעולה שלכם החזירה"}</th></tr>${rows.join("")}</table></div>`;
  if (!firstFail) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const f = firstFail; let hint;
  if (!f.r.ok && f.r.kind === "stack") hint = pi === 0 ? `🔁 הרקורסיה לא נעצרת. בדקו את תנאי העצירה, ושכל קריאה מתקרבת אליו, למשל ${C("i + 1")} ולא i. ` + ex.base : "הקוד נכנס לעומק גדול מדי.";
  else if (!f.r.ok && f.r.kind === "loop") hint = "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה בתוך הלולאה.";
  else if (!f.r.ok && f.r.kind === "index") hint = `📏 פניתם למקום שלא קיים במערך. המקומות במערך הם מ-0 ועד ${C("arr.length - 1")} בלבד. בדקו את התנאי של הלולאה, ${C("i &lt; arr.length")} ולא ${C("i &lt;= arr.length")}, ובדקו כל פנייה ל-${C("arr[i + 1]")}. ` + (pi === 0 ? ex.base : "");
  else if (!f.r.ok && f.r.kind === "noret") hint = JAVA ? "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-Java זו שגיאת קומפילציה: «missing return statement»."
                                                    : "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-C# זו שגיאת קומפילציה: «not all code paths return a value».";
  else if (!f.r.ok && f.r.kind === "div0") hint = "יש חלוקה ב-0. בדקו מה המכנה בקריאה הזו.";
  else if (f.changed) hint = "הפעולה שינתה את המערך שקיבלה. בתרגיל הזה רק קוראים מהמערך, לא כותבים לתוכו.";
  else if (ex.mut && f.r.ok && same(f.after[0], f.args[0]) && !same(f.exp, f.args[0])) hint = "💡 " + ex.unchanged;
  else if (f.tip) hint = "💡 " + f.tip;
  else if (f.isBase && ex.base) hint = "💡 המקרה הפשוט ביותר נכשל. " + ex.base;
  else hint = "💡 " + (f.isBase ? "" : "המקרים הפשוטים עובדים, אבל הצעד הכללי לא. ") + ex.step;
  hint = LX(hint, lang);
  const what = ex.mut ? `אחרי <span class="ltr">${esc(call(ex, pi, f.args, lang))}</span> המערך צריך להיות <span class="ltr">${esc(fmt(f.exp))}</span>.`
                      : `<span class="ltr">${esc(call(ex, pi, f.args, lang))}</span> צריך להחזיר <span class="ltr">${esc(fmt(f.exp))}</span>.`;
  return { ok: false, html: `<div class="say wrong">✗ ${what}<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, PARTS, TOTAL, grade, fname, pkey, esc, fmt, skeleton, sigOf, LX, LANGS, DEFAULT_LANG };

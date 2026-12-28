// ls1_tasks.js: 10 write-the-code exercises on Queue<int> and Node<int>, C# only (promise to Benzi, 28.12.2026: the class starts
// the topic ~6.1.2027). Same engine, page and teacher view as arr1_tasks.js. Values: {q: [head, ...]} = a queue, {l: [first, ...]} = a list.
// keep: the argument must be the same after the call. mut: void, the test compares the first argument after the call.
"use strict";
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EXL = (...l) => `<div class="exl" dir="ltr">${l.join("<br>")}</div>`;
const q = (...a) => ({ q: a }), l = (...a) => ({ l: a });
const BACK = `אחרי שהוצאתם את כל האיברים לתור עזר, החזירו אותם לתור המקורי באותו סדר.`;
const EX = [
 { id: "qsum", parts: [1], title: "1. תור: סכום האיברים",
   text: `הפעולה מקבלת תור של מספרים שלמים q ומחזירה את סכום האיברים שבו. בתור ריק הסכום הוא 0.<br>בתרגיל הזה <b>מותר לרוקן</b> את התור.<br>למשל, עבור התור הזה, שהאיבר הראשון בו הוא 3, יוחזר 10${EXL("[3, 5, 2] → 10")}`,
   rt: "int", ps: "Queue<int> q", name: "SumQueue",
   tests: [[[q()], 0, 1], [[q(7)], 7], [[q(3, 5, 2)], 10], [[q(-4, 4, 1, 1)], 2]],
   base: `תור ריק: הלולאה לא מתבצעת אף פעם, והסכום נשאר 0. בדקו ${C("q.IsEmpty()")} לפני שמוציאים.`, step: `כל עוד התור לא ריק, מוציאים איבר עם ${C("q.Remove()")} ומוסיפים אותו לסכום. כל קריאה ל-Remove מוציאה איבר נוסף, לכן קוראים לה פעם אחת בכל סיבוב.` },
 { id: "qpos", parts: [1], title: "2. תור: רק החיוביים",
   text: `הפעולה מקבלת תור של מספרים שלמים q ומחזירה <b>תור חדש</b> שיש בו רק המספרים הגדולים מ-0, באותו סדר.<br>בתרגיל הזה <b>מותר לרוקן</b> את התור q.${EXL("[4, -1, 0, 9] → [4, 9]")}`,
   rt: "Queue<int>", ps: "Queue<int> q", name: "Positives",
   tests: [[[q()], q(), 1], [[q(4, -1, 0, 9)], q(4, 9), 0, "המספר 0 הוא לא חיובי. רק מספרים גדולים מ-0 נכנסים לתור החדש."], [[q(-3, -8)], q()], [[q(1, 2, 3)], q(1, 2, 3)]],
   base: "כשהתור ריק מחזירים תור חדש וריק, ולא null.", step: `שומרים כל איבר שמוציאים במשתנה, ${C("int x = q.Remove();")}. אם x גדול מ-0 מכניסים אותו לתור החדש. שתי קריאות ל-Remove באותו סיבוב מוציאות שני איברים שונים.` },
 { id: "qcount", parts: [1], keep: true, title: "3. תור: כמה גדולים מ-x",
   text: `הפעולה מקבלת תור של מספרים שלמים q ומספר שלם x, ומחזירה כמה איברים בתור <b>גדולים</b> מ-x.<br><b>בסוף הפעולה התור צריך להיות בדיוק כמו שהיה.</b><br>למשל, כאשר x הוא 5 יוחזר 2${EXL("[8, 5, 1, 6] → 2")}`,
   rt: "int", ps: "Queue<int> q, int x", name: "CountBigger",
   tests: [[[q(), 3], 0, 1], [[q(8, 5, 1, 6), 5], 2, 0, "איבר ששווה ל-x לא נספר. גדול פירושו גדול ממש."], [[q(2, 3), 10], 0], [[q(9, 9, 9), 0], 3]],
   base: "בתור ריק אין מה לספור, ומחזירים 0.", step: `מעבירים את האיברים אחד אחד לתור עזר וסופרים בדרך. בסוף מחזירים אותם מתור העזר אל q.` },
 { id: "qlast", parts: [1], keep: true, title: "4. תור: האיבר האחרון",
   text: `הפעולה מקבלת תור <b>לא ריק</b> של מספרים שלמים q ומחזירה את האיבר האחרון בתור.<br><b>בסוף הפעולה התור צריך להיות בדיוק כמו שהיה.</b>${EXL("[4, 7, 2] → 2")}`,
   rt: "int", ps: "Queue<int> q", name: "Last",
   tests: [[[q(6)], 6, 1], [[q(4, 7, 2)], 2], [[q(1, 1, 5, 1)], 1], [[q(3, 0)], 0, 0, "האיבר האחרון יכול להיות גם 0. אל תשתמשו ב-0 כסימן מיוחד."]],
   base: "בתור עם איבר אחד, הראשון הוא גם האחרון.", step: `האיבר שהוצאתם בסיבוב האחרון של הלולאה הוא האיבר האחרון. שומרים אותו במשתנה שהוגדר לפני הלולאה.` },
 { id: "qdouble", parts: [1], mut: true, title: "5. תור: הכפלת כל האיברים",
   text: `הפעולה מקבלת תור של מספרים שלמים q ומכפילה כל איבר בו ב-2. הסדר נשאר אותו סדר, והפעולה לא מחזירה דבר. המשנים הם האיברים של q עצמו.<br>כך התור משתנה${EXL("[3, 5, 1] → [6, 10, 2]")}`,
   rt: "void", ps: "Queue<int> q", name: "DoubleAll",
   tests: [[[q()], q(), 1], [[q(4)], q(8)], [[q(3, 5, 1)], q(6, 10, 2), 0, "בדקו שכל איבר הוכפל פעם אחת בלבד, ושהסדר נשמר."], [[q(-2, 0, 7, 7)], q(-4, 0, 14, 14)]],
   unchanged: `התור חזר בדיוק כמו שהיה. מכפילים את האיבר כשמכניסים אותו, למשל ${C("temp.Insert(q.Remove() * 2)")}.`,
   base: "בתור ריק אין מה לשנות.", step: `שינוי של התור נעשה רק עם Remove ו-Insert. השורה ${C("q = temp;")} לא משנה את התור של מי שקרא לפעולה: היא רק משנה את המשתנה המקומי q. מחזירים את האיברים אל q בלולאה.` },
 { id: "len", parts: [0, 1], keep: true, title: "6. רשימה: אורך הרשימה",
   text: `הפעולה מקבלת הפניה לחוליה הראשונה ברשימה של מספרים שלמים, list, ומחזירה כמה חוליות יש ברשימה. ברשימה ריקה list הוא null, ויוחזר 0.${EXL("4 → 7 → 2 → null &nbsp; ⇒ &nbsp; 3")}`,
   rt: "int", ps: "Node<int> list", name: "Length",
   tests: [[[l()], 0, 1], [[l(9)], 1, 0, "ברשימה עם חוליה אחת התשובה היא 1. אולי הלולאה עוצרת חוליה אחת מוקדם מדי?"], [[l(4, 7, 2)], 3], [[l(1, 1, 1, 1, 1)], 5]],
   base: `כאשר ${C("list == null")} הרשימה ריקה והאורך הוא 0.`, step: `בכל חוליה סופרים 1 ומתקדמים אל ${C("list.GetNext()")}, עד שמגיעים ל-null.` },
 { id: "has", parts: [0, 1], keep: true, title: "7. רשימה: האם x נמצא",
   text: `הפעולה מקבלת הפניה לחוליה הראשונה ברשימה של מספרים שלמים, list, ומספר שלם x. היא מחזירה true אם x נמצא ברשימה, ואחרת false.<br>למשל, כאשר x הוא 7${EXL("4 → 7 → 2 → null &nbsp; ⇒ &nbsp; true", "4 → 1 → null &nbsp; ⇒ &nbsp; false")}`,
   rt: "bool", ps: "Node<int> list, int x", name: "Contains",
   tests: [[[l(), 5], false, 1], [[l(4, 7, 2), 4], true], [[l(4, 7, 2), 7], true, 0, "אל תחזירו false כבר אחרי החוליה הראשונה. מחזירים false רק כשהרשימה נגמרה."], [[l(4, 7, 2), 2], true, 0, "החוליה האחרונה לא נבדקה."], [[l(4, 1), 7], false]],
   base: "ברשימה ריקה x לא נמצא, ומחזירים false.", step: `אם ${C("list.GetValue()")} שווה ל-x מחזירים true. אם לא, ממשיכים לחוליה הבאה.` },
 { id: "max", parts: [1], keep: true, title: "8. רשימה: הערך הגדול ביותר",
   text: `הפעולה מקבלת הפניה לחוליה הראשונה ברשימה <b>לא ריקה</b> של מספרים שלמים, list, ומחזירה את הערך הגדול ביותר ברשימה.${EXL("4 → 9 → 2 → null &nbsp; ⇒ &nbsp; 9")}`,
   rt: "int", ps: "Node<int> list", name: "MaxValue",
   tests: [[[l(6)], 6, 1], [[l(4, 9, 2)], 9], [[l(1, 2, 8)], 8, 0, "החוליה האחרונה לא נבדקה."], [[l(-5, -2, -9)], -2, 0, `כשכל הערכים שליליים, מקסימום שמתחיל מ-0 נשאר 0. התחילו אותו מהערך של החוליה הראשונה.`]],
   base: "ברשימה עם חוליה אחת, הערך שלה הוא הגדול ביותר.", step: `המקסימום מתחיל מ-${C("list.GetValue()")}. עוברים על שאר החוליות, ומעדכנים כשמוצאים ערך גדול ממנו.` },
 { id: "addlast", parts: [1], mut: true, title: "9. רשימה: הוספה בסוף",
   text: `הפעולה מקבלת הפניה לחוליה הראשונה ברשימה <b>לא ריקה</b> של מספרים שלמים, list, ומספר שלם x. היא מוסיפה בסוף הרשימה חוליה חדשה שהערך שלה x, ולא מחזירה דבר.<br>למשל, כאשר x הוא 5${EXL("4 → 7 → null &nbsp; ⇒ &nbsp; 4 → 7 → 5 → null")}`,
   rt: "void", ps: "Node<int> list, int x", name: "AddLast",
   tests: [[[l(3), 8], l(3, 8), 1], [[l(4, 7), 5], l(4, 7, 5)], [[l(1, 2, 3, 4), 0], l(1, 2, 3, 4, 0)]],
   unchanged: `הרשימה לא השתנתה. אם מתקדמים עד ש-list הוא null, כבר אין חוליה שאפשר לחבר אליה. עוצרים על החוליה האחרונה, כלומר מתקדמים כל עוד ${C("p.GetNext() != null")}.`,
   base: "כשיש חוליה אחת, היא גם האחרונה, והחוליה החדשה מתחברת אחריה.", step: `מגיעים אל החוליה האחרונה, זו ש-${C("GetNext()")} שלה הוא null, ומחברים אליה את החוליה החדשה עם SetNext.` },
 { id: "remove", parts: [1], title: "10. רשימה: מחיקת x",
   text: `הפעולה מקבלת הפניה לחוליה הראשונה ברשימה של מספרים שלמים, list, ומספר שלם x. היא מוציאה מהרשימה את החוליה <b>הראשונה</b> שהערך שלה x, ומחזירה הפניה לתחילת הרשימה. אם x לא נמצא, הרשימה לא משתנה.<br>למשל, כאשר x הוא 7${EXL("4 → 7 → 2 → 7 → null &nbsp; ⇒ &nbsp; 4 → 2 → 7 → null")}`,
   rt: "Node<int>", ps: "Node<int> list, int x", name: "RemoveValue",
   tests: [[[l(), 5], l(), 1], [[l(4, 7, 2), 7], l(4, 2)], [[l(4, 7, 2), 4], l(7, 2), 0, `כשהחוליה הראשונה היא זו שמוחקים, תחילת הרשימה החדשה היא ${C("list.GetNext()")}. זה מקרה שבודקים לפני הלולאה.`],
           [[l(4, 7, 2), 2], l(4, 7), 0, "החוליה האחרונה לא נמחקה."], [[l(4, 7, 2, 7), 7], l(4, 2, 7), 0, "מוחקים רק את החוליה הראשונה שהערך שלה x, ואז עוצרים."], [[l(1, 2), 9], l(1, 2), 0, "כש-x לא נמצא, מחזירים את הרשימה כמו שהיא."], [[l(5), 5], l()]],
   base: "ברשימה ריקה אין מה למחוק, ומחזירים null.", step: `מחפשים את החוליה p שהחוליה <b>אחריה</b> היא זו שמוחקים, ומדלגים מעליה${EXL("p.SetNext(p.GetNext().GetNext());")}` },
];
const PARTS = [["Rec", "ברקורסיה", "הפעולה חייבת לקרוא לעצמה, בלי לולאות"], ["Loop", "בלולאה", "בלי רקורסיה, עם לולאת while או for"]];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const DEFAULT_LANG = "cs", LANGS = { cs: "C#" };   // C# only: the page hides the language buttons
const langOf = () => "cs";
const LX = (s) => String(s);
const fname = (ex, pi) => ex.name + (ex.parts.length > 1 ? PARTS[pi][0] : "");
const sigOf = (ex, pi) => `${ex.rt} ${fname(ex, pi)}(${ex.ps})`;
const skeleton = (ex, pi) => `public static ${sigOf(ex, pi)}\n{\n    \n}\n`;
const pkey = (ex, pi) => ex.id + ":" + pi;
const TOTAL = EX.reduce((a, e) => a + e.parts.length, 0);
function fmt(v) {
  if (v === null) return "null";
  if (v && v.q) return "[" + v.q.join(", ") + "]";
  if (v && v.l) return v.l.concat(v.cyc ? "…" : "null").join(" → ");
  if (typeof v === "boolean") return v ? "true" : "false";
  return String(v);
}
const call = (ex, pi, args) => fname(ex, pi) + "(" + args.map(fmt).join(", ") + ")";
function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/"(\\.|[^"\\])*"/g, '""'); }
const isBox = (v) => !!(v && typeof v === "object");
const same = (a, b) => (isBox(a) && isBox(b) ? fmt(a) === fmt(b) : a === b);

// Returns {ok, html}. Pure function of the code: the page, the teacher view and the tests all use it.
function grade(ex, pi, code) {
  const fn = fname(ex, pi), bad = (m) => ({ ok: false, html: '<div class="say wrong">' + m + "</div>" });
  if (!ex.parts.includes(pi)) return bad("❌ לתרגיל הזה אין חלק כזה.");
  let comp;
  try { comp = CsMini.compile(code); }
  catch (e) {
    if (e && e.cs) return bad(`❌ הקוד לא מתקמפל${e.line ? " (שורה " + e.line + ")" : ""}:<br><b>${esc(e.message)}</b>`);
    return bad("❌ הקוד לא מתקמפל: " + esc(e && e.message || e));
  }
  const m = comp.methods[fn];
  if (!m) return bad(`❌ לא מצאתי פעולה בשם <code class="ltr">${fn}</code>. השם צריך להיות בדיוק כך (אותיות גדולות וקטנות חשובות).`);
  const want = ex.ps.split(",").map((s) => s.trim().split(/\s+/)[0]);
  if (m.params.length !== want.length || m.params.some((x, i) => x.type !== want[i]) || m.rt !== ex.rt)
    return bad(`❌ החתימה של הפעולה צריכה להיות <code class="ltr">${esc(sigOf(ex, pi))}</code>.`);
  if (pi === 0 && !m.recursive) return bad("❌ הפעולה לא קוראת לעצמה. בחלק הזה צריך לפתור ברקורסיה: איפה הקריאה ל-" + fn + " בתוך " + fn + "?");
  if (pi === 0 && m.hasLoop) return bad("❌ בחלק הזה פותרים ברקורסיה, בלי לולאה בתוך " + fn + ".");
  if (pi === 1 && m.recursive) return bad("❌ בחלק הזה פותרים בלולאה, בלי שהפעולה תקרא לעצמה.");
  if (pi === 1 && !m.usesLoop) return bad(`❌ בחלק הזה צריך לולאת while או for שעוברת על ה${ex.ps.startsWith("Queue") ? "תור" : "רשימה"}.`);
  let run;
  try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const mk = (v) => (v && v.q ? run.mk("queue", v.q, "int") : v && v.l ? run.mk("list", v.l, "int") : v);
  const box = (v, like) => { const u = run.un(v); return !u ? v : u.kind === "queue" ? { q: u.a } : u.a.length || (like && like.l) ? { l: u.a.slice(0, 8), cyc: u.cyc } : null; };
  const rows = []; let firstFail = null;
  for (const [args, exp, isBase, tip] of ex.tests) {
    const a = args.map(mk), r = run(fn, a);
    let pass = false, gotTxt, changed = false, after = null;
    if (r.ok && ex.mut) { after = box(a[0], args[0]); pass = same(after, exp); gotTxt = fmt(after); }
    else if (r.ok) {
      const got = isBox(exp) ? box(r.value, exp) : r.value;
      pass = same(got, exp); gotTxt = got === undefined ? "לא הוחזר ערך" : fmt(got);
      if (ex.keep) { after = box(a[0], args[0]); changed = !same(after, args[0]); if (changed) { pass = false; gotTxt += " · " + (args[0].q ? "התור אחרי הפעולה: " : "הרשימה אחרי הפעולה: ") + fmt(after); } }
    }
    else gotTxt = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה מהמערך", mem: "מערך גדול מדי", null: "NullReferenceException", empty: "התור כבר ריק", noret: "לא הוחזר ערך", crash: "שגיאה" }[r.kind] || r.kind;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr">${esc(call(ex, pi, args))}</td><td class="ltr">${esc(fmt(exp))}</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !firstFail) firstFail = { r, args, exp, isBase, tip, changed, after };
  }
  const thing = ex.ps.startsWith("Queue") ? "התור" : "הרשימה", fem = thing === "הרשימה";
  const table = `<div class="tscroll"><table class="trace"><tr><th>קריאה</th><th>${ex.mut ? thing + (fem ? " צריכה להיות" : " צריך להיות") : "צריך להחזיר"}</th><th>${ex.mut ? thing + " אצלכם" : "הפעולה שלכם החזירה"}</th></tr>${rows.join("")}</table></div>`;
  if (!firstFail) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const f = firstFail, kind = f.r.ok ? "" : f.r.kind; let hint;
  if (kind === "stack") hint = pi === 0 ? `🔁 הרקורסיה לא נעצרת. בדקו את תנאי העצירה, ושכל קריאה מתקדמת אל ${C("list.GetNext()")}. ` + ex.base : "הקוד נכנס לעומק גדול מדי.";
  else if (kind === "loop") hint = fem ? `🔁 הלולאה לא נגמרת. האם מתקדמים בכל סיבוב? ${C("p = p.GetNext();")}` : `🔁 הלולאה לא נגמרת. האם בכל סיבוב יוצא איבר מהתור? ${C("Head")} רק מציץ באיבר הראשון ולא מוציא אותו.`;
  else if (kind === "null") hint = `🕳️ פניתם אל null, כלומר אל חוליה שלא קיימת. לפני ${C("p.GetValue()")} או ${C("p.GetNext()")} צריך לדעת ש-p הוא לא null. ` + (f.isBase ? ex.base : "");
  else if (kind === "empty") hint = `📭 קראתם ל-${f.r.msg} כשהתור כבר ריק. בודקים ${C("!q.IsEmpty()")} לפני כל הוצאה, ומוציאים רק איבר אחד בכל סיבוב.`;
  else if (kind === "noret") hint = "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-C# זו שגיאת קומפילציה: «not all code paths return a value».";
  else if (kind === "div0") hint = "יש חלוקה ב-0. בדקו מה המכנה בקריאה הזו.";
  else if (f.changed) hint = fem ? "הפעולה שינתה את הרשימה. בתרגיל הזה רק עוברים על הרשימה ולא משנים אותה." : "💡 התור לא חזר למצב שהיה בו. " + BACK;
  else if (ex.mut && same(f.after, f.args[0]) && !same(f.exp, f.args[0])) hint = "💡 " + ex.unchanged;
  else if (f.tip) hint = "💡 " + f.tip;
  else if (f.isBase && ex.base) hint = "💡 המקרה הפשוט ביותר נכשל. " + ex.base;
  else hint = "💡 " + (f.isBase || firstFail === null ? "" : "המקרה הפשוט עובד, אבל הצעד הכללי לא. ") + ex.step;
  const what = ex.mut ? `אחרי <span class="ltr">${esc(call(ex, pi, f.args))}</span> ${thing} ${fem ? "צריכה" : "צריך"} להיות <span class="ltr">${esc(fmt(f.exp))}</span>.`
                      : `<span class="ltr">${esc(call(ex, pi, f.args))}</span> צריך להחזיר <span class="ltr">${esc(fmt(f.exp))}</span>.`;
  return { ok: false, html: `<div class="say wrong">✗ ${what}<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, PARTS, TOTAL, grade, fname, pkey, esc, fmt, skeleton, sigOf, LX, LANGS, DEFAULT_LANG };

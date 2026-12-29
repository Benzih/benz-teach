// made by units/engine.py from units/queue.py: change it there
"use strict";
const EX = [
 {
  "id": "sum",
  "stars": 1,
  "title": "1. סכום האיברים ⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">SumQueue</code> שמקבלת תור של מספרים שלמים ומחזירה את סכום האיברים. בתור ריק הסכום הוא 0. מותר לרוקן את התור.",
  "given": "",
  "skeleton": "public static int SumQueue(Queue<int> q)\n{\n    \n}\n",
  "step": "כל עוד התור לא ריק, מוציאים איבר ומוסיפים אותו לסכום.",
  "tests": [
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(3); q.Insert(5); q.Insert(2);\nConsole.WriteLine(SumQueue(q));",
    "10"
   ],
   [
    "Queue<int> q = new Queue<int>();\nConsole.WriteLine(SumQueue(q));",
    "0",
    "בתור ריק הסכום הוא 0."
   ],
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(-4); q.Insert(4);\nConsole.WriteLine(SumQueue(q));",
    "0"
   ]
  ],
  "need": []
 },
 {
  "id": "count",
  "stars": 2,
  "title": "2. ספירה בלי לקלקל ⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Size</code> שמקבלת תור של מספרים שלמים ומחזירה כמה איברים יש בו. <b>בסוף הפעולה התור צריך להיות בדיוק כמו שהיה.</b>",
  "given": "",
  "skeleton": "public static int Size(Queue<int> q)\n{\n    \n}\n",
  "step": "מעבירים את האיברים לתור עזר וסופרים, ואז מחזירים אותם אל q בלולאה שנייה.",
  "tests": [
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(7); q.Insert(8); q.Insert(9);\nConsole.WriteLine(Size(q));\nwhile (!q.IsEmpty()) Console.Write(q.Remove() + \" \");",
    "3\n7 8 9",
    "אחרי הספירה התור צריך להיות כמו שהיה, באותו סדר."
   ],
   [
    "Queue<int> q = new Queue<int>();\nConsole.WriteLine(Size(q));",
    "0"
   ]
  ],
  "need": []
 },
 {
  "id": "split",
  "stars": 2,
  "title": "3. הקטנים קודם ⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">SmallFirst</code> שמקבלת תור q ומספר x, ומחזירה <b>תור חדש</b>: קודם כל האיברים שקטנים מ-x, ואחריהם כל השאר. הסדר בתוך כל קבוצה נשמר. מותר לרוקן את q.",
  "given": "",
  "skeleton": "public static Queue<int> SmallFirst(Queue<int> q, int x)\n{\n    \n}\n",
  "step": "שני תורים: אחד לקטנים ואחד לשאר. בסוף מעבירים את השאר אל סוף התור של הקטנים.",
  "tests": [
   [
    "Queue<int> q = new Queue<int>();\nq.Insert(8); q.Insert(1); q.Insert(5); q.Insert(3);\nQueue<int> r = SmallFirst(q, 5);\nwhile (!r.IsEmpty()) Console.Write(r.Remove() + \" \");",
    "1 3 8 5",
    "5 לא קטן מ-5, ולכן הוא עם השאר, אחרי 8."
   ],
   [
    "Queue<int> q = new Queue<int>();\nQueue<int> r = SmallFirst(q, 5);\nConsole.WriteLine(r.IsEmpty());",
    "True",
    "עבור תור ריק מחזירים תור חדש וריק, ולא null."
   ]
  ],
  "need": []
 },
 {
  "id": "merge",
  "stars": 3,
  "title": "4. מיזוג שני תורים ממוינים ⭐⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Merge</code> שמקבלת שני תורים <b>ממוינים</b> מהקטן לגדול ומחזירה תור חדש, ממוין, עם כל האיברים. מותר לרוקן את התורים.",
  "given": "",
  "skeleton": "public static Queue<int> Merge(Queue<int> a, Queue<int> b)\n{\n    \n}\n",
  "step": "כל עוד שני התורים לא ריקים, מעבירים את הקטן מבין שני הראשים. אחר כך מעבירים את מה שנשאר בתור שלא התרוקן.",
  "tests": [
   [
    "Queue<int> a = new Queue<int>(), b = new Queue<int>();\na.Insert(1); a.Insert(5); a.Insert(6);\nb.Insert(2); b.Insert(3);\nQueue<int> r = Merge(a, b);\nwhile (!r.IsEmpty()) Console.Write(r.Remove() + \" \");",
    "1 2 3 5 6",
    "אחרי שאחד התורים התרוקן, צריך להעביר את מה שנשאר בשני."
   ],
   [
    "Queue<int> a = new Queue<int>(), b = new Queue<int>();\nb.Insert(4); b.Insert(4);\nQueue<int> r = Merge(a, b);\nwhile (!r.IsEmpty()) Console.Write(r.Remove() + \" \");",
    "4 4",
    "גם כשתור אחד ריק מההתחלה, האיברים של השני צריכים לעבור."
   ]
  ],
  "need": []
 }
];
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const DEFAULT_LANG = "cs", LANGS = { cs: "C#" };   // C# only: the page hides the language buttons
const langOf = () => "cs", LX = (s) => String(s), TOTAL = EX.length;
const skeleton = (ex) => ex.skeleton;
const KIND = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה מהמערך", mem: "מערך גדול מדי", null: "NullReferenceException", empty: "התור או המחסנית ריקים", noret: "לא הוחזר ערך", cast: "InvalidCastException", crash: "שגיאה" };
// Returns {ok, html}. The pupil's code first (line numbers stay right), then the given classes, then one hidden method for each check.
function grade(ex, code) {
  const bad = (m) => ({ ok: false, html: '<div class="say wrong">' + m + "</div>" });
  const lines = code.split("\n").length, hid = (k) => `public static void T__${k}()\n{\n${ex.tests[k][0]}\n}\n`;
  const err = (e, pre) => bad(`${pre}${e.line && e.line <= lines ? " (שורה " + e.line + ")" : ""}:<br><b>${esc(e && e.message || e)}</b>`);
  const clean = code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
  let comp;
  try { CsMini.compile(code + "\n" + ex.given); } catch (e) { return err(e, "❌ הקוד לא מתקמפל"); }
  for (const [re, msg] of ex.need) if (!new RegExp(re).test(clean)) return bad("❌ " + msg);
  try { comp = CsMini.compile(code + "\n" + ex.given + "\n" + ex.tests.map((t, k) => hid(k)).join("")); } catch (e) { return err(e, "❌ הקוד שלכם מתקמפל, אבל הבדיקה לא הצליחה להשתמש בו. בדקו שהשמות והטיפוסים הם בדיוק כמו בתרגיל"); }
  let run; try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let first = null;
  ex.tests.forEach(([src, exp, tip], k) => {
    const r = run("T__" + k, []), got = r.ok ? r.out.replace(/\s+$/, "") : KIND[r.kind] || r.kind, pass = r.ok && got === exp;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr" style="white-space:pre-wrap;text-align:left">${esc(src)}</td><td class="ltr" style="white-space:pre-wrap">${esc(exp)}</td><td class="ltr ${pass ? "yes" : "no"}" style="white-space:pre-wrap">${esc(got || "לא הודפס כלום")} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !first) first = { r, tip };
  });
  const table = `<div class="tscroll"><table class="trace"><tr><th>הבדיקה</th><th>צריך להדפיס</th><th>אצלכם</th></tr>${rows.join("")}</table></div>`;
  if (!first) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const kind = first.r.ok ? "" : first.r.kind;
  const hint = kind === "stack" ? "🔁 הרקורסיה לא נעצרת. בדקו את תנאי העצירה, ושכל קריאה מתקרבת אליו." : kind === "loop" ? "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה."
    : kind === "null" ? "🕳️ פניתם אל null, כלומר אל עצם שלא קיים. בדקו לפני הפנייה שהוא לא null." + (first.tip ? " 💡 " + first.tip : "") : "💡 " + (first.tip || ex.step);
  return { ok: false, html: `<div class="say wrong">✗ אחת הבדיקות נכשלה (ראו בטבלה).<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, TOTAL, grade, esc, skeleton, LX, LANGS, DEFAULT_LANG, langOf };

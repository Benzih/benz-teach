// made by units/engine.py from units/polymorphism.py: change it there
"use strict";
const EX = [
 {
  "id": "circle",
  "stars": 1,
  "title": "1. צורה חדשה ⭐",
  "text": "המחלקה המופשטת <code class=\"ltr\" dir=\"ltr\">Shape</code> נתונה. כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">Triangle</code> שיורשת ממנה: הבנאי מקבל בסיס וגובה (<code class=\"ltr\" dir=\"ltr\">int</code>), ו-<code class=\"ltr\" dir=\"ltr\">Area</code> מחזירה את השטח: בסיס כפול גובה חלקי 2, בחלוקת שלמים.",
  "given": "public abstract class Shape\n{\n    public abstract int Area();\n}\npublic class Square : Shape\n{\n    private int a;\n    public Square(int a) { this.a = a; }\n    public override int Area() { return a * a; }\n}\npublic class Rect : Shape\n{\n    private int w, h;\n    public Rect(int w, int h) { this.w = w; this.h = h; }\n    public override int Area() { return w * h; }\n}",
  "skeleton": "public class Triangle : Shape\n{\n    \n}\n",
  "step": "שתי תכונות, בנאי, ופעולה <code class=\"ltr\" dir=\"ltr\">public override int Area()</code>.",
  "tests": [
   [
    "Shape s = new Triangle(6, 4);\nConsole.WriteLine(s.Area());",
    "12"
   ],
   [
    "Triangle t = new Triangle(5, 5);\nConsole.WriteLine(t.Area());",
    "12"
   ]
  ],
  "need": []
 },
 {
  "id": "sum",
  "stars": 2,
  "title": "2. סכום השטחים ⭐⭐",
  "text": "המחלקות נתונות. כתבו פעולה <code class=\"ltr\" dir=\"ltr\">TotalArea</code> שמקבלת מערך של <code class=\"ltr\" dir=\"ltr\">Shape</code> ומחזירה את סכום השטחים. <b>חלק מהמקומות יכולים להיות <code class=\"ltr\" dir=\"ltr\">null</code></b>. בלי לבדוק את סוג הצורה.",
  "given": "public abstract class Shape\n{\n    public abstract int Area();\n}\npublic class Square : Shape\n{\n    private int a;\n    public Square(int a) { this.a = a; }\n    public override int Area() { return a * a; }\n}\npublic class Rect : Shape\n{\n    private int w, h;\n    public Rect(int w, int h) { this.w = w; this.h = h; }\n    public override int Area() { return w * h; }\n}",
  "skeleton": "public static int TotalArea(Shape[] a)\n{\n    \n}\n",
  "step": "לולאה על המערך. אם המקום לא ריק, מוסיפים את <code class=\"ltr\" dir=\"ltr\">a[i].Area()</code>.",
  "tests": [
   [
    "Shape[] a = { new Square(3), new Rect(2, 5) };\nConsole.WriteLine(TotalArea(a));",
    "19"
   ],
   [
    "Shape[] a = new Shape[3];\na[1] = new Square(2);\nConsole.WriteLine(TotalArea(a));",
    "4",
    "מדלגים על מקומות ריקים."
   ]
  ],
  "need": [
   [
    "^(?![\\s\\S]*\\bis\\s+(Square|Rect)\\b)",
    "אין צורך לבדוק את סוג הצורה. כל צורה יודעת לחשב את השטח שלה."
   ]
  ]
 },
 {
  "id": "tricks",
  "stars": 2,
  "title": "3. הטריקים של הכלבים ⭐⭐",
  "text": "המחלקות נתונות. כתבו פעולה <code class=\"ltr\" dir=\"ltr\">CountTricks</code> שמקבלת מערך של <code class=\"ltr\" dir=\"ltr\">Animal</code>, שכל המקומות בו מלאים, ומחזירה את סכום הטריקים של <b>כל הכלבים</b> במערך.",
  "given": "public class Animal\n{\n    public virtual string Speak() { return \"...\"; }\n}\npublic class Dog : Animal\n{\n    private int tricks;\n    public Dog(int tricks) { this.tricks = tricks; }\n    public override string Speak() { return \"Woof\"; }\n    public int GetTricks() { return tricks; }\n}\npublic class Cat : Animal\n{\n    public override string Speak() { return \"Meow\"; }\n}",
  "skeleton": "public static int CountTricks(Animal[] a)\n{\n    \n}\n",
  "step": "בודקים עם <code class=\"ltr\" dir=\"ltr\">is Dog</code>, ורק אז ממירים: <code class=\"ltr\" dir=\"ltr\">((Dog)a[i]).GetTricks()</code>.",
  "tests": [
   [
    "Animal[] a = { new Dog(3), new Cat(), new Dog(4) };\nConsole.WriteLine(CountTricks(a));",
    "7",
    "לפני ההמרה בודקים שהעצם הוא כלב."
   ],
   [
    "Animal[] a = { new Cat(), new Animal() };\nConsole.WriteLine(CountTricks(a));",
    "0"
   ]
  ],
  "need": []
 },
 {
  "id": "pay",
  "stars": 3,
  "title": "4. משכורות ⭐⭐⭐",
  "text": "כתבו שלוש מחלקות.<br><br><code class=\"ltr\" dir=\"ltr\">Worker</code> <b>מופשטת</b>: בנאי שמקבל שם, <code class=\"ltr\" dir=\"ltr\">GetName</code>, ופעולה מופשטת <code class=\"ltr\" dir=\"ltr\">Pay</code> שמחזירה <code class=\"ltr\" dir=\"ltr\">int</code>.<br><br><code class=\"ltr\" dir=\"ltr\">Hourly</code> יורשת ממנה: הבנאי מקבל שם, שעות ושכר לשעה. <code class=\"ltr\" dir=\"ltr\">Pay</code> היא המכפלה.<br><br><code class=\"ltr\" dir=\"ltr\">Monthly</code> יורשת ממנה: הבנאי מקבל שם ומשכורת קבועה.<br><br>וכתבו פעולה <code class=\"ltr\" dir=\"ltr\">TopName</code> שמקבלת מערך מלא של <code class=\"ltr\" dir=\"ltr\">Worker</code> ומחזירה את השם של מי שמרוויח הכי הרבה.",
  "given": "",
  "skeleton": "public abstract class Worker\n{\n    \n}\n\npublic class Hourly : Worker\n{\n    \n}\n\npublic class Monthly : Worker\n{\n    \n}\n\npublic static string TopName(Worker[] a)\n{\n    \n}\n",
  "step": "הבנאים של הנגזרות מעבירים את השם עם <code class=\"ltr\" dir=\"ltr\">base(name)</code>. ב-<code class=\"ltr\" dir=\"ltr\">TopName</code> שומרים הפניה לעובד הטוב ביותר עד עכשיו, ומשווים <code class=\"ltr\" dir=\"ltr\">Pay()</code>.",
  "tests": [
   [
    "Worker w = new Hourly(\"Gil\", 10, 50);\nConsole.WriteLine(w.GetName() + \" \" + w.Pay());",
    "Gil 500"
   ],
   [
    "Worker[] a = { new Hourly(\"Gil\", 10, 50), new Monthly(\"Tal\", 900), new Hourly(\"Ben\", 20, 40) };\nConsole.WriteLine(TopName(a));",
    "Tal"
   ],
   [
    "Worker[] a = { new Monthly(\"Tal\", 100) };\nConsole.WriteLine(TopName(a) + \" \" + a[0].Pay());",
    "Tal 100"
   ]
  ],
  "need": [
   [
    "abstract\\s+int\\s+Pay",
    "Pay ב-Worker צריכה להיות abstract."
   ]
  ]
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

// made by units/engine.py from units/inheritance.py: change it there
"use strict";
const EX = [
 {
  "id": "student",
  "stars": 1,
  "title": "1. תלמיד הוא אדם ⭐",
  "text": "המחלקה <code class=\"ltr\" dir=\"ltr\">Person</code> נתונה. כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">Student</code> שיורשת ממנה ומוסיפה ציון (<code class=\"ltr\" dir=\"ltr\">int</code>). הבנאי מקבל שם, גיל וציון. הוסיפו פעולה <code class=\"ltr\" dir=\"ltr\">GetGrade</code>.",
  "given": "public class Person\n{\n    private string name;\n    private int age;\n    public Person(string name, int age) { this.name = name; this.age = age; }\n    public string GetName() { return name; }\n    public int GetAge() { return age; }\n    public override string ToString() { return name + \",\" + age; }\n}",
  "skeleton": "public class Student : Person\n{\n    \n}\n",
  "step": "תכונה פרטית לציון, ובנאי שמעביר את השם והגיל עם <code class=\"ltr\" dir=\"ltr\">: base(name, age)</code>.",
  "tests": [
   [
    "Student s = new Student(\"Noa\", 16, 95);\nConsole.WriteLine(s.GetName() + \" \" + s.GetAge() + \" \" + s.GetGrade());",
    "Noa 16 95"
   ],
   [
    "Person p = new Student(\"Dan\", 15, 80);\nConsole.WriteLine(p.GetName());",
    "Dan"
   ]
  ],
  "need": [
   [
    "base\\s*\\(",
    "הבנאי צריך להעביר את השם והגיל לבנאי של Person עם base."
   ]
  ]
 },
 {
  "id": "info",
  "stars": 2,
  "title": "2. להוסיף לתיאור ⭐⭐",
  "text": "המחלקה <code class=\"ltr\" dir=\"ltr\">Person</code> נתונה. כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">Teacher</code> שיורשת ממנה ומוסיפה מקצוע (<code class=\"ltr\" dir=\"ltr\">string</code>). הבנאי מקבל שם, גיל ומקצוע. כתבו <code class=\"ltr\" dir=\"ltr\">ToString</code> שמחזירה את התיאור של אדם, אחריו רווח, ואחריו המקצוע. למשל: <code class=\"ltr\" dir=\"ltr\">Avi,40 Math</code>.",
  "given": "public class Person\n{\n    private string name;\n    private int age;\n    public Person(string name, int age) { this.name = name; this.age = age; }\n    public string GetName() { return name; }\n    public int GetAge() { return age; }\n    public override string ToString() { return name + \",\" + age; }\n}",
  "skeleton": "public class Teacher : Person\n{\n    \n}\n",
  "step": "ב-<code class=\"ltr\" dir=\"ltr\">ToString</code> משתמשים בתיאור שכבר קיים: <code class=\"ltr\" dir=\"ltr\">base.ToString()</code>, ומחברים לו את המקצוע.",
  "tests": [
   [
    "Teacher t = new Teacher(\"Avi\", 40, \"Math\");\nConsole.WriteLine(t.ToString());",
    "Avi,40 Math"
   ],
   [
    "Person p = new Person(\"Dan\", 9);\nConsole.WriteLine(p.ToString());",
    "Dan,9"
   ]
  ],
  "need": [
   [
    "base\\s*\\.\\s*ToString",
    "השתמשו בתיאור הקיים של Person עם base.ToString()."
   ]
  ]
 },
 {
  "id": "counter",
  "stars": 2,
  "title": "3. מונה עם גבול ⭐⭐",
  "text": "המחלקה <code class=\"ltr\" dir=\"ltr\">Counter</code> נתונה. כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">LimitCounter</code> שיורשת ממנה. הבנאי מקבל גבול (<code class=\"ltr\" dir=\"ltr\">int</code>). הפעולה <code class=\"ltr\" dir=\"ltr\">Add</code> מגדילה את המונה <b>רק אם</b> הוא קטן מהגבול.",
  "given": "public class Counter\n{\n    private int n;\n    public Counter() { n = 0; }\n    public virtual void Add() { n++; }\n    public int Get() { return n; }\n}",
  "skeleton": "public class LimitCounter : Counter\n{\n    \n}\n",
  "step": "התכונה n פרטית. בודקים את הערך עם <code class=\"ltr\" dir=\"ltr\">Get()</code>, ומגדילים עם <code class=\"ltr\" dir=\"ltr\">base.Add()</code>.",
  "tests": [
   [
    "LimitCounter c = new LimitCounter(2);\nc.Add(); c.Add(); c.Add();\nConsole.WriteLine(c.Get());",
    "2",
    "אחרי שמגיעים לגבול, המונה לא גדל."
   ],
   [
    "LimitCounter c = new LimitCounter(5);\nc.Add();\nConsole.WriteLine(c.Get());",
    "1"
   ],
   [
    "Counter c = new LimitCounter(0);\nc.Add();\nConsole.WriteLine(c.Get());",
    "0"
   ]
  ],
  "need": []
 },
 {
  "id": "family",
  "stars": 3,
  "title": "4. שלוש מחלקות ⭐⭐⭐",
  "text": "כתבו שלוש מחלקות.<br><br><code class=\"ltr\" dir=\"ltr\">Vehicle</code>: בנאי שמקבל מספר גלגלים, ו-<code class=\"ltr\" dir=\"ltr\">GetWheels</code>. פעולה <code class=\"ltr\" dir=\"ltr\">Toll</code> שמחזירה את מחיר המעבר בכביש: 5 לכל גלגל.<br><br><code class=\"ltr\" dir=\"ltr\">Truck</code> יורשת מ-<code class=\"ltr\" dir=\"ltr\">Vehicle</code>: הבנאי מקבל משקל בטונות (<code class=\"ltr\" dir=\"ltr\">int</code>), ולכל משאית 6 גלגלים. <code class=\"ltr\" dir=\"ltr\">Toll</code> שלה היא המחיר הרגיל ועוד 10 לכל טון.<br><br><code class=\"ltr\" dir=\"ltr\">Bike</code> יורשת מ-<code class=\"ltr\" dir=\"ltr\">Vehicle</code>: בנאי ריק, 2 גלגלים. <code class=\"ltr\" dir=\"ltr\">Toll</code> שלה היא תמיד 0.",
  "given": "",
  "skeleton": "public class Vehicle\n{\n    \n}\n\npublic class Truck : Vehicle\n{\n    \n}\n\npublic class Bike : Vehicle\n{\n    \n}\n",
  "step": "ב-<code class=\"ltr\" dir=\"ltr\">Vehicle</code> הפעולה <code class=\"ltr\" dir=\"ltr\">Toll</code> היא <code class=\"ltr\" dir=\"ltr\">virtual</code>, ובנגזרות <code class=\"ltr\" dir=\"ltr\">override</code>. המשאית קוראת ל-<code class=\"ltr\" dir=\"ltr\">base.Toll()</code> ומוסיפה.",
  "tests": [
   [
    "Vehicle v = new Vehicle(4);\nConsole.WriteLine(v.GetWheels() + \" \" + v.Toll());",
    "4 20"
   ],
   [
    "Truck t = new Truck(3);\nConsole.WriteLine(t.GetWheels() + \" \" + t.Toll());",
    "6 60",
    "המחיר הרגיל של 6 גלגלים הוא 30, ועוד 30 על 3 טון."
   ],
   [
    "Vehicle b = new Bike();\nConsole.WriteLine(b.GetWheels() + \" \" + b.Toll());",
    "2 0"
   ]
  ],
  "need": [
   [
    "override",
    "Toll בנגזרות צריכה להיות override."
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

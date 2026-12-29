// made by units/engine.py from units/class-arrays.py: change it there
"use strict";
const EX = [
 {
  "id": "total",
  "stars": 1,
  "title": "1. סכום המחירים ⭐",
  "text": "המחלקה <code class=\"ltr\" dir=\"ltr\">Item</code> נתונה. כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Total</code> שמקבלת מערך של <code class=\"ltr\" dir=\"ltr\">Item</code>, שכל המקומות בו מלאים, ומחזירה את סכום המחירים.",
  "given": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n}",
  "skeleton": "public static int Total(Item[] a)\n{\n    \n}\n",
  "step": "לולאה על המערך, ובכל סיבוב מוסיפים את <code class=\"ltr\" dir=\"ltr\">a[i].GetPrice()</code>.",
  "tests": [
   [
    "Item[] a = new Item[2];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"cup\", 20);\nConsole.WriteLine(Total(a));",
    "25"
   ],
   [
    "Item[] a = new Item[0];\nConsole.WriteLine(Total(a));",
    "0"
   ]
  ],
  "need": []
 },
 {
  "id": "cheap",
  "stars": 2,
  "title": "2. השם של הזול ביותר ⭐⭐",
  "text": "המחלקה <code class=\"ltr\" dir=\"ltr\">Item</code> נתונה. כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Cheapest</code> שמקבלת מערך של <code class=\"ltr\" dir=\"ltr\">Item</code> ומחזירה את <b>השם</b> של הפריט הזול ביותר. <b>חלק מהמקומות במערך יכולים להיות <code class=\"ltr\" dir=\"ltr\">null</code></b>, אבל יש בו לפחות פריט אחד. אם יש כמה זולים באותה מידה, מחזירים את הראשון.",
  "given": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n}",
  "skeleton": "public static string Cheapest(Item[] a)\n{\n    \n}\n",
  "step": "שומרים הפניה לזול ביותר עד עכשיו, שמתחילה מ-<code class=\"ltr\" dir=\"ltr\">null</code>. מדלגים על מקומות ריקים, ומחליפים אם עוד אין זול או אם המחיר קטן יותר.",
  "tests": [
   [
    "Item[] a = new Item[3];\na[0] = new Item(\"bag\", 90);\na[1] = new Item(\"pen\", 5);\na[2] = new Item(\"cup\", 20);\nConsole.WriteLine(Cheapest(a));",
    "pen"
   ],
   [
    "Item[] a = new Item[4];\na[1] = new Item(\"cup\", 20);\na[3] = new Item(\"pen\", 5);\nConsole.WriteLine(Cheapest(a));",
    "pen",
    "גם המקום הראשון במערך יכול להיות ריק."
   ],
   [
    "Item[] a = new Item[2];\na[0] = new Item(\"A\", 7);\na[1] = new Item(\"B\", 7);\nConsole.WriteLine(Cheapest(a));",
    "A",
    "כשהמחירים שווים מחזירים את הראשון."
   ]
  ],
  "need": []
 },
 {
  "id": "cart",
  "stars": 2,
  "title": "3. עגלת קניות ⭐⭐",
  "text": "המחלקה <code class=\"ltr\" dir=\"ltr\">Item</code> נתונה. כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">Cart</code> שיש בה מקום ל-<b>3</b> פריטים לכל היותר: בנאי ריק, <code class=\"ltr\" dir=\"ltr\">Add</code> שמקבלת <code class=\"ltr\" dir=\"ltr\">Item</code> ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם היה מקום והוא נוסף ו-<code class=\"ltr\" dir=\"ltr\">false</code> אם לא, <code class=\"ltr\" dir=\"ltr\">Count</code> שמחזירה כמה פריטים יש, ו-<code class=\"ltr\" dir=\"ltr\">Total</code> שמחזירה את סכום המחירים.",
  "given": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n}",
  "skeleton": "public class Cart\n{\n    \n}\n",
  "step": "מערך פרטי באורך 3 ומונה. ב-<code class=\"ltr\" dir=\"ltr\">Add</code> שמים את הפריט במקום של המונה ומגדילים אותו. ב-<code class=\"ltr\" dir=\"ltr\">Total</code> עוברים עד המונה.",
  "tests": [
   [
    "Cart c = new Cart();\nc.Add(new Item(\"pen\", 5));\nc.Add(new Item(\"cup\", 20));\nConsole.WriteLine(c.Count() + \" \" + c.Total());",
    "2 25",
    "בסכום עוברים רק על המקומות התפוסים."
   ],
   [
    "Cart c = new Cart();\nConsole.WriteLine(c.Count() + \" \" + c.Total());",
    "0 0"
   ],
   [
    "Cart c = new Cart();\nItem p = new Item(\"pen\", 5);\nConsole.WriteLine(c.Add(p));\nc.Add(p);\nConsole.WriteLine(c.Add(p));\nConsole.WriteLine(c.Add(p));\nConsole.WriteLine(c.Total());",
    "True\nTrue\nFalse\n15",
    "ההוספה הרביעית נדחית, ולא משנה דבר."
   ]
  ],
  "need": [
   [
    "private",
    "המערך והמונה צריכים להיות private."
   ]
  ]
 },
 {
  "id": "league",
  "stars": 3,
  "title": "4. טבלת ליגה ⭐⭐⭐",
  "text": "כתבו שתי מחלקות.<br><br><code class=\"ltr\" dir=\"ltr\">Team</code>: בנאי שמקבל שם, <code class=\"ltr\" dir=\"ltr\">AddResult</code> שמקבלת שערי זכות ושערי חובה (<code class=\"ltr\" dir=\"ltr\">int</code>) ומוסיפה 3 נקודות על ניצחון, 1 על תיקו ו-0 על הפסד, ופעולות <code class=\"ltr\" dir=\"ltr\">GetName</code> ו-<code class=\"ltr\" dir=\"ltr\">GetPoints</code>.<br><br><code class=\"ltr\" dir=\"ltr\">League</code>: בנאי ריק, <code class=\"ltr\" dir=\"ltr\">Add</code> שמקבלת <code class=\"ltr\" dir=\"ltr\">Team</code> (עד 10 קבוצות), ו-<code class=\"ltr\" dir=\"ltr\">Leader</code> שמחזירה את <b>שם</b> הקבוצה עם הכי הרבה נקודות. יש תמיד מובילה אחת.",
  "given": "",
  "skeleton": "public class Team\n{\n    \n}\n\npublic class League\n{\n    \n}\n",
  "step": "ב-<code class=\"ltr\" dir=\"ltr\">League</code> מערך של 10 ומונה. ב-<code class=\"ltr\" dir=\"ltr\">Leader</code> שומרים הפניה לקבוצה הטובה ביותר עד עכשיו.",
  "tests": [
   [
    "Team a = new Team(\"Reds\");\na.AddResult(2, 1);\na.AddResult(0, 0);\na.AddResult(1, 4);\nConsole.WriteLine(a.GetName() + \" \" + a.GetPoints());",
    "Reds 4"
   ],
   [
    "League l = new League();\nTeam a = new Team(\"Reds\"), b = new Team(\"Blues\"), c = new Team(\"Greens\");\nl.Add(a); l.Add(b); l.Add(c);\na.AddResult(1, 1);\nb.AddResult(3, 0);\nc.AddResult(0, 2);\nConsole.WriteLine(l.Leader());",
    "Blues",
    "התוצאות נוספו אחרי שהקבוצות נכנסו לליגה, ולכן בודקים את הנקודות בזמן הקריאה."
   ]
  ],
  "need": [
   [
    "private",
    "התכונות צריכות להיות private."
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

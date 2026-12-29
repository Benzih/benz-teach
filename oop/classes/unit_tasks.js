// made by units/engine.py from units/classes.py: change it there
"use strict";
const EX = [
 {
  "id": "book",
  "stars": 1,
  "title": "1. מחלקה ראשונה: ספר ⭐",
  "text": "כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">Book</code> עם תכונות פרטיות: שם (<code class=\"ltr\" dir=\"ltr\">string</code>) ומספר עמודים (<code class=\"ltr\" dir=\"ltr\">int</code>). כתבו בנאי שמקבל שם ומספר עמודים, ופעולות מאחזרות <code class=\"ltr\" dir=\"ltr\">GetName</code> ו-<code class=\"ltr\" dir=\"ltr\">GetPages</code>.",
  "given": "",
  "skeleton": "public class Book\n{\n    \n}\n",
  "step": "שתי תכונות <code class=\"ltr\" dir=\"ltr\">private</code>, בנאי ששם בהן את הפרמטרים עם <code class=\"ltr\" dir=\"ltr\">this</code>, ושתי פעולות שמחזירות אותן.",
  "tests": [
   [
    "Book b = new Book(\"Momo\", 240);\nConsole.WriteLine(b.GetName() + \" \" + b.GetPages());",
    "Momo 240",
    "בדקו שהבנאי באמת שומר את הפרמטרים בתכונות."
   ],
   [
    "Book a = new Book(\"A\", 1);\nBook b = new Book(\"B\", 2);\nConsole.WriteLine(a.GetPages() + \" \" + b.GetPages());",
    "1 2"
   ]
  ],
  "need": [
   [
    "private",
    "התכונות צריכות להיות private."
   ]
  ]
 },
 {
  "id": "light",
  "stars": 1,
  "title": "2. מנורה ⭐",
  "text": "כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">Lamp</code>. מנורה חדשה היא כבויה. הפעולה <code class=\"ltr\" dir=\"ltr\">Press</code> מחליפה בין כבוי לדולק, והפעולה <code class=\"ltr\" dir=\"ltr\">IsOn</code> מחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם המנורה דולקת.",
  "given": "",
  "skeleton": "public class Lamp\n{\n    \n}\n",
  "step": "תכונה אחת מסוג <code class=\"ltr\" dir=\"ltr\">bool</code>. בכל לחיצה היא מקבלת את ההפך שלה, עם <code class=\"ltr\" dir=\"ltr\">!</code>.",
  "tests": [
   [
    "Lamp a = new Lamp();\nConsole.WriteLine(a.IsOn());\na.Press();\nConsole.WriteLine(a.IsOn());\na.Press();\nConsole.WriteLine(a.IsOn());",
    "False\nTrue\nFalse"
   ],
   [
    "Lamp a = new Lamp();\nLamp b = new Lamp();\na.Press();\nConsole.WriteLine(b.IsOn());",
    "False",
    "לכל מנורה מצב משלה."
   ]
  ],
  "need": [
   [
    "private",
    "התכונה צריכה להיות private."
   ]
  ]
 },
 {
  "id": "account",
  "stars": 2,
  "title": "3. חשבון שלא נכנס למינוס ⭐⭐",
  "text": "כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">Account</code>. חשבון חדש מתחיל מ-0. <code class=\"ltr\" dir=\"ltr\">Deposit</code> מקבלת סכום ומוסיפה אותו. <code class=\"ltr\" dir=\"ltr\">Withdraw</code> מקבלת סכום: אם יש מספיק כסף היא מורידה אותו ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code>, ואחרת היא לא משנה דבר ומחזירה <code class=\"ltr\" dir=\"ltr\">false</code>. <code class=\"ltr\" dir=\"ltr\">GetBalance</code> מחזירה את היתרה. כל הסכומים מסוג <code class=\"ltr\" dir=\"ltr\">int</code>.",
  "given": "",
  "skeleton": "public class Account\n{\n    \n}\n",
  "step": "ב-<code class=\"ltr\" dir=\"ltr\">Withdraw</code> בודקים קודם אם הסכום גדול מהיתרה. רק אם לא, מפחיתים.",
  "tests": [
   [
    "Account a = new Account();\na.Deposit(100);\nConsole.WriteLine(a.Withdraw(30));\nConsole.WriteLine(a.GetBalance());",
    "True\n70"
   ],
   [
    "Account a = new Account();\na.Deposit(20);\nConsole.WriteLine(a.Withdraw(50));\nConsole.WriteLine(a.GetBalance());",
    "False\n20",
    "כשאין מספיק כסף, היתרה לא משתנה."
   ],
   [
    "Account a = new Account();\na.Deposit(20);\nConsole.WriteLine(a.Withdraw(20));\nConsole.WriteLine(a.GetBalance());",
    "True\n0",
    "מותר להוציא בדיוק את כל היתרה."
   ]
  ],
  "need": [
   [
    "private",
    "היתרה צריכה להיות private."
   ]
  ]
 },
 {
  "id": "frac",
  "stars": 3,
  "title": "4. שבר ⭐⭐⭐",
  "text": "כתבו מחלקה <code class=\"ltr\" dir=\"ltr\">Fraction</code> עם מונה ומכנה שלמים וחיוביים. בנאי שמקבל מונה ומכנה, <b>בנאי מעתיק</b>, פעולה <code class=\"ltr\" dir=\"ltr\">Multiply</code> שמקבלת שבר אחר ומחזירה <b>שבר חדש</b> שהוא המכפלה (בלי לצמצם), ופעולה <code class=\"ltr\" dir=\"ltr\">ToString</code> שמחזירה למשל <code class=\"ltr\" dir=\"ltr\">3/4</code>.",
  "given": "",
  "skeleton": "public class Fraction\n{\n    \n}\n",
  "step": "במכפלה מכפילים מונה במונה ומכנה במכנה, ומחזירים <code class=\"ltr\" dir=\"ltr\">new Fraction</code> עם התוצאות. העצם הנוכחי לא משתנה.",
  "tests": [
   [
    "Fraction f = new Fraction(3, 4);\nConsole.WriteLine(f.ToString());",
    "3/4"
   ],
   [
    "Fraction f = new Fraction(1, 2);\nFraction g = f.Multiply(new Fraction(3, 5));\nConsole.WriteLine(g.ToString());\nConsole.WriteLine(f.ToString());",
    "3/10\n1/2",
    "המכפלה היא שבר חדש. השבר המקורי לא משתנה."
   ],
   [
    "Fraction f = new Fraction(2, 7);\nFraction g = new Fraction(f);\nConsole.WriteLine(g.ToString());",
    "2/7"
   ]
  ],
  "need": [
   [
    "override",
    "הפעולה ToString צריכה את המילה override."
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

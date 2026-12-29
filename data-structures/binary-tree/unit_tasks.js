// made by units/engine.py from units/binary-tree.py: change it there
"use strict";
const EX = [
 {
  "id": "count",
  "stars": 1,
  "title": "1. כמה צמתים ⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Count</code> שמקבלת שורש של עץ בינארי ומחזירה כמה צמתים יש בו. בעץ ריק, <code class=\"ltr\" dir=\"ltr\">null</code>, התשובה היא 0.",
  "given": "",
  "skeleton": "public static int Count(BinNode<int> t)\n{\n    \n}\n",
  "step": "אם העץ ריק מחזירים 0. אחרת: 1, ועוד מה שיש משמאל, ועוד מה שיש מימין.",
  "tests": [
   [
    "Console.WriteLine(Count(new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3))));",
    "5"
   ],
   [
    "Console.WriteLine(Count(null));",
    "0",
    "בעץ ריק אין צמתים."
   ],
   [
    "Console.WriteLine(Count(new BinNode<int>(9)));",
    "1"
   ]
  ],
  "need": []
 },
 {
  "id": "exists",
  "stars": 1,
  "title": "2. האם x נמצא ⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Exists</code> שמקבלת שורש של עץ בינארי (לא בהכרח עץ חיפוש) ומספר x, ומחזירה <code class=\"ltr\" dir=\"ltr\">true</code> אם x נמצא בעץ.",
  "given": "",
  "skeleton": "public static bool Exists(BinNode<int> t, int x)\n{\n    \n}\n",
  "step": "עץ ריק: <code class=\"ltr\" dir=\"ltr\">false</code>. הערך בצומת שווה ל-x: <code class=\"ltr\" dir=\"ltr\">true</code>. אחרת מחפשים משמאל <b>או</b> מימין.",
  "tests": [
   [
    "Console.WriteLine(Exists(new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3)), 5));",
    "True"
   ],
   [
    "Console.WriteLine(Exists(new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3)), 3));",
    "True",
    "חפשו גם בצד הימני."
   ],
   [
    "Console.WriteLine(Exists(new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3)), 8));",
    "False"
   ],
   [
    "Console.WriteLine(Exists(null, 1));",
    "False"
   ]
  ],
  "need": []
 },
 {
  "id": "leaves",
  "stars": 2,
  "title": "3. סכום העלים ⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">SumLeaves</code> שמקבלת שורש של עץ בינארי ומחזירה את סכום הערכים <b>בעלים בלבד</b>. בעץ ריק התשובה היא 0.",
  "given": "",
  "skeleton": "public static int SumLeaves(BinNode<int> t)\n{\n    \n}\n",
  "step": "עץ ריק: 0. עלה, כלומר בלי בן שמאלי ובלי בן ימני: הערך שלו. אחרת: הסכום משמאל ועוד הסכום מימין.",
  "tests": [
   [
    "Console.WriteLine(SumLeaves(new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3))));",
    "12",
    "העלים הם 4, 5 ו-3."
   ],
   [
    "Console.WriteLine(SumLeaves(new BinNode<int>(7)));",
    "7",
    "צומת יחיד הוא עלה."
   ],
   [
    "Console.WriteLine(SumLeaves(new BinNode<int>(new BinNode<int>(new BinNode<int>(1), 3, new BinNode<int>(4)), 5, new BinNode<int>(null, 8, new BinNode<int>(9)))));",
    "14",
    "לצומת 8 יש בן אחד, ולכן הוא לא עלה."
   ],
   [
    "Console.WriteLine(SumLeaves(null));",
    "0"
   ]
  ],
  "need": []
 },
 {
  "id": "height",
  "stars": 2,
  "title": "4. גובה העץ ⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Height</code> שמקבלת שורש של עץ בינארי ומחזירה את הגובה שלו: מספר הקשתות במסלול הארוך ביותר מהשורש אל עלה. גובה של צומת יחיד הוא 0, ושל עץ ריק הוא מינוס 1.",
  "given": "",
  "skeleton": "public static int Height(BinNode<int> t)\n{\n    \n}\n",
  "step": "עץ ריק: <code class=\"ltr\" dir=\"ltr\">-1</code>. אחרת: 1 ועוד הגדול מבין הגבהים של שני הבנים, עם <code class=\"ltr\" dir=\"ltr\">Math.Max</code>.",
  "tests": [
   [
    "Console.WriteLine(Height(new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3))));",
    "2"
   ],
   [
    "Console.WriteLine(Height(new BinNode<int>(7)));",
    "0",
    "גובה של צומת יחיד הוא 0. סופרים קשתות, ולא צמתים."
   ],
   [
    "Console.WriteLine(Height(null));",
    "-1"
   ],
   [
    "Console.WriteLine(Height(new BinNode<int>(null, 1, new BinNode<int>(null, 2, new BinNode<int>(null, 3, new BinNode<int>(4))))));",
    "3"
   ]
  ],
  "need": []
 },
 {
  "id": "insert",
  "stars": 3,
  "title": "5. הכנסה לעץ חיפוש ⭐⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Insert</code> שמקבלת שורש של עץ חיפוש <b>לא ריק</b> ומספר x שאינו נמצא בו, ומכניסה את x כעלה במקום הנכון.",
  "given": "public static void Show(BinNode<int> t)   // מדפיסה מהקטן לגדול\n{\n    if (t != null) {\n        Show(t.GetLeft());\n        Console.Write(t.GetValue() + \" \");\n        Show(t.GetRight());\n    }\n}",
  "skeleton": "public static void Insert(BinNode<int> t, int x)\n{\n    \n}\n",
  "step": "אם x קטן מהערך בצומת: אם אין בן שמאלי, x הוא הבן השמאלי, ואם יש, ממשיכים אליו. אותו דבר בצד ימין.",
  "tests": [
   [
    "BinNode<int> t = new BinNode<int>(5);\nInsert(t, 3); Insert(t, 8); Insert(t, 4);\nShow(t);\nConsole.Write(t.GetLeft().GetRight().GetValue());",
    "3 4 5 8 4",
    "4 קטן מ-5 וגדול מ-3, ולכן הוא הבן הימני של 3."
   ],
   [
    "BinNode<int> t = new BinNode<int>(1);\nInsert(t, 2); Insert(t, 3);\nConsole.Write(t.GetRight().GetRight().GetValue());",
    "3"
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

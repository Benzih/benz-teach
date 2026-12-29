// made by units/engine.py from units/linked-list.py: change it there
"use strict";
const EX = [
 {
  "id": "len",
  "stars": 1,
  "title": "1. כמה חוליות ⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Length</code> שמקבלת הפניה לתחילת רשימה ומחזירה כמה חוליות יש בה. ברשימה ריקה, <code class=\"ltr\" dir=\"ltr\">null</code>, התשובה היא 0.",
  "given": "",
  "skeleton": "public static int Length(Node<int> p)\n{\n    \n}\n",
  "step": "כל עוד p אינו <code class=\"ltr\" dir=\"ltr\">null</code>: סופרים 1 ומתקדמים עם <code class=\"ltr\" dir=\"ltr\">p = p.GetNext()</code>.",
  "tests": [
   [
    "Console.WriteLine(Length(new Node<int>(4, new Node<int>(7, new Node<int>(2)))));",
    "3"
   ],
   [
    "Console.WriteLine(Length(null));",
    "0",
    "ברשימה ריקה התשובה היא 0."
   ],
   [
    "Console.WriteLine(Length(new Node<int>(9)));",
    "1"
   ]
  ],
  "need": []
 },
 {
  "id": "last",
  "stars": 1,
  "title": "2. הוספה בסוף ⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">AddLast</code> שמקבלת הפניה לתחילת רשימה <b>לא ריקה</b> ומספר x, ומוסיפה חוליה עם הערך x בסוף הרשימה.",
  "given": "",
  "skeleton": "public static void AddLast(Node<int> p, int x)\n{\n    \n}\n",
  "step": "מתקדמים כל עוד <code class=\"ltr\" dir=\"ltr\">p.HasNext()</code>. עכשיו p עומד על החוליה האחרונה, ומחברים אליה חוליה חדשה עם <code class=\"ltr\" dir=\"ltr\">SetNext</code>.",
  "tests": [
   [
    "Node<int> r = new Node<int>(1, new Node<int>(2));\nAddLast(r, 3);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "1 2 3 end"
   ],
   [
    "Node<int> r = new Node<int>(5);\nAddLast(r, 6);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "5 6 end",
    "גם כשיש חוליה אחת בלבד, היא האחרונה."
   ]
  ],
  "need": []
 },
 {
  "id": "removeall",
  "stars": 2,
  "title": "3. מחיקת חוליה ⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">RemoveFirst</code> שמקבלת הפניה לתחילת רשימה ומספר x, מוחקת את החוליה <b>הראשונה</b> שהערך שלה x, ומחזירה הפניה לתחילת הרשימה. אם x לא נמצא, הרשימה לא משתנה.",
  "given": "",
  "skeleton": "public static Node<int> RemoveFirst(Node<int> p, int x)\n{\n    \n}\n",
  "step": "אם הרשימה ריקה מחזירים <code class=\"ltr\" dir=\"ltr\">null</code>. אם x בחוליה הראשונה, מחזירים את השנייה. אחרת מחפשים חוליה שהבאה שלה היא x, ומדלגים מעליה.",
  "tests": [
   [
    "Node<int> r = RemoveFirst(new Node<int>(4, new Node<int>(7, new Node<int>(2))), 7);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "4 2 end"
   ],
   [
    "Node<int> r = RemoveFirst(new Node<int>(4, new Node<int>(7, new Node<int>(2))), 4);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "7 2 end",
    "כשמוחקים את החוליה הראשונה, תחילת הרשימה היא השנייה."
   ],
   [
    "Node<int> r = RemoveFirst(new Node<int>(4, new Node<int>(7, new Node<int>(2))), 2);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "4 7 end",
    "צריך להצליח גם למחוק את האחרונה."
   ],
   [
    "Node<int> r = RemoveFirst(new Node<int>(4, new Node<int>(7)), 5);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "4 7 end",
    "אם x לא נמצא, הרשימה נשארת כמו שהייתה."
   ],
   [
    "Node<int> r = RemoveFirst(new Node<int>(5, new Node<int>(1, new Node<int>(5))), 5);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "1 5 end",
    "מוחקים רק את המופע הראשון."
   ],
   [
    "Node<int> r = RemoveFirst(null, 5);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "end",
    "גם רשימה ריקה היא קלט חוקי."
   ]
  ],
  "need": []
 },
 {
  "id": "sorted",
  "stars": 2,
  "title": "4. הכנסה לרשימה ממוינת ⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">InsertSorted</code> שמקבלת הפניה לתחילת רשימה <b>ממוינת</b> מהקטן לגדול (אולי ריקה) ומספר x, מכניסה את x למקום הנכון, ומחזירה הפניה לתחילת הרשימה.",
  "given": "",
  "skeleton": "public static Node<int> InsertSorted(Node<int> p, int x)\n{\n    \n}\n",
  "step": "אם הרשימה ריקה או ש-x קטן מהראשון, החוליה החדשה היא הראשונה. אחרת מתקדמים כל עוד הבאה קטנה מ-x, ומכניסים אחרי החוליה שעצרנו עליה.",
  "tests": [
   [
    "Node<int> r = InsertSorted(new Node<int>(1, new Node<int>(4, new Node<int>(9))), 5);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "1 4 5 9 end"
   ],
   [
    "Node<int> r = InsertSorted(new Node<int>(3, new Node<int>(4)), 1);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "1 3 4 end",
    "x יכול להיות הקטן ביותר, ואז הוא תחילת הרשימה."
   ],
   [
    "Node<int> r = InsertSorted(new Node<int>(3, new Node<int>(4)), 8);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "3 4 8 end",
    "x יכול להיות הגדול ביותר, ואז הוא בסוף."
   ],
   [
    "Node<int> r = InsertSorted(null, 7);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "7 end",
    "ברשימה ריקה החוליה החדשה היא כל הרשימה."
   ]
  ],
  "need": []
 },
 {
  "id": "reverse",
  "stars": 3,
  "title": "5. היפוך רשימה ⭐⭐⭐",
  "text": "כתבו פעולה <code class=\"ltr\" dir=\"ltr\">Reverse</code> שמקבלת הפניה לתחילת רשימה, הופכת את הסדר שלה ומחזירה הפניה לתחילה החדשה. <b>בלי ליצור חוליות חדשות.</b>",
  "given": "",
  "skeleton": "public static Node<int> Reverse(Node<int> p)\n{\n    \n}\n",
  "step": "שלושה משתנים: מה שכבר התהפך, החוליה הנוכחית, וההמשך שלה. בכל סיבוב שומרים את ההמשך, מפנים את הנוכחית אל מה שהתהפך, ומתקדמים.",
  "tests": [
   [
    "Node<int> r = Reverse(new Node<int>(1, new Node<int>(2, new Node<int>(3))));\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "3 2 1 end"
   ],
   [
    "Node<int> r = Reverse(new Node<int>(8));\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "8 end"
   ],
   [
    "Node<int> r = Reverse(null);\nwhile (r != null) { Console.Write(r.GetValue() + \" \"); r = r.GetNext(); }\nConsole.Write(\"end\");",
    "end",
    "רשימה ריקה נשארת ריקה."
   ]
  ],
  "need": [
   [
    "^(?![\\s\\S]*\\bnew\\b)",
    "בתרגיל הזה לא יוצרים חוליות חדשות, ולכן אסור לכתוב new. משנים רק את ההפניות."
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

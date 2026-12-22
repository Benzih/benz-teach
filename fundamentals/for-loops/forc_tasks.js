// forc_tasks.js — for loops, WRITE THE CODE: 10 exercises and the grader (Benzi TG 22.12.2026 08:09Z: «תעלי תרגול ליסודות,
// רמה קשה של כתיבת קוד … תרגול לולאות פור, (בלי לולאות מקוננות) משהו ברמה הזו קצת יותר קשה, רק כתיבת קוד», with his
// for-loops exam attached). Used by the student page (fundamentals/for-loops/code.html) AND the teacher page
// (fundamentals/for-loops/code-teacher.html), which re-grades each student's stored code with this same function.
// Same engine (csmini.js, Java dialect by default) and the same shape as arr1_tasks.js. Every exercise is one part,
// parts: [1] = a loop, and the grader asks for exactly ONE for loop (no while, no loop inside a loop, no recursion).
// The exam's trace page (practice.html, for_body.html / for1_code.py) is a different page and is not touched.
"use strict";
// One isolated code piece between Hebrew words (lesson 15.12: never inside ( ), never beside : or /).
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EXL = (...l) => `<div class="exl" dir="ltr">${l.join("<br>")}</div>`;
// tests: [args, expected, isBase, hint]. hint = what to say when THIS test is the first one that fails.
// div0: what to say when a test divides by zero (optional, per exercise).
const EX = [
 { id: "divnot", parts: [1], title: "1. מתחלקים ב-x אבל לא ב-y",
   text: `הפעולה מקבלת ארבעה מספרים שלמים a, b, x ו-y, ומחזירה את סכום כל המספרים מ-a ועד b <b>כולל</b>, שמתחלקים ב-x אבל <b>לא</b> מתחלקים ב-y. אם a גדול מ-b, יוחזר 0.<br>אפשר להניח ש-x ו-y חיוביים. למשל, עבור המספרים מ-1 עד 20, מתחלקים ב-2 ולא ב-4${EXL("sumDivNotBy(1, 20, 2, 4) → 50", "2 + 6 + 10 + 14 + 18 = 50")}`,
   rt: "int", ps: "int a, int b, int x, int y", name: "sumDivNotBy",
   tests: [[[10, 10, 5, 3], 10, 1], [[1, 10, 5, 3], 15, 0, `המספר b עצמו לא נבדק. הלולאה צריכה להגיע עד b כולל, כלומר ${C("i &lt;= b")} ולא ${C("i &lt; b")}.`],
           [[1, 20, 2, 4], 50], [[1, 30, 3, 2], 75],
           [[-20, -1, 4, 8], -36, 0, `במספר שלילי גם השארית שלילית, למשל ${C("-20 % 8")} הוא ${C("-4")}. לכן "לא מתחלק" בודקים עם ${C("!= 0")} ולא עם ${C("&gt; 0")}.`],
           [[20, 10, 2, 3], 0, 0, "כאשר a גדול מ-b אין אף מספר בטווח, והסכום הוא 0."]],
   base: "כאשר a שווה ל-b יש מספר אחד בלבד בטווח. אם הוא מתחלק ב-x ולא ב-y, הסכום הוא המספר עצמו.",
   step: `מתחילים מסכום 0. עוברים על כל i מ-a ועד b כולל, ומוסיפים את i רק אם ${C("i % x == 0")} וגם ${C("i % y != 0")}.` },
 { id: "alt", parts: [1], title: "2. סכום לסירוגין",
   text: `הפעולה מקבלת מספר שלם n שאינו שלילי, ומחזירה את הסכום ${C("1 - 2 + 3 - 4 + ...")} עד n. המספרים האי-זוגיים מתווספים והזוגיים מופחתים. כאשר n הוא 0 יוחזר 0.<br>למשל${EXL("altSum(5) → 3", "1 - 2 + 3 - 4 + 5 = 3")}`,
   rt: "int", ps: "int n", name: "altSum",
   tests: [[[1], 1, 1], [[2], -1, 0, "המספר הזוגי 2 צריך להיות מופחת מהסכום, לא מתווסף. בדקו איזה מספר מתווסף ואיזה מופחת."],
           [[5], 3], [[10], -5], [[0], 0], [[99], 50]],
   base: "כאשר n הוא 1 הסכום הוא 1 בלבד. הלולאה מתחילה מ-1, מגיעה עד n כולל, והמספר הראשון 1 מתווסף.",
   step: `עוברים על i מ-1 ועד n כולל. אם i אי-זוגי, כלומר ${C("i % 2 == 1")}, מוסיפים אותו לסכום, ואחרת מחסירים אותו.` },
 { id: "digit", parts: [1], title: "3. כמה פעמים מופיעה הספרה",
   text: `הפעולה מקבלת מספר שלם n שאינו שלילי וספרה d, מ-0 עד 9. היא מחזירה כמה פעמים הספרה d מופיעה ב-n.<br>רמז: הספרה האחרונה של n היא ${C("n % 10")}, ו-${C("n / 10")} מוחק אותה. גם זו לולאת for, למשל ${C("for (; n &gt; 0; n /= 10)")}.<br>למשל${EXL("countDigit(1223, 2) → 2", "countDigit(1000, 0) → 3")}`,
   rt: "int", ps: "int n, int d", name: "countDigit",
   tests: [[[7, 7], 1, 1], [[1223, 2], 2, 0, `משווים את d לספרה האחרונה ${C("n % 10")}, ולא למספר n כולו.`], [[987, 1], 0], [[7777, 7], 4],
           [[1000, 0], 3, 0, `האפסים של 1000 נמצאים בסוף המספר. הלולאה צריכה לרוץ כל עוד ${C("n &gt; 0")}, ולא לעצור כשהספרה היא 0.`],
           [[0, 0], 1, 0, `המספר 0 נכתב בספרה אחת, 0, ולכן התשובה היא 1. לולאה עם התנאי ${C("n &gt; 0")} לא רצה על 0 אפילו פעם אחת, לכן את המקרה הזה בודקים לפני הלולאה.`]],
   base: "כאשר n הוא ספרה אחת, התשובה היא 1 אם הספרה שווה ל-d, ו-0 אם לא.",
   step: `מונה שמתחיל ב-0. בכל סיבוב בודקים את הספרה האחרונה ${C("n % 10")}, ואם היא שווה ל-d מוסיפים 1. אחר כך ${C("n /= 10")} מוחק אותה.` },
 { id: "power", parts: [1], title: "4. חזקה בלי Math.pow",
   text: `הפעולה מקבלת מספר שלם a ומספר שלם b שאינו שלילי, ומחזירה את a בחזקת b. <b>בלי</b> ${C("Math.pow")}: מכפילים בעצמכם בלולאה. שימו לב שהפעולה מחזירה long, כי התוצאה יכולה להיות גדולה מאוד.<br>למשל${EXL("power(2, 10) → 1024", "power(-3, 3) → -27", "power(5, 0) → 1")}`,
   rt: "long", ps: "int a, int b", name: "power",
   forbid: [["Math.pow", `בתרגיל הזה מחשבים את החזקה בעצמכם בלולאה, בלי ${C("Math.pow")}`], ["Math.Pow", `בתרגיל הזה מחשבים את החזקה בעצמכם בלולאה, בלי ${C("Math.Pow")}`]],
   tests: [[[5, 0], 1, 1, "כל מספר בחזקת 0 הוא 1. אם התשובה יצאה 0, המכפלה התחילה מ-0, וכל מה שמוכפל ב-0 נשאר 0. התחילו אותה מ-1."],
           [[7, 1], 7, 1], [[2, 10], 1024, 0, "בחזקת b מכפילים ב-a בדיוק b פעמים. בדקו כמה פעמים הלולאה רצה."], [[-3, 3], -27], [[10, 9], 1000000000],
           [[2, 40], 1099511627776, 0, `התוצאה גדולה מדי בשביל int. משתנה המכפלה צריך להיות ${C("long")}, למשל ${C("long result = 1;")}`]],
   base: "כל מספר בחזקת 0 הוא 1, ולכן המכפלה מתחילה מ-1 ולא מ-0.",
   step: `מכפלה מסוג long שמתחילה מ-1, ולולאה שרצה בדיוק b פעמים ובכל סיבוב מכפילה אותה ב-a.` },
 { id: "reverse", parts: [1], title: "5. היפוך מספר",
   text: `הפעולה מקבלת מספר שלם n שאינו שלילי, ומחזירה את המספר שספרותיו בסדר הפוך. אפסים שעוברים להתחלה נעלמים, כי ${C("0021")} הוא 21.<br>למשל${EXL("reverse(1234) → 4321", "reverse(1200) → 21")}`,
   rt: "int", ps: "int n", name: "reverse",
   tests: [[[7], 7, 1], [[1234], 4321, 0, `ספרה חדשה נכנסת מימין: לפני שמוסיפים אותה, מזיזים את מה שכבר יש ספרה אחת שמאלה, כלומר ${C("rev = rev * 10 + n % 10")}.`],
           [[1200], 21], [[0], 0], [[100003], 300001], [[909], 909]],
   base: "מספר בן ספרה אחת נשאר אותו מספר.",
   step: `מתחילים מ-${C("rev = 0")}. בכל סיבוב לוקחים את הספרה האחרונה ${C("n % 10")}, מוסיפים אותה ל-rev מימין, ומוחקים אותה מ-n עם ${C("n /= 10")}.` },
 { id: "step", parts: [1], title: "6. צעד שגדל",
   text: `כמו במבחן, הצעד של הלולאה משתנה בתוך הלולאה. הפעולה מקבלת שני מספרים שלמים start ו-end. מתחילים מ-i שווה ל-start עם צעד 1, וכל עוד i קטן מ-end או שווה לו:<br>• מוסיפים את i לסכום;<br>• אם i מתחלק ב-3, הצעד גדל ב-1;<br>• מקדמים את i בגודל הצעד.<br>הפעולה מחזירה את הסכום. למשל${EXL("stepSum(1, 20) → 75", "1 + 2 + 3 + 5 + 7 + 9 + 12 + 16 + 20 = 75")}`,
   rt: "int", ps: "int start, int end", name: "stepSum",
   tests: [[[3, 3], 3, 1], [[1, 2], 3], [[1, 20], 75, 0, `הצעד צריך להיות מוגדר <b>לפני</b> הלולאה. משתנה שמוגדר בתוך הלולאה מתחיל מחדש בכל סיבוב. ובכותרת של ה-for מקדמים ב-${C("i += step")}, לא ב-${C("i++")}.`],
           [[0, 10], 21, 0, "גם 0 מתחלק ב-3, ולכן אחרי 0 הצעד כבר 2."], [[5, 4], 0], [[2, 40], 200]],
   base: "כאשר start שווה ל-end, יש רק מספר אחד בסכום, start עצמו.",
   step: `משתנה step שמתחיל ב-1 <b>לפני</b> הלולאה, ולולאה ${C("for (int i = start; i &lt;= end; i += step)")}. בתוכה מוסיפים את i לסכום, ואם ${C("i % 3 == 0")} מגדילים את step ב-1.` },
 { id: "fib", parts: [1], title: "7. מספר פיבונאצ'י",
   text: `בסדרת פיבונאצ'י שני האיברים הראשונים הם 0 ו-1, וכל איבר אחר הוא סכום שני האיברים שלפניו: ${C("0, 1, 1, 2, 3, 5, 8, 13, ...")}<br>הפעולה מקבלת מספר k שאינו שלילי ומחזירה את האיבר במקום k, כשהספירה מתחילה מ-0. בלי מערך: מספיקים שני משתנים.<br>למשל${EXL("fib(0) → 0", "fib(1) → 1", "fib(10) → 55")}`,
   rt: "int", ps: "int k", name: "fib",
   tests: [[[0], 0, 1, "האיבר במקום 0 הוא 0."], [[1], 1, 1, "האיבר במקום 1 הוא 1."],
           [[2], 1], [[10], 55, 0, "בדקו כמה פעמים הלולאה רצה. כדי להגיע מהאיבר במקום 0 לאיבר במקום k מתקדמים בדיוק k צעדים."],
           [[20], 6765], [[46], 1836311903]],
   base: "האיבר במקום 0 הוא 0 והאיבר במקום 1 הוא 1.",
   step: `שני משתנים, ${C("a = 0")} ו-${C("b = 1")}, הם שני האיברים האחרונים. בכל צעד: ${C("int c = a + b;")} ואז ${C("a = b;")} ו-${C("b = c;")}. אחרי k צעדים התשובה היא a.` },
 { id: "prime", parts: [1], title: "8. האם המספר ראשוני",
   text: `מספר ראשוני הוא מספר גדול מ-1 שמתחלק רק ב-1 ובעצמו. הפעולה מקבלת מספר שלם n ומחזירה true אם הוא ראשוני, ו-false אם לא. מספרים קטנים מ-2, כולל 0 ושליליים, אינם ראשוניים.<br>אתגר: מספיק לבדוק מחלקים i כל עוד ${C("i * i &lt;= n")}.<br>למשל${EXL("isPrime(97) → true", "isPrime(25) → false", "isPrime(1) → false")}`,
   rt: "boolean", ps: "int n", name: "isPrime",
   div0: `המחלק i התחיל מ-0, ו-${C("n % 0")} הוא חלוקה ב-0. מחלקים בודקים מ-2.`,
   tests: [[[2], true, 1, "2 הוא הראשוני הקטן ביותר. אם יצא false, כנראה בדקתם גם את n עצמו כמחלק. כל מספר מתחלק בעצמו, לכן הלולאה עוצרת לפני n."],
           [[1], false, 0, "1 אינו ראשוני. מספר קטן מ-2 אינו ראשוני, ואת זה בודקים לפני הלולאה."],
           [[15], false, 0, "15 מתחלק ב-3, ובכל זאת יצא true. אל תחזירו true מתוך הלולאה אחרי מחלק אחד שלא מתאים. מחזירים true רק אחרי שהלולאה בדקה את כל המחלקים."],
           [[25], false, 0, `25 מתחלק ב-5, ו-${C("5 * 5")} שווה בדיוק ל-25. התנאי צריך להיות ${C("i * i &lt;= n")}, עם שווה.`],
           [[97], true], [[0], false, 0, "גם 0 אינו ראשוני. בודקים n קטן מ-2, ולא רק n שווה ל-1."], [[-7], false, 0, "מספרים שליליים אינם ראשוניים. בודקים n קטן מ-2, ולא רק n שווה ל-1."], [[7919], true]],
   base: "2 הוא הראשוני הקטן ביותר, ומספר קטן מ-2 אינו ראשוני.",
   step: `אם ${C("n &lt; 2")} מחזירים false. אחרת עוברים על i מ-2, וכל עוד ${C("i * i &lt;= n")}: אם ${C("n % i == 0")} מחזירים false. אחרי הלולאה מחזירים true.` },
 { id: "collatz", parts: [1], title: "9. סדרת קולץ",
   text: `מתחילים ממספר שלם חיובי n, ובכל צעד: אם n זוגי מחלקים אותו ב-2, ואם הוא אי-זוגי הופכים אותו ל-${C("3 * n + 1")}. ממשיכים עד שמגיעים ל-1.<br>הפעולה מחזירה כמה צעדים צריך עד שמגיעים ל-1. אם n הוא כבר 1, יוחזר 0. רמז: גם כאן אפשר לולאת for שהתנאי שלה הוא ${C("n != 1")}.<br>למשל, עבור 6 יש 8 צעדים${EXL("6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1", "collatzSteps(6) → 8")}`,
   rt: "int", ps: "int n", name: "collatzSteps",
   tests: [[[1], 0, 1, "כש-n הוא כבר 1 אין אף צעד, והתשובה 0. סופרים צעדים, לא מספרים בסדרה. אולי ספרתם גם את המספר שממנו התחלתם?"],
           [[2], 1], [[16], 4], [[6], 8, 0, "בכל צעד עושים פעולה אחת בלבד: או חלוקה ב-2, או 3n+1. השתמשו ב-if וב-else."], [[7], 16], [[27], 111]],
   base: "כש-n הוא כבר 1 אין אף צעד, והתשובה 0.",
   step: `מונה צעדים שמתחיל ב-0. כל עוד ${C("n != 1")}: אם ${C("n % 2 == 0")} אז ${C("n = n / 2")}, אחרת ${C("n = 3 * n + 1")}, ובכל צעד המונה גדל ב-1.` },
 { id: "binary", parts: [1], title: "10. המרה לבסיס 2",
   text: `הפעולה מקבלת מספר שלם n שאינו שלילי, ומחזירה <b>מחרוזת</b> עם הייצוג שלו בבסיס 2.<br>רמז: הספרה הבינארית האחרונה היא ${C("n % 2")}, ואחריה ממשיכים עם ${C("n / 2")}. הספרות יוצאות מהסוף להתחלה.<br>למשל${EXL("toBinary(13) → \"1101\"", "toBinary(6) → \"110\"", "toBinary(0) → \"0\"")}`,
   rt: "String", ps: "int n", name: "toBinary",
   tests: [[[1], "1", 1], [[2], "10", 0, `הספרות יצאו בסדר הפוך? הספרה שמחושבת אחרונה היא השמאלית ביותר. מוסיפים כל ספרה חדשה <b>משמאל</b>, כלומר ${C("s = n % 2 + s")}, ולא ${C("s = s + n % 2")}.`],
           [[0], "0", 0, `0 בבסיס 2 הוא "0". לולאה עם התנאי ${C("n &gt; 0")} לא רצה על 0 ומחזירה מחרוזת ריקה, לכן את המקרה הזה בודקים לפני הלולאה.`],
           [[13], "1101"], [[6], "110"], [[255], "11111111"], [[1024], "10000000000"]],
   base: `המספר 1 בבסיס 2 הוא "1".`,
   step: `מחרוזת שמתחילה ריקה. בכל סיבוב מוסיפים משמאל את ${C("n % 2")} ומחלקים את n ב-2, כל עוד ${C("n &gt; 0")}.` },
];
const PARTS = [["Rec", "ברקורסיה", "הפעולה חייבת לקרוא לעצמה, בלי לולאות"], ["Loop", "בלולאה", "בלולאת for אחת, בלי לולאה בתוך לולאה ובלי רקורסיה"]];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Two languages, as in the arrays unit: Java (default) and C#. The exercises are written once (Java names, camelCase);
// C# gets the same name in PascalCase, bool / string for boolean / String, Math.Abs for Math.abs.
const DEFAULT_LANG = "java";
const LANGS = { cs: "C#", java: "Java" };
const langOf = (v) => (v === "cs" || v === "java" ? v : DEFAULT_LANG);
const nameIn = (n, lang) => (langOf(lang) === "java" ? n[0].toLowerCase() : n[0].toUpperCase()) + n.slice(1);
const tyIn = (t, lang) => (langOf(lang) === "java" ? t.replace(/\bbool\b/g, "boolean").replace(/\bstring\b/g, "String")
                                                   : t.replace(/\bboolean\b/g, "bool").replace(/\bString\b/g, "string"));
// code words inside a Hebrew text / hint / title, in the active language (and, in C#, the method names of the examples)
function LX(s, lang) {
  s = String(s);
  if (langOf(lang) === "java") return s.replace(/\.Length\b/g, ".length").replace(/\bMath\.(Abs|Max|Min|Pow|Sqrt)\b/g, (w, f) => "Math." + f.toLowerCase());
  s = s.replace(/\.length\b(?!\()/g, ".Length").replace(/\bMath\.(abs|max|min|pow|sqrt)\b/g, (w, f) => "Math." + f[0].toUpperCase() + f.slice(1));
  for (const e of EX) s = s.split(e.name + "(").join(nameIn(e.name, "cs") + "(");
  return s;
}
const fname = (ex, pi, lang) => nameIn(ex.name, lang) + (ex.parts.length > 1 ? PARTS[pi][0] : "");
const sigOf = (ex, pi, lang) => `${tyIn(ex.rt, lang)} ${fname(ex, pi, lang)}(${tyIn(ex.ps, lang)})`;
const skeleton = (ex, pi, lang) => `public static ${sigOf(ex, pi, lang)}\n{\n    \n}\n`;
const pkey = (ex, pi) => ex.id + ":" + pi;
const TOTAL = EX.reduce((a, e) => a + e.parts.length, 0);
function fmt(v) {
  if (Array.isArray(v)) return "{" + v.map(fmt).join(", ") + "}";
  if (typeof v === "string") return '"' + v + '"';
  if (typeof v === "number" && !Number.isInteger(v)) return String(Math.round(v * 1e9) / 1e9);
  if (typeof v === "boolean") return v ? "true" : "false";
  if (v === null) return "null";
  return String(v);
}
function call(ex, pi, args, lang) { return fname(ex, pi, lang) + "(" + args.map(fmt).join(", ") + ")"; }
function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/"(\\.|[^"\\])*"/g, '""').replace(/'(\\.|[^'\\])'/g, "' '"); }
const same = (got, exp) => got === exp;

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
  const canon = (t) => tyIn(t, "cs").replace(/\bString\b/g, "string");   // CsMini reports boolean as bool, String as string
  const want = ex.ps.split(",").map((s) => canon(s.trim().split(/\s+/)[0]));
  if (m.params.length !== want.length || m.params.some((q, i) => canon(q.type) !== want[i]) || canon(m.rt) !== canon(ex.rt))
    return bad(`❌ החתימה של הפעולה צריכה להיות <code class="ltr">${sigOf(ex, pi, lang)}</code>.`);
  const clean = stripComments(code);
  for (const [op, msg] of ex.forbid || []) if (clean.includes(op)) return bad("❌ " + msg + ".");
  if (m.recursive) return bad("❌ בתרגול הזה פותרים בלולאה, בלי שהפעולה תקרא לעצמה.");
  // the unit practises the for loop: exactly one loop in the whole code, and it is a for (Benzi: «בלי לולאות מקוננות»)
  const fors = (clean.match(/\bfor\s*\(/g) || []).length, whiles = (clean.match(/\bwhile\s*\(/g) || []).length;
  if (!m.usesLoop || !fors) return bad(whiles ? `❌ בתרגול הזה פותרים בלולאת for, לא ב-while. כל while אפשר לכתוב כ-for, למשל ${C("for (; n &gt; 0; n /= 10)")}.`
                                              : "❌ בתרגיל הזה צריך לולאת for.");
  if (fors + whiles > 1) return bad("❌ בתרגול הזה כל תרגיל נפתר בלולאת for <b>אחת</b>, בלי לולאה בתוך לולאה ובלי לולאה נוספת.");
  let run;
  try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let firstFail = null;
  for (const [args, exp, isBase, tip] of ex.tests) {
    const r = run(fn, args.slice());
    let pass = false, gotTxt;
    if (r.ok) { pass = same(r.value, exp); gotTxt = r.value === undefined ? "לא הוחזר ערך" : fmt(r.value); }
    else gotTxt = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה", mem: "זיכרון", null: "null", noret: "לא הוחזר ערך", crash: "שגיאה" }[r.kind] || r.kind;
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr">${esc(call(ex, pi, args, lang))}</td><td class="ltr">${esc(fmt(exp))}</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && !firstFail) firstFail = { r, args, exp, isBase, tip };
  }
  const table = `<div class="tscroll"><table class="trace"><tr><th>קריאה</th><th>צריך להחזיר</th><th>הפעולה שלכם החזירה</th></tr>${rows.join("")}</table></div>`;
  if (!firstFail) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const f = firstFail; let hint;
  if (!f.r.ok && f.r.kind === "loop") hint = "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה בתוך הלולאה. בדקו מה מתקדם בכל סיבוב, ושההתקדמות באמת מקרבת לסוף.";
  else if (!f.r.ok && f.r.kind === "noret") hint = JAVA ? "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-Java זו שגיאת קומפילציה: «missing return statement»."
                                                    : "יש מסלול בקוד שבו הפעולה מסתיימת בלי return. ב-C# זו שגיאת קומפילציה: «not all code paths return a value».";
  else if (!f.r.ok && f.r.kind === "div0") hint = ex.div0 ? "➗ " + ex.div0 : "➗ יש חלוקה ב-0 (או שארית של חלוקה ב-0). בדקו מה המכנה בקריאה הזו.";
  else if (!f.r.ok) hint = "הקוד נעצר עם שגיאה בזמן הריצה. " + ex.step;
  else if (f.tip) hint = "💡 " + f.tip;
  else if (f.isBase && ex.base) hint = "💡 המקרה הפשוט ביותר נכשל. " + ex.base;
  else hint = "💡 " + (f.isBase ? "" : "המקרים הפשוטים עובדים, אבל המקרה הכללי לא. ") + ex.step;
  hint = LX(hint, lang);
  const what = `<span class="ltr">${esc(call(ex, pi, f.args, lang))}</span> צריך להחזיר <span class="ltr">${esc(fmt(f.exp))}</span>.`;
  return { ok: false, html: `<div class="say wrong">✗ ${what}<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, PARTS, TOTAL, grade, fname, pkey, esc, fmt, skeleton, sigOf, LX, LANGS, DEFAULT_LANG };

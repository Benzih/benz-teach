// forc_tasks.js — for loops, WRITE THE CODE: 10 exercises and the grader (Benzi TG 22.12.2026 08:09Z: «תעלי תרגול ליסודות,
// רמה קשה של כתיבת קוד … תרגול לולאות פור, (בלי לולאות מקוננות) משהו ברמה הזו קצת יותר קשה, רק כתיבת קוד»).
// NO METHODS (Benzi TG 22.12 08:44Z: «הם לא יודעים פעולות עדיין …. תעשי בלי להזכיר פעולות»): every exercise gives its INPUT
// variables as locked lines (sample values), the student writes plain statements below them and PRINTS the answer.
// The grader wraps the student's lines in a hidden void method whose parameters are those variables, runs it once per test
// with the test's values, and compares the captured output (csmini already collects System.out / Console output) to the
// expected line. The word «פעולה» and method signatures never reach the student.
// Used by the student page (fundamentals/for-loops/code.html) AND the teacher page (code-teacher.html), which re-grades
// each student's stored code with this same function. parts: [1] = a loop; exactly ONE for loop, no while.
"use strict";
// One isolated code piece between Hebrew words (lesson 15.12: never inside ( ), never beside : or /).
const C = (s) => `<code class="ltr" dir="ltr">${s}</code>`;
const EXL = (...l) => `<div class="exl" dir="ltr">${l.join("<br>")}</div>`;
// vars: the input variables (all int), given as locked lines with the sample values.
// tests: [values, expected, isBase, hint]. hint = what to say when THIS test is the first one that fails.
const EX = [
 { id: "divnot", parts: [1], title: "1. מתחלקים ב-x אבל לא ב-y", vars: ["a", "b", "x", "y"], sample: [1, 20, 2, 4],
   text: `נתונים ארבעה מספרים שלמים a, b, x ו-y. הדפיסו את סכום כל המספרים מ-a ועד b <b>כולל</b>, שמתחלקים ב-x אבל <b>לא</b> מתחלקים ב-y. אם a גדול מ-b, מדפיסים 0.<br>אפשר להניח ש-x ו-y חיוביים. למשל, עבור הנתונים האלה מודפס 50${EXL("a = 1, b = 20, x = 2, y = 4  →  50", "2 + 6 + 10 + 14 + 18 = 50")}`,
   tests: [[[10, 10, 5, 3], 10, 1], [[1, 10, 5, 3], 15, 0, `המספר b עצמו לא נבדק. הלולאה צריכה להגיע עד b כולל, כלומר ${C("i &lt;= b")} ולא ${C("i &lt; b")}.`],
           [[1, 20, 2, 4], 50], [[1, 30, 3, 2], 75],
           [[-20, -1, 4, 8], -36, 0, `במספר שלילי גם השארית שלילית, למשל ${C("-20 % 8")} הוא ${C("-4")}. לכן "לא מתחלק" בודקים עם ${C("!= 0")} ולא עם ${C("&gt; 0")}.`],
           [[20, 10, 2, 3], 0, 0, "כאשר a גדול מ-b אין אף מספר בטווח, והסכום הוא 0."]],
   base: "כאשר a שווה ל-b יש מספר אחד בלבד בטווח. אם הוא מתחלק ב-x ולא ב-y, הסכום הוא המספר עצמו.",
   step: `מתחילים מסכום 0. עוברים על כל i מ-a ועד b כולל, ומוסיפים את i רק אם ${C("i % x == 0")} וגם ${C("i % y != 0")}. אחרי הלולאה מדפיסים את הסכום.` },
 { id: "alt", parts: [1], title: "2. סכום לסירוגין", vars: ["n"], sample: [5],
   text: `נתון מספר שלם n שאינו שלילי. הדפיסו את הסכום ${C("1 - 2 + 3 - 4 + ...")} עד n. המספרים האי-זוגיים מתווספים והזוגיים מופחתים. כאשר n הוא 0 מדפיסים 0.<br>למשל${EXL("n = 5  →  3", "1 - 2 + 3 - 4 + 5 = 3")}`,
   tests: [[[1], 1, 1], [[2], -1, 0, "המספר הזוגי 2 צריך להיות מופחת מהסכום, לא מתווסף. בדקו איזה מספר מתווסף ואיזה מופחת."],
           [[5], 3], [[10], -5], [[0], 0], [[99], 50]],
   base: "כאשר n הוא 1 הסכום הוא 1 בלבד. הלולאה מתחילה מ-1, מגיעה עד n כולל, והמספר הראשון 1 מתווסף.",
   step: `עוברים על i מ-1 ועד n כולל. אם i אי-זוגי, כלומר ${C("i % 2 == 1")}, מוסיפים אותו לסכום, ואחרת מחסירים אותו. אחרי הלולאה מדפיסים את הסכום.` },
 { id: "digit", parts: [1], title: "3. כמה פעמים מופיעה הספרה", vars: ["n", "d"], sample: [1223, 2],
   text: `נתונים מספר שלם n שאינו שלילי וספרה d, מ-0 עד 9. הדפיסו כמה פעמים הספרה d מופיעה ב-n.<br>רמז: הספרה האחרונה של n היא ${C("n % 10")}, ו-${C("n / 10")} מוחק אותה. גם זו לולאת for, למשל ${C("for (; n &gt; 0; n /= 10)")}.<br>למשל${EXL("n = 1223, d = 2  →  2", "n = 1000, d = 0  →  3")}`,
   tests: [[[7, 7], 1, 1], [[1223, 2], 2, 0, `משווים את d לספרה האחרונה ${C("n % 10")}, ולא למספר n כולו.`], [[987, 1], 0], [[7777, 7], 4],
           [[1000, 0], 3, 0, `האפסים של 1000 נמצאים בסוף המספר. הלולאה צריכה לרוץ כל עוד ${C("n &gt; 0")}, ולא לעצור כשהספרה היא 0.`],
           [[0, 0], 1, 0, `המספר 0 נכתב בספרה אחת, 0, ולכן התשובה היא 1. לולאה עם התנאי ${C("n &gt; 0")} לא רצה על 0 אפילו פעם אחת, לכן את המקרה הזה בודקים לפני הלולאה.`]],
   base: "כאשר n הוא ספרה אחת, התשובה היא 1 אם הספרה שווה ל-d, ו-0 אם לא.",
   step: `מונה שמתחיל ב-0. בכל סיבוב בודקים את הספרה האחרונה ${C("n % 10")}, ואם היא שווה ל-d מוסיפים 1. אחר כך ${C("n /= 10")} מוחק אותה. בסוף מדפיסים את המונה.` },
 { id: "power", parts: [1], title: "4. חזקה בלי Math.pow", vars: ["a", "b"], sample: [2, 10],
   text: `נתונים מספר שלם a ומספר שלם b שאינו שלילי. הדפיסו את a בחזקת b. <b>בלי</b> ${C("Math.pow")}: מכפילים בעצמכם בלולאה. התוצאה יכולה להיות גדולה מאוד, לכן השתמשו במשתנה מסוג ${C("long")} לתוצאה.<br>למשל${EXL("a = 2, b = 10  →  1024", "a = -3, b = 3  →  -27", "a = 5, b = 0  →  1")}`,
   forbid: [["Math.pow", `בתרגיל הזה מחשבים את החזקה בעצמכם בלולאה, בלי ${C("Math.pow")}`], ["Math.Pow", `בתרגיל הזה מחשבים את החזקה בעצמכם בלולאה, בלי ${C("Math.Pow")}`]],
   tests: [[[5, 0], 1, 1, "כל מספר בחזקת 0 הוא 1. אם יצא 0, המכפלה התחילה מ-0, וכל מה שמוכפל ב-0 נשאר 0. התחילו אותה מ-1."],
           [[7, 1], 7, 1], [[2, 10], 1024, 0, "בחזקת b מכפילים ב-a בדיוק b פעמים. בדקו כמה פעמים הלולאה רצה."], [[-3, 3], -27], [[10, 9], 1000000000],
           [[2, 40], 1099511627776, 0, `התוצאה גדולה מדי בשביל int. השתמשו במשתנה מסוג ${C("long")} לתוצאה, למשל ${C("long result = 1;")}`]],
   base: "כל מספר בחזקת 0 הוא 1, ולכן המכפלה מתחילה מ-1 ולא מ-0.",
   step: `משתנה מסוג long שמתחיל מ-1, ולולאה שרצה בדיוק b פעמים ובכל סיבוב מכפילה אותו ב-a. בסוף מדפיסים אותו.` },
 { id: "reverse", parts: [1], title: "5. היפוך מספר", vars: ["n"], sample: [1234],
   text: `נתון מספר שלם n שאינו שלילי. הדפיסו את המספר שספרותיו בסדר הפוך. אפסים שעוברים להתחלה נעלמים, כי ${C("0021")} הוא 21.<br>למשל${EXL("n = 1234  →  4321", "n = 1200  →  21")}`,
   tests: [[[7], 7, 1], [[1234], 4321, 0, `ספרה חדשה נכנסת מימין: לפני שמוסיפים אותה, מזיזים את מה שכבר יש ספרה אחת שמאלה, כלומר ${C("rev = rev * 10 + n % 10")}.`],
           [[1200], 21], [[0], 0], [[100003], 300001], [[909], 909]],
   base: "מספר בן ספרה אחת נשאר אותו מספר.",
   step: `מתחילים מ-${C("rev = 0")}. בכל סיבוב לוקחים את הספרה האחרונה ${C("n % 10")}, מוסיפים אותה ל-rev מימין, ומוחקים אותה מ-n עם ${C("n /= 10")}. בסוף מדפיסים את rev.` },
 { id: "step", parts: [1], title: "6. צעד שגדל", vars: ["start", "end"], sample: [1, 20],
   text: `כמו במבחן, הצעד של הלולאה משתנה בתוך הלולאה. נתונים שני מספרים שלמים start ו-end. מתחילים מ-i שווה ל-start עם צעד 1, וכל עוד i קטן מ-end או שווה לו:<br>• מוסיפים את i לסכום;<br>• אם i מתחלק ב-3, הצעד גדל ב-1;<br>• מקדמים את i בגודל הצעד.<br>בסוף מדפיסים את הסכום. למשל${EXL("start = 1, end = 20  →  75", "1 + 2 + 3 + 5 + 7 + 9 + 12 + 16 + 20 = 75")}`,
   tests: [[[3, 3], 3, 1], [[1, 2], 3], [[1, 20], 75, 0, `הצעד צריך להיות מוגדר <b>לפני</b> הלולאה. משתנה שמוגדר בתוך הלולאה מתחיל מחדש בכל סיבוב. ובכותרת של ה-for מקדמים ב-${C("i += step")}, לא ב-${C("i++")}.`],
           [[0, 10], 21, 0, "גם 0 מתחלק ב-3, ולכן אחרי 0 הצעד כבר 2."], [[5, 4], 0], [[2, 40], 200]],
   base: "כאשר start שווה ל-end, יש רק מספר אחד בסכום, start עצמו.",
   step: `משתנה step שמתחיל ב-1 <b>לפני</b> הלולאה, ולולאה ${C("for (int i = start; i &lt;= end; i += step)")}. בתוכה מוסיפים את i לסכום, ואם ${C("i % 3 == 0")} מגדילים את step ב-1. אחרי הלולאה מדפיסים את הסכום.` },
 { id: "fib", parts: [1], title: "7. מספר פיבונאצ'י", vars: ["k"], sample: [10],
   text: `בסדרת פיבונאצ'י שני האיברים הראשונים הם 0 ו-1, וכל איבר אחר הוא סכום שני האיברים שלפניו: ${C("0, 1, 1, 2, 3, 5, 8, 13, ...")}<br>נתון מספר k שאינו שלילי. הדפיסו את האיבר במקום k, כשהספירה מתחילה מ-0. בלי מערך: מספיקים שני משתנים.<br>למשל${EXL("k = 0  →  0", "k = 1  →  1", "k = 10  →  55")}`,
   tests: [[[0], 0, 1, "האיבר במקום 0 הוא 0."], [[1], 1, 1, "האיבר במקום 1 הוא 1."],
           [[2], 1], [[10], 55, 0, "בדקו כמה פעמים הלולאה רצה. כדי להגיע מהאיבר במקום 0 לאיבר במקום k מתקדמים בדיוק k צעדים."],
           [[20], 6765], [[46], 1836311903]],
   base: "האיבר במקום 0 הוא 0 והאיבר במקום 1 הוא 1.",
   step: `שני משתנים, ${C("f0 = 0")} ו-${C("f1 = 1")}, הם שני האיברים האחרונים. בכל צעד: ${C("int f2 = f0 + f1;")} ואז ${C("f0 = f1;")} ו-${C("f1 = f2;")}. אחרי k צעדים מדפיסים את f0.` },
 { id: "prime", parts: [1], title: "8. האם המספר ראשוני", vars: ["n"], sample: [97],
   text: `מספר ראשוני הוא מספר גדול מ-1 שמתחלק רק ב-1 ובעצמו. נתון מספר שלם n. הדפיסו ${C("true")} אם הוא ראשוני, ו-${C("false")} אם לא. מספרים קטנים מ-2, כולל 0 ושליליים, אינם ראשוניים.<br>אתגר: מספיק לבדוק מחלקים i כל עוד ${C("i * i &lt;= n")}.<br>למשל${EXL("n = 97  →  true", "n = 25  →  false", "n = 1  →  false")}`,
   div0: `המחלק i התחיל מ-0, ו-${C("n % 0")} הוא חלוקה ב-0. מחלקים בודקים מ-2.`,
   tests: [[[2], true, 1, `2 הוא הראשוני הקטן ביותר. אם הודפס ${C("false")}, כנראה בדקתם גם את n עצמו כמחלק. כל מספר מתחלק בעצמו, לכן הלולאה עוצרת לפני n.`],
           [[1], false, 0, "1 אינו ראשוני. מספר קטן מ-2 אינו ראשוני, ואת זה בודקים לפני הלולאה."],
           [[21], false, 0, `21 מתחלק ב-3, ובכל זאת הודפס ${C("true")}. אל תשנו את המשתנה בחזרה ל-${C("true")} כשמחלק אחד לא מתאים: מחלק אחד שמתאים מספיק כדי שהתשובה תהיה ${C("false")}.`],
           [[25], false, 0, `25 מתחלק ב-5, ו-${C("5 * 5")} שווה בדיוק ל-25. התנאי צריך להיות ${C("i * i &lt;= n")}, עם שווה.`],
           [[97], true], [[0], false, 0, "גם 0 אינו ראשוני. בודקים n קטן מ-2, ולא רק n שווה ל-1."], [[-7], false, 0, "מספרים שליליים אינם ראשוניים. בודקים n קטן מ-2, ולא רק n שווה ל-1."], [[7919], true]],
   base: "2 הוא הראשוני הקטן ביותר, ומספר קטן מ-2 אינו ראשוני.",
   step: `משתנה boolean שמתחיל ב-${C("n &gt;= 2")}. עוברים על i מ-2, כל עוד ${C("i * i &lt;= n")}: אם ${C("n % i == 0")}, המשתנה הופך ל-${C("false")}. אחרי הלולאה מדפיסים אותו.` },
 { id: "collatz", parts: [1], title: "9. סדרת קולץ", vars: ["n"], sample: [6],
   text: `מתחילים ממספר שלם חיובי n, ובכל צעד: אם n זוגי מחלקים אותו ב-2, ואם הוא אי-זוגי הופכים אותו ל-${C("3 * n + 1")}. ממשיכים עד שמגיעים ל-1.<br>הדפיסו כמה צעדים צריך עד שמגיעים ל-1. אם n הוא כבר 1, מדפיסים 0. רמז: גם כאן אפשר לולאת for שהתנאי שלה הוא ${C("n != 1")}.<br>למשל, עבור 6 יש 8 צעדים${EXL("6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1", "n = 6  →  8")}`,
   tests: [[[1], 0, 1, "כש-n הוא כבר 1 אין אף צעד, והתשובה 0. סופרים צעדים, לא מספרים בסדרה. אולי ספרתם גם את המספר שממנו התחלתם?"],
           [[2], 1], [[16], 4], [[6], 8, 0, "בכל צעד עושים רק דבר אחד: או חלוקה ב-2, או 3n+1. השתמשו ב-if וב-else."], [[7], 16], [[27], 111]],
   base: "כש-n הוא כבר 1 אין אף צעד, והתשובה 0.",
   step: `מונה צעדים שמתחיל ב-0. כל עוד ${C("n != 1")}: אם ${C("n % 2 == 0")} אז ${C("n = n / 2")}, אחרת ${C("n = 3 * n + 1")}, ובכל צעד המונה גדל ב-1. בסוף מדפיסים את המונה.` },
 { id: "binary", parts: [1], title: "10. המרה לבסיס 2", vars: ["n"], sample: [13],
   text: `נתון מספר שלם n שאינו שלילי. הדפיסו את הייצוג שלו בבסיס 2, כל הספרות בשורה אחת.<br>רמז: הספרה הבינארית האחרונה היא ${C("n % 2")}, ואחריה ממשיכים עם ${C("n / 2")}. הספרות יוצאות מהסוף להתחלה, לכן נוח לבנות מחרוזת ${C("String")} ולהדפיס אותה בסוף.<br>למשל${EXL("n = 13  →  1101", "n = 6  →  110", "n = 0  →  0")}`,
   tests: [[[1], "1", 1], [[2], "10", 0, `הספרות יצאו בסדר הפוך? הספרה שמחושבת אחרונה היא השמאלית ביותר. מוסיפים כל ספרה חדשה <b>משמאל</b>, כלומר ${C("s = n % 2 + s")}, ולא ${C("s = s + n % 2")}.`],
           [[0], "0", 0, `0 בבסיס 2 הוא 0. לולאה עם התנאי ${C("n &gt; 0")} לא רצה על 0 ולא מוסיפה אף ספרה, לכן את המקרה הזה בודקים לפני הלולאה.`],
           [[13], "1101"], [[6], "110"], [[255], "11111111"], [[1024], "10000000000"]],
   base: "המספר 1 בבסיס 2 הוא 1.",
   step: `מחרוזת שמתחילה ריקה. בכל סיבוב מוסיפים משמאל את ${C("n % 2")} ומחלקים את n ב-2, כל עוד ${C("n &gt; 0")}. בסוף מדפיסים את המחרוזת.` },
];
const PARTS = [["Rec", "ברקורסיה", ""], ["Loop", "בלולאה", "בלולאת for אחת, בלי לולאה בתוך לולאה"]];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Two languages, as in the arrays unit: Java (default) and C#. Java prints with System.out.println and prints booleans as
// true / false; C# prints with Console.WriteLine and prints them as True / False.
const DEFAULT_LANG = "java";
const LANGS = { cs: "C#", java: "Java" };
const langOf = (v) => (v === "cs" || v === "java" ? v : DEFAULT_LANG);
const PRINT = { java: "System.out.println", cs: "Console.WriteLine" };
// code words inside a Hebrew text / hint / title, in the active language
function LX(s, lang) {
  s = String(s);
  if (langOf(lang) === "java") return s.replace(/\bMath\.(Abs|Max|Min|Pow|Sqrt)\b/g, (w, f) => "Math." + f.toLowerCase()).split("Console.WriteLine").join("System.out.println");
  return s.replace(/\bMath\.(abs|max|min|pow|sqrt)\b/g, (w, f) => "Math." + f[0].toUpperCase() + f.slice(1)).split("System.out.println").join("Console.WriteLine")
    .replace(/>(true|false)</g, (w, b) => ">" + b[0].toUpperCase() + b.slice(1) + "<").replace(/→ {2}(true|false)\b/g, (w, b) => "→  " + b[0].toUpperCase() + b.slice(1))
    .replace(/\bString\b/g, "string").replace(/\bboolean\b/g, "bool");
}
const fname = () => "__solve";   // the hidden wrapper, never shown
// the locked lines above the editor: the input variables with values (the sample, or one test's values)
const NOTE = "// בבדיקה הערכים מתחלפים";
const givenLines = (ex, vals) => ex.vars.map((v, i) => `int ${v} = ${(vals || ex.sample)[i]};`);
const skeleton = (ex, pi, lang) => `// כתבו כאן את הקוד, ובסוף הדפיסו את התשובה\n// ${PRINT[langOf(lang)]}(...)\n\n`;
const pkey = (ex, pi) => ex.id + ":" + pi;
const TOTAL = EX.reduce((a, e) => a + e.parts.length, 0);
// what the right program prints for an expected value, in this language
const outOf = (v, lang) => (typeof v === "boolean" ? (langOf(lang) === "cs" ? (v ? "True" : "False") : (v ? "true" : "false")) : String(v));
const valsTxt = (ex, vals) => ex.vars.map((v, i) => `${v} = ${vals[i]}`).join(", ");
function stripComments(s) { return s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "").replace(/"(\\.|[^"\\])*"/g, '""').replace(/'(\\.|[^'\\])'/g, "' '"); }
const HEAD_LINES = 2;   // the wrapper's lines before the student's first line
const wrap = (ex, code) => `public static void __solve(${ex.vars.map((v) => "int " + v).join(", ")})\n{\n${code}\n}\n`;

// Returns {ok, html}. Pure function of the code: the page and the tests both use it.
function grade(ex, pi, code, lang) {
  lang = langOf(lang); const JAVA = lang === "java";
  const bad = (m) => ({ ok: false, html: '<div class="say wrong">' + LX(m, lang) + "</div>" });
  if (!ex.parts.includes(pi)) return bad("❌ לתרגיל הזה אין חלק כזה.");
  const clean = stripComments(code);
  if (/\b(class|static|void)\b/.test(clean) || /\bmain\s*\(/.test(clean))
    return bad("❌ כתבו רק את הקוד עצמו, בלי class ובלי main. הנתונים כבר מוגדרים למעלה, והקוד שלכם בא מיד אחריהם.");
  let comp;
  try { comp = CsMini.compile(wrap(ex, code), JAVA ? { lang: "java" } : undefined); }
  catch (e) {
    const ln = e && e.line ? e.line - HEAD_LINES : 0, n = code.split("\n").length;
    let m = String(e && e.message || e).split("__solve").join("הקוד");
    if (/void/.test(m) && /מחזירה|להחזיר/.test(m)) m = "כאן לא כותבים return עם ערך. את התשובה מדפיסים עם System.out.println";
    for (const v of ex.vars) if (m === `המשתנה ${v} כבר הוגדר`) m = `המשתנה ${v} כבר מוגדר למעלה, בנתונים. משתמשים בו כמו שהוא, בלי להגדיר אותו שוב`;
    if (e && e.cs) return bad(`❌ הקוד לא מתקמפל${ln >= 1 && ln <= n ? " (שורה " + ln + ")" : ""}:<br><b>${esc(m)}</b>`);
    return bad("❌ הקוד לא מתקמפל: " + esc(m));
  }
  const m = comp.methods.__solve;
  for (const [op, msg] of ex.forbid || []) if (clean.includes(op)) return bad("❌ " + msg + ".");
  if (m.recursive || Object.keys(comp.methods).length > 1) return bad("❌ כתבו רק את הקוד עצמו, בלי class ובלי main. הנתונים כבר מוגדרים למעלה, והקוד שלכם בא מיד אחריהם.");
  // the unit practises the for loop: exactly one loop in the whole code, and it is a for (Benzi: «בלי לולאות מקוננות»)
  const fors = (clean.match(/\bfor\s*\(/g) || []).length, whiles = (clean.match(/\bwhile\s*\(/g) || []).length;
  if (!m.usesLoop || !fors) return bad(whiles ? `❌ בתרגול הזה פותרים בלולאת for, לא ב-while. כל while אפשר לכתוב כ-for, למשל ${C("for (; n &gt; 0; n /= 10)")}.`
                                              : "❌ בתרגיל הזה צריך לולאת for.");
  if (fors + whiles > 1) return bad("❌ בתרגול הזה כל תרגיל נפתר בלולאת for <b>אחת</b>, בלי לולאה בתוך לולאה ובלי לולאה נוספת.");
  let run;
  try { run = CsMini.makeRunner(comp); } catch (e) { return bad("❌ שגיאה בהכנת הקוד: " + esc(e.message)); }
  const rows = []; let firstFail = null;
  for (const [vals, exp, isBase, tip] of ex.tests) {
    const r = run("__solve", vals.slice()), want = outOf(exp, lang);
    const lines = r.out ? r.out.replace(/\s+$/, "").split("\n").map((l) => l.replace(/\s+$/, "")) : [];
    const printed = lines.length === 1 && lines[0] === "" ? [] : lines;
    let pass = false, gotTxt, why = "";
    if (!r.ok) gotTxt = { stack: "StackOverflow", loop: "לולאה אינסופית", div0: "חלוקה ב-0", index: "חריגה", mem: "זיכרון", null: "null", crash: "שגיאה" }[r.kind] || r.kind;
    else if (!printed.length) { gotTxt = "לא הודפס כלום"; why = "none"; }
    else if (printed.length > 1) { gotTxt = printed.slice(0, 4).join(" ⏎ ") + (printed.length > 4 ? " …" : ""); why = "many"; }
    else { gotTxt = printed[0]; pass = printed[0] === want; }
    rows.push(`<tr class="${pass ? "ok" : ""}"><td class="ltr">${esc(valsTxt(ex, vals))}</td><td class="ltr">${esc(want)}</td><td class="ltr ${pass ? "yes" : "no"}">${esc(gotTxt)} ${pass ? "✓" : "✗"}</td></tr>`);
    if (!pass && (!firstFail || (why === "many" && firstFail.why !== "many"))) firstFail = { r, vals, want, isBase, tip, why };   // printing many lines is the root cause: say it first
  }
  const table = `<div class="tscroll"><table class="trace"><tr><th>הנתונים</th><th>צריך להדפיס</th><th>הקוד שלכם הדפיס</th></tr>${rows.join("")}</table></div>`;
  if (!firstFail) return { ok: true, html: '<div class="say go">✓ כל הבדיקות עברו! כל הכבוד.</div>' + table };
  const f = firstFail; let hint;
  if (!f.r.ok && f.r.kind === "loop") hint = "🔁 הלולאה לא נגמרת: משהו בתנאי שלה לא משתנה בתוך הלולאה. בדקו מה מתקדם בכל סיבוב, ושההתקדמות באמת מקרבת לסוף.";
  else if (!f.r.ok && f.r.kind === "div0") hint = ex.div0 ? "➗ " + ex.div0 : "➗ יש חלוקה ב-0 (או שארית של חלוקה ב-0). בדקו מה המכנה בבדיקה הזו.";
  else if (!f.r.ok) hint = "הקוד נעצר עם שגיאה בזמן הריצה. " + ex.step;
  else if (f.why === "none") hint = `🖨️ לא הודפס כלום. בסוף הקוד מדפיסים את התשובה עם ${C("System.out.println(...)")}.` + (f.tip ? " 💡 " + f.tip : "");
  else if (f.why === "many") hint = `🖨️ הודפס יותר משורה אחת. מדפיסים רק את התשובה, פעם אחת, <b>אחרי</b> הלולאה, ולא בתוך הלולאה.`;
  else if (f.tip) hint = "💡 " + f.tip;
  else if (f.isBase && ex.base) hint = "💡 המקרה הפשוט ביותר נכשל. " + ex.base;
  else hint = "💡 " + (f.isBase ? "" : "המקרים הפשוטים עובדים, אבל המקרה הכללי לא. ") + ex.step;
  hint = LX(hint, lang);
  const what = `כאשר <span class="ltr">${esc(valsTxt(ex, f.vals))}</span> צריך להדפיס <span class="ltr">${esc(f.want)}</span>.`;
  return { ok: false, html: `<div class="say wrong">✗ ${what}<br>${hint}</div>` + table };
}
if (typeof module !== "undefined" && module.exports) module.exports = { EX, PARTS, TOTAL, grade, pkey, esc, skeleton, LX, LANGS, DEFAULT_LANG, givenLines, NOTE, outOf, PRINT, wrap, fname };

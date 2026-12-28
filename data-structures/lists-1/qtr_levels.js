// qtr_levels.js: sample sub-topic «going over a queue» in small levels (Benzi 28.12.2026, TG 65282534; promise 31.12). Our own questions, C#.
// `code` words are written in backticks. Every answer is MEASURED by test_qtr.js, by one of:
//   run [name, args]   the marked option = the returned value; look:"after" = the queue after the call; look:"error" = err kind (loop | empty)
//   fill [name, cases] the code has ____; only the marked option passes every case [args, value, queue after or undefined]
//   means [name, fns]  one JS function per option; only the marked one agrees with the code on random queues
"use strict";
const Qu = (...a) => ({ q: a });
const M = (sig, ...b) => `public static ${sig}\n{\n${b.map((l) => "    " + l).join("\n")}\n}`;
const LEVELS = [
 { name: "פעולות התור", intro: "`Insert` מכניסה לסוף התור. `Remove` מוציאה את הראשון ומחזירה אותו. `Head` מחזירה את הראשון ומשאירה אותו בתור.", qs: [
  { q: "התור q הוא `[3, 5, 2]`, והראשון בו הוא 3. מה הפעולה מחזירה?", code: M("int A(Queue<int> q)", "return q.Head();"), opts: ["2", "3", "5", "10"], ans: 1, run: ["A", [Qu(3, 5, 2)]],
    why: "`Head` מחזירה את האיבר הראשון בתור, כלומר 3." },
  { q: "התור q הוא `[3, 5, 2]`. מה הפעולה מחזירה?", code: M("int B(Queue<int> q)", "int x = q.Remove();", "return q.Head();"), opts: ["3", "2", "8", "5"], ans: 3, run: ["B", [Qu(3, 5, 2)]],
    why: "`Remove` הוציאה את 3, ולכן הראשון עכשיו הוא 5." },
  { q: "התור q הוא `[3, 5, 2]`. איך הוא נראה אחרי הפעולה?", code: M("void C(Queue<int> q)", "q.Insert(9);"), opts: ["[3, 5, 2, 9]", "[9, 3, 5, 2]", "[9, 5, 2]", "[3, 5, 9]"], ans: 0, run: ["C", [Qu(3, 5, 2)]], look: "after",
    why: "איבר חדש נכנס תמיד לסוף התור, אחרי כל מי שכבר מחכה." },
  { q: "התור q הוא `[3, 5, 2]`. מה הפעולה מחזירה?", code: M("int D(Queue<int> q)", "int x = q.Head();", "int y = q.Head();", "return x + y;"), opts: ["8", "3", "6", "5"], ans: 2, run: ["D", [Qu(3, 5, 2)]],
    why: "`Head` לא מוציאה את האיבר, ולכן שתי הקריאות מחזירות את אותו 3. הסכום הוא 6." },
  { q: "התור q הוא `[3, 5, 2]`. מה הפעולה מחזירה?", code: M("int E(Queue<int> q)", "int x = q.Remove();", "int y = q.Remove();", "return x + y;"), opts: ["6", "8", "10", "7"], ans: 1, run: ["E", [Qu(3, 5, 2)]],
    why: "כל `Remove` מוציאה איבר אחר: קודם 3 ואחר כך 5. הסכום הוא 8." },
  { q: "התור q הוא `[3, 5, 2]`. איך הוא נראה אחרי הפעולה?", code: M("void F(Queue<int> q)", "q.Insert(q.Remove());"), opts: ["[3, 5, 2]", "[2, 3, 5]", "[5, 2]", "[5, 2, 3]"], ans: 3, run: ["F", [Qu(3, 5, 2)]], look: "after",
    why: "3 יוצא מהראש ונכנס מיד לסוף. שאר האיברים נשארים באותו סדר." } ] },
 { name: "לולאה על כל התור", intro: "כל עוד התור לא ריק, מוציאים איבר אחד ומטפלים בו. בסוף הלולאה התור ריק.", qs: [
  { q: "התור q הוא `[3, 5, 2]`. מה הפעולה מחזירה?", code: M("int Sum(Queue<int> q)", "int s = 0;", "while (!q.IsEmpty())", "    s += q.Remove();", "return s;"), opts: ["3", "0", "10", "8"], ans: 2, run: ["Sum", [Qu(3, 5, 2)]],
    why: "הלולאה מוציאה את כל האיברים ומחברת אותם: 3 ועוד 5 ועוד 2 הם 10." },
  { q: "התור q הוא `[3, 5, 2]`. איך הוא נראה אחרי הפעולה?", code: M("int Sum(Queue<int> q)", "int s = 0;", "while (!q.IsEmpty())", "    s += q.Remove();", "return s;"), opts: ["[]", "[3, 5, 2]", "[2]", "[10]"], ans: 0, run: ["Sum", [Qu(3, 5, 2)]], look: "after",
    why: "כל איבר יצא עם `Remove`, ואף אחד לא החזיר אותו. התור נשאר ריק." },
  { q: "התור q הוא `[3, 5, 2]`. מה יקרה כשנריץ?", code: M("int Sum(Queue<int> q)", "int s = 0;", "while (!q.IsEmpty())", "    s += q.Head();", "return s;"), opts: ["יוחזר 10", "יוחזר 3", "שגיאה, כי התור ריק", "הלולאה לא תיגמר"], ans: 3, run: ["Sum", [Qu(3, 5, 2)]], look: "error", err: "loop",
    why: "`Head` לא מוציאה את האיבר, ולכן התור אף פעם לא מתרוקן והלולאה לא נעצרת." },
  { q: "התור q הוא `[6, 1, 4, 8]`. מה הפעולה מחזירה?", code: M("int Count(Queue<int> q)", "int c = 0;", "while (!q.IsEmpty())", "{", "    int x = q.Remove();", "    if (x > 4)", "        c++;", "}", "return c;"), opts: ["3", "2", "14", "4"], ans: 1, run: ["Count", [Qu(6, 1, 4, 8)]],
    why: "סופרים רק איברים שגדולים מ-4: את 6 ואת 8. המספר 4 לא גדול מ-4." },
  { q: "מה צריך לכתוב במקום `____` כדי שיוחזר סכום כל האיברים, בכל תור?", code: M("int Sum(Queue<int> q)", "int s = 0;", "while (____)", "    s += q.Remove();", "return s;"), opts: ["q.IsEmpty()", "q.Head() != 0", "!q.IsEmpty()", "q.Remove() > 0"], ans: 2, fill: ["Sum", [[[Qu(3, 5, 2)], 10], [[Qu()], 0], [[Qu(4, 0, 1)], 5]]],
    why: "ממשיכים כל עוד התור לא ריק. אסור לעצור במספר 0, כי הוא יכול להיות איבר רגיל בתור." },
  { q: "התור q הוא `[4, 7, 1]`. מה הפעולה מחזירה?", code: M("int G(Queue<int> q)", "int x = 0;", "while (!q.IsEmpty())", "    x = q.Remove();", "return x;"), opts: ["1", "4", "7", "12"], ans: 0, run: ["G", [Qu(4, 7, 1)]],
    why: "בכל סיבוב x מקבל את האיבר שיצא. בסוף נשאר בו האיבר האחרון, 1." } ] },
 { name: "הוצאה אחת בכל סיבוב", intro: "טעות נפוצה: לקרוא ל-`Remove` פעמיים באותו סיבוב. כל קריאה מוציאה איבר נוסף, לכן שומרים את האיבר במשתנה.", qs: [
  { q: "התור q הוא `[3, 5, 2, 4, 1]`. מה הפעולה מחזירה?", code: M("int H(Queue<int> q)", "int s = 0;", "while (!q.IsEmpty())", "    if (q.Remove() > 2)", "        s += q.Remove();", "return s;"), opts: ["12", "6", "7", "15"], ans: 1, run: ["H", [Qu(3, 5, 2, 4, 1)]],
    why: "3 נבדק ו-5 נוסף לסכום. 2 נבדק ולא מתאים. 4 נבדק ו-1 נוסף. הסכום הוא 6, כי האיבר שנבדק הוא לא האיבר שנוסף." },
  { q: "אותה פעולה, והתור q הוא `[3, 5, 4]`. מה יקרה כשנריץ?", code: M("int H(Queue<int> q)", "int s = 0;", "while (!q.IsEmpty())", "    if (q.Remove() > 2)", "        s += q.Remove();", "return s;"), opts: ["שגיאה: הוצאה מתור ריק", "יוחזר 12", "יוחזר 5", "הלולאה לא תיגמר"], ans: 0, run: ["H", [Qu(3, 5, 4)]], look: "error", err: "empty",
    why: "בסיבוב השני 4 יוצא בבדיקה, והתור כבר ריק. ה-`Remove` השני באותו סיבוב נכשל." },
  { q: "הפעולה צריכה להחזיר את סכום האיברים שגדולים מ-2. מה צריך לכתוב במקום `____`?", code: M("int SumBig(Queue<int> q)", "int s = 0;", "while (!q.IsEmpty())", "{", "    ____", "}", "return s;"), opts: ["if (q.Head() > 2) s += q.Remove();", "if (q.Remove() > 2) s += q.Head();", "int x = q.Head(); if (x > 2) s += x;", "int x = q.Remove(); if (x > 2) s += x;"], ans: 3, fill: ["SumBig", [[[Qu(3, 5, 2, 4)], 12], [[Qu()], 0], [[Qu(1, 9)], 9]]],
    why: "מוציאים פעם אחת, שומרים ב-x, ואז בודקים ומחברים את אותו x." },
  { q: "התור q הוא `[3, 1, 5]`. מה הפעולה מחזירה?", code: M("int J(Queue<int> q)", "int s = 0;", "while (!q.IsEmpty())", "{", "    if (q.Head() > 2)", "        s += q.Head();", "    q.Remove();", "}", "return s;"), opts: ["9", "5", "8", "3"], ans: 2, run: ["J", [Qu(3, 1, 5)]],
    why: "גם זו דרך נכונה: מציצים באיבר עם `Head`, ומוציאים אותו פעם אחת בסוף הסיבוב. 3 ועוד 5 הם 8." },
  { q: "התור q הוא `[4, -1, 0, 9]`. איזה תור הפעולה מחזירה?", code: M("Queue<int> Positives(Queue<int> q)", "Queue<int> r = new Queue<int>();", "while (!q.IsEmpty())", "{", "    int x = q.Remove();", "    if (x > 0)", "        r.Insert(x);", "}", "return r;"), opts: ["[9, 4]", "[4, 9]", "[4, 0, 9]", "[-1, 0]"], ans: 1, run: ["Positives", [Qu(4, -1, 0, 9)]],
    why: "רק מספרים גדולים מ-0 נכנסים, ו-0 לא נכנס. התור החדש שומר על הסדר שבו האיברים יצאו." },
  { q: "הפעולה צריכה להחזיר כמה איברים זוגיים יש בתור. מה צריך לכתוב במקום `____`?", code: M("int Evens(Queue<int> q)", "int c = 0;", "while (!q.IsEmpty())", "{", "    int x = q.Remove();", "    if (____)", "        c++;", "}", "return c;"), opts: ["x % 2 == 0", "q.Remove() % 2 == 0", "q.Head() % 2 == 0", "x / 2 == 0"], ans: 0, fill: ["Evens", [[[Qu(2, 3, 8, 5)], 2], [[Qu(6)], 1], [[Qu()], 0]]],
    why: "האיבר כבר נמצא ב-x. פנייה נוספת לתור בודקת את האיבר הבא, או נכשלת כשהתור ריק." } ] },
 { name: "לשמור על התור", intro: "כשהתור צריך להישאר כמו שהיה, מעבירים כל איבר לתור עזר. בסוף מחזירים את כולם אל התור המקורי.", qs: [
  { q: "התור q הוא `[3, 5, 2]`. איך הוא נראה אחרי הפעולה?", code: M("int Size(Queue<int> q)", "Queue<int> temp = new Queue<int>();", "int c = 0;", "while (!q.IsEmpty())", "{", "    temp.Insert(q.Remove());", "    c++;", "}", "return c;"), opts: ["[3, 5, 2]", "[2, 5, 3]", "[3]", "[]"], ans: 3, run: ["Size", [Qu(3, 5, 2)]], look: "after",
    why: "האיברים עברו אל temp, ואף אחד לא החזיר אותם. חסרה לולאה שנייה." },
  { q: "התור q הוא `[3, 5, 2]`. איזה תור הפעולה מחזירה?", code: M("Queue<int> Move(Queue<int> q)", "Queue<int> temp = new Queue<int>();", "while (!q.IsEmpty())", "    temp.Insert(q.Remove());", "return temp;"), opts: ["[2, 5, 3]", "[3, 5, 2]", "[]", "[5, 2, 3]"], ans: 1, run: ["Move", [Qu(3, 5, 2)]],
    why: "מי שיצא ראשון נכנס ראשון, ולכן הסדר נשמר. במחסנית הסדר היה מתהפך." },
  { q: "הפעולה צריכה להחזיר את מספר האיברים, ולהשאיר את q כמו שהיה. מה צריך לכתוב במקום `____`?", code: M("int Size(Queue<int> q)", "Queue<int> temp = new Queue<int>();", "int c = 0;", "while (!q.IsEmpty())", "{", "    temp.Insert(q.Remove());", "    c++;", "}", "while (!temp.IsEmpty())", "    ____", "return c;"), opts: ["q.Insert(temp.Remove());", "temp.Insert(q.Remove());", "q.Insert(temp.Head());", "q.Insert(q.Remove());"], ans: 0, fill: ["Size", [[[Qu(3, 5, 2)], 3, Qu(3, 5, 2)], [[Qu()], 0, Qu()]]],
    why: "מוציאים מ-temp ומכניסים אל q. עם `Head` התור temp לא מתרוקן, והלולאה לא נגמרת." },
  { q: "התור q הוא `[3, 5, 2]`. איך הוא נראה אחרי הפעולה?", code: M("int Sum(Queue<int> q)", "Queue<int> temp = q;", "int s = 0;", "while (!temp.IsEmpty())", "    s += temp.Remove();", "return s;"), opts: ["[3, 5, 2]", "[2]", "[]", "[5, 2]"], ans: 2, run: ["Sum", [Qu(3, 5, 2)]], look: "after",
    why: "השורה `temp = q` לא יוצרת תור חדש. שני השמות מצביעים על אותו תור, ולכן גם q התרוקן." },
  { q: "הפעולה צריכה לספור כמה איברים גדולים מ-k, ולהשאיר את q כמו שהיה. מה צריך לכתוב במקום `____`?", code: M("int Bigger(Queue<int> q, int k)", "Queue<int> temp = new Queue<int>();", "int c = 0;", "while (!q.IsEmpty())", "{", "    int x = q.Remove();", "    ____", "}", "while (!temp.IsEmpty())", "    q.Insert(temp.Remove());", "return c;"), opts: ["if (x > k) { c++; temp.Insert(x); }", "if (x > k) c++;", "temp.Insert(q.Remove()); if (x > k) c++;", "temp.Insert(x); if (x > k) c++;"], ans: 3, fill: ["Bigger", [[[Qu(8, 5, 1, 6), 5], 2, Qu(8, 5, 1, 6)], [[Qu(2, 3), 9], 0, Qu(2, 3)], [[Qu(), 1], 0, Qu()]]],
    why: "כל איבר נכנס ל-temp, גם אם הוא לא נספר. אחרת הוא הולך לאיבוד." },
  { q: "התור q הוא `[1, 4]`. איך הוא נראה אחרי הפעולה?", code: M("void Twice(Queue<int> q)", "Queue<int> temp = new Queue<int>();", "while (!q.IsEmpty())", "    temp.Insert(q.Remove() * 2);", "while (!temp.IsEmpty())", "    q.Insert(temp.Remove());"), opts: ["[1, 4]", "[2, 8]", "[8, 2]", "[1, 4, 2, 8]"], ans: 1, run: ["Twice", [Qu(1, 4)]], look: "after",
    why: "לתור העזר נכנס כל איבר כפול 2, ואחר כך כולם חוזרים אל q באותו סדר." } ] },
 { name: "הכול ביחד", intro: "כאן קוראים פעולה שלמה: מה היא עושה, מה היא מחזירה, ומה קורה בתור ריק.", qs: [
  { q: "התור q הוא `[5, 5, 2, 2, 2]`. מה הפעולה מחזירה?", code: M("int Pairs(Queue<int> q)", "int c = 0;", "int prev = q.Remove();", "while (!q.IsEmpty())", "{", "    int x = q.Remove();", "    if (x == prev)", "        c++;", "    prev = x;", "}", "return c;"), opts: ["2", "5", "3", "4"], ans: 2, run: ["Pairs", [Qu(5, 5, 2, 2, 2)]],
    why: "סופרים כל פעם שאיבר שווה לזה שלפניו: פעם אחת ב-5 ופעמיים ב-2. ביחד 3." },
  { q: "אותה פעולה, והתור q ריק. מה יקרה כשנריץ?", code: M("int Pairs(Queue<int> q)", "int c = 0;", "int prev = q.Remove();", "while (!q.IsEmpty())", "{", "    int x = q.Remove();", "    if (x == prev)", "        c++;", "    prev = x;", "}", "return c;"), opts: ["יוחזר 0", "שגיאה: הוצאה מתור ריק", "הלולאה לא תיגמר", "יוחזר 1"], ans: 1, run: ["Pairs", [Qu()]], look: "error", err: "empty",
    why: "ה-`Remove` הראשון הוא לפני הלולאה, ואף אחד לא בדק לפניו אם התור ריק." },
  { q: "הפעולה מקבלת תור לא ריק, מחזירה את האיבר הגדול ביותר, ומשאירה את q כמו שהיה. מה צריך לכתוב במקום `____`?", code: M("int Max(Queue<int> q)", "Queue<int> temp = new Queue<int>();", "int max = ____;", "while (!q.IsEmpty())", "{", "    int x = q.Remove();", "    if (x > max)", "        max = x;", "    temp.Insert(x);", "}", "while (!temp.IsEmpty())", "    q.Insert(temp.Remove());", "return max;"), opts: ["q.Head()", "0", "q.Remove()", "temp.Head()"], ans: 0, fill: ["Max", [[[Qu(4, 9, 2)], 9, Qu(4, 9, 2)], [[Qu(-3, -7)], -3, Qu(-3, -7)], [[Qu(6)], 6, Qu(6)]]],
    why: "מתחילים מהאיבר הראשון ולא מוציאים אותו. אם מתחילים מ-0 טועים כשכל המספרים שליליים, ועם `Remove` האיבר הראשון הולך לאיבוד." },
  { q: "מה הפעולה בודקת?", code: M("bool What(Queue<int> q, int x)", "bool f = false;", "while (!q.IsEmpty())", "    if (q.Remove() == x)", "        f = true;", "return f;"), opts: ["אם x הוא האיבר הראשון בתור", "אם x הוא האיבר האחרון בתור", "אם כל האיברים שווים ל-x", "אם x נמצא בתור"], ans: 3, means: ["What", [(a, x) => a.length > 0 && a[0] === x, (a, x) => a.length > 0 && a[a.length - 1] === x, (a, x) => a.every((v) => v === x), (a, x) => a.includes(x)]],
    why: "f נהיה true ברגע שמוצאים איבר ששווה ל-x, ואחרי זה הוא לא משתנה חזרה." },
  { q: "שינינו שורה אחת. מה הפעולה בודקת עכשיו?", code: M("bool What(Queue<int> q, int x)", "bool f = false;", "while (!q.IsEmpty())", "    f = (q.Remove() == x);", "return f;"), opts: ["אם x נמצא בתור", "אם x הוא האיבר האחרון בתור", "אם כל האיברים שווים ל-x", "אם x הוא האיבר הראשון בתור"], ans: 1, means: ["What", [(a, x) => a.includes(x), (a, x) => a.length > 0 && a[a.length - 1] === x, (a, x) => a.every((v) => v === x), (a, x) => a[0] === x]],
    why: "f מקבל ערך חדש בכל סיבוב, ולכן בסוף נשארת רק התשובה על האיבר האחרון." },
  { q: "התור q הוא `[7, 2, 9]`. איך הוא נראה אחרי הפעולה?", code: M("void K(Queue<int> q)", "Queue<int> temp = new Queue<int>();", "int first = q.Remove();", "while (!q.IsEmpty())", "    temp.Insert(q.Remove());", "while (!temp.IsEmpty())", "    q.Insert(temp.Remove());", "q.Insert(first);"), opts: ["[7, 2, 9]", "[9, 2, 7]", "[2, 9, 7]", "[2, 9]"], ans: 2, run: ["K", [Qu(7, 2, 9)]], look: "after",
    why: "הראשון נשמר בצד, השאר חזרו באותו סדר, ורק אז הראשון נכנס לסוף." } ] },
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

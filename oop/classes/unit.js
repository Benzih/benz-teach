// made by units/engine.py from units/classes.py: change it there
"use strict";
const LEVELS = [
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int getX() { return x; }\n    public int getY() { return y; }\n    public void setX(int x) { this.x = x; }\n    public void move(int d) { x += d; y += d; }\n}\n\n// main\nPoint p = new Point(3, 8);\nSystem.out.println(p.getY());",
    "cs": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int GetX() { return x; }\n    public int GetY() { return y; }\n    public void SetX(int x) { this.x = x; }\n    public void Move(int d) { x += d; y += d; }\n}\n\n// main\nPoint p = new Point(3, 8);\nConsole.WriteLine(p.GetY());"
   },
   "opts": {
    "java": [
     "0",
     "3",
     "8",
     "11"
    ],
    "cs": [
     "0",
     "3",
     "8",
     "11"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הבנאי שם 3 ב-x ו-8 ב-y.",
    "cs": "הבנאי שם 3 ב-x ו-8 ב-y."
   },
   "say": {
    "java": "יש כאן מחלקה `Point` עם שתי תכונות, `x` ו-`y`. בתוכנית הראשית יוצרים עצם ומדפיסים משהו ממנו.\nצריך למצוא מה יופיע על המסך.\nהתחילו בשורה עם `new`. עקבו אחרי הבנאי ורשמו בטבלה מה נכנס לכל תכונה. `this.x` היא התכונה של העצם.",
    "cs": "יש כאן מחלקה `Point` עם שתי תכונות, `x` ו-`y`. בתוכנית הראשית יוצרים עצם ומדפיסים משהו ממנו.\nצריך למצוא מה יופיע על המסך.\nהתחילו בשורה עם `new`. עקבו אחרי הבנאי ורשמו בטבלה מה נכנס לכל תכונה. `this.x` היא התכונה של העצם."
   },
   "h": {
    "java": [
     "הבנאי נתן ערך לתכונה.",
     "זה הערך של x.",
     null,
     "אין כאן חיבור."
    ],
    "cs": [
     "הבנאי נתן ערך לתכונה.",
     "זה הערך של x.",
     null,
     "אין כאן חיבור."
    ]
   }
  },
  {
   "q": {
    "java": "כמה עצמים נוצרו?",
    "cs": "כמה עצמים נוצרו?"
   },
   "code": {
    "java": "Point a = new Point(1, 1);\nPoint b = new Point(1, 1);\nPoint c = a;",
    "cs": "Point a = new Point(1, 1);\nPoint b = new Point(1, 1);\nPoint c = a;"
   },
   "opts": {
    "java": [
     "0",
     "1",
     "2",
     "3"
    ],
    "cs": [
     "0",
     "1",
     "2",
     "3"
    ]
   },
   "ans": 2,
   "why": {
    "java": "עצם נוצר רק כשכתוב `new`. המשתנה c מפנה לעצם של a.",
    "cs": "עצם נוצר רק כשכתוב `new`. המשתנה c מפנה לעצם של a."
   },
   "say": {
    "java": "יש כאן שלוש שורות. בכל שורה יש משתנה מסוג `Point`.\nצריך למצוא כמה עצמים נוצרים כשהשורות רצות.\nעברו שורה אחרי שורה. ציירו כל משתנה, וחץ אל העצם שהוא מפנה אליו.",
    "cs": "יש כאן שלוש שורות. בכל שורה יש משתנה מסוג `Point`.\nצריך למצוא כמה עצמים נוצרים כשהשורות רצות.\nעברו שורה אחרי שורה. ציירו כל משתנה, וחץ אל העצם שהוא מפנה אליו."
   },
   "h": {
    "java": [
     "ספרו כמה פעמים כתוב `new`.",
     "גם אם הערכים שווים, כל `new` יוצר עצם נפרד.",
     null,
     "האם בשורה האחרונה יש `new`?"
    ],
    "cs": [
     "ספרו כמה פעמים כתוב `new`.",
     "גם אם הערכים שווים, כל `new` יוצר עצם נפרד.",
     null,
     "האם בשורה האחרונה יש `new`?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int getX() { return x; }\n    public int getY() { return y; }\n    public void setX(int x) { this.x = x; }\n    public void move(int d) { x += d; y += d; }\n}\n\n// main\nPoint p = new Point(2, 5);\np.move(1);\np.move(1);\nSystem.out.println(p.getX() + \" \" + p.getY());",
    "cs": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int GetX() { return x; }\n    public int GetY() { return y; }\n    public void SetX(int x) { this.x = x; }\n    public void Move(int d) { x += d; y += d; }\n}\n\n// main\nPoint p = new Point(2, 5);\np.Move(1);\np.Move(1);\nConsole.WriteLine(p.GetX() + \" \" + p.GetY());"
   },
   "opts": {
    "java": [
     "2 5",
     "4 7",
     "3 6",
     "4 5"
    ],
    "cs": [
     "2 5",
     "4 7",
     "3 6",
     "4 5"
    ]
   },
   "ans": 1,
   "why": {
    "java": "כל קריאה מוסיפה 1 לשתי התכונות, ויש שתי קריאות.",
    "cs": "כל קריאה מוסיפה 1 לשתי התכונות, ויש שתי קריאות."
   },
   "say": {
    "java": "יש כאן מחלקה `Point` שמייצגת נקודה. בתוכנית הראשית יוצרים נקודה ומפעילים עליה פעולות.\nצריך למצוא מה יודפס בסוף.\nרשמו בטבלה את `x` ו-`y` אחרי השורה עם `new`. אחר כך עדכנו את הטבלה אחרי כל קריאה לפעולה.\nהסימן `+=` מוסיף לערך הקיים. למשל, `k += 4` מגדיל את `k` ב-4.",
    "cs": "יש כאן מחלקה `Point` שמייצגת נקודה. בתוכנית הראשית יוצרים נקודה ומפעילים עליה פעולות.\nצריך למצוא מה יודפס בסוף.\nרשמו בטבלה את `x` ו-`y` אחרי השורה עם `new`. אחר כך עדכנו את הטבלה אחרי כל קריאה לפעולה.\nהסימן `+=` מוסיף לערך הקיים. למשל, `k += 4` מגדיל את `k` ב-4."
   },
   "h": {
    "java": [
     "הפעולה משנה את התכונות של העצם.",
     null,
     "כמה פעמים קוראים לפעולה?",
     "הפעולה מוסיפה גם ל-y."
    ],
    "cs": [
     "הפעולה משנה את התכונות של העצם.",
     null,
     "כמה פעמים קוראים לפעולה?",
     "הפעולה מוסיפה גם ל-y."
    ]
   }
  },
  {
   "q": {
    "java": "מה השם של הבנאי במחלקה `Car`?",
    "cs": "מה השם של הבנאי במחלקה `Car`?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "Main",
     "new",
     "Car",
     "Create"
    ],
    "cs": [
     "Main",
     "new",
     "Car",
     "Create"
    ]
   },
   "ans": 2,
   "why": {
    "java": "שם הבנאי זהה תמיד לשם המחלקה.",
    "cs": "שם הבנאי זהה תמיד לשם המחלקה."
   },
   "say": {
    "java": "בנאי הוא פעולה מיוחדת במחלקה. הוא פועל כשיוצרים עצם חדש.\nצריך לבחור איזה שם יהיה לבנאי של המחלקה `Car`.\nמצאו דוגמה של מחלקה עם בנאי שכבר ראיתם. בדקו איך נבחר השם שלו.",
    "cs": "בנאי הוא פעולה מיוחדת במחלקה. הוא פועל כשיוצרים עצם חדש.\nצריך לבחור איזה שם יהיה לבנאי של המחלקה `Car`.\nמצאו דוגמה של מחלקה עם בנאי שכבר ראיתם. בדקו איך נבחר השם שלו."
   },
   "h": {
    "java": [
     "שם התוכנית הראשית אינו קשור לבנאי.",
     "המילה הזו מפעילה את הבנאי, אבל היא לא השם שלו.",
     null,
     "אין שם קבוע כזה. מאיפה המחשב יודע מהו הבנאי?"
    ],
    "cs": [
     "שם התוכנית הראשית אינו קשור לבנאי.",
     "המילה הזו מפעילה את הבנאי, אבל היא לא השם שלו.",
     null,
     "אין שם קבוע כזה. מאיפה המחשב יודע מהו הבנאי?"
    ]
   }
  },
  {
   "q": {
    "java": "התכונה `age` היא `private` במחלקה `Dog`. מה יקרה בשורה הזו, שכתובה בתוכנית הראשית?",
    "cs": "התכונה `age` היא `private` במחלקה `Dog`. מה יקרה בשורה הזו, שכתובה בתוכנית הראשית?"
   },
   "code": {
    "java": "d.age = 5;",
    "cs": "d.age = 5;"
   },
   "opts": {
    "java": [
     "לא יקרה דבר",
     "שגיאת הידור",
     "age יהיה 0",
     "age יהיה 5"
    ],
    "cs": [
     "לא יקרה דבר",
     "שגיאת הידור",
     "age יהיה 0",
     "age יהיה 5"
    ]
   },
   "ans": 1,
   "why": {
    "java": "מחוץ למחלקה אין גישה לתכונה פרטית. צריך פעולה קובעת.",
    "cs": "מחוץ למחלקה אין גישה לתכונה פרטית. צריך פעולה קובעת."
   },
   "say": {
    "java": "יש כאן שורה שמנסה להכניס מספר לתכונה `age` של העצם `d`.\nצריך לקבוע מה יקרה בגלל השורה הזו.\nהיזכרו מה המשמעות של המילה `private`. בדקו איפה כתובה השורה ואיפה מוגדרת התכונה.",
    "cs": "יש כאן שורה שמנסה להכניס מספר לתכונה `age` של העצם `d`.\nצריך לקבוע מה יקרה בגלל השורה הזו.\nהיזכרו מה המשמעות של המילה `private`. בדקו איפה כתובה השורה ואיפה מוגדרת התכונה."
   },
   "h": {
    "java": [
     "המחשב לא מתעלם משורה כזו.",
     null,
     "התוכנית לא תרוץ בכלל.",
     "מה המשמעות של `private`?"
    ],
    "cs": [
     "המחשב לא מתעלם משורה כזו.",
     null,
     "התוכנית לא תרוץ בכלל.",
     "מה המשמעות של `private`?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Counter\n{\n    private int n;\n    public Counter() { n = 0; }\n    public Counter(int start) { n = start; }\n    public void add() { n++; }\n    public int getN() { return n; }\n}\n\n// main\nCounter c = new Counter(5);\nc.add();\nSystem.out.println(c.getN());",
    "cs": "public class Counter\n{\n    private int n;\n    public Counter() { n = 0; }\n    public Counter(int start) { n = start; }\n    public void Add() { n++; }\n    public int GetN() { return n; }\n}\n\n// main\nCounter c = new Counter(5);\nc.Add();\nConsole.WriteLine(c.GetN());"
   },
   "opts": {
    "java": [
     "0",
     "1",
     "5",
     "6"
    ],
    "cs": [
     "0",
     "1",
     "5",
     "6"
    ]
   },
   "ans": 3,
   "why": {
    "java": "נבחר הבנאי עם הפרמטר, ולכן מתחילים מ-5.",
    "cs": "נבחר הבנאי עם הפרמטר, ולכן מתחילים מ-5."
   },
   "say": {
    "java": "יש כאן מחלקה `Counter` ששומרת מספר בתכונה `n`. יש בה שני בנאים.\nצריך למצוא מה יודפס בסוף.\nבדקו איזה בנאי מתאים לשורה עם `new`. רשמו את הערך של `n` והמשיכו שורה אחרי שורה.\nהסימן `++` מגדיל ב-1. למשל, `k++` מוסיף 1 ל-`k`.",
    "cs": "יש כאן מחלקה `Counter` ששומרת מספר בתכונה `n`. יש בה שני בנאים.\nצריך למצוא מה יודפס בסוף.\nבדקו איזה בנאי מתאים לשורה עם `new`. רשמו את הערך של `n` והמשיכו שורה אחרי שורה.\nהסימן `++` מגדיל ב-1. למשל, `k++` מוסיף 1 ל-`k`."
   },
   "h": {
    "java": [
     "הבנאי הריק לא הופעל כאן.",
     "איזה בנאי הופעל?",
     "הפעולה הוסיפה 1.",
     null
    ],
    "cs": [
     "הבנאי הריק לא הופעל כאן.",
     "איזה בנאי הופעל?",
     "הפעולה הוסיפה 1.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int getX() { return x; }\n    public int getY() { return y; }\n    public void setX(int x) { this.x = x; }\n    public void move(int d) { x += d; y += d; }\n}\n\n// main\nPoint a = new Point(1, 1);\nPoint b = new Point(1, 1);\nb.setX(9);\nSystem.out.println(a.getX() + \" \" + b.getX());",
    "cs": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int GetX() { return x; }\n    public int GetY() { return y; }\n    public void SetX(int x) { this.x = x; }\n    public void Move(int d) { x += d; y += d; }\n}\n\n// main\nPoint a = new Point(1, 1);\nPoint b = new Point(1, 1);\nb.SetX(9);\nConsole.WriteLine(a.GetX() + \" \" + b.GetX());"
   },
   "opts": {
    "java": [
     "9 9",
     "1 1",
     "1 9",
     "9 1"
    ],
    "cs": [
     "9 9",
     "1 1",
     "1 9",
     "9 1"
    ]
   },
   "ans": 2,
   "why": {
    "java": "אלה שני עצמים נפרדים, ולכן רק b השתנה.",
    "cs": "אלה שני עצמים נפרדים, ולכן רק b השתנה."
   },
   "say": {
    "java": "יש כאן מחלקה `Point` שמייצגת נקודה. בתוכנית הראשית יש שני משתנים, `a` ו-`b`.\nצריך למצוא אילו שני מספרים יודפסו.\nציירו את `a` ואת `b`, וחץ מכל משתנה אל העצם שלו. רשמו את ערכי התכונות, ואז המשיכו לשורה הבאה.",
    "cs": "יש כאן מחלקה `Point` שמייצגת נקודה. בתוכנית הראשית יש שני משתנים, `a` ו-`b`.\nצריך למצוא אילו שני מספרים יודפסו.\nציירו את `a` ואת `b`, וחץ מכל משתנה אל העצם שלו. רשמו את ערכי התכונות, ואז המשיכו לשורה הבאה."
   },
   "h": {
    "java": [
     "האם a ו-b מפנים לאותו עצם? ספרו `new`.",
     "הפעולה הקובעת שינתה את b.",
     null,
     "איזה משתנה מודפס ראשון?"
    ],
    "cs": [
     "האם a ו-b מפנים לאותו עצם? ספרו `new`.",
     "הפעולה הקובעת שינתה את b.",
     null,
     "איזה משתנה מודפס ראשון?"
    ]
   }
  },
  {
   "q": {
    "java": "איזה ערך ידפיס `12`?",
    "cs": "איזה ערך ידפיס `12`?"
   },
   "code": {
    "java": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int getX() { return x; }\n    public int getY() { return y; }\n    public void setX(int x) { this.x = x; }\n    public void move(int d) { x += d; y += d; }\n}\n\n// main\nPoint p = new Point(?, 4);\np.move(2);\nSystem.out.println(p.getX() + p.getY());",
    "cs": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int GetX() { return x; }\n    public int GetY() { return y; }\n    public void SetX(int x) { this.x = x; }\n    public void Move(int d) { x += d; y += d; }\n}\n\n// main\nPoint p = new Point(?, 4);\np.Move(2);\nConsole.WriteLine(p.GetX() + p.GetY());"
   },
   "opts": {
    "java": [
     "2",
     "4",
     "6",
     "8"
    ],
    "cs": [
     "2",
     "4",
     "6",
     "8"
    ]
   },
   "ans": 1,
   "why": {
    "java": "אחרי ההזזה y הוא 6. כדי שהסכום יהיה 12 גם x צריך להיות 6, ולכן הוא התחיל מ-4.",
    "cs": "אחרי ההזזה y הוא 6. כדי שהסכום יהיה 12 גם x צריך להיות 6, ולכן הוא התחיל מ-4."
   },
   "say": {
    "java": "יוצרים נקודה, מזיזים אותה ומדפיסים סכום של שני מספרים. הסימן `?` מחליף מספר שחסר.\nצריך למצוא איזה מספר לכתוב במקום `?` כדי שיודפס `12`.\nרשמו בטבלה את `x` ו-`y`, ובדקו מה הפעולה `move` עושה לכל אחד מהם.\nהסימן `+=` מוסיף לערך הקיים. למשל, `k += 5` מגדיל את `k` ב-5.",
    "cs": "יוצרים נקודה, מזיזים אותה ומדפיסים סכום של שני מספרים. הסימן `?` מחליף מספר שחסר.\nצריך למצוא איזה מספר לכתוב במקום `?` כדי שיודפס `12`.\nרשמו בטבלה את `x` ו-`y`, ובדקו מה הפעולה `move` עושה לכל אחד מהם.\nהסימן `+=` מוסיף לערך הקיים. למשל, `k += 5` מגדיל את `k` ב-5."
   },
   "h": {
    "java": [
     "חשבו את y אחרי ההזזה.",
     null,
     "זה הערך אחרי ההזזה. מה היה לפניה?",
     "ההזזה מוסיפה 2 גם ל-x וגם ל-y."
    ],
    "cs": [
     "חשבו את y אחרי ההזזה.",
     null,
     "זה הערך אחרי ההזזה. מה היה לפניה?",
     "ההזזה מוסיפה 2 גם ל-x וגם ל-y."
    ]
   }
  }
 ],
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int getX() { return x; }\n    public int getY() { return y; }\n    public void setX(int x) { this.x = x; }\n    public void move(int d) { x += d; y += d; }\n}\n\n// main\nPoint a = new Point(2, 2);\nPoint b = a;\na = new Point(7, 7);\nb.setX(5);\nSystem.out.println(a.getX() + \" \" + b.getX());",
    "cs": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int GetX() { return x; }\n    public int GetY() { return y; }\n    public void SetX(int x) { this.x = x; }\n    public void Move(int d) { x += d; y += d; }\n}\n\n// main\nPoint a = new Point(2, 2);\nPoint b = a;\na = new Point(7, 7);\nb.SetX(5);\nConsole.WriteLine(a.GetX() + \" \" + b.GetX());"
   },
   "opts": {
    "java": [
     "7 5",
     "7 2",
     "5 5",
     "7 7"
    ],
    "cs": [
     "7 5",
     "7 2",
     "5 5",
     "7 7"
    ]
   },
   "ans": 0,
   "why": {
    "java": "a עבר לעצם חדש, ו-b נשאר על העצם הראשון. השינוי נגע רק בראשון.",
    "cs": "a עבר לעצם חדש, ו-b נשאר על העצם הראשון. השינוי נגע רק בראשון."
   },
   "say": {
    "java": "יש כאן מחלקה של נקודה. ב-`main` יוצרים עצמים, שמים אותם במשתנים ומשנים ערך.\nצריך למצוא מה תדפיס השורה האחרונה: הערך של `x` דרך `a`, ואחריו הערך של `x` דרך `b`.\nציירו כל עצם שנוצר כקופסה עם `x` ו-`y`. ציירו חץ מכל משתנה לקופסה שלו, ועדכנו את הציור אחרי כל שורה.",
    "cs": "יש כאן מחלקה של נקודה. ב-`main` יוצרים עצמים, שמים אותם במשתנים ומשנים ערך.\nצריך למצוא מה תדפיס השורה האחרונה: הערך של `x` דרך `a`, ואחריו הערך של `x` דרך `b`.\nציירו כל עצם שנוצר כקופסה עם `x` ו-`y`. ציירו חץ מכל משתנה לקופסה שלו, ועדכנו את הציור אחרי כל שורה."
   },
   "h": {
    "java": [
     null,
     "`setX` שינתה את העצם של b.",
     "בשורה השלישית a מפנה לעצם אחר.",
     "האם גם b עבר לעצם החדש?"
    ],
    "cs": [
     null,
     "`setX` שינתה את העצם של b.",
     "בשורה השלישית a מפנה לעצם אחר.",
     "האם גם b עבר לעצם החדש?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int getX() { return x; }\n    public int getY() { return y; }\n    public void setX(int x) { this.x = x; }\n    public void move(int d) { x += d; y += d; }\n}\npublic static void change(Point p)\n{\n    p.setX(50);\n    p = new Point(0, 0);\n}\n\n// main\nPoint a = new Point(1, 1);\nchange(a);\nSystem.out.println(a.getX());",
    "cs": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int GetX() { return x; }\n    public int GetY() { return y; }\n    public void SetX(int x) { this.x = x; }\n    public void Move(int d) { x += d; y += d; }\n}\npublic static void Change(Point p)\n{\n    p.SetX(50);\n    p = new Point(0, 0);\n}\n\n// main\nPoint a = new Point(1, 1);\nChange(a);\nConsole.WriteLine(a.GetX());"
   },
   "opts": {
    "java": [
     "0",
     "1",
     "50",
     "51"
    ],
    "cs": [
     "0",
     "1",
     "50",
     "51"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הפעולה קיבלה עותק של ההפניה. היא שינתה את העצם עצמו, אבל ההפניה החדשה נשמרה רק ב-p המקומי.",
    "cs": "הפעולה קיבלה עותק של ההפניה. היא שינתה את העצם עצמו, אבל ההפניה החדשה נשמרה רק ב-p המקומי."
   },
   "say": {
    "java": "יש כאן נקודה שנוצרת ב-`main` ונשלחת לפעולה `change`.\nצריך למצוא מה יודפס אחרי שהפעולה `change` מסתיימת.\nציירו את העצם כקופסה, וחץ מ-`a` אליו. אחר כך ציירו את `p` ועקבו אחרי שתי השורות שבתוך `change`, אחת אחת.",
    "cs": "יש כאן נקודה שנוצרת ב-`main` ונשלחת לפעולה `change`.\nצריך למצוא מה יודפס אחרי שהפעולה `change` מסתיימת.\nציירו את העצם כקופסה, וחץ מ-`a` אליו. אחר כך ציירו את `p` ועקבו אחרי שתי השורות שבתוך `change`, אחת אחת."
   },
   "h": {
    "java": [
     "p קיבל הפניה חדשה. האם גם a?",
     "p ו-a מפנים בהתחלה לאותו עצם.",
     null,
     "הפעולה הקובעת מחליפה את הערך, ולא מוסיפה."
    ],
    "cs": [
     "p קיבל הפניה חדשה. האם גם a?",
     "p ו-a מפנים בהתחלה לאותו עצם.",
     null,
     "הפעולה הקובעת מחליפה את הערך, ולא מוסיפה."
    ]
   }
  },
  {
   "q": {
    "java": "מה חסר כדי שהתכונה תקבל את הערך של הפרמטר?",
    "cs": "מה חסר כדי שהתכונה תקבל את הערך של הפרמטר?"
   },
   "code": {
    "java": "public class Box\n{\n    private int size;\n    public Box(int size) { ? = size; }\n}",
    "cs": "public class Box\n{\n    private int size;\n    public Box(int size) { ? = size; }\n}"
   },
   "opts": {
    "java": [
     "size",
     "this.size",
     "int size",
     "Box.size"
    ],
    "cs": [
     "size",
     "this.size",
     "int size",
     "Box.size"
    ]
   },
   "ans": 1,
   "why": {
    "java": "`this.size` היא התכונה של העצם, ו-`size` לבד הוא הפרמטר.",
    "cs": "`this.size` היא התכונה של העצם, ו-`size` לבד הוא הפרמטר."
   },
   "say": {
    "java": "יש כאן מחלקה `Box` עם תכונה אחת ובנאי. הבנאי הוא הקוד שרץ כשיוצרים עצם חדש.\nצריך לבחור מה לכתוב במקום `?`, כדי שהערך שנשלח לבנאי יישמר בתכונה של העצם.\nסמנו בקוד איפה מוגדרת התכונה ואיפה מוגדר הפרמטר. אחר כך בדקו למה מתייחסת כל אחת מהתשובות.",
    "cs": "יש כאן מחלקה `Box` עם תכונה אחת ובנאי. הבנאי הוא הקוד שרץ כשיוצרים עצם חדש.\nצריך לבחור מה לכתוב במקום `?`, כדי שהערך שנשלח לבנאי יישמר בתכונה של העצם.\nסמנו בקוד איפה מוגדרת התכונה ואיפה מוגדר הפרמטר. אחר כך בדקו למה מתייחסת כל אחת מהתשובות."
   },
   "h": {
    "java": [
     "השם הזה כבר תפוס. מי הקרוב ביותר, הפרמטר או התכונה?",
     null,
     "כך מגדירים משתנה חדש.",
     "כך פונים למשהו ששייך למחלקה, ולא לעצם אחד."
    ],
    "cs": [
     "השם הזה כבר תפוס. מי הקרוב ביותר, הפרמטר או התכונה?",
     null,
     "כך מגדירים משתנה חדש.",
     "כך פונים למשהו ששייך למחלקה, ולא לעצם אחד."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Acc\n{\n    private int sum;\n    public Acc(int s) { sum = s; }\n    public boolean take(int x)\n    {\n        if (x > sum)\n            return false;\n        sum -= x;\n        return true;\n    }\n    public int getSum() { return sum; }\n}\n\n// main\nAcc a = new Acc(100);\na.take(70);\na.take(50);\na.take(30);\nSystem.out.println(a.getSum());",
    "cs": "public class Acc\n{\n    private int sum;\n    public Acc(int s) { sum = s; }\n    public bool Take(int x)\n    {\n        if (x > sum)\n            return false;\n        sum -= x;\n        return true;\n    }\n    public int GetSum() { return sum; }\n}\n\n// main\nAcc a = new Acc(100);\na.Take(70);\na.Take(50);\na.Take(30);\nConsole.WriteLine(a.GetSum());"
   },
   "opts": {
    "java": [
     "-50",
     "0",
     "30",
     "100"
    ],
    "cs": [
     "-50",
     "0",
     "30",
     "100"
    ]
   },
   "ans": 1,
   "why": {
    "java": "70 יצא ונשאר 30. 50 גדול מ-30 ולכן נדחה. אחר כך 30 יצא ונשאר 0.",
    "cs": "70 יצא ונשאר 30. 50 גדול מ-30 ולכן נדחה. אחר כך 30 יצא ונשאר 0."
   },
   "say": {
    "java": "יש כאן עצם ששומר מספר בשם `sum`. הפעולה `take` מקבלת מספר, ולפי תנאי מחליטה מה לעשות עם `sum`.\nצריך למצוא מה הערך של `sum` שיודפס בסוף.\nרשמו את הערך ההתחלתי של `sum`. עברו על הקריאות ל-`take` לפי הסדר, ובכל אחת בדקו קודם את התנאי.\nהסימן `-=` מחסיר מהמשתנה. למשל, `n -= 4` מקטין את `n` ב-4.",
    "cs": "יש כאן עצם ששומר מספר בשם `sum`. הפעולה `take` מקבלת מספר, ולפי תנאי מחליטה מה לעשות עם `sum`.\nצריך למצוא מה הערך של `sum` שיודפס בסוף.\nרשמו את הערך ההתחלתי של `sum`. עברו על הקריאות ל-`take` לפי הסדר, ובכל אחת בדקו קודם את התנאי.\nהסימן `-=` מחסיר מהמשתנה. למשל, `n -= 4` מקטין את `n` ב-4."
   },
   "h": {
    "java": [
     "הפעולה בודקת לפני שהיא מפחיתה.",
     null,
     "ומה קרה בקריאה השלישית?",
     "הפעולה משנה את התכונה גם אם לא משתמשים בערך שחזר."
    ],
    "cs": [
     "הפעולה בודקת לפני שהיא מפחיתה.",
     null,
     "ומה קרה בקריאה השלישית?",
     "הפעולה משנה את התכונה גם אם לא משתמשים בערך שחזר."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int getX() { return x; }\n    public int getY() { return y; }\n    public void setX(int x) { this.x = x; }\n    public void move(int d) { x += d; y += d; }\n}\n\n// main\nPoint a = new Point(3, 3);\nPoint b = new Point(3, 3);\nPoint c = a;\nSystem.out.println((a == b ? \"yes\" : \"no\") + \" \" + (a == c ? \"yes\" : \"no\"));",
    "cs": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int GetX() { return x; }\n    public int GetY() { return y; }\n    public void SetX(int x) { this.x = x; }\n    public void Move(int d) { x += d; y += d; }\n}\n\n// main\nPoint a = new Point(3, 3);\nPoint b = new Point(3, 3);\nPoint c = a;\nConsole.WriteLine((a == b ? \"yes\" : \"no\") + \" \" + (a == c ? \"yes\" : \"no\"));"
   },
   "opts": {
    "java": [
     "yes no",
     "no no",
     "yes yes",
     "no yes"
    ],
    "cs": [
     "yes no",
     "no no",
     "yes yes",
     "no yes"
    ]
   },
   "ans": 3,
   "why": {
    "java": "`==` בין עצמים בודק אם זו אותה הפניה. a ו-b הם שני עצמים שונים, גם אם התוכן זהה.",
    "cs": "`==` בין עצמים בודק אם זו אותה הפניה. a ו-b הם שני עצמים שונים, גם אם התוכן זהה."
   },
   "say": {
    "java": "יש כאן משתנים מסוג `Point`, ובסוף משווים ביניהם בעזרת `==`.\nצריך למצוא אילו שתי מילים יודפסו: אחת להשוואה של `a` עם `b`, ואחת להשוואה של `a` עם `c`.\nציירו קופסה לכל עצם שנוצר, וחץ מכל משתנה לעצם שלו.\nהכתיבה `n > 0 ? \"big\" : \"small\"` בוחרת את `\"big\"` אם התנאי נכון, ואת `\"small\"` אם לא.",
    "cs": "יש כאן משתנים מסוג `Point`, ובסוף משווים ביניהם בעזרת `==`.\nצריך למצוא אילו שתי מילים יודפסו: אחת להשוואה של `a` עם `b`, ואחת להשוואה של `a` עם `c`.\nציירו קופסה לכל עצם שנוצר, וחץ מכל משתנה לעצם שלו.\nהכתיבה `n > 0 ? \"big\" : \"small\"` בוחרת את `\"big\"` אם התנאי נכון, ואת `\"small\"` אם לא."
   },
   "h": {
    "java": [
     "בדקו שוב מי מפנה לאותו עצם.",
     "c קיבל את ההפניה של a.",
     "האם a ו-b נוצרו באותו `new`?",
     null
    ],
    "cs": [
     "בדקו שוב מי מפנה לאותו עצם.",
     "c קיבל את ההפניה של a.",
     "האם a ו-b נוצרו באותו `new`?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה קורה בשורה השנייה?",
    "cs": "מה קורה בשורה השנייה?"
   },
   "code": {
    "java": "Point p = null;\nint x = p.getX();",
    "cs": "Point p = null;\nint x = p.getX();"
   },
   "opts": {
    "java": [
     "x מקבל 0",
     "x מקבל null",
     "שגיאה בזמן הריצה",
     "נוצר עצם חדש"
    ],
    "cs": [
     "x מקבל 0",
     "x מקבל null",
     "שגיאה בזמן הריצה",
     "נוצר עצם חדש"
    ]
   },
   "ans": 2,
   "why": {
    "java": "p לא מפנה לשום עצם, ולכן אין ממי לבקש את הערך.",
    "cs": "p לא מפנה לשום עצם, ולכן אין ממי לבקש את הערך."
   },
   "say": {
    "java": "יש כאן שתי שורות. בראשונה שמים `null` במשתנה `p`. בשנייה קוראים לפעולה `getX` דרך `p`.\nצריך לקבוע מה יקרה כשהמחשב יגיע לשורה השנייה.\nבדקו מה יש ב-`p` אחרי השורה הראשונה. אחר כך בדקו מה השורה השנייה מבקשת ממנו.",
    "cs": "יש כאן שתי שורות. בראשונה שמים `null` במשתנה `p`. בשנייה קוראים לפעולה `getX` דרך `p`.\nצריך לקבוע מה יקרה כשהמחשב יגיע לשורה השנייה.\nבדקו מה יש ב-`p` אחרי השורה הראשונה. אחר כך בדקו מה השורה השנייה מבקשת ממנו."
   },
   "h": {
    "java": [
     "ברירת המחדל 0 שייכת לתכונות של עצם שקיים.",
     "x הוא מסוג `int`.",
     null,
     "עצם נוצר רק עם `new`."
    ],
    "cs": [
     "ברירת המחדל 0 שייכת לתכונות של עצם שקיים.",
     "x הוא מסוג `int`.",
     null,
     "עצם נוצר רק עם `new`."
    ]
   }
  },
  {
   "q": {
    "java": "במחלקה יש רק הבנאי הזה. איזו שורה לא תעבור הידור?",
    "cs": "במחלקה יש רק הבנאי הזה. איזו שורה לא תעבור הידור?"
   },
   "code": {
    "java": "public Car(String name, int year) { ... }",
    "cs": "public Car(string name, int year) { ... }"
   },
   "opts": {
    "java": [
     "new Car(\"Kia\", 2020)",
     "new Car(\"Kia\", 2000 + 20)",
     "new Car()",
     "new Car(\"\", 0)"
    ],
    "cs": [
     "new Car(\"Kia\", 2020)",
     "new Car(\"Kia\", 2000 + 20)",
     "new Car()",
     "new Car(\"\", 0)"
    ]
   },
   "ans": 2,
   "why": {
    "java": "ברגע שכותבים בנאי, הבנאי הריק שהמחשב נותן כבר לא קיים.",
    "cs": "ברגע שכותבים בנאי, הבנאי הריק שהמחשב נותן כבר לא קיים."
   },
   "say": {
    "java": "יש כאן שורת הכותרת של בנאי של המחלקה `Car`. שלוש הנקודות מסמנות שתוכן הבנאי לא מוצג.\nצריך למצוא איזו שורה המחשב לא יסכים לקבל, עוד לפני שהתוכנית רצה.\nרשמו אילו ערכים הבנאי מצפה לקבל, ומה הסוג של כל אחד. השוו לזה כל אחת מהתשובות.",
    "cs": "יש כאן שורת הכותרת של בנאי של המחלקה `Car`. שלוש הנקודות מסמנות שתוכן הבנאי לא מוצג.\nצריך למצוא איזו שורה המחשב לא יסכים לקבל, עוד לפני שהתוכנית רצה.\nרשמו אילו ערכים הבנאי מצפה לקבל, ומה הסוג של כל אחד. השוו לזה כל אחת מהתשובות."
   },
   "h": {
    "java": [
     "מחרוזת ומספר, בסדר הנכון.",
     "הביטוי מחושב ל-`int`.",
     null,
     "מחרוזת ריקה היא מחרוזת."
    ],
    "cs": [
     "מחרוזת ומספר, בסדר הנכון.",
     "הביטוי מחושב ל-`int`.",
     null,
     "מחרוזת ריקה היא מחרוזת."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class T\n{\n    private int h, m;\n    public T(int h, int m) { this.h = h; this.m = m; }\n    public void add(int x)\n    {\n        m += x;\n        h = (h + m / 60) % 24;\n        m = m % 60;\n    }\n    public String toString() { return h + \"-\" + m; }\n}\n\n// main\nT t = new T(23, 50);\nt.add(75);\nSystem.out.println(t);",
    "cs": "public class T\n{\n    private int h, m;\n    public T(int h, int m) { this.h = h; this.m = m; }\n    public void Add(int x)\n    {\n        m += x;\n        h = (h + m / 60) % 24;\n        m = m % 60;\n    }\n    public override string ToString() { return h + \"-\" + m; }\n}\n\n// main\nT t = new T(23, 50);\nt.Add(75);\nConsole.WriteLine(t);"
   },
   "opts": {
    "java": [
     "25-5",
     "0-125",
     "1-5",
     "23-5"
    ],
    "cs": [
     "25-5",
     "0-125",
     "1-5",
     "23-5"
    ]
   },
   "ans": 2,
   "why": {
    "java": "50 ועוד 75 הם 125 דקות: שעתיים ו-5 דקות. 23 ועוד 2 הם 25, ושארית החלוקה ב-24 היא 1.",
    "cs": "50 ועוד 75 הם 125 דקות: שעתיים ו-5 דקות. 23 ועוד 2 הם 25, ושארית החלוקה ב-24 היא 1."
   },
   "say": {
    "java": "יש כאן עצם ששומר שעה `h` ודקות `m`. הפעולה `add` מוסיפה לו דקות, והפעולה `toString` קובעת איך הוא יודפס.\nצריך למצוא מה יודפס אחרי הקריאה ל-`add`.\nרשמו את הערכים ההתחלתיים של `h` ושל `m`. בצעו את השורות של `add` לפי הסדר, ועדכנו את הערכים אחרי כל שורה.\nבין מספרים שלמים, `/` נותן כמה פעמים שלמות מספר נכנס באחר, ו-`%` נותן את השארית. למשל, `17 / 5` הוא 3 ו-`17 % 5` הוא 2.",
    "cs": "יש כאן עצם ששומר שעה `h` ודקות `m`. הפעולה `add` מוסיפה לו דקות, והפעולה `toString` קובעת איך הוא יודפס.\nצריך למצוא מה יודפס אחרי הקריאה ל-`add`.\nרשמו את הערכים ההתחלתיים של `h` ושל `m`. בצעו את השורות של `add` לפי הסדר, ועדכנו את הערכים אחרי כל שורה.\nבין מספרים שלמים, `/` נותן כמה פעמים שלמות מספר נכנס באחר, ו-`%` נותן את השארית. למשל, `17 / 5` הוא 3 ו-`17 % 5` הוא 2."
   },
   "h": {
    "java": [
     "מה עושה `% 24`?",
     "הדקות מתחלקות לשעות ולשארית.",
     null,
     "השעות השתנו: כמה זה 125 חלקי 60?"
    ],
    "cs": [
     "מה עושה `% 24`?",
     "הדקות מתחלקות לשעות ולשארית.",
     null,
     "השעות השתנו: כמה זה 125 חלקי 60?"
    ]
   }
  }
 ],
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class P2\n{\n    private int v;\n    private P2 other;\n    public P2(int v) { this.v = v; other = null; }\n    public void link(P2 p) { other = p; }\n    public int sum()\n    {\n        if (other == null)\n            return v;\n        return v + other.sum();\n    }\n}\n\n// main\nP2 a = new P2(1), b = new P2(2), c = new P2(4);\na.link(b);\nb.link(c);\nSystem.out.println(a.sum() + \" \" + b.sum());",
    "cs": "public class P2\n{\n    private int v;\n    private P2 other;\n    public P2(int v) { this.v = v; other = null; }\n    public void Link(P2 p) { other = p; }\n    public int Sum()\n    {\n        if (other == null)\n            return v;\n        return v + other.Sum();\n    }\n}\n\n// main\nP2 a = new P2(1), b = new P2(2), c = new P2(4);\na.Link(b);\nb.Link(c);\nConsole.WriteLine(a.Sum() + \" \" + b.Sum());"
   },
   "opts": {
    "java": [
     "3 6",
     "7 6",
     "1 2",
     "7 2"
    ],
    "cs": [
     "3 6",
     "7 6",
     "1 2",
     "7 2"
    ]
   },
   "ans": 1,
   "why": {
    "java": "a מוסיף את הסכום של b, ו-b מוסיף את הסכום של c. לכן 1+2+4 ו-2+4.",
    "cs": "a מוסיף את הסכום של b, ו-b מוסיף את הסכום של c. לכן 1+2+4 ו-2+4."
   },
   "say": {
    "java": "בקוד יש מחלקה שבה לכל עצם יש מספר `v`, ואפשר לקשר אותו לעצם אחר בשם `other`. הערך `null` אומר שאין עצם מקושר.\nצריך למצוא אילו שני מספרים יודפסו, לפי `a.sum()` ו־`b.sum()`.\nהתחילו ברישום `v` ו־`other` של כל אחד מהעצמים `a`, `b`, `c` אחרי הפעולות `link`.\nאחר כך עקבו אחרי `a.sum()` שורה אחר שורה.",
    "cs": "בקוד יש מחלקה שבה לכל עצם יש מספר `v`, ואפשר לקשר אותו לעצם אחר בשם `other`. הערך `null` אומר שאין עצם מקושר.\nצריך למצוא אילו שני מספרים יודפסו, לפי `a.Sum()` ו־`b.Sum()`.\nהתחילו ברישום `v` ו־`other` של כל אחד מהעצמים `a`, `b`, `c` אחרי הפעולות `link`.\nאחר כך עקבו אחרי `a.Sum()` שורה אחר שורה."
   },
   "h": {
    "java": [
     "b ממשיך הלאה אל c.",
     null,
     "התנאי `other == null` נכון רק עבור c.",
     "גם ל-b יש עצם מקושר."
    ],
    "cs": [
     "b ממשיך הלאה אל c.",
     null,
     "התנאי `other == null` נכון רק עבור c.",
     "גם ל-b יש עצם מקושר."
    ]
   }
  },
  {
   "q": {
    "java": "בנאי מעתיק למחלקה עם מערך. מה יודפס?",
    "cs": "בנאי מעתיק למחלקה עם מערך. מה יודפס?"
   },
   "code": {
    "java": "public class G\n{\n    private int[] a;\n    public G(int n) { a = new int[n]; }\n    public G(G o) { a = o.a; }\n    public void set(int i, int x) { a[i] = x; }\n    public int get(int i) { return a[i]; }\n}\n\n// main\nG p = new G(3);\nG q = new G(p);\nq.set(0, 9);\nSystem.out.println(p.get(0));",
    "cs": "public class G\n{\n    private int[] a;\n    public G(int n) { a = new int[n]; }\n    public G(G o) { a = o.a; }\n    public void Set(int i, int x) { a[i] = x; }\n    public int Get(int i) { return a[i]; }\n}\n\n// main\nG p = new G(3);\nG q = new G(p);\nq.Set(0, 9);\nConsole.WriteLine(p.Get(0));"
   },
   "opts": {
    "java": [
     "שגיאה בזמן הריצה",
     "9",
     "3",
     "0"
    ],
    "cs": [
     "שגיאה בזמן הריצה",
     "9",
     "3",
     "0"
    ]
   },
   "ans": 1,
   "why": {
    "java": "נוצר עצם חדש, אבל הועתקה רק ההפניה למערך. שני העצמים חולקים מערך אחד. צריך ליצור מערך חדש ולהעתיק איבר איבר.",
    "cs": "נוצר עצם חדש, אבל הועתקה רק ההפניה למערך. שני העצמים חולקים מערך אחד. צריך ליצור מערך חדש ולהעתיק איבר איבר."
   },
   "say": {
    "java": "בקוד יש מחלקה שמחזיקה מערך של מספרים. יש לה שני בנאים, ופעולות לכתיבה ולקריאה של תא במערך.\nצריך למצוא מה קורה כשמריצים את `main`, ומה מודפס בשורה האחרונה.\nכתיבה כמו `new int[5]` יוצרת מערך של 5 מספרים, וכולם בהתחלה 0.\nהתחילו בשורה הראשונה של `main`. רשמו מה נשמר בתכונה `a` של `p`, ואז עברו לשורה הבאה ובדקו איזה בנאי פועל.",
    "cs": "בקוד יש מחלקה שמחזיקה מערך של מספרים. יש לה שני בנאים, ופעולות לכתיבה ולקריאה של תא במערך.\nצריך למצוא מה קורה כשמריצים את `main`, ומה מודפס בשורה האחרונה.\nכתיבה כמו `new int[5]` יוצרת מערך של 5 מספרים, וכולם בהתחלה 0.\nהתחילו בשורה הראשונה של `main`. רשמו מה נשמר בתכונה `a` של `p`, ואז עברו לשורה הבאה ובדקו איזה בנאי פועל."
   },
   "h": {
    "java": [
     "המקום 0 קיים במערך.",
     null,
     "3 הוא גודל המערך.",
     "כמה מערכים נוצרו עם `new`?"
    ],
    "cs": [
     "המקום 0 קיים במערך.",
     null,
     "3 הוא גודל המערך.",
     "כמה מערכים נוצרו עם `new`?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int getX() { return x; }\n    public int getY() { return y; }\n    public void setX(int x) { this.x = x; }\n    public void move(int d) { x += d; y += d; }\n}\npublic static Point big(Point a, Point b)\n{\n    if (a.getX() > b.getX())\n        return a;\n    return b;\n}\n\n// main\nPoint a = new Point(4, 0), b = new Point(6, 0);\nPoint c = big(a, b);\nc.setX(1);\nc = big(a, b);\nSystem.out.println(c.getX());",
    "cs": "public class Point\n{\n    private int x;\n    private int y;\n    public Point(int x, int y)\n    {\n        this.x = x;\n        this.y = y;\n    }\n    public int GetX() { return x; }\n    public int GetY() { return y; }\n    public void SetX(int x) { this.x = x; }\n    public void Move(int d) { x += d; y += d; }\n}\npublic static Point Big(Point a, Point b)\n{\n    if (a.GetX() > b.GetX())\n        return a;\n    return b;\n}\n\n// main\nPoint a = new Point(4, 0), b = new Point(6, 0);\nPoint c = Big(a, b);\nc.SetX(1);\nc = Big(a, b);\nConsole.WriteLine(c.GetX());"
   },
   "opts": {
    "java": [
     "0",
     "1",
     "4",
     "6"
    ],
    "cs": [
     "0",
     "1",
     "4",
     "6"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הפעולה מחזירה הפניה ל-b, והשינוי נעשה ב-b עצמו. עכשיו a הוא הגדול.",
    "cs": "הפעולה מחזירה הפניה ל-b, והשינוי נעשה ב-b עצמו. עכשיו a הוא הגדול."
   },
   "say": {
    "java": "בקוד יש מחלקה של נקודה עם `x` ו־`y`. הפעולה `big` מקבלת שתי נקודות, משווה את ערכי ה־`x` שלהן ומחזירה תוצאה מסוג `Point`.\nצריך למצוא איזה מספר יודפס בסוף, כלומר מה הערך של `c.getX()`.\nהתחילו ברישום `x` ו־`y` של `a` ושל `b`.\nאחר כך בצעו את הקריאה הראשונה ל־`big`, ובדקו מה נשמר ב־`c`.",
    "cs": "בקוד יש מחלקה של נקודה עם `x` ו־`y`. הפעולה `big` מקבלת שתי נקודות, משווה את ערכי ה־`x` שלהן ומחזירה תוצאה מסוג `Point`.\nצריך למצוא איזה מספר יודפס בסוף, כלומר מה הערך של `c.GetX()`.\nהתחילו ברישום `x` ו־`y` של `a` ושל `b`.\nאחר כך בצעו את הקריאה הראשונה ל־`big`, ובדקו מה נשמר ב־`c`."
   },
   "h": {
    "java": [
     "מודפס x, ולא y.",
     "אחרי השינוי מחפשים שוב את הגדול.",
     null,
     "c מפנה לעצם של b, ולכן גם b השתנה."
    ],
    "cs": [
     "מודפס x, ולא y.",
     "אחרי השינוי מחפשים שוב את הגדול.",
     null,
     "c מפנה לעצם של b, ולכן גם b השתנה."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Counter\n{\n    private int n;\n    public Counter() { n = 0; }\n    public Counter(int start) { n = start; }\n    public void add() { n++; }\n    public int getN() { return n; }\n}\npublic static void swap(Counter a, Counter b)\n{\n    Counter t = a;\n    a = b;\n    b = t;\n    a.add();\n}\n\n// main\nCounter x = new Counter(1), y = new Counter(5);\nswap(x, y);\nSystem.out.println(x.getN() + \" \" + y.getN());",
    "cs": "public class Counter\n{\n    private int n;\n    public Counter() { n = 0; }\n    public Counter(int start) { n = start; }\n    public void Add() { n++; }\n    public int GetN() { return n; }\n}\npublic static void Swap(Counter a, Counter b)\n{\n    Counter t = a;\n    a = b;\n    b = t;\n    a.Add();\n}\n\n// main\nCounter x = new Counter(1), y = new Counter(5);\nSwap(x, y);\nConsole.WriteLine(x.GetN() + \" \" + y.GetN());"
   },
   "opts": {
    "java": [
     "5 1",
     "1 6",
     "2 5",
     "6 1"
    ],
    "cs": [
     "5 1",
     "1 6",
     "2 5",
     "6 1"
    ]
   },
   "ans": 1,
   "why": {
    "java": "ההחלפה נעשתה רק במשתנים המקומיים. אבל a המקומי מפנה עכשיו לעצם של y, ולכן `add` הגדילה אותו.",
    "cs": "ההחלפה נעשתה רק במשתנים המקומיים. אבל a המקומי מפנה עכשיו לעצם של y, ולכן `add` הגדילה אותו."
   },
   "say": {
    "java": "בקוד יש מחלקה של מונה, שמחזיק מספר `n`. יש גם פעולה בשם `swap` שמקבלת שני מונים.\nצריך למצוא אילו שני מספרים יודפסו עבור `x` ו־`y` אחרי הקריאה ל־`swap`.\nהסימן `++` מוסיף 1. למשל, אם `k` שווה 7, אז אחרי `k++` הוא שווה 8.\nציירו את `x`, `y`, `a`, `b`, `t`, ועקבו לאן כל אחד מפנה בכל שורה.",
    "cs": "בקוד יש מחלקה של מונה, שמחזיק מספר `n`. יש גם פעולה בשם `swap` שמקבלת שני מונים.\nצריך למצוא אילו שני מספרים יודפסו עבור `x` ו־`y` אחרי הקריאה ל־`swap`.\nהסימן `++` מוסיף 1. למשל, אם `k` שווה 7, אז אחרי `k++` הוא שווה 8.\nציירו את `x`, `y`, `a`, `b`, `t`, ועקבו לאן כל אחד מפנה בכל שורה."
   },
   "h": {
    "java": [
     "האם x ו-y עצמם השתנו, או רק העותקים שלהם?",
     null,
     "לאיזה עצם מפנה a המקומי אחרי ההחלפה?",
     "x ו-y נשארו על העצמים שלהם."
    ],
    "cs": [
     "האם x ו-y עצמם השתנו, או רק העותקים שלהם?",
     null,
     "לאיזה עצם מפנה a המקומי אחרי ההחלפה?",
     "x ו-y נשארו על העצמים שלהם."
    ]
   }
  },
  {
   "q": {
    "java": "הפעולה במחלקה `Point` בודקת אם שתי נקודות שוות בתוכן. מה חסר?",
    "cs": "הפעולה במחלקה `Point` בודקת אם שתי נקודות שוות בתוכן. מה חסר?"
   },
   "code": {
    "java": "public boolean same(Point p)\n{\n    return ?;\n}",
    "cs": "public bool Same(Point p)\n{\n    return ?;\n}"
   },
   "opts": {
    "java": [
     "x == y",
     "this == p",
     "x == p.x && y == p.y",
     "p.x == p.y"
    ],
    "cs": [
     "x == y",
     "this == p",
     "x == p.x && y == p.y",
     "p.x == p.y"
    ]
   },
   "ans": 2,
   "why": {
    "java": "משווים כל תכונה של העצם הנוכחי לתכונה של p. בתוך המחלקה מותר לגשת לתכונות פרטיות של עצם אחר מאותה מחלקה.",
    "cs": "משווים כל תכונה של העצם הנוכחי לתכונה של p. בתוך המחלקה מותר לגשת לתכונות פרטיות של עצם אחר מאותה מחלקה."
   },
   "say": {
    "java": "הפעולה `same` נמצאת בתוך המחלקה `Point`. היא משווה בין הנקודה שהפעילה אותה לבין הנקודה `p`.\nצריך לבחור מה לכתוב במקום `?`, כדי שהפעולה תחזיר `true` בדיוק כשהתוכן של שתי הנקודות שווה.\nהכתיבה `p.x` היא הערך `x` של הנקודה `p`. הסימן `&&` פירושו \"וגם\", למשל `a > 0 && b > 5`.\nהמציאו זוגות של נקודות, חלקם שווים וחלקם שונים, ובדקו כל תשובה על כל זוג.",
    "cs": "הפעולה `same` נמצאת בתוך המחלקה `Point`. היא משווה בין הנקודה שהפעילה אותה לבין הנקודה `p`.\nצריך לבחור מה לכתוב במקום `?`, כדי שהפעולה תחזיר `true` בדיוק כשהתוכן של שתי הנקודות שווה.\nהכתיבה `p.x` היא הערך `x` של הנקודה `p`. הסימן `&&` פירושו \"וגם\", למשל `a > 0 && b > 5`.\nהמציאו זוגות של נקודות, חלקם שווים וחלקם שונים, ובדקו כל תשובה על כל זוג."
   },
   "h": {
    "java": [
     "איפה כאן הנקודה השנייה?",
     "זה בודק אם זה אותו עצם בדיוק.",
     null,
     "כאן לא משתמשים בעצם הנוכחי."
    ],
    "cs": [
     "איפה כאן הנקודה השנייה?",
     "זה בודק אם זה אותו עצם בדיוק.",
     null,
     "כאן לא משתמשים בעצם הנוכחי."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class R\n{\n    private int w, h;\n    public R(int w, int h) { this.w = w; this.h = h; }\n    public R(int s) { w = s; h = s; }\n    public R(R r) { w = r.h; h = r.w; }\n    public int f() { return w * 10 + h; }\n}\n\n// main\nR a = new R(2, 7);\nR b = new R(a);\nR c = new R(3);\nSystem.out.println(a.f() + \" \" + b.f() + \" \" + c.f());",
    "cs": "public class R\n{\n    private int w, h;\n    public R(int w, int h) { this.w = w; this.h = h; }\n    public R(int s) { w = s; h = s; }\n    public R(R r) { w = r.h; h = r.w; }\n    public int F() { return w * 10 + h; }\n}\n\n// main\nR a = new R(2, 7);\nR b = new R(a);\nR c = new R(3);\nConsole.WriteLine(a.F() + \" \" + b.F() + \" \" + c.F());"
   },
   "opts": {
    "java": [
     "27 72 33",
     "27 27 33",
     "27 72 3",
     "72 72 33"
    ],
    "cs": [
     "27 72 33",
     "27 27 33",
     "27 72 3",
     "72 72 33"
    ]
   },
   "ans": 0,
   "why": {
    "java": "הבנאי השלישי מחליף בין הרוחב לגובה, והבנאי השני נותן לשניהם אותו ערך.",
    "cs": "הבנאי השלישי מחליף בין הרוחב לגובה, והבנאי השני נותן לשניהם אותו ערך."
   },
   "say": {
    "java": "בקוד יש מחלקה עם שני מספרים, `w` ו־`h`. יש לה שלושה בנאים שונים ופעולה `f` שמחשבת מספר מתוכם.\nצריך למצוא אילו שלושה מספרים יודפסו, עבור `a`, `b` ו־`c`.\nלכל שורה של `new` מצאו איזה בנאי פועל, לפי מה ששולחים לו בסוגריים.\nאחר כך רשמו בטבלה את `w` ואת `h` של כל עצם, והתחילו מ־`a`.",
    "cs": "בקוד יש מחלקה עם שני מספרים, `w` ו־`h`. יש לה שלושה בנאים שונים ופעולה `f` שמחשבת מספר מתוכם.\nצריך למצוא אילו שלושה מספרים יודפסו, עבור `a`, `b` ו־`c`.\nלכל שורה של `new` מצאו איזה בנאי פועל, לפי מה ששולחים לו בסוגריים.\nאחר כך רשמו בטבלה את `w` ואת `h` של כל עצם, והתחילו מ־`a`."
   },
   "h": {
    "java": [
     null,
     "קראו טוב מה מקבל w בבנאי השלישי.",
     "הבנאי עם פרמטר אחד קובע את שתי התכונות.",
     "יצירת b לא משנה את a."
    ],
    "cs": [
     null,
     "קראו טוב מה מקבל w בבנאי השלישי.",
     "הבנאי עם פרמטר אחד קובע את שתי התכונות.",
     "יצירת b לא משנה את a."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class S\n{\n    private int n;\n    public S(int n) { this.n = n; }\n    public S add(int x)\n    {\n        n += x;\n        return this;\n    }\n    public int getN() { return n; }\n}\n\n// main\nS s = new S(1);\nS t = s.add(2).add(3);\nt.add(4);\nSystem.out.println(s.getN());",
    "cs": "public class S\n{\n    private int n;\n    public S(int n) { this.n = n; }\n    public S Add(int x)\n    {\n        n += x;\n        return this;\n    }\n    public int GetN() { return n; }\n}\n\n// main\nS s = new S(1);\nS t = s.Add(2).Add(3);\nt.Add(4);\nConsole.WriteLine(s.GetN());"
   },
   "opts": {
    "java": [
     "1",
     "3",
     "6",
     "10"
    ],
    "cs": [
     "1",
     "3",
     "6",
     "10"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הפעולה מחזירה את העצם עצמו, ולכן t ו-s הם אותו עצם: 1+2+3+4.",
    "cs": "הפעולה מחזירה את העצם עצמו, ולכן t ו-s הם אותו עצם: 1+2+3+4."
   },
   "say": {
    "java": "בקוד יש מחלקה שמחזיקה מספר `n`. הפעולה `add` מוסיפה לו ערך ומחזירה תוצאה מסוג `S`.\nצריך למצוא איזה מספר יודפס עבור `s.getN()`.\nהסימן `+=` מוסיף לערך הקיים. למשל, אם `k` שווה 10, אז אחרי `k += 5` הוא שווה 15.\nהתחילו ברישום `n` של `s`. אחר כך בצעו רק את `s.add(2)`, ובדקו מה הפעולה מחזירה.",
    "cs": "בקוד יש מחלקה שמחזיקה מספר `n`. הפעולה `add` מוסיפה לו ערך ומחזירה תוצאה מסוג `S`.\nצריך למצוא איזה מספר יודפס עבור `s.GetN()`.\nהסימן `+=` מוסיף לערך הקיים. למשל, אם `k` שווה 10, אז אחרי `k += 5` הוא שווה 15.\nהתחילו ברישום `n` של `s`. אחר כך בצעו רק את `s.Add(2)`, ובדקו מה הפעולה מחזירה."
   },
   "h": {
    "java": [
     "הפעולה משנה את התכונה.",
     "כמה קריאות יש ל-`add`?",
     "האם t הוא עצם חדש? מה מוחזר מהפעולה?",
     null
    ],
    "cs": [
     "הפעולה משנה את התכונה.",
     "כמה קריאות יש ל-`add`?",
     "האם t הוא עצם חדש? מה מוחזר מהפעולה?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה הבעיה בפעולה הזו של המחלקה `Team`, שמחזיקה מערך שחקנים פרטי?",
    "cs": "מה הבעיה בפעולה הזו של המחלקה `Team`, שמחזיקה מערך שחקנים פרטי?"
   },
   "code": {
    "java": "public Player[] getPlayers() { return players; }",
    "cs": "public Player[] GetPlayers() { return players; }"
   },
   "opts": {
    "java": [
     "אי אפשר להחזיר מערך מפעולה",
     "היא מחזירה עותק ולכן היא איטית",
     "צריך להוסיף לה פרמטר",
     "קוד חיצוני יכול לשנות את המערך הפנימי"
    ],
    "cs": [
     "אי אפשר להחזיר מערך מפעולה",
     "היא מחזירה עותק ולכן היא איטית",
     "צריך להוסיף לה פרמטר",
     "קוד חיצוני יכול לשנות את המערך הפנימי"
    ]
   },
   "ans": 3,
   "why": {
    "java": "מוחזרת הפניה למערך עצמו, ולכן התכונה כבר לא באמת פרטית. אפשר להחזיר עותק או איבר אחד לפי מקום.",
    "cs": "מוחזרת הפניה למערך עצמו, ולכן התכונה כבר לא באמת פרטית. אפשר להחזיר עותק או איבר אחד לפי מקום."
   },
   "say": {
    "java": "במחלקה `Team` יש מערך פרטי של שחקנים. הפעולה `getPlayers` מחזירה תוצאה מסוג `Player[]`, כלומר מערך של שחקנים.\nצריך לבחור איזה משפט מתאר נכון בעיה בפעולה הזו.\nדמיינו קוד מחוץ למחלקה שקורא ל־`getPlayers`, וחשבו מה בדיוק הוא מקבל.\nאחר כך בדקו כל תשובה בנפרד: האם היא נכונה ב־Java, והאם היא מתארת את השורה הזו.",
    "cs": "במחלקה `Team` יש מערך פרטי של שחקנים. הפעולה `getPlayers` מחזירה תוצאה מסוג `Player[]`, כלומר מערך של שחקנים.\nצריך לבחור איזה משפט מתאר נכון בעיה בפעולה הזו.\nדמיינו קוד מחוץ למחלקה שקורא ל־`getPlayers`, וחשבו מה בדיוק הוא מקבל.\nאחר כך בדקו כל תשובה בנפרד: האם היא נכונה ב־Java, והאם היא מתארת את השורה הזו."
   },
   "h": {
    "java": [
     "פעולה יכולה להחזיר כל טיפוס.",
     "מה עובר כשמחזירים מערך, המערך כולו או הפניה?",
     "הקוד מתהדר גם כך.",
     null
    ],
    "cs": [
     "פעולה יכולה להחזיר כל טיפוס.",
     "מה עובר כשמחזירים מערך, המערך כולו או הפניה?",
     "הקוד מתהדר גם כך.",
     null
    ]
   }
  }
 ]
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

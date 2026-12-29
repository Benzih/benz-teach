// made by units/engine.py from units/inheritance.py: change it there
"use strict";
const LEVELS = [
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Person\n{\n    private String name;\n    protected int age;\n    public Person(String name, int age) { this.name = name; this.age = age; }\n    public String getName() { return name; }\n    public int getAge() { return age; }\n    public void birthday() { age++; }\n}\npublic class Student extends Person\n{\n    private int grade;\n    public Student(String name, int age, int grade)\n    {\n        super(name, age);\n        this.grade = grade;\n    }\n    public int getGrade() { return grade; }\n}\n\n// main\nStudent s = new Student(\"Dan\", 15, 80);\nSystem.out.println(s.getAge() + s.getGrade());",
    "cs": "public class Person\n{\n    private string name;\n    protected int age;\n    public Person(string name, int age) { this.name = name; this.age = age; }\n    public string GetName() { return name; }\n    public int GetAge() { return age; }\n    public void Birthday() { age++; }\n}\npublic class Student : Person\n{\n    private int grade;\n    public Student(string name, int age, int grade) : base(name, age)\n    {\n        this.grade = grade;\n    }\n    public int GetGrade() { return grade; }\n}\n\n// main\nStudent s = new Student(\"Dan\", 15, 80);\nConsole.WriteLine(s.GetAge() + s.GetGrade());"
   },
   "opts": {
    "java": [
     "15",
     "80",
     "95",
     "1580"
    ],
    "cs": [
     "15",
     "80",
     "95",
     "1580"
    ]
   },
   "ans": 2,
   "why": {
    "java": "`getAge` הגיעה מאדם ו-`getGrade` מתלמיד. מחברים 15 ו-80.",
    "cs": "`getAge` הגיעה מאדם ו-`getGrade` מתלמיד. מחברים 15 ו-80."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "גם הציון מצטרף לסכום.",
     "הגיל לא התאפס. מי שמר אותו?",
     null,
     "שני הערכים הם מספרים."
    ],
    "cs": [
     "גם הציון מצטרף לסכום.",
     "הגיל לא התאפס. מי שמר אותו?",
     null,
     "שני הערכים הם מספרים."
    ]
   }
  },
  {
   "q": {
    "java": "באיזה מהזוגות מתאימה ירושה?",
    "cs": "באיזה מהזוגות מתאימה ירושה?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "מכונית ומנוע",
     "חתול וחיה",
     "ספר ודף",
     "כיתה ותלמיד"
    ],
    "cs": [
     "מכונית ומנוע",
     "חתול וחיה",
     "ספר ודף",
     "כיתה ותלמיד"
    ]
   },
   "ans": 1,
   "why": {
    "java": "חתול הוא חיה. בשאר הזוגות דבר אחד מכיל דבר אחר.",
    "cs": "חתול הוא חיה. בשאר הזוגות דבר אחד מכיל דבר אחר."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "האם מכונית היא מנוע, או שיש לה מנוע?",
     null,
     "האם דף הוא ספר?",
     "האם תלמיד הוא כיתה?"
    ],
    "cs": [
     "האם מכונית היא מנוע, או שיש לה מנוע?",
     null,
     "האם דף הוא ספר?",
     "האם תלמיד הוא כיתה?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class A\n{\n    public A() { System.out.print(\"1 \"); }\n}\npublic class B extends A\n{\n    public B() { System.out.print(\"2 \"); }\n}\npublic class C extends B\n{\n    public C() { System.out.print(\"3 \"); }\n}\n\n// main\nnew C();",
    "cs": "public class A\n{\n    public A() { Console.Write(\"1 \"); }\n}\npublic class B : A\n{\n    public B() { Console.Write(\"2 \"); }\n}\npublic class C : B\n{\n    public C() { Console.Write(\"3 \"); }\n}\n\n// main\nnew C();"
   },
   "opts": {
    "java": [
     "1 3",
     "1 2 3",
     "3 2 1",
     "3"
    ],
    "cs": [
     "1 3",
     "1 2 3",
     "3 2 1",
     "3"
    ]
   },
   "ans": 1,
   "why": {
    "java": "הבנאים מופעלים מהבסיס העליון כלפי מטה.",
    "cs": "הבנאים מופעלים מהבסיס העליון כלפי מטה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "B הוא הבסיס הישיר של C. האם מדלגים עליו?",
     null,
     "איזה חלק של העצם חייב להיבנות ראשון?",
     "גם הבנאים של הבסיס מופעלים."
    ],
    "cs": [
     "B הוא הבסיס הישיר של C. האם מדלגים עליו?",
     null,
     "איזה חלק של העצם חייב להיבנות ראשון?",
     "גם הבנאים של הבסיס מופעלים."
    ]
   }
  },
  {
   "q": {
    "java": "התכונה `name` היא `private` באדם. מה נכון לגבי המחלקה תלמיד?",
    "cs": "התכונה `name` היא `private` באדם. מה נכון לגבי המחלקה תלמיד?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "היא הופכת לציבורית",
     "היא לא קיימת בעצם של תלמיד",
     "אפשר לכתוב name ישר בקוד של תלמיד",
     "היא קיימת בעצם, אבל ניגשים אליה רק דרך פעולה"
    ],
    "cs": [
     "היא הופכת לציבורית",
     "היא לא קיימת בעצם של תלמיד",
     "אפשר לכתוב name ישר בקוד של תלמיד",
     "היא קיימת בעצם, אבל ניגשים אליה רק דרך פעולה"
    ]
   },
   "ans": 3,
   "why": {
    "java": "העצם מכיל את כל התכונות של הבסיס. ההרשאה קובעת רק מאיפה בקוד מותר לגשת אליהן.",
    "cs": "העצם מכיל את כל התכונות של הבסיס. ההרשאה קובעת רק מאיפה בקוד מותר לגשת אליהן."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "ירושה לא משנה הרשאות.",
     "אז מה מחזירה `getName` של תלמיד?",
     "`private` מתיר גישה רק מתוך המחלקה שבה התכונה הוגדרה.",
     null
    ],
    "cs": [
     "ירושה לא משנה הרשאות.",
     "אז מה מחזירה `getName` של תלמיד?",
     "`private` מתיר גישה רק מתוך המחלקה שבה התכונה הוגדרה.",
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
    "java": "public class A\n{\n    public int f() { return 1; }\n}\npublic class B extends A\n{\n    @Override\n    public int f() { return 2; }\n}\n\n// main\nA a = new A();\nB b = new B();\nSystem.out.println(a.f() * 10 + b.f());",
    "cs": "public class A\n{\n    public virtual int F() { return 1; }\n}\npublic class B : A\n{\n    public override int F() { return 2; }\n}\n\n// main\nA a = new A();\nB b = new B();\nConsole.WriteLine(a.F() * 10 + b.F());"
   },
   "opts": {
    "java": [
     "11",
     "12",
     "21",
     "22"
    ],
    "cs": [
     "11",
     "12",
     "21",
     "22"
    ]
   },
   "ans": 1,
   "why": {
    "java": "a משתמש בפעולה המקורית ו-b בפעולה שדרסה אותה.",
    "cs": "a משתמש בפעולה המקורית ו-b בפעולה שדרסה אותה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "B כתבה את `f` מחדש.",
     null,
     "מי מהם מוכפל ב-10?",
     "הדריסה לא משנה את עצמי A."
    ],
    "cs": [
     "B כתבה את `f` מחדש.",
     null,
     "מי מהם מוכפל ב-10?",
     "הדריסה לא משנה את עצמי A."
    ]
   }
  },
  {
   "q": {
    "java": "מה חסר בבנאי של התלמיד ב-C#?",
    "cs": "מה חסר בבנאי של התלמיד ב-C#?"
   },
   "code": {
    "java": "public Student(string name, int age, int grade) : ?\n{\n    this.grade = grade;\n}",
    "cs": "public Student(string name, int age, int grade) : ?\n{\n    this.grade = grade;\n}"
   },
   "opts": {
    "java": [
     "this(name, age)",
     "base(name, age)",
     "new Person(name, age)",
     "Person(name, age)"
    ],
    "cs": [
     "this(name, age)",
     "base(name, age)",
     "new Person(name, age)",
     "Person(name, age)"
    ]
   },
   "ans": 1,
   "why": {
    "java": "ב-C# מפעילים את הבנאי של מחלקת הבסיס עם המילה base.",
    "cs": "ב-C# מפעילים את הבנאי של מחלקת הבסיס עם המילה base."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "המילה הזו מפעילה בנאי אחר של אותה מחלקה.",
     null,
     "כך היה נוצר עצם נפרד.",
     "לא כותבים את שם המחלקה אלא מילה שמורה."
    ],
    "cs": [
     "המילה הזו מפעילה בנאי אחר של אותה מחלקה.",
     null,
     "כך היה נוצר עצם נפרד.",
     "לא כותבים את שם המחלקה אלא מילה שמורה."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Person\n{\n    private String name;\n    protected int age;\n    public Person(String name, int age) { this.name = name; this.age = age; }\n    public String getName() { return name; }\n    public int getAge() { return age; }\n    public void birthday() { age++; }\n}\npublic class Student extends Person\n{\n    private int grade;\n    public Student(String name, int age, int grade)\n    {\n        super(name, age);\n        this.grade = grade;\n    }\n    public int getGrade() { return grade; }\n}\n\n// main\nPerson p = new Person(\"Avi\", 40);\nStudent s = new Student(\"Avi\", 40, 70);\np.birthday();\nSystem.out.println(p.getAge() + \" \" + s.getAge());",
    "cs": "public class Person\n{\n    private string name;\n    protected int age;\n    public Person(string name, int age) { this.name = name; this.age = age; }\n    public string GetName() { return name; }\n    public int GetAge() { return age; }\n    public void Birthday() { age++; }\n}\npublic class Student : Person\n{\n    private int grade;\n    public Student(string name, int age, int grade) : base(name, age)\n    {\n        this.grade = grade;\n    }\n    public int GetGrade() { return grade; }\n}\n\n// main\nPerson p = new Person(\"Avi\", 40);\nStudent s = new Student(\"Avi\", 40, 70);\np.Birthday();\nConsole.WriteLine(p.GetAge() + \" \" + s.GetAge());"
   },
   "opts": {
    "java": [
     "41 41",
     "40 41",
     "40 40",
     "41 40"
    ],
    "cs": [
     "41 41",
     "40 41",
     "40 40",
     "41 40"
    ]
   },
   "ans": 3,
   "why": {
    "java": "אלה שני עצמים נפרדים. ירושה היא קשר בין מחלקות, ולא בין עצמים.",
    "cs": "אלה שני עצמים נפרדים. ירושה היא קשר בין מחלקות, ולא בין עצמים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "האם p ו-s הם אותו עצם?",
     "על איזה עצם הופעלה הפעולה?",
     "`birthday` הופעלה על p.",
     null
    ],
    "cs": [
     "האם p ו-s הם אותו עצם?",
     "על איזה עצם הופעלה הפעולה?",
     "`birthday` הופעלה על p.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מכמה מחלקות יכולה מחלקה לרשת ישירות?",
    "cs": "מכמה מחלקות יכולה מחלקה לרשת ישירות?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "0",
     "כמה שרוצים",
     "2",
     "1"
    ],
    "cs": [
     "0",
     "כמה שרוצים",
     "2",
     "1"
    ]
   },
   "ans": 3,
   "why": {
    "java": "לכל מחלקה יש מחלקת בסיס אחת. אבל אפשר לבנות שרשרת.",
    "cs": "לכל מחלקה יש מחלקת בסיס אחת. אבל אפשר לבנות שרשרת."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אז לא הייתה ירושה בכלל.",
     "ב-C# וב-Java יש הגבלה.",
     "אפשר לרשת ממחלקה שבעצמה יורשת, אבל לא משתיים יחד.",
     null
    ],
    "cs": [
     "אז לא הייתה ירושה בכלל.",
     "ב-C# וב-Java יש הגבלה.",
     "אפשר לרשת ממחלקה שבעצמה יורשת, אבל לא משתיים יחד.",
     null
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
    "java": "public class A\n{\n    protected int x = 5;\n    public void inc() { x++; }\n    public int get() { return x; }\n}\npublic class B extends A\n{\n    public void inc2()\n    {\n        inc();\n        x *= 2;\n    }\n}\n\n// main\nB b = new B();\nb.inc2();\nb.inc();\nSystem.out.println(b.get());",
    "cs": "public class A\n{\n    protected int x = 5;\n    public void Inc() { x++; }\n    public int Get() { return x; }\n}\npublic class B : A\n{\n    public void Inc2()\n    {\n        Inc();\n        x *= 2;\n    }\n}\n\n// main\nB b = new B();\nb.Inc2();\nb.Inc();\nConsole.WriteLine(b.Get());"
   },
   "opts": {
    "java": [
     "6",
     "11",
     "12",
     "13"
    ],
    "cs": [
     "6",
     "11",
     "12",
     "13"
    ]
   },
   "ans": 3,
   "why": {
    "java": "5 הופך ל-6, מוכפל ל-12, ועוד 1 הם 13. זו אותה תכונה בכל הפעולות.",
    "cs": "5 הופך ל-6, מוכפל ל-12, ועוד 1 הם 13. זו אותה תכונה בכל הפעולות."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "`x` היא `protected`, ולכן B משנה אותה ישר.",
     "מה קורה קודם בתוך `inc2`, ההוספה או ההכפלה?",
     "יש עוד קריאה אחרי `inc2`.",
     null
    ],
    "cs": [
     "`x` היא `protected`, ולכן B משנה אותה ישר.",
     "מה קורה קודם בתוך `inc2`, ההוספה או ההכפלה?",
     "יש עוד קריאה אחרי `inc2`.",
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
    "java": "public class A\n{\n    public String f() { return \"A\"; }\n    public String g() { return f() + f(); }\n}\npublic class B extends A\n{\n    @Override\n    public String f() { return \"B\"; }\n}\n\n// main\nSystem.out.println(new B().g());",
    "cs": "public class A\n{\n    public virtual string F() { return \"A\"; }\n    public string G() { return F() + F(); }\n}\npublic class B : A\n{\n    public override string F() { return \"B\"; }\n}\n\n// main\nConsole.WriteLine(new B().G());"
   },
   "opts": {
    "java": [
     "BB",
     "BA",
     "AA",
     "AB"
    ],
    "cs": [
     "BB",
     "BA",
     "AA",
     "AB"
    ]
   },
   "ans": 0,
   "why": {
    "java": "`g` נכתבה ב-A, אבל היא רצה על עצם מסוג B. לכן נבחרת `f` של B.",
    "cs": "`g` נכתבה ב-A, אבל היא רצה על עצם מסוג B. לכן נבחרת `f` של B."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "אין סיבה ששתי הקריאות יחזירו דברים שונים.",
     "על איזה עצם רצה `g`?",
     "שתי הקריאות הן לאותה פעולה."
    ],
    "cs": [
     null,
     "אין סיבה ששתי הקריאות יחזירו דברים שונים.",
     "על איזה עצם רצה `g`?",
     "שתי הקריאות הן לאותה פעולה."
    ]
   }
  },
  {
   "q": {
    "java": "למה הקוד הזה לא עובר הידור?",
    "cs": "למה הקוד הזה לא עובר הידור?"
   },
   "code": {
    "java": "public class A\n{\n    private int n;\n    public A(int n) { this.n = n; }\n}\npublic class B extends A\n{\n    public B() { }\n}",
    "cs": "public class A\n{\n    private int n;\n    public A(int n) { this.n = n; }\n}\npublic class B : A\n{\n    public B() { }\n}"
   },
   "opts": {
    "java": [
     "אסור לכתוב בנאי ריק",
     "n צריכה להיות public",
     "אין ל-A בנאי ריק, ו-B לא קוראת לבנאי שלה",
     "ל-B אין תכונות משלה"
    ],
    "cs": [
     "אסור לכתוב בנאי ריק",
     "n צריכה להיות public",
     "אין ל-A בנאי ריק, ו-B לא קוראת לבנאי שלה",
     "ל-B אין תכונות משלה"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הבנאי של B מנסה להפעיל את הבנאי הריק של A, והוא לא קיים. צריך להעביר ערך לבנאי של הבסיס.",
    "cs": "הבנאי של B מנסה להפעיל את הבנאי הריק של A, והוא לא קיים. צריך להעביר ערך לבנאי של הבסיס."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "בנאי ריק הוא חוקי. מה הוא עושה לפני הגוף שלו?",
     "B לא ניגשת ל-n.",
     null,
     "מחלקה יכולה לרשת בלי להוסיף תכונות."
    ],
    "cs": [
     "בנאי ריק הוא חוקי. מה הוא עושה לפני הגוף שלו?",
     "B לא ניגשת ל-n.",
     null,
     "מחלקה יכולה לרשת בלי להוסיף תכונות."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class A\n{\n    protected int n;\n    public A(int n) { this.n = n; }\n    public int calc() { return n + 1; }\n}\npublic class B extends A\n{\n    public B(int n)\n    {\n        super(n * 2);\n    }\n    @Override\n    public int calc() { return super.calc() * 10; }\n}\n\n// main\nSystem.out.println(new B(3).calc());",
    "cs": "public class A\n{\n    protected int n;\n    public A(int n) { this.n = n; }\n    public virtual int Calc() { return n + 1; }\n}\npublic class B : A\n{\n    public B(int n) : base(n * 2)\n    {\n    }\n    public override int Calc() { return base.Calc() * 10; }\n}\n\n// main\nConsole.WriteLine(new B(3).Calc());"
   },
   "opts": {
    "java": [
     "31",
     "40",
     "61",
     "70"
    ],
    "cs": [
     "31",
     "40",
     "61",
     "70"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הבסיס קיבל 6. הפעולה המקורית מחזירה 7, והדורסת מכפילה ב-10.",
    "cs": "הבסיס קיבל 6. הפעולה המקורית מחזירה 7, והדורסת מכפילה ב-10."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "ההכפלה היא על כל מה שחזר מהבסיס.",
     "איזה ערך נשלח לבנאי של הבסיס?",
     "קודם מוסיפים 1, ואחר כך מכפילים.",
     null
    ],
    "cs": [
     "ההכפלה היא על כל מה שחזר מהבסיס.",
     "איזה ערך נשלח לבנאי של הבסיס?",
     "קודם מוסיפים 1, ואחר כך מכפילים.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה ההבדל בין דריסה להעמסה?",
    "cs": "מה ההבדל בין דריסה להעמסה?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "דריסה: אותה חתימה במחלקה נגזרת. העמסה: אותו שם עם פרמטרים שונים",
     "דריסה היא רק לבנאים",
     "דריסה: פרמטרים שונים. העמסה: אותה חתימה",
     "אין הבדל, אלה שני שמות לאותו דבר"
    ],
    "cs": [
     "דריסה: אותה חתימה במחלקה נגזרת. העמסה: אותו שם עם פרמטרים שונים",
     "דריסה היא רק לבנאים",
     "דריסה: פרמטרים שונים. העמסה: אותה חתימה",
     "אין הבדל, אלה שני שמות לאותו דבר"
    ]
   },
   "ans": 0,
   "why": {
    "java": "בהעמסה כל הגרסאות קיימות ונבחרת אחת לפי הארגומנטים. בדריסה הגרסה של הנגזרת מחליפה את זו של הבסיס.",
    "cs": "בהעמסה כל הגרסאות קיימות ונבחרת אחת לפי הארגומנטים. בדריסה הגרסה של הנגזרת מחליפה את זו של הבסיס."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "בנאים אפשר להעמיס, אבל לא לדרוס.",
     "זה הפוך.",
     "באחת מהן יש כמה פעולות באותה מחלקה."
    ],
    "cs": [
     null,
     "בנאים אפשר להעמיס, אבל לא לדרוס.",
     "זה הפוך.",
     "באחת מהן יש כמה פעולות באותה מחלקה."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class A\n{\n    private int v = 1;\n    public int getV() { return v; }\n    public void setV(int x) { v = x; }\n}\npublic class B extends A\n{\n    private int v = 7;\n    public int mine() { return v; }\n}\n\n// main\nB b = new B();\nb.setV(3);\nSystem.out.println(b.getV() + \" \" + b.mine());",
    "cs": "public class A\n{\n    private int v = 1;\n    public int GetV() { return v; }\n    public void SetV(int x) { v = x; }\n}\npublic class B : A\n{\n    private int v = 7;\n    public int Mine() { return v; }\n}\n\n// main\nB b = new B();\nb.SetV(3);\nConsole.WriteLine(b.GetV() + \" \" + b.Mine());"
   },
   "opts": {
    "java": [
     "3 7",
     "3 3",
     "1 7",
     "7 7"
    ],
    "cs": [
     "3 7",
     "3 3",
     "1 7",
     "7 7"
    ]
   },
   "ans": 0,
   "why": {
    "java": "בעצם יש שתי תכונות נפרדות עם אותו שם. הפעולות של A עובדות עם זו של A.",
    "cs": "בעצם יש שתי תכונות נפרדות עם אותו שם. הפעולות של A עובדות עם זו של A."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "`setV` נכתבה ב-A. איזו v היא מכירה?",
     "`setV` כן שינתה משהו.",
     "`getV` נכתבה ב-A."
    ],
    "cs": [
     null,
     "`setV` נכתבה ב-A. איזו v היא מכירה?",
     "`setV` כן שינתה משהו.",
     "`getV` נכתבה ב-A."
    ]
   }
  },
  {
   "q": {
    "java": "הוסיפו ל-`Person` פעולה חדשה `isAdult`. מה צריך לשנות ב-`Student` כדי שגם לתלמיד תהיה הפעולה?",
    "cs": "הוסיפו ל-`Person` פעולה חדשה `isAdult`. מה צריך לשנות ב-`Student` כדי שגם לתלמיד תהיה הפעולה?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "להעתיק את הפעולה לתלמיד",
     "כלום",
     "לכתוב אותה עם override",
     "להוסיף אותה לבנאי"
    ],
    "cs": [
     "להעתיק את הפעולה לתלמיד",
     "כלום",
     "לכתוב אותה עם override",
     "להוסיף אותה לבנאי"
    ]
   },
   "ans": 1,
   "why": {
    "java": "כל פעולה ציבורית של הבסיס קיימת אוטומטית בנגזרת. זה היתרון הגדול של ירושה.",
    "cs": "כל פעולה ציבורית של הבסיס קיימת אוטומטית בנגזרת. זה היתרון הגדול של ירושה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "בשביל מה יש ירושה?",
     null,
     "דורסים רק כשרוצים התנהגות שונה.",
     "בנאי יוצר עצם ולא מגדיר פעולות."
    ],
    "cs": [
     "בשביל מה יש ירושה?",
     null,
     "דורסים רק כשרוצים התנהגות שונה.",
     "בנאי יוצר עצם ולא מגדיר פעולות."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Person\n{\n    private String name;\n    protected int age;\n    public Person(String name, int age) { this.name = name; this.age = age; }\n    public String getName() { return name; }\n    public int getAge() { return age; }\n    public void birthday() { age++; }\n}\npublic class Student extends Person\n{\n    private int grade;\n    public Student(String name, int age, int grade)\n    {\n        super(name, age);\n        this.grade = grade;\n    }\n    public int getGrade() { return grade; }\n}\n\n// main\nStudent s = new Student(\"Lia\", 16, 90);\nPerson p = s;\np.birthday();\nSystem.out.println(s.getAge());",
    "cs": "public class Person\n{\n    private string name;\n    protected int age;\n    public Person(string name, int age) { this.name = name; this.age = age; }\n    public string GetName() { return name; }\n    public int GetAge() { return age; }\n    public void Birthday() { age++; }\n}\npublic class Student : Person\n{\n    private int grade;\n    public Student(string name, int age, int grade) : base(name, age)\n    {\n        this.grade = grade;\n    }\n    public int GetGrade() { return grade; }\n}\n\n// main\nStudent s = new Student(\"Lia\", 16, 90);\nPerson p = s;\np.Birthday();\nConsole.WriteLine(s.GetAge());"
   },
   "opts": {
    "java": [
     "90",
     "שגיאת הידור",
     "17",
     "16"
    ],
    "cs": [
     "90",
     "שגיאת הידור",
     "17",
     "16"
    ]
   },
   "ans": 2,
   "why": {
    "java": "תלמיד הוא אדם, ולכן מותר ל-p להפנות אליו. זה אותו עצם.",
    "cs": "תלמיד הוא אדם, ולכן מותר ל-p להפנות אליו. זה אותו עצם."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מודפס הגיל, ולא הציון.",
     "משתנה מטיפוס הבסיס יכול להפנות לעצם של הנגזרת.",
     null,
     "האם נוצר עצם חדש בשורה השנייה?"
    ],
    "cs": [
     "מודפס הגיל, ולא הציון.",
     "משתנה מטיפוס הבסיס יכול להפנות לעצם של הנגזרת.",
     null,
     "האם נוצר עצם חדש בשורה השנייה?"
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
    "java": "public class A\n{\n    public A() { show(); }\n    public void show() { System.out.print(\"A \"); }\n}\npublic class B extends A\n{\n    private int n = 5;\n    public B()\n    {\n        n = 8;\n        show();\n    }\n    @Override\n    public void show() { System.out.print(\"B \"); }\n}\n\n// main\nnew B();",
    "cs": "public class A\n{\n    public A() { Show(); }\n    public virtual void Show() { Console.Write(\"A \"); }\n}\npublic class B : A\n{\n    private int n = 5;\n    public B()\n    {\n        n = 8;\n        Show();\n    }\n    public override void Show() { Console.Write(\"B \"); }\n}\n\n// main\nnew B();"
   },
   "opts": {
    "java": [
     "B",
     "A B",
     "A A",
     "B B"
    ],
    "cs": [
     "B",
     "A B",
     "A A",
     "B B"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הבנאי של A רץ ראשון וקורא ל-`show`, אבל העצם הוא מסוג B ולכן נבחרת הפעולה הדורסת גם שם.",
    "cs": "הבנאי של A רץ ראשון וקורא ל-`show`, אבל העצם הוא מסוג B ולכן נבחרת הפעולה הדורסת גם שם."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כמה בנאים רצים, וכמה מהם קוראים ל-`show`?",
     "איזה עצם נוצר, גם כשהבנאי של A רץ?",
     "הפעולה נדרסה.",
     null
    ],
    "cs": [
     "כמה בנאים רצים, וכמה מהם קוראים ל-`show`?",
     "איזה עצם נוצר, גם כשהבנאי של A רץ?",
     "הפעולה נדרסה.",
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
    "java": "public class A\n{\n    public int f(int n)\n    {\n        if (n == 0)\n            return 0;\n        return n + f(n - 1);\n    }\n}\npublic class B extends A\n{\n    @Override\n    public int f(int n) { return super.f(n) + 1; }\n}\n\n// main\nSystem.out.println(new B().f(3));",
    "cs": "public class A\n{\n    public virtual int F(int n)\n    {\n        if (n == 0)\n            return 0;\n        return n + F(n - 1);\n    }\n}\npublic class B : A\n{\n    public override int F(int n) { return base.F(n) + 1; }\n}\n\n// main\nConsole.WriteLine(new B().F(3));"
   },
   "opts": {
    "java": [
     "6",
     "7",
     "9",
     "10"
    ],
    "cs": [
     "6",
     "7",
     "9",
     "10"
    ]
   },
   "ans": 3,
   "why": {
    "java": "גם הקריאה הרקורסיבית בתוך A מגיעה לפעולה של B. לכן ה-1 מתווסף ארבע פעמים, עבור 3, 2, 1, 0: 6 ועוד 4.",
    "cs": "גם הקריאה הרקורסיבית בתוך A מגיעה לפעולה של B. לכן ה-1 מתווסף ארבע פעמים, עבור 3, 2, 1, 0: 6 ועוד 4."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זו התוצאה בלי הדריסה.",
     "ה-1 לא מתווסף רק פעם אחת. לאן מגיעה הקריאה `f(n - 1)`?",
     "גם הקריאה עם 0 עוברת דרך B.",
     null
    ],
    "cs": [
     "זו התוצאה בלי הדריסה.",
     "ה-1 לא מתווסף רק פעם אחת. לאן מגיעה הקריאה `F(n - 1)`?",
     "גם הקריאה עם 0 עוברת דרך B.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "המחלקות `Car` ו-`Truck` יורשות מ-`Vehicle`. בשתיהן יש פעולה זהה לגמרי `getPlate`. מה כדאי לעשות?",
    "cs": "המחלקות `Car` ו-`Truck` יורשות מ-`Vehicle`. בשתיהן יש פעולה זהה לגמרי `getPlate`. מה כדאי לעשות?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "להפוך אותה ל-static",
     "להעביר אותה ל-Vehicle ולמחוק משתיהן",
     "להשאיר, כי כל מחלקה צריכה פעולות משלה",
     "לגרום ל-Truck לרשת מ-Car"
    ],
    "cs": [
     "להפוך אותה ל-static",
     "להעביר אותה ל-Vehicle ולמחוק משתיהן",
     "להשאיר, כי כל מחלקה צריכה פעולות משלה",
     "לגרום ל-Truck לרשת מ-Car"
    ]
   },
   "ans": 1,
   "why": {
    "java": "קוד משותף שייך לבסיס. כך מתקנים אותו במקום אחד.",
    "cs": "קוד משותף שייך לבסיס. כך מתקנים אותו במקום אחד."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "לכל רכב יש מספר משלו.",
     null,
     "מה יקרה כשיהיה צריך לתקן באג בפעולה?",
     "משאית היא לא מכונית."
    ],
    "cs": [
     "לכל רכב יש מספר משלו.",
     null,
     "מה יקרה כשיהיה צריך לתקן באג בפעולה?",
     "משאית היא לא מכונית."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class A\n{\n    private int n;\n    public A(int n) { this.n = n; }\n    public boolean same(A o) { return n == o.n; }\n}\npublic class B extends A\n{\n    private int m;\n    public B(int n, int m)\n    {\n        super(n);\n        this.m = m;\n    }\n    public boolean same2(B o) { return same(o) && m == o.m; }\n}\n\n// main\nB x = new B(1, 2), y = new B(1, 3);\nSystem.out.println((x.same(y) ? \"yes\" : \"no\") + \" \" + (x.same2(y) ? \"yes\" : \"no\"));",
    "cs": "public class A\n{\n    private int n;\n    public A(int n) { this.n = n; }\n    public bool Same(A o) { return n == o.n; }\n}\npublic class B : A\n{\n    private int m;\n    public B(int n, int m) : base(n)\n    {\n        this.m = m;\n    }\n    public bool Same2(B o) { return Same(o) && m == o.m; }\n}\n\n// main\nB x = new B(1, 2), y = new B(1, 3);\nConsole.WriteLine((x.Same(y) ? \"yes\" : \"no\") + \" \" + (x.Same2(y) ? \"yes\" : \"no\"));"
   },
   "opts": {
    "java": [
     "yes yes",
     "no yes",
     "yes no",
     "no no"
    ],
    "cs": [
     "yes yes",
     "no yes",
     "yes no",
     "no no"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הפעולה של הבסיס משווה רק את n, והוא שווה. הפעולה השנייה בודקת גם את m.",
    "cs": "הפעולה של הבסיס משווה רק את n, והוא שווה. הפעולה השנייה בודקת גם את m."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "m שונה בין שני העצמים.",
     "אם הראשונה שקרית, גם השנייה תהיה שקרית.",
     null,
     "`same` לא יודעת על m."
    ],
    "cs": [
     "m שונה בין שני העצמים.",
     "אם הראשונה שקרית, גם השנייה תהיה שקרית.",
     null,
     "`same` לא יודעת על m."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class A\n{\n    protected String s = \"\";\n    public void add(String x) { s += x; }\n    public void add2(String x)\n    {\n        add(x);\n        add(x);\n    }\n    public String get() { return s; }\n}\npublic class B extends A\n{\n    @Override\n    public void add(String x) { super.add(\"[\" + x + \"]\"); }\n    @Override\n    public void add2(String x)\n    {\n        super.add(x);\n        super.add2(x);\n    }\n}\n\n// main\nB b = new B();\nb.add2(\"z\");\nSystem.out.println(b.get());",
    "cs": "public class A\n{\n    protected string s = \"\";\n    public virtual void Add(string x) { s += x; }\n    public virtual void Add2(string x)\n    {\n        Add(x);\n        Add(x);\n    }\n    public string Get() { return s; }\n}\npublic class B : A\n{\n    public override void Add(string x) { base.Add(\"[\" + x + \"]\"); }\n    public override void Add2(string x)\n    {\n        base.Add(x);\n        base.Add2(x);\n    }\n}\n\n// main\nB b = new B();\nb.Add2(\"z\");\nConsole.WriteLine(b.Get());"
   },
   "opts": {
    "java": [
     "z[z][z]",
     "zzz",
     "z[z]",
     "[z][z][z]"
    ],
    "cs": [
     "z[z][z]",
     "zzz",
     "z[z]",
     "[z][z][z]"
    ]
   },
   "ans": 0,
   "why": {
    "java": "`super.add` מפעילה את הגרסה של A ומוסיפה z. `add2` של A קוראת ל-`add`, והעצם הוא B, ולכן נוספים סוגריים פעמיים.",
    "cs": "`super.add` מפעילה את הגרסה של A ומוסיפה z. `add2` של A קוראת ל-`add`, והעצם הוא B, ולכן נוספים סוגריים פעמיים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "ומה קורה בקריאות שבתוך `add2` של A?",
     "כמה פעמים `add2` של A קוראת ל-`add`?",
     "הקריאה הראשונה היא דרך הבסיס."
    ],
    "cs": [
     null,
     "ומה קורה בקריאות שבתוך `add2` של A?",
     "כמה פעמים `add2` של A קוראת ל-`add`?",
     "הקריאה הראשונה היא דרך הבסיס."
    ]
   }
  },
  {
   "q": {
    "java": "לאיזו מחלקה שייכת התכונה «שכר», אם יש `Person`, `Student`, `Teacher` ו-`Principal`, ומנהל הוא מורה עם תפקיד נוסף?",
    "cs": "לאיזו מחלקה שייכת התכונה «שכר», אם יש `Person`, `Student`, `Teacher` ו-`Principal`, ומנהל הוא מורה עם תפקיד נוסף?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "Person, כי כולם אנשים",
     "Principal בלבד",
     "Teacher, ו-Principal תקבל אותה בירושה",
     "גם Teacher וגם Principal, בנפרד"
    ],
    "cs": [
     "Person, כי כולם אנשים",
     "Principal בלבד",
     "Teacher, ו-Principal תקבל אותה בירושה",
     "גם Teacher וגם Principal, בנפרד"
    ]
   },
   "ans": 2,
   "why": {
    "java": "שמים תכונה במחלקה הכי גבוהה שבה היא נכונה לכולם. לתלמיד אין שכר, ולכן לא באדם.",
    "cs": "שמים תכונה במחלקה הכי גבוהה שבה היא נכונה לכולם. לתלמיד אין שכר, ולכן לא באדם."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "גם תלמיד הוא אדם. האם יש לו שכר?",
     "גם למורה יש שכר.",
     null,
     "מנהל הוא מורה. מה הוא כבר מקבל?"
    ],
    "cs": [
     "גם תלמיד הוא אדם. האם יש לו שכר?",
     "גם למורה יש שכר.",
     null,
     "מנהל הוא מורה. מה הוא כבר מקבל?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class A\n{\n    private static int c = 0;\n    protected int id;\n    public A()\n    {\n        c++;\n        id = c;\n    }\n    public int getId() { return id; }\n}\npublic class B extends A\n{\n    public B() { id *= 10; }\n}\n\n// main\nA a = new A();\nB b = new B();\nA d = new A();\nSystem.out.println(a.getId() + \" \" + b.getId() + \" \" + d.getId());",
    "cs": "public class A\n{\n    private static int c = 0;\n    protected int id;\n    public A()\n    {\n        c++;\n        id = c;\n    }\n    public int GetId() { return id; }\n}\npublic class B : A\n{\n    public B() { id *= 10; }\n}\n\n// main\nA a = new A();\nB b = new B();\nA d = new A();\nConsole.WriteLine(a.GetId() + \" \" + b.GetId() + \" \" + d.GetId());"
   },
   "opts": {
    "java": [
     "1 20 21",
     "1 10 2",
     "1 20 3",
     "1 2 3"
    ],
    "cs": [
     "1 20 21",
     "1 10 2",
     "1 20 3",
     "1 2 3"
    ]
   },
   "ans": 2,
   "why": {
    "java": "גם יצירת B מפעילה את הבנאי של A, ולכן המונה המשותף גדל גם אז. ההכפלה משנה רק את id של b.",
    "cs": "גם יצירת B מפעילה את הבנאי של A, ולכן המונה המשותף גדל גם אז. ההכפלה משנה רק את id של b."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "ההכפלה היא של id, ולא של c.",
     "האם יצירת B מגדילה את c?",
     null,
     "מה עושה הבנאי של B אחרי הבנאי של A?"
    ],
    "cs": [
     "ההכפלה היא של id, ולא של c.",
     "האם יצירת B מגדילה את c?",
     null,
     "מה עושה הבנאי של B אחרי הבנאי של A?"
    ]
   }
  },
  {
   "q": {
    "java": "הפעולה `total` של `Order` מחזירה מחיר. ב-`VipOrder` היא צריכה להחזיר את אותו מחיר פחות 10 אחוזים. איך כותבים אותה הכי נכון?",
    "cs": "הפעולה `total` של `Order` מחזירה מחיר. ב-`VipOrder` היא צריכה להחזיר את אותו מחיר פחות 10 אחוזים. איך כותבים אותה הכי נכון?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "מעתיקים את החישוב של Order ומשנים אותו",
     "משנים את הפעולה ב-Order",
     "כותבים פעולה בשם אחר ב-VipOrder",
     "קוראים לפעולה של הבסיס ומכפילים את התוצאה ב-0.9"
    ],
    "cs": [
     "מעתיקים את החישוב של Order ומשנים אותו",
     "משנים את הפעולה ב-Order",
     "כותבים פעולה בשם אחר ב-VipOrder",
     "קוראים לפעולה של הבסיס ומכפילים את התוצאה ב-0.9"
    ]
   },
   "ans": 3,
   "why": {
    "java": "כך אם החישוב ב-`Order` ישתנה, גם ההזמנה המיוחדת תהיה נכונה.",
    "cs": "כך אם החישוב ב-`Order` ישתנה, גם ההזמנה המיוחדת תהיה נכונה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מה יקרה כשהחישוב המקורי ישתנה?",
     "אז המחיר ישתנה גם להזמנות רגילות.",
     "מי שקורא ל-`total` לא יקבל את ההנחה.",
     null
    ],
    "cs": [
     "מה יקרה כשהחישוב המקורי ישתנה?",
     "אז המחיר ישתנה גם להזמנות רגילות.",
     "מי שקורא ל-`total` לא יקבל את ההנחה.",
     null
    ]
   }
  }
 ]
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

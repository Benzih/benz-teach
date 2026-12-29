// made by units/engine.py from units/polymorphism.py: change it there
"use strict";
const LEVELS = [
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Animal\n{\n    public String speak() { return \"...\"; }\n}\npublic class Dog extends Animal\n{\n    @Override\n    public String speak() { return \"Woof\"; }\n    public String fetch() { return \"ball\"; }\n}\npublic class Cat extends Animal\n{\n    @Override\n    public String speak() { return \"Meow\"; }\n}\n\n// main\nAnimal a = new Cat();\nSystem.out.println(a.speak());",
    "cs": "public class Animal\n{\n    public virtual string Speak() { return \"...\"; }\n}\npublic class Dog : Animal\n{\n    public override string Speak() { return \"Woof\"; }\n    public string Fetch() { return \"ball\"; }\n}\npublic class Cat : Animal\n{\n    public override string Speak() { return \"Meow\"; }\n}\n\n// main\nAnimal a = new Cat();\nConsole.WriteLine(a.Speak());"
   },
   "opts": {
    "java": [
     "...",
     "Animal",
     "Meow",
     "Woof"
    ],
    "cs": [
     "...",
     "Animal",
     "Meow",
     "Woof"
    ]
   },
   "ans": 2,
   "why": {
    "java": "העצם הוא חתול, ולכן רצה הגרסה של החתול.",
    "cs": "העצם הוא חתול, ולכן רצה הגרסה של החתול."
   },
   "say": {
    "java": "יש כאן מחלקה `Animal` ושתי מחלקות שיורשות ממנה, `Dog` ו-`Cat`. המילה `extends` אומרת «יורשת מ».\nצריך למצוא מה תדפיס השורה האחרונה ב-`main`.\nהסימון `@Override` מופיע מעל פעולה שקיימת גם במחלקה שממנה יורשים.\nהתחילו מהשורה הראשונה ב-`main`. רשמו מה טיפוס המשתנה `a` ומאיזו מחלקה נוצר העצם.",
    "cs": "יש כאן מחלקה `Animal` ושתי מחלקות שיורשות ממנה, `Dog` ו-`Cat`. המילה `extends` אומרת «יורשת מ».\nצריך למצוא מה תדפיס השורה האחרונה ב-`main`.\nהסימון `@Override` מופיע מעל פעולה שקיימת גם במחלקה שממנה יורשים.\nהתחילו מהשורה הראשונה ב-`main`. רשמו מה טיפוס המשתנה `a` ומאיזו מחלקה נוצר העצם."
   },
   "h": {
    "java": [
     "זו הגרסה של טיפוס המשתנה. מה סוג העצם?",
     "הפעולה מחזירה מחרוזת שכתובה בה.",
     null,
     "איזה עצם נוצר עם `new`?"
    ],
    "cs": [
     "זו הגרסה של טיפוס המשתנה. מה סוג העצם?",
     "הפעולה מחזירה מחרוזת שכתובה בה.",
     null,
     "איזה עצם נוצר עם `new`?"
    ]
   }
  },
  {
   "q": {
    "java": "איזו שורה עוברת הידור?",
    "cs": "איזו שורה עוברת הידור?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "Dog d = new Cat();",
     "Dog d = new Animal();",
     "Animal a = new Dog();",
     "Cat c = new Dog();"
    ],
    "cs": [
     "Dog d = new Cat();",
     "Dog d = new Animal();",
     "Animal a = new Dog();",
     "Cat c = new Dog();"
    ]
   },
   "ans": 2,
   "why": {
    "java": "כל כלב הוא חיה, אבל לא כל חיה היא כלב.",
    "cs": "כל כלב הוא חיה, אבל לא כל חיה היא כלב."
   },
   "say": {
    "java": "יש כאן ארבע שורות. כל שורה מגדירה משתנה ויוצרת עצם בעזרת `new`.\nצריך למצוא איזו שורה המהדר מקבל בלי שגיאה. המהדר בודק את הקוד לפני ההרצה.\nציירו את המחלקות `Animal`, `Dog` ו-`Cat`, וסמנו בחצים מי יורשת ממי.\nבכל שורה רשמו את הטיפוס שמשמאל ל-`=` ואת המחלקה שאחרי `new`.",
    "cs": "יש כאן ארבע שורות. כל שורה מגדירה משתנה ויוצרת עצם בעזרת `new`.\nצריך למצוא איזו שורה המהדר מקבל בלי שגיאה. המהדר בודק את הקוד לפני ההרצה.\nציירו את המחלקות `Animal`, `Dog` ו-`Cat`, וסמנו בחצים מי יורשת ממי.\nבכל שורה רשמו את הטיפוס שמשמאל ל-`=` ואת המחלקה שאחרי `new`."
   },
   "h": {
    "java": [
     "חתול וכלב הם שתי נגזרות שונות.",
     "האם כל חיה היא כלב?",
     null,
     "האם כלב הוא חתול?"
    ],
    "cs": [
     "חתול וכלב הם שתי נגזרות שונות.",
     "האם כל חיה היא כלב?",
     null,
     "האם כלב הוא חתול?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Animal\n{\n    public String speak() { return \"...\"; }\n}\npublic class Dog extends Animal\n{\n    @Override\n    public String speak() { return \"Woof\"; }\n    public String fetch() { return \"ball\"; }\n}\npublic class Cat extends Animal\n{\n    @Override\n    public String speak() { return \"Meow\"; }\n}\n\n// main\nAnimal[] z = { new Dog(), new Cat(), new Dog() };\nint c = 0;\nfor (int i = 0; i < z.length; i++)\n    if (z[i] instanceof Dog)\n        c++;\nSystem.out.println(c);",
    "cs": "public class Animal\n{\n    public virtual string Speak() { return \"...\"; }\n}\npublic class Dog : Animal\n{\n    public override string Speak() { return \"Woof\"; }\n    public string Fetch() { return \"ball\"; }\n}\npublic class Cat : Animal\n{\n    public override string Speak() { return \"Meow\"; }\n}\n\n// main\nAnimal[] z = { new Dog(), new Cat(), new Dog() };\nint c = 0;\nfor (int i = 0; i < z.Length; i++)\n    if (z[i] is Dog)\n        c++;\nConsole.WriteLine(c);"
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
    "java": "הבדיקה מצליחה רק כשהעצם עצמו הוא כלב.",
    "cs": "הבדיקה מצליחה רק כשהעצם עצמו הוא כלב."
   },
   "say": {
    "java": "יש כאן מערך של עצמים. לולאה עוברת עליו, ולפעמים מגדילה את המונה `c` באחד בעזרת `c++`.\nצריך למצוא איזה ערך של `c` יודפס אחרי הלולאה.\nהביטוי `x instanceof Car` בודק אם העצם ש-`x` מפנה אליו הוא מסוג `Car`.\nרשמו טבלה עם העמודות `i`, `z[i]` ו-`c`. מלאו אותה לפי הערכים ההתחלתיים ועברו על הסיבוב הראשון.",
    "cs": "יש כאן מערך של עצמים. לולאה עוברת עליו, ולפעמים מגדילה את המונה `c` באחד בעזרת `c++`.\nצריך למצוא איזה ערך של `c` יודפס אחרי הלולאה.\nהביטוי `x instanceof Car` בודק אם העצם ש-`x` מפנה אליו הוא מסוג `Car`.\nרשמו טבלה עם העמודות `i`, `z[i]` ו-`c`. מלאו אותה לפי הערכים ההתחלתיים ועברו על הסיבוב הראשון."
   },
   "h": {
    "java": [
     "הבדיקה היא על העצם, ולא על טיפוס המערך.",
     "כמה כלבים נוצרו?",
     null,
     "גם החתול נספר?"
    ],
    "cs": [
     "הבדיקה היא על העצם, ולא על טיפוס המערך.",
     "כמה כלבים נוצרו?",
     null,
     "גם החתול נספר?"
    ]
   }
  },
  {
   "q": {
    "java": "המשתנה הוא מטיפוס `Animal` והעצם הוא `Dog`. מה קורה בשורה השנייה?",
    "cs": "המשתנה הוא מטיפוס `Animal` והעצם הוא `Dog`. מה קורה בשורה השנייה?"
   },
   "code": {
    "java": "Animal a = new Dog();\na.fetch();",
    "cs": "Animal a = new Dog();\na.fetch();"
   },
   "opts": {
    "java": [
     "לא קורה דבר",
     "הפעולה רצה כרגיל",
     "שגיאה בזמן הריצה",
     "שגיאת הידור"
    ],
    "cs": [
     "לא קורה דבר",
     "הפעולה רצה כרגיל",
     "שגיאה בזמן הריצה",
     "שגיאת הידור"
    ]
   },
   "ans": 3,
   "why": {
    "java": "ל-`Animal` אין `fetch`, והמחשב בודק לפי טיפוס המשתנה. צריך המרה.",
    "cs": "ל-`Animal` אין `fetch`, והמחשב בודק לפי טיפוס המשתנה. צריך המרה."
   },
   "say": {
    "java": "יש כאן משתנה ועצם. אחר כך מנסים להפעיל דרך המשתנה את הפעולה `fetch`.\nצריך למצוא מה קורה עם השורה `a.fetch();`.\nשגיאת הידור מתגלה לפני שהתוכנית רצה. שגיאה בזמן הריצה מתגלה תוך כדי ההרצה.\nרשמו בנפרד מה טיפוס המשתנה `a` ומאיזו מחלקה נוצר העצם. היזכרו מה מוגדר בכל אחת מהמחלקות.",
    "cs": "יש כאן משתנה ועצם. אחר כך מנסים להפעיל דרך המשתנה את הפעולה `fetch`.\nצריך למצוא מה קורה עם השורה `a.fetch();`.\nשגיאת הידור מתגלה לפני שהתוכנית רצה. שגיאה בזמן הריצה מתגלה תוך כדי ההרצה.\nרשמו בנפרד מה טיפוס המשתנה `a` ומאיזו מחלקה נוצר העצם. היזכרו מה מוגדר בכל אחת מהמחלקות."
   },
   "h": {
    "java": [
     "המחשב לא מתעלם מקריאה כזו.",
     "לפי מה נקבע מה מותר לכתוב?",
     "התוכנית לא מגיעה לריצה.",
     null
    ],
    "cs": [
     "המחשב לא מתעלם מקריאה כזו.",
     "לפי מה נקבע מה מותר לכתוב?",
     "התוכנית לא מגיעה לריצה.",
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
    "java": "public abstract class Shape\n{\n    public abstract int area();\n}\npublic class Square extends Shape\n{\n    private int a;\n    public Square(int a) { this.a = a; }\n    @Override\n    public int area() { return a * a; }\n}\npublic class Rect extends Shape\n{\n    private int w, h;\n    public Rect(int w, int h) { this.w = w; this.h = h; }\n    @Override\n    public int area() { return w * h; }\n}\n\n// main\nShape s = new Rect(4, 6);\nSystem.out.println(s.area());",
    "cs": "public abstract class Shape\n{\n    public abstract int Area();\n}\npublic class Square : Shape\n{\n    private int a;\n    public Square(int a) { this.a = a; }\n    public override int Area() { return a * a; }\n}\npublic class Rect : Shape\n{\n    private int w, h;\n    public Rect(int w, int h) { this.w = w; this.h = h; }\n    public override int Area() { return w * h; }\n}\n\n// main\nShape s = new Rect(4, 6);\nConsole.WriteLine(s.Area());"
   },
   "opts": {
    "java": [
     "0",
     "16",
     "24",
     "36"
    ],
    "cs": [
     "0",
     "16",
     "24",
     "36"
    ]
   },
   "ans": 2,
   "why": {
    "java": "העצם הוא מלבן: 4 כפול 6.",
    "cs": "העצם הוא מלבן: 4 כפול 6."
   },
   "say": {
    "java": "יש כאן מחלקה `Shape` ושתי מחלקות שיורשות ממנה, `Square` ו-`Rect`. לכל אחת מהשתיים יש פעולה `area` שמחשבת שטח.\nצריך למצוא איזה מספר תדפיס השורה האחרונה ב-`main`.\nהסימן `*` הוא כפל. למשל, `2 * 7` שווה `14`.\nהתחילו מהשורה `new` ב-`main`. מצאו את הבנאי המתאים ורשמו אילו ערכים נשמרים בתכונות של העצם.",
    "cs": "יש כאן מחלקה `Shape` ושתי מחלקות שיורשות ממנה, `Square` ו-`Rect`. לכל אחת מהשתיים יש פעולה `area` שמחשבת שטח.\nצריך למצוא איזה מספר תדפיס השורה האחרונה ב-`main`.\nהסימן `*` הוא כפל. למשל, `2 * 7` שווה `14`.\nהתחילו מהשורה `new` ב-`main`. מצאו את הבנאי המתאים ורשמו אילו ערכים נשמרים בתכונות של העצם."
   },
   "h": {
    "java": [
     "הפעולה המופשטת לא רצה אף פעם. מי רצה במקומה?",
     "זה שטח של ריבוע שצלעו 4.",
     null,
     "זה שטח של ריבוע שצלעו 6."
    ],
    "cs": [
     "הפעולה המופשטת לא רצה אף פעם. מי רצה במקומה?",
     "זה שטח של ריבוע שצלעו 4.",
     null,
     "זה שטח של ריבוע שצלעו 6."
    ]
   }
  },
  {
   "q": {
    "java": "המחלקה `Shape` היא מופשטת. מה נכון?",
    "cs": "המחלקה `Shape` היא מופשטת. מה נכון?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "אפשר ליצור ממנה עצם רגיל",
     "אי אפשר להגדיר משתנה מהטיפוס שלה",
     "אי אפשר לרשת ממנה",
     "אי אפשר ליצור ממנה עצם, אבל אפשר להגדיר משתנה מהטיפוס שלה"
    ],
    "cs": [
     "אפשר ליצור ממנה עצם רגיל",
     "אי אפשר להגדיר משתנה מהטיפוס שלה",
     "אי אפשר לרשת ממנה",
     "אי אפשר ליצור ממנה עצם, אבל אפשר להגדיר משתנה מהטיפוס שלה"
    ]
   },
   "ans": 3,
   "why": {
    "java": "המשתנה יפנה לעצם של אחת הנגזרות.",
    "cs": "המשתנה יפנה לעצם של אחת הנגזרות."
   },
   "say": {
    "java": "המחלקה `Shape` מוגדרת כמופשטת, כלומר כתובה לפניה המילה `abstract`.\nצריך למצוא איזה משפט נכון לגבי מחלקה כזו.\nהמשפטים עוסקים בשלוש פעולות. למשל, `Car c;` מגדיר משתנה, `new Car()` יוצר עצם, ו-`extends Car` יורש מהמחלקה.\nבדקו כל אחת משלוש הפעולות בנפרד על `Shape`. רק אז קראו שוב את המשפטים.",
    "cs": "המחלקה `Shape` מוגדרת כמופשטת, כלומר כתובה לפניה המילה `abstract`.\nצריך למצוא איזה משפט נכון לגבי מחלקה כזו.\nהמשפטים עוסקים בשלוש פעולות. למשל, `Car c;` מגדיר משתנה, `new Car()` יוצר עצם, ו-`extends Car` יורש מהמחלקה.\nבדקו כל אחת משלוש הפעולות בנפרד על `Shape`. רק אז קראו שוב את המשפטים."
   },
   "h": {
    "java": [
     "איזה קוד היה רץ בפעולה המופשטת שלו?",
     "אז איך היינו בונים מערך של צורות?",
     "היא נוצרה בדיוק כדי שירשו ממנה.",
     null
    ],
    "cs": [
     "איזה קוד היה רץ בפעולה המופשטת שלו?",
     "אז איך היינו בונים מערך של צורות?",
     "היא נוצרה בדיוק כדי שירשו ממנה.",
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
    "java": "public class Animal\n{\n    public String speak() { return \"...\"; }\n}\npublic class Dog extends Animal\n{\n    @Override\n    public String speak() { return \"Woof\"; }\n    public String fetch() { return \"ball\"; }\n}\npublic class Cat extends Animal\n{\n    @Override\n    public String speak() { return \"Meow\"; }\n}\n\n// main\nAnimal a = new Animal();\nAnimal b = new Dog();\na = b;\nSystem.out.println(a.speak());",
    "cs": "public class Animal\n{\n    public virtual string Speak() { return \"...\"; }\n}\npublic class Dog : Animal\n{\n    public override string Speak() { return \"Woof\"; }\n    public string Fetch() { return \"ball\"; }\n}\npublic class Cat : Animal\n{\n    public override string Speak() { return \"Meow\"; }\n}\n\n// main\nAnimal a = new Animal();\nAnimal b = new Dog();\na = b;\nConsole.WriteLine(a.Speak());"
   },
   "opts": {
    "java": [
     "... Woof",
     "Woof",
     "Meow",
     "..."
    ],
    "cs": [
     "... Woof",
     "Woof",
     "Meow",
     "..."
    ]
   },
   "ans": 1,
   "why": {
    "java": "אחרי ההשמה a מפנה לעצם של b, שהוא כלב.",
    "cs": "אחרי ההשמה a מפנה לעצם של b, שהוא כלב."
   },
   "say": {
    "java": "יש כאן שני משתנים מטיפוס `Animal`, שמפנים לעצמים. אחר כך יש השמה ביניהם.\nצריך למצוא מה תדפיס השורה האחרונה ב-`main`.\nציירו ריבוע לכל משתנה ועיגול לכל עצם. ציירו חץ מכל משתנה לעצם שלו.\nעברו על השורות לפי הסדר ועדכנו את הציור אחרי כל שורה.",
    "cs": "יש כאן שני משתנים מטיפוס `Animal`, שמפנים לעצמים. אחר כך יש השמה ביניהם.\nצריך למצוא מה תדפיס השורה האחרונה ב-`main`.\nציירו ריבוע לכל משתנה ועיגול לכל עצם. ציירו חץ מכל משתנה לעצם שלו.\nעברו על השורות לפי הסדר ועדכנו את הציור אחרי כל שורה."
   },
   "h": {
    "java": [
     "יש הדפסה אחת.",
     null,
     "אין כאן חתול.",
     "לאן מפנה a אחרי השורה השלישית?"
    ],
    "cs": [
     "יש הדפסה אחת.",
     null,
     "אין כאן חתול.",
     "לאן מפנה a אחרי השורה השלישית?"
    ]
   }
  },
  {
   "q": {
    "java": "איך בודקים ב-C# שהעצם ש-a מפנה אליו הוא כלב?",
    "cs": "איך בודקים ב-C# שהעצם ש-a מפנה אליו הוא כלב?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "a is Dog",
     "Dog(a)",
     "a.Dog()",
     "a == Dog"
    ],
    "cs": [
     "a is Dog",
     "Dog(a)",
     "a.Dog()",
     "a == Dog"
    ]
   },
   "ans": 0,
   "why": {
    "java": "is מחזיר true אם העצם הוא מהסוג הזה או נגזרת שלו.",
    "cs": "is מחזיר true אם העצם הוא מהסוג הזה או נגזרת שלו."
   },
   "say": {
    "java": "יש משתנה `a` שמפנה לעצם. רוצים לדעת אם העצם הזה הוא כלב.\nצריך למצוא איזו כתיבה ב-C# עושה את הבדיקה הזו.\nבדיקה כזו צריכה לתת תשובה של `true` או `false`.\nעברו על האפשרויות אחת אחת. בכל אחת שאלו אם זו כתיבה חוקית ומה היא עושה.",
    "cs": "יש משתנה `a` שמפנה לעצם. רוצים לדעת אם העצם הזה הוא כלב.\nצריך למצוא איזו כתיבה ב-C# עושה את הבדיקה הזו.\nבדיקה כזו צריכה לתת תשובה של `true` או `false`.\nעברו על האפשרויות אחת אחת. בכל אחת שאלו אם זו כתיבה חוקית ומה היא עושה."
   },
   "h": {
    "java": [
     null,
     "כך נראית קריאה לפעולה.",
     "אין פעולה כזו.",
     "`==` משווה ערכים, ו-Dog הוא שם של מחלקה."
    ],
    "cs": [
     null,
     "כך נראית קריאה לפעולה.",
     "אין פעולה כזו.",
     "`==` משווה ערכים, ו-Dog הוא שם של מחלקה."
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
    "java": "public class A\n{\n    public String f() { return \"a\"; }\n}\npublic class B extends A\n{\n    @Override\n    public String f() { return \"b\"; }\n}\npublic class C extends B\n{\n    public String g() { return \"g\" + f(); }\n}\n\n// main\nA x = new C();\nSystem.out.println(x.f() + ((C) x).g());",
    "cs": "public class A\n{\n    public virtual string F() { return \"a\"; }\n}\npublic class B : A\n{\n    public override string F() { return \"b\"; }\n}\npublic class C : B\n{\n    public string G() { return \"g\" + F(); }\n}\n\n// main\nA x = new C();\nConsole.WriteLine(x.F() + ((C) x).G());"
   },
   "opts": {
    "java": [
     "aga",
     "bgb",
     "agb",
     "bga"
    ],
    "cs": [
     "aga",
     "bgb",
     "agb",
     "bga"
    ]
   },
   "ans": 1,
   "why": {
    "java": "ל-C אין `f` משלה, ולכן עולים אל B. גם בתוך `g` נבחרת אותה גרסה.",
    "cs": "ל-C אין `f` משלה, ולכן עולים אל B. גם בתוך `g` נבחרת אותה גרסה."
   },
   "say": {
    "java": "יש כאן שלוש מחלקות. `B` יורשת מ-`A`, ו-`C` יורשת מ-`B`. ב-`main` יוצרים עצם מסוג `C` ושומרים אותו במשתנה מסוג `A`.\nצריך למצוא איזו מחרוזת תודפס. הסימן `+` מחבר כאן מחרוזות, למשל `\"d\" + \"e\"` נותן `\"de\"`.\nהכתיבה `(C) x` אומרת להתייחס לעצם ש-`x` מצביע עליו כאל `C`.\nהתחילו מ-`x.f()`. רשמו מאיזה סוג העצם, וחפשו איזו `f` מופעלת עליו. אחר כך עברו אל `g`.",
    "cs": "יש כאן שלוש מחלקות. `B` יורשת מ-`A`, ו-`C` יורשת מ-`B`. ב-`main` יוצרים עצם מסוג `C` ושומרים אותו במשתנה מסוג `A`.\nצריך למצוא איזו מחרוזת תודפס. הסימן `+` מחבר כאן מחרוזות, למשל `\"d\" + \"e\"` נותן `\"de\"`.\nהכתיבה `(C) x` אומרת להתייחס לעצם ש-`x` מצביע עליו כאל `C`.\nהתחילו מ-`x.F()`. רשמו מאיזה סוג העצם, וחפשו איזו `f` מופעלת עליו. אחר כך עברו אל `g`."
   },
   "h": {
    "java": [
     "מתחילים מסוג העצם, C, ועולים.",
     null,
     "הקריאה הראשונה גם היא על עצם מסוג C.",
     "גם הקריאה שבתוך `g` היא על אותו עצם."
    ],
    "cs": [
     "מתחילים מסוג העצם, C, ועולים.",
     null,
     "הקריאה הראשונה גם היא על עצם מסוג C.",
     "גם הקריאה שבתוך `g` היא על אותו עצם."
    ]
   }
  },
  {
   "q": {
    "java": "מה קורה כשמריצים?",
    "cs": "מה קורה כשמריצים?"
   },
   "code": {
    "java": "public class Animal\n{\n    public String speak() { return \"...\"; }\n}\npublic class Dog extends Animal\n{\n    @Override\n    public String speak() { return \"Woof\"; }\n    public String fetch() { return \"ball\"; }\n}\npublic class Cat extends Animal\n{\n    @Override\n    public String speak() { return \"Meow\"; }\n}\n\n// main\nAnimal a = new Cat();\nDog d = (Dog) a;",
    "cs": "public class Animal\n{\n    public virtual string Speak() { return \"...\"; }\n}\npublic class Dog : Animal\n{\n    public override string Speak() { return \"Woof\"; }\n    public string Fetch() { return \"ball\"; }\n}\npublic class Cat : Animal\n{\n    public override string Speak() { return \"Meow\"; }\n}\n\n// main\nAnimal a = new Cat();\nDog d = (Dog) a;"
   },
   "opts": {
    "java": [
     "שגיאה בזמן הריצה",
     "החתול הופך לכלב",
     "d הוא null",
     "שגיאת הידור"
    ],
    "cs": [
     "שגיאה בזמן הריצה",
     "החתול הופך לכלב",
     "d הוא null",
     "שגיאת הידור"
    ]
   },
   "ans": 0,
   "why": {
    "java": "ההידור עובר, כי חיה יכולה להיות כלב. אבל בזמן הריצה העצם הוא חתול, וההמרה נכשלת.",
    "cs": "ההידור עובר, כי חיה יכולה להיות כלב. אבל בזמן הריצה העצם הוא חתול, וההמרה נכשלת."
   },
   "say": {
    "java": "יש כאן מחלקה `Animal` ושתי מחלקות שיורשות ממנה, `Dog` ו-`Cat`. ב-`main` יוצרים חיה ואז מעבירים אותה למשתנה נוסף.\nצריך להחליט מה קורה בשתי השורות של `main`: בזמן ההידור ובזמן ההרצה.\nכתיבה כמו `(Square) s` נקראת המרה. היא אומרת להתייחס לעצם ש-`s` מצביע עליו כאל `Square`.\nרשמו לכל משתנה את הסוג שלו. ליד `a` רשמו גם איזה עצם נוצר בפועל. אחר כך בדקו את ההמרה.",
    "cs": "יש כאן מחלקה `Animal` ושתי מחלקות שיורשות ממנה, `Dog` ו-`Cat`. ב-`main` יוצרים חיה ואז מעבירים אותה למשתנה נוסף.\nצריך להחליט מה קורה בשתי השורות של `main`: בזמן ההידור ובזמן ההרצה.\nכתיבה כמו `(Square) s` נקראת המרה. היא אומרת להתייחס לעצם ש-`s` מצביע עליו כאל `Square`.\nרשמו לכל משתנה את הסוג שלו. ליד `a` רשמו גם איזה עצם נוצר בפועל. אחר כך בדקו את ההמרה."
   },
   "h": {
    "java": [
     null,
     "המרה לא משנה את העצם.",
     "המרה כזו לא מחזירה null, היא נופלת.",
     "לפי טיפוס המשתנה, האם ההמרה אפשרית?"
    ],
    "cs": [
     null,
     "המרה לא משנה את העצם.",
     "המרה כזו לא מחזירה null, היא נופלת.",
     "לפי טיפוס המשתנה, האם ההמרה אפשרית?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public abstract class Shape\n{\n    public abstract int area();\n}\npublic class Square extends Shape\n{\n    private int a;\n    public Square(int a) { this.a = a; }\n    @Override\n    public int area() { return a * a; }\n}\npublic class Rect extends Shape\n{\n    private int w, h;\n    public Rect(int w, int h) { this.w = w; this.h = h; }\n    @Override\n    public int area() { return w * h; }\n}\n\n// main\nShape[] a = { new Square(4), new Rect(3, 6), new Square(2) };\nShape m = a[0];\nfor (int i = 1; i < a.length; i++)\n    if (a[i].area() > m.area())\n        m = a[i];\nSystem.out.println((m instanceof Rect ? \"rect\" : \"square\") + \" \" + m.area());",
    "cs": "public abstract class Shape\n{\n    public abstract int Area();\n}\npublic class Square : Shape\n{\n    private int a;\n    public Square(int a) { this.a = a; }\n    public override int Area() { return a * a; }\n}\npublic class Rect : Shape\n{\n    private int w, h;\n    public Rect(int w, int h) { this.w = w; this.h = h; }\n    public override int Area() { return w * h; }\n}\n\n// main\nShape[] a = { new Square(4), new Rect(3, 6), new Square(2) };\nShape m = a[0];\nfor (int i = 1; i < a.Length; i++)\n    if (a[i].Area() > m.Area())\n        m = a[i];\nConsole.WriteLine((m is Rect ? \"rect\" : \"square\") + \" \" + m.Area());"
   },
   "opts": {
    "java": [
     "rect 18",
     "rect 16",
     "square 16",
     "square 4"
    ],
    "cs": [
     "rect 18",
     "rect 16",
     "square 16",
     "square 4"
    ]
   },
   "ans": 0,
   "why": {
    "java": "השטחים הם 16, 18, 4. הגדול הוא המלבן.",
    "cs": "השטחים הם 16, 18, 4. הגדול הוא המלבן."
   },
   "say": {
    "java": "יש כאן מערך של צורות. הלולאה עוברת עליו ומשווה שטחים, והמשתנה `m` מצביע על אחת הצורות.\nצריך למצוא מה יודפס: מילה ואחריה מספר.\n`m instanceof Rect` בודק אם העצם הוא `Rect`. בכתיבה `x > 0 ? \"yes\" : \"no\"` מקבלים `\"yes\"` אם התנאי נכון, ו-`\"no\"` אם לא.\nרשמו בטבלה את השטח של כל צורה במערך. אחר כך עברו על הלולאה ועדכנו על מי `m` מצביע.",
    "cs": "יש כאן מערך של צורות. הלולאה עוברת עליו ומשווה שטחים, והמשתנה `m` מצביע על אחת הצורות.\nצריך למצוא מה יודפס: מילה ואחריה מספר.\n`m instanceof Rect` בודק אם העצם הוא `Rect`. בכתיבה `x > 0 ? \"yes\" : \"no\"` מקבלים `\"yes\"` אם התנאי נכון, ו-`\"no\"` אם לא.\nרשמו בטבלה את השטח של כל צורה במערך. אחר כך עברו על הלולאה ועדכנו על מי `m` מצביע."
   },
   "h": {
    "java": [
     null,
     "איזה עצם מפנה m בסוף, ומה השטח שלו?",
     "האם 18 גדול מ-16?",
     "m מתעדכן רק כשמוצאים גדול יותר."
    ],
    "cs": [
     null,
     "איזה עצם מפנה m בסוף, ומה השטח שלו?",
     "האם 18 גדול מ-16?",
     "m מתעדכן רק כשמוצאים גדול יותר."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class A\n{\n    public int f() { return 1; }\n    public int g() { return 10 * f(); }\n}\npublic class B extends A\n{\n    @Override\n    public int f() { return 2; }\n}\npublic class C extends B\n{\n    @Override\n    public int g() { return super.g() + 5; }\n}\n\n// main\nA[] z = { new A(), new B(), new C() };\nint s = 0;\nfor (int i = 0; i < z.length; i++)\n    s += z[i].g();\nSystem.out.println(s);",
    "cs": "public class A\n{\n    public virtual int F() { return 1; }\n    public virtual int G() { return 10 * F(); }\n}\npublic class B : A\n{\n    public override int F() { return 2; }\n}\npublic class C : B\n{\n    public override int G() { return base.G() + 5; }\n}\n\n// main\nA[] z = { new A(), new B(), new C() };\nint s = 0;\nfor (int i = 0; i < z.Length; i++)\n    s += z[i].G();\nConsole.WriteLine(s);"
   },
   "opts": {
    "java": [
     "35",
     "45",
     "50",
     "55"
    ],
    "cs": [
     "35",
     "45",
     "50",
     "55"
    ]
   },
   "ans": 3,
   "why": {
    "java": "10 עבור A, 20 עבור B, ו-25 עבור C.",
    "cs": "10 עבור A, 20 עבור B, ו-25 עבור C."
   },
   "say": {
    "java": "יש כאן שלוש מחלקות שיורשות זו מזו, ומערך עם עצם אחד מכל מחלקה. הלולאה מפעילה `g` על כל עצם ומצרפת את התוצאות ל-`s`.\nצריך למצוא איזה מספר יודפס.\n`s += 7` מוסיף 7 אל `s`. הקריאה `super.h()` מפעילה את הגרסה של `h` שבאה ממחלקת האב.\nהכינו טבלה עם שורה לכל עצם. התחילו מהעצם הראשון, ועקבו אחרי `g` ואחרי כל פעולה שהיא קוראת לה.",
    "cs": "יש כאן שלוש מחלקות שיורשות זו מזו, ומערך עם עצם אחד מכל מחלקה. הלולאה מפעילה `g` על כל עצם ומצרפת את התוצאות ל-`s`.\nצריך למצוא איזה מספר יודפס.\n`s += 7` מוסיף 7 אל `s`. הקריאה `super.h()` מפעילה את הגרסה של `h` שבאה ממחלקת האב.\nהכינו טבלה עם שורה לכל עצם. התחילו מהעצם הראשון, ועקבו אחרי `g` ואחרי כל פעולה שהיא קוראת לה."
   },
   "h": {
    "java": [
     "`g` של A קוראת ל-`f` של העצם.",
     "גם ב-C נבחרת `f` של B.",
     "C מוסיפה 5.",
     null
    ],
    "cs": [
     "`g` של A קוראת ל-`f` של העצם.",
     "גם ב-C נבחרת `f` של B.",
     "C מוסיפה 5.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "יש `Animal[] z` עם חיות שונות. איזה קוד מפעיל את `fetch` של כל הכלבים בלי ליפול?",
    "cs": "יש `Animal[] z` עם חיות שונות. איזה קוד מפעיל את `fetch` של כל הכלבים בלי ליפול?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "z[i].fetch();",
     "if (z[i] == Dog) z[i].fetch();",
     "((Dog) z[i]).fetch();",
     "if (z[i] instanceof Dog) ((Dog) z[i]).fetch();"
    ],
    "cs": [
     "z[i].fetch();",
     "if (z[i] == Dog) z[i].fetch();",
     "((Dog) z[i]).fetch();",
     "if (z[i] instanceof Dog) ((Dog) z[i]).fetch();"
    ]
   },
   "ans": 3,
   "why": {
    "java": "קודם בודקים, ורק אז ממירים. ב-C# כותבים `is` במקום `instanceof`.",
    "cs": "קודם בודקים, ורק אז ממירים. ב-C# כותבים `is` במקום `instanceof`."
   },
   "say": {
    "java": "יש מערך `z` של חיות מסוגים שונים. רק לכלבים יש כאן את הפעולה `fetch`.\nצריך לבחור קוד שמפעיל `fetch` על כל כלב במערך, ולא גורם לשגיאה.\n`x instanceof Square` בודק אם העצם הוא `Square`. כתיבה כמו `(Square) x` אומרת להתייחס לעצם כאל `Square`.\nדמיינו מערך קטן עם כלב וחתול. בדקו כל תשובה על כל אחד מהם: האם היא עוברת הידור, ומה קורה בהרצה.",
    "cs": "יש מערך `z` של חיות מסוגים שונים. רק לכלבים יש כאן את הפעולה `fetch`.\nצריך לבחור קוד שמפעיל `fetch` על כל כלב במערך, ולא גורם לשגיאה.\n`x instanceof Square` בודק אם העצם הוא `Square`. כתיבה כמו `(Square) x` אומרת להתייחס לעצם כאל `Square`.\nדמיינו מערך קטן עם כלב וחתול. בדקו כל תשובה על כל אחד מהם: האם היא עוברת הידור, ומה קורה בהרצה."
   },
   "h": {
    "java": [
     "לפי טיפוס המערך אין פעולה כזו.",
     "אי אפשר להשוות עצם לשם של מחלקה.",
     "מה יקרה כשנגיע לחתול?",
     null
    ],
    "cs": [
     "לפי טיפוס המערך אין פעולה כזו.",
     "אי אפשר להשוות עצם לשם של מחלקה.",
     "מה יקרה כשנגיע לחתול?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מחלקה `Circle` יורשת מ-`Shape` המופשטת, ואין בה `area`. מה יקרה?",
    "cs": "מחלקה `Circle` יורשת מ-`Shape` המופשטת, ואין בה `area`. מה יקרה?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "שגיאה רק כשקוראים ל-area",
     "השטח יהיה 0",
     "שגיאת הידור, אלא אם גם Circle מופשטת",
     "תרוץ הפעולה של Shape"
    ],
    "cs": [
     "שגיאה רק כשקוראים ל-area",
     "השטח יהיה 0",
     "שגיאת הידור, אלא אם גם Circle מופשטת",
     "תרוץ הפעולה של Shape"
    ]
   },
   "ans": 2,
   "why": {
    "java": "כל מחלקה רגילה חייבת לכתוב את כל הפעולות המופשטות שקיבלה.",
    "cs": "כל מחלקה רגילה חייבת לכתוב את כל הפעולות המופשטות שקיבלה."
   },
   "say": {
    "java": "`Shape` היא מחלקה מופשטת, כלומר מוגדרת עם המילה `abstract`. `Circle` יורשת ממנה, ולא כתובה בה פעולה בשם `area`.\nצריך להחליט מה יקרה במצב הזה.\nרשמו את הכותרות של שתי המחלקות. אחר כך היזכרו איך `area` מוגדרת ב-`Shape`, ומה זה אומר לגבי מחלקה יורשת.",
    "cs": "`Shape` היא מחלקה מופשטת, כלומר מוגדרת עם המילה `abstract`. `Circle` יורשת ממנה, ולא כתובה בה פעולה בשם `area`.\nצריך להחליט מה יקרה במצב הזה.\nרשמו את הכותרות של שתי המחלקות. אחר כך היזכרו איך `area` מוגדרת ב-`Shape`, ומה זה אומר לגבי מחלקה יורשת."
   },
   "h": {
    "java": [
     "המחשב בודק את זה מראש.",
     "אין ערך ברירת מחדל לפעולה.",
     null,
     "לפעולה המופשטת אין קוד."
    ],
    "cs": [
     "המחשב בודק את זה מראש.",
     "אין ערך ברירת מחדל לפעולה.",
     null,
     "לפעולה המופשטת אין קוד."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Animal\n{\n    public String speak() { return \"...\"; }\n}\npublic class Dog extends Animal\n{\n    @Override\n    public String speak() { return \"Woof\"; }\n    public String fetch() { return \"ball\"; }\n}\npublic class Cat extends Animal\n{\n    @Override\n    public String speak() { return \"Meow\"; }\n}\n\n// main\nAnimal a = new Dog();\nSystem.out.println((a instanceof Animal ? 1 : 0) + (a instanceof Dog ? 2 : 0) + (a instanceof Cat ? 4 : 0));",
    "cs": "public class Animal\n{\n    public virtual string Speak() { return \"...\"; }\n}\npublic class Dog : Animal\n{\n    public override string Speak() { return \"Woof\"; }\n    public string Fetch() { return \"ball\"; }\n}\npublic class Cat : Animal\n{\n    public override string Speak() { return \"Meow\"; }\n}\n\n// main\nAnimal a = new Dog();\nConsole.WriteLine((a is Animal ? 1 : 0) + (a is Dog ? 2 : 0) + (a is Cat ? 4 : 0));"
   },
   "opts": {
    "java": [
     "1",
     "2",
     "3",
     "7"
    ],
    "cs": [
     "1",
     "2",
     "3",
     "7"
    ]
   },
   "ans": 2,
   "why": {
    "java": "כלב הוא גם כלב וגם חיה, אבל לא חתול.",
    "cs": "כלב הוא גם כלב וגם חיה, אבל לא חתול."
   },
   "say": {
    "java": "יש כאן שלוש מחלקות של חיות. ב-`main` יוצרים חיה אחת ובודקים עליה שלוש בדיקות.\nצריך למצוא איזה מספר יודפס. זה סכום של שלושה חלקים.\n`x instanceof Square` בודק אם העצם הוא `Square`. בכתיבה `n > 0 ? 8 : 0` מקבלים 8 אם התנאי נכון, ו-0 אם לא.\nרשמו איזה עצם נוצר. אחר כך בדקו כל אחד משלושת החלקים בנפרד, ורשמו איזה מספר הוא נותן.",
    "cs": "יש כאן שלוש מחלקות של חיות. ב-`main` יוצרים חיה אחת ובודקים עליה שלוש בדיקות.\nצריך למצוא איזה מספר יודפס. זה סכום של שלושה חלקים.\n`x instanceof Square` בודק אם העצם הוא `Square`. בכתיבה `n > 0 ? 8 : 0` מקבלים 8 אם התנאי נכון, ו-0 אם לא.\nרשמו איזה עצם נוצר. אחר כך בדקו כל אחד משלושת החלקים בנפרד, ורשמו איזה מספר הוא נותן."
   },
   "h": {
    "java": [
     "העצם נוצר כ-`Dog`.",
     "הבדיקה מצליחה גם עבור מחלקת הבסיס.",
     null,
     "העצם הוא לא חתול."
    ],
    "cs": [
     "העצם נוצר כ-`Dog`.",
     "הבדיקה מצליחה גם עבור מחלקת הבסיס.",
     null,
     "העצם הוא לא חתול."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Animal\n{\n    public String speak() { return \"...\"; }\n}\npublic class Dog extends Animal\n{\n    @Override\n    public String speak() { return \"Woof\"; }\n    public String fetch() { return \"ball\"; }\n}\npublic class Cat extends Animal\n{\n    @Override\n    public String speak() { return \"Meow\"; }\n}\npublic class Vet\n{\n    public static String check(Animal a) { return a.speak() + \"!\"; }\n}\n\n// main\nSystem.out.println(Vet.check(new Cat()) + Vet.check(new Animal()));",
    "cs": "public class Animal\n{\n    public virtual string Speak() { return \"...\"; }\n}\npublic class Dog : Animal\n{\n    public override string Speak() { return \"Woof\"; }\n    public string Fetch() { return \"ball\"; }\n}\npublic class Cat : Animal\n{\n    public override string Speak() { return \"Meow\"; }\n}\npublic class Vet\n{\n    public static string Check(Animal a) { return a.Speak() + \"!\"; }\n}\n\n// main\nConsole.WriteLine(Vet.Check(new Cat()) + Vet.Check(new Animal()));"
   },
   "opts": {
    "java": [
     "Meow...!",
     "...!...!",
     "Meow!...!",
     "Meow!Meow!"
    ],
    "cs": [
     "Meow...!",
     "...!...!",
     "Meow!...!",
     "Meow!Meow!"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הפעולה מקבלת כל חיה, וכל עצם מגיב לפי הסוג שלו.",
    "cs": "הפעולה מקבלת כל חיה, וכל עצם מגיב לפי הסוג שלו."
   },
   "say": {
    "java": "יש כאן מחלקות של חיות, ומחלקה `Vet` עם פעולה `check`. הפעולה מקבלת חיה ומחזירה מחרוזת. ב-`main` קוראים לה פעמיים.\nצריך למצוא מה יודפס.\nהמילה `static` אומרת שקוראים לפעולה דרך שם המחלקה, בלי ליצור עצם `Vet`. הסימן `+` מחבר כאן מחרוזות.\nהתחילו מהקריאה הראשונה. רשמו איזה עצם נשלח אל `a`, ומה `check` מחזירה עבורו. אחר כך עשו את אותו הדבר לקריאה השנייה.",
    "cs": "יש כאן מחלקות של חיות, ומחלקה `Vet` עם פעולה `check`. הפעולה מקבלת חיה ומחזירה מחרוזת. ב-`main` קוראים לה פעמיים.\nצריך למצוא מה יודפס.\nהמילה `static` אומרת שקוראים לפעולה דרך שם המחלקה, בלי ליצור עצם `Vet`. הסימן `+` מחבר כאן מחרוזות.\nהתחילו מהקריאה הראשונה. רשמו איזה עצם נשלח אל `a`, ומה `check` מחזירה עבורו. אחר כך עשו את אותו הדבר לקריאה השנייה."
   },
   "h": {
    "java": [
     "סימן הקריאה נוסף בכל קריאה.",
     "טיפוס הפרמטר הוא `Animal`, אבל מה העצם שנשלח?",
     null,
     "העצם השני הוא חיה סתם."
    ],
    "cs": [
     "סימן הקריאה נוסף בכל קריאה.",
     "טיפוס הפרמטר הוא `Animal`, אבל מה העצם שנשלח?",
     null,
     "העצם השני הוא חיה סתם."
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
    "java": "public class A\n{\n    public String f(A x) { return \"1\"; }\n}\npublic class B extends A\n{\n    @Override\n    public String f(A x) { return \"2\"; }\n}\n\n// main\nA a = new B();\nB b = new B();\nA c = new A();\nSystem.out.println(a.f(c) + c.f(a) + b.f(a));",
    "cs": "public class A\n{\n    public virtual string F(A x) { return \"1\"; }\n}\npublic class B : A\n{\n    public override string F(A x) { return \"2\"; }\n}\n\n// main\nA a = new B();\nB b = new B();\nA c = new A();\nConsole.WriteLine(a.F(c) + c.F(a) + b.F(a));"
   },
   "opts": {
    "java": [
     "112",
     "211",
     "212",
     "222"
    ],
    "cs": [
     "112",
     "211",
     "212",
     "222"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הגרסה נבחרת לפי העצם שלפני הנקודה. הארגומנט לא משפיע כאן.",
    "cs": "הגרסה נבחרת לפי העצם שלפני הנקודה. הארגומנט לא משפיע כאן."
   },
   "say": {
    "java": "יש כאן מחלקה `A` ומחלקה `B` שיורשת ממנה. בשתיהן יש פעולה בשם `f` שמחזירה מחרוזת.\nצריך למצוא מה תדפיס השורה האחרונה. היא מחברת את התוצאות של שלוש קריאות ל-`f`.\nהסימן `+` בין מחרוזות מדביק אותן זו לזו. למשל `\"7\" + \"8\"` נותן `78`.\nהתחילו בטבלה. רשמו לכל משתנה את הטיפוס שלו ואת סוג העצם שנוצר בשבילו. אחר כך בדקו כל קריאה לבד.",
    "cs": "יש כאן מחלקה `A` ומחלקה `B` שיורשת ממנה. בשתיהן יש פעולה בשם `f` שמחזירה מחרוזת.\nצריך למצוא מה תדפיס השורה האחרונה. היא מחברת את התוצאות של שלוש קריאות ל-`f`.\nהסימן `+` בין מחרוזות מדביק אותן זו לזו. למשל `\"7\" + \"8\"` נותן `78`.\nהתחילו בטבלה. רשמו לכל משתנה את הטיפוס שלו ואת סוג העצם שנוצר בשבילו. אחר כך בדקו כל קריאה לבד."
   },
   "h": {
    "java": [
     "מה סוג העצם של a?",
     "בקריאה השלישית העצם שלפני הנקודה הוא b.",
     null,
     "בקריאה השנייה העצם שלפני הנקודה הוא c."
    ],
    "cs": [
     "מה סוג העצם של a?",
     "בקריאה השלישית העצם שלפני הנקודה הוא b.",
     null,
     "בקריאה השנייה העצם שלפני הנקודה הוא c."
    ]
   }
  },
  {
   "q": {
    "java": "הוסיפו למערכת סוג צורה חדש, `Triangle`. באיזה קוד צריך לשנות את לולאת החישוב?",
    "cs": "הוסיפו למערכת סוג צורה חדש, `Triangle`. באיזה קוד צריך לשנות את לולאת החישוב?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "באף אחד מהם",
     "בקוד שבודק את סוג כל עצם ומחשב לפיו",
     "בשניהם",
     "בקוד שקורא ל-area של כל צורה"
    ],
    "cs": [
     "באף אחד מהם",
     "בקוד שבודק את סוג כל עצם ומחשב לפיו",
     "בשניהם",
     "בקוד שקורא ל-area של כל צורה"
    ]
   },
   "ans": 1,
   "why": {
    "java": "קוד שקורא ל-`area` עובד גם עם סוגים שעוד לא נכתבו. קוד עם שרשרת של בדיקות סוג צריך תיקון בכל פעם.",
    "cs": "קוד שקורא ל-`area` עובד גם עם סוגים שעוד לא נכתבו. קוד עם שרשרת של בדיקות סוג צריך תיקון בכל פעם."
   },
   "say": {
    "java": "יש כאן מערכת עם כמה סוגי צורות. לולאה עוברת על הצורות ומחשבת את השטח שלהן.\nבדרך אחת הלולאה קוראת לפעולה `area` של כל צורה. בדרך אחרת היא בודקת מה סוג העצם ומחשבת לפי הסוג.\nמוסיפים סוג חדש בשם `Triangle`. צריך לבדוק, לגבי כל דרך, אם חייבים לשנות את הלולאה.\nכתבו לעצמכם לולאה קצרה בכל דרך, עבור עיגול ומלבן. אחר כך בדקו מה קורה בכל לולאה כשמגיע משולש.",
    "cs": "יש כאן מערכת עם כמה סוגי צורות. לולאה עוברת על הצורות ומחשבת את השטח שלהן.\nבדרך אחת הלולאה קוראת לפעולה `area` של כל צורה. בדרך אחרת היא בודקת מה סוג העצם ומחשבת לפי הסוג.\nמוסיפים סוג חדש בשם `Triangle`. צריך לבדוק, לגבי כל דרך, אם חייבים לשנות את הלולאה.\nכתבו לעצמכם לולאה קצרה בכל דרך, עבור עיגול ומלבן. אחר כך בדקו מה קורה בכל לולאה כשמגיע משולש."
   },
   "h": {
    "java": [
     "מה יעשה קוד שמכיר רק ריבוע ומלבן?",
     null,
     "אחד מהם לא מכיר כלל את הסוגים.",
     "כל צורה חדשה מביאה איתה את החישוב שלה."
    ],
    "cs": [
     "מה יעשה קוד שמכיר רק ריבוע ומלבן?",
     null,
     "אחד מהם לא מכיר כלל את הסוגים.",
     "כל צורה חדשה מביאה איתה את החישוב שלה."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public abstract class Emp\n{\n    protected int base1;\n    public Emp(int b) { base1 = b; }\n    public abstract int bonus();\n    public int pay() { return base1 + bonus(); }\n}\npublic class Seller extends Emp\n{\n    private int sales;\n    public Seller(int b, int s)\n    {\n        super(b);\n        sales = s;\n    }\n    @Override\n    public int bonus() { return sales * 10; }\n}\npublic class Boss extends Emp\n{\n    public Boss(int b)\n    {\n        super(b);\n    }\n    @Override\n    public int bonus() { return base1 / 2; }\n}\n\n// main\nEmp[] e = { new Seller(100, 3), new Boss(200) };\nSystem.out.println(e[0].pay() + e[1].pay());",
    "cs": "public abstract class Emp\n{\n    protected int base1;\n    public Emp(int b) { base1 = b; }\n    public abstract int Bonus();\n    public int Pay() { return base1 + Bonus(); }\n}\npublic class Seller : Emp\n{\n    private int sales;\n    public Seller(int b, int s) : base(b)\n    {\n        sales = s;\n    }\n    public override int Bonus() { return sales * 10; }\n}\npublic class Boss : Emp\n{\n    public Boss(int b) : base(b)\n    {\n    }\n    public override int Bonus() { return base1 / 2; }\n}\n\n// main\nEmp[] e = { new Seller(100, 3), new Boss(200) };\nConsole.WriteLine(e[0].Pay() + e[1].Pay());"
   },
   "opts": {
    "java": [
     "300",
     "330",
     "400",
     "430"
    ],
    "cs": [
     "300",
     "330",
     "400",
     "430"
    ]
   },
   "ans": 3,
   "why": {
    "java": "המוכר: 100 ועוד 30. המנהל: 200 ועוד 100. ביחד 430.",
    "cs": "המוכר: 100 ועוד 30. המנהל: 200 ועוד 100. ביחד 430."
   },
   "say": {
    "java": "יש כאן שני סוגי עובדים, `Seller` ו-`Boss`. שניהם יורשים מ-`Emp`. צריך למצוא מה יודפס, כלומר את סכום התוצאות של `pay` לשני העובדים.\nהמילה `abstract` לפני `bonus` אומרת שב-`Emp` אין לפעולה גוף. כל מחלקה יורשת כותבת אותה בעצמה. `super(b)` מפעיל את הבנאי של `Emp`.\nהסימן `/` בין מספרים שלמים נותן תוצאה שלמה. למשל `17 / 5` נותן `3`.\nהתחילו בעובד הראשון במערך. רשמו את ערכי התכונות שלו, ואז עקבו אחרי `pay` שלו.",
    "cs": "יש כאן שני סוגי עובדים, `Seller` ו-`Boss`. שניהם יורשים מ-`Emp`. צריך למצוא מה יודפס, כלומר את סכום התוצאות של `pay` לשני העובדים.\nהמילה `abstract` לפני `bonus` אומרת שב-`Emp` אין לפעולה גוף. כל מחלקה יורשת כותבת אותה בעצמה. `super(b)` מפעיל את הבנאי של `Emp`.\nהסימן `/` בין מספרים שלמים נותן תוצאה שלמה. למשל `17 / 5` נותן `3`.\nהתחילו בעובד הראשון במערך. רשמו את ערכי התכונות שלו, ואז עקבו אחרי `pay` שלו."
   },
   "h": {
    "java": [
     "הבונוס מתווסף בתוך `pay`.",
     "גם למנהל יש בונוס.",
     "גם למוכר יש בונוס.",
     null
    ],
    "cs": [
     "הבונוס מתווסף בתוך `pay`.",
     "גם למנהל יש בונוס.",
     "גם למוכר יש בונוס.",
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
    "java": "public class Animal\n{\n    public String speak() { return \"...\"; }\n}\npublic class Dog extends Animal\n{\n    @Override\n    public String speak() { return \"Woof\"; }\n    public String fetch() { return \"ball\"; }\n}\npublic class Cat extends Animal\n{\n    @Override\n    public String speak() { return \"Meow\"; }\n}\npublic class Puppy extends Dog\n{\n    @Override\n    public String speak() { return super.speak() + \"?\"; }\n}\n\n// main\nAnimal[] z = { new Puppy(), new Dog(), new Cat() };\nint c = 0;\nfor (int i = 0; i < z.length; i++) {\n    if (z[i] instanceof Dog)\n        c += 10;\n    if (z[i] instanceof Puppy)\n        c++;\n}\nSystem.out.println(c);",
    "cs": "public class Animal\n{\n    public virtual string Speak() { return \"...\"; }\n}\npublic class Dog : Animal\n{\n    public override string Speak() { return \"Woof\"; }\n    public string Fetch() { return \"ball\"; }\n}\npublic class Cat : Animal\n{\n    public override string Speak() { return \"Meow\"; }\n}\npublic class Puppy : Dog\n{\n    public override string Speak() { return base.Speak() + \"?\"; }\n}\n\n// main\nAnimal[] z = { new Puppy(), new Dog(), new Cat() };\nint c = 0;\nfor (int i = 0; i < z.Length; i++) {\n    if (z[i] is Dog)\n        c += 10;\n    if (z[i] is Puppy)\n        c++;\n}\nConsole.WriteLine(c);"
   },
   "opts": {
    "java": [
     "11",
     "12",
     "20",
     "21"
    ],
    "cs": [
     "11",
     "12",
     "20",
     "21"
    ]
   },
   "ans": 3,
   "why": {
    "java": "גור הוא גם כלב, ולכן הוא נספר בשתי הבדיקות. כלב רגיל הוא לא גור.",
    "cs": "גור הוא גם כלב, ולכן הוא נספר בשתי הבדיקות. כלב רגיל הוא לא גור."
   },
   "say": {
    "java": "יש כאן מערך של חיות מסוגים שונים. לולאה עוברת עליהן ומעדכנת את המשתנה `c`. צריך למצוא מה הערך של `c` שיודפס.\nהביטוי `x instanceof Car` בודק אם העצם `x` הוא `Car`. התשובה היא `true` או `false`.\n`k += 5` מוסיף 5 למשתנה `k`. `k++` מוסיף לו 1.\nרשמו טבלה עם `i`, סוג העצם ב-`z[i]` והערך של `c`. התחילו ב-`c` שווה 0 ועברו על הסיבוב הראשון.",
    "cs": "יש כאן מערך של חיות מסוגים שונים. לולאה עוברת עליהן ומעדכנת את המשתנה `c`. צריך למצוא מה הערך של `c` שיודפס.\nהביטוי `x instanceof Car` בודק אם העצם `x` הוא `Car`. התשובה היא `true` או `false`.\n`k += 5` מוסיף 5 למשתנה `k`. `k++` מוסיף לו 1.\nרשמו טבלה עם `i`, סוג העצם ב-`z[i]` והערך של `c`. התחילו ב-`c` שווה 0 ועברו על הסיבוב הראשון."
   },
   "h": {
    "java": [
     "האם גור הוא כלב?",
     "כמה עצמים עוברים את הבדיקה הראשונה?",
     "הבדיקה השנייה מצליחה פעם אחת.",
     null
    ],
    "cs": [
     "האם גור הוא כלב?",
     "כמה עצמים עוברים את הבדיקה הראשונה?",
     "הבדיקה השנייה מצליחה פעם אחת.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה הבעיה בסדר הבדיקות?",
    "cs": "מה הבעיה בסדר הבדיקות?"
   },
   "code": {
    "java": "if (a instanceof Animal)\n    return 1;\nif (a instanceof Dog)\n    return 2;\nreturn 0;",
    "cs": "if (a is Animal)\n    return 1;\nif (a is Dog)\n    return 2;\nreturn 0;"
   },
   "opts": {
    "java": [
     "כלב יחזיר 0",
     "הקוד לא עובר הידור",
     "אין בעיה",
     "כלב תמיד יחזיר 1, כי הוא גם חיה"
    ],
    "cs": [
     "כלב יחזיר 0",
     "הקוד לא עובר הידור",
     "אין בעיה",
     "כלב תמיד יחזיר 1, כי הוא גם חיה"
    ]
   },
   "ans": 3,
   "why": {
    "java": "בודקים קודם את הסוג המדויק ביותר, ורק אחר כך את הכללי.",
    "cs": "בודקים קודם את הסוג המדויק ביותר, ורק אחר כך את הכללי."
   },
   "say": {
    "java": "יש כאן קוד שבודק מה הסוג של העצם `a`, ומחזיר מספר לפי התוצאה. `Dog` הוא מחלקה שיורשת מ-`Animal`.\nצריך לקבוע אם הסדר של שתי הבדיקות גורם לבעיה. אם כן, צריך למצוא איזו בעיה.\nהביטוי `x instanceof Car` בודק אם העצם `x` הוא `Car`.\nבחרו כמה עצמים מסוגים שונים. לכל אחד עברו על הקוד שורה אחרי שורה ורשמו מה מוחזר.",
    "cs": "יש כאן קוד שבודק מה הסוג של העצם `a`, ומחזיר מספר לפי התוצאה. `Dog` הוא מחלקה שיורשת מ-`Animal`.\nצריך לקבוע אם הסדר של שתי הבדיקות גורם לבעיה. אם כן, צריך למצוא איזו בעיה.\nהביטוי `x instanceof Car` בודק אם העצם `x` הוא `Car`.\nבחרו כמה עצמים מסוגים שונים. לכל אחד עברו על הקוד שורה אחרי שורה ורשמו מה מוחזר."
   },
   "h": {
    "java": [
     "כלב לא מגיע לשורה האחרונה.",
     "התחביר תקין.",
     "מה תחזיר הבדיקה הראשונה עבור כלב?",
     null
    ],
    "cs": [
     "כלב לא מגיע לשורה האחרונה.",
     "התחביר תקין.",
     "מה תחזיר הבדיקה הראשונה עבור כלב?",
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
    "java": "public class N\n{\n    public int val() { return 0; }\n}\npublic class Num extends N\n{\n    private int v;\n    public Num(int v) { this.v = v; }\n    @Override\n    public int val() { return v; }\n}\npublic class Add extends N\n{\n    private N l, r;\n    public Add(N l, N r) { this.l = l; this.r = r; }\n    @Override\n    public int val() { return l.val() + r.val(); }\n}\npublic class Mul extends N\n{\n    private N l, r;\n    public Mul(N l, N r) { this.l = l; this.r = r; }\n    @Override\n    public int val() { return l.val() * r.val(); }\n}\n\n// main\nN e = new Add(new Num(2), new Mul(new Num(3), new Add(new Num(4), new N())));\nSystem.out.println(e.val());",
    "cs": "public class N\n{\n    public virtual int Val() { return 0; }\n}\npublic class Num : N\n{\n    private int v;\n    public Num(int v) { this.v = v; }\n    public override int Val() { return v; }\n}\npublic class Add : N\n{\n    private N l, r;\n    public Add(N l, N r) { this.l = l; this.r = r; }\n    public override int Val() { return l.Val() + r.Val(); }\n}\npublic class Mul : N\n{\n    private N l, r;\n    public Mul(N l, N r) { this.l = l; this.r = r; }\n    public override int Val() { return l.Val() * r.Val(); }\n}\n\n// main\nN e = new Add(new Num(2), new Mul(new Num(3), new Add(new Num(4), new N())));\nConsole.WriteLine(e.Val());"
   },
   "opts": {
    "java": [
     "0",
     "9",
     "14",
     "20"
    ],
    "cs": [
     "0",
     "9",
     "14",
     "20"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הביטוי הוא 2 ועוד 3 כפול הסכום של 4 ו-0. כל צומת מחשב את עצמו לפי הסוג שלו.",
    "cs": "הביטוי הוא 2 ועוד 3 כפול הסכום של 4 ו-0. כל צומת מחשב את עצמו לפי הסוג שלו."
   },
   "say": {
    "java": "יש כאן עצמים שבנויים זה בתוך זה, כמו תרגיל בחשבון. `Num` שומר מספר, `Add` מחבר שני חלקים ו-`Mul` כופל שני חלקים.\nצריך למצוא מה יחזיר `e.val()`.\nהסימן `*` הוא כפל. למשל `6 * 7` נותן `42`.\nציירו את המבנה. כתבו למעלה את ה-`Add` החיצוני, ומתחתיו את שני החלקים שהוא קיבל. המשיכו כך עם כל חלק.",
    "cs": "יש כאן עצמים שבנויים זה בתוך זה, כמו תרגיל בחשבון. `Num` שומר מספר, `Add` מחבר שני חלקים ו-`Mul` כופל שני חלקים.\nצריך למצוא מה יחזיר `e.Val()`.\nהסימן `*` הוא כפל. למשל `6 * 7` נותן `42`.\nציירו את המבנה. כתבו למעלה את ה-`Add` החיצוני, ומתחתיו את שני החלקים שהוא קיבל. המשיכו כך עם כל חלק."
   },
   "h": {
    "java": [
     "רק העצם האחרון מחזיר 0.",
     "אחד הצמתים מכפיל.",
     null,
     "מה מוכפל במה? ההכפלה היא בתוך החיבור."
    ],
    "cs": [
     "רק העצם האחרון מחזיר 0.",
     "אחד הצמתים מכפיל.",
     null,
     "מה מוכפל במה? ההכפלה היא בתוך החיבור."
    ]
   }
  },
  {
   "q": {
    "java": "כדי שהפעולה הדורסת תרוץ ב-C# גם דרך משתנה מטיפוס הבסיס, מה צריך להיות בקוד?",
    "cs": "כדי שהפעולה הדורסת תרוץ ב-C# גם דרך משתנה מטיפוס הבסיס, מה צריך להיות בקוד?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "virtual בבסיס ו-override בנגזרת",
     "override בבסיס ו-virtual בנגזרת",
     "public בשתיהן, וזה מספיק",
     "static בשתיהן"
    ],
    "cs": [
     "virtual בבסיס ו-override בנגזרת",
     "override בבסיס ו-virtual בנגזרת",
     "public בשתיהן, וזה מספיק",
     "static בשתיהן"
    ]
   },
   "ans": 0,
   "why": {
    "java": "ב-Java כל פעולה רגילה היא וירטואלית כברירת מחדל. ב-C# צריך לכתוב זאת במפורש.",
    "cs": "ב-Java כל פעולה רגילה היא וירטואלית כברירת מחדל. ב-C# צריך לכתוב זאת במפורש."
   },
   "say": {
    "java": "השאלה היא על C#. יש מחלקת בסיס ומחלקה נגזרת שיורשת ממנה. הנגזרת כותבת מחדש פעולה של הבסיס, וזה נקרא לדרוס.\nמשתנה מטיפוס הבסיס יכול להחזיק עצם של הנגזרת, למשל `Shape s = new Circle();`.\nצריך למצוא אילו מילים לכתוב בקוד, כדי שקריאה דרך משתנה כזה תריץ את הפעולה של הנגזרת.\nכתבו שתי מחלקות קצרות עם פעולה באותו שם. אחר כך בדקו איזו מילה מהתשובות מתאימה לכל פעולה.",
    "cs": "השאלה היא על C#. יש מחלקת בסיס ומחלקה נגזרת שיורשת ממנה. הנגזרת כותבת מחדש פעולה של הבסיס, וזה נקרא לדרוס.\nמשתנה מטיפוס הבסיס יכול להחזיק עצם של הנגזרת, למשל `Shape s = new Circle();`.\nצריך למצוא אילו מילים לכתוב בקוד, כדי שקריאה דרך משתנה כזה תריץ את הפעולה של הנגזרת.\nכתבו שתי מחלקות קצרות עם פעולה באותו שם. אחר כך בדקו איזו מילה מהתשובות מתאימה לכל פעולה."
   },
   "h": {
    "java": [
     null,
     "מי מרשה לשנות, ומי משנה?",
     "בלי המילים האלה הגרסה נבחרת לפי טיפוס המשתנה.",
     "פעולת `static` לא שייכת לעצם."
    ],
    "cs": [
     null,
     "מי מרשה לשנות, ומי משנה?",
     "בלי המילים האלה הגרסה נבחרת לפי טיפוס המשתנה.",
     "פעולת `static` לא שייכת לעצם."
    ]
   }
  },
  {
   "q": {
    "java": "בפעולה `equals` של `Point` הפרמטר הוא מטיפוס כללי. מה הסדר הנכון?",
    "cs": "בפעולה `equals` של `Point` הפרמטר הוא מטיפוס כללי. מה הסדר הנכון?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "ממירים, בודקים שהעצם הוא Point, ומשווים",
     "בודקים שהעצם הוא Point, ממירים, ומשווים תכונות",
     "משווים עם == ומחזירים את התוצאה",
     "משווים תכונות ואז ממירים"
    ],
    "cs": [
     "ממירים, בודקים שהעצם הוא Point, ומשווים",
     "בודקים שהעצם הוא Point, ממירים, ומשווים תכונות",
     "משווים עם == ומחזירים את התוצאה",
     "משווים תכונות ואז ממירים"
    ]
   },
   "ans": 1,
   "why": {
    "java": "המרה לפני הבדיקה תפיל את התוכנית כשהעצם מסוג אחר.",
    "cs": "המרה לפני הבדיקה תפיל את התוכנית כשהעצם מסוג אחר."
   },
   "say": {
    "java": "הפעולה `equals` בודקת אם שני עצמים נחשבים שווים. כאן היא במחלקה `Point`. הפרמטר שלה יכול להיות עצם מכל סוג.\nצריך למצוא אילו צעדים לעשות בתוך הפעולה, ובאיזה סדר.\nלהמיר זה להגיד לקוד להתייחס לעצם כאל סוג מסוים. למשל `(Dog)a` ממיר את `a` ל-`Dog`.\nקחו כל תשובה ובצעו את הצעדים שלה לפי הסדר. נסו את זה עם כמה עצמים שונים בתור פרמטר.",
    "cs": "הפעולה `equals` בודקת אם שני עצמים נחשבים שווים. כאן היא במחלקה `Point`. הפרמטר שלה יכול להיות עצם מכל סוג.\nצריך למצוא אילו צעדים לעשות בתוך הפעולה, ובאיזה סדר.\nלהמיר זה להגיד לקוד להתייחס לעצם כאל סוג מסוים. למשל `(Dog)a` ממיר את `a` ל-`Dog`.\nקחו כל תשובה ובצעו את הצעדים שלה לפי הסדר. נסו את זה עם כמה עצמים שונים בתור פרמטר."
   },
   "h": {
    "java": [
     "מה יקרה אם העצם הוא לא נקודה?",
     null,
     "`==` בודק אם זה אותו עצם בדיוק.",
     "איך ניגשים ל-x בלי המרה?"
    ],
    "cs": [
     "מה יקרה אם העצם הוא לא נקודה?",
     null,
     "`==` בודק אם זה אותו עצם בדיוק.",
     "איך ניגשים ל-x בלי המרה?"
    ]
   }
  }
 ]
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

// made by units/engine.py from units/linked-list.py: change it there
"use strict";
const LEVELS = [
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(3, new Node<Integer>(6, new Node<Integer>(9)));\nSystem.out.println(p.getNext().getValue());",
    "cs": "Node<int> p = new Node<int>(3, new Node<int>(6, new Node<int>(9)));\nConsole.WriteLine(p.GetNext().GetValue());"
   },
   "opts": {
    "java": [
     "3",
     "6",
     "9",
     "18"
    ],
    "cs": [
     "3",
     "6",
     "9",
     "18"
    ]
   },
   "ans": 1,
   "why": {
    "java": "p מפנה אל 3, והבאה אחריו היא 6.",
    "cs": "p מפנה אל 3, והבאה אחריו היא 6."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה הערך של p עצמו. כמה פעמים מתקדמים?",
     null,
     "כמה פעמים כתוב `getNext()`?",
     "אין כאן חיבור."
    ],
    "cs": [
     "זה הערך של p עצמו. כמה פעמים מתקדמים?",
     null,
     "כמה פעמים כתוב `GetNext()`?",
     "אין כאן חיבור."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(3, new Node<Integer>(6, new Node<Integer>(9)));\np = p.getNext();\np = p.getNext();\nSystem.out.println(p.getValue());",
    "cs": "Node<int> p = new Node<int>(3, new Node<int>(6, new Node<int>(9)));\np = p.GetNext();\np = p.GetNext();\nConsole.WriteLine(p.GetValue());"
   },
   "opts": {
    "java": [
     "9",
     "null",
     "3",
     "6"
    ],
    "cs": [
     "9",
     "null",
     "3",
     "6"
    ]
   },
   "ans": 0,
   "why": {
    "java": "p התקדם פעמיים: מ-3 אל 6 ומ-6 אל 9.",
    "cs": "p התקדם פעמיים: מ-3 אל 6 ומ-6 אל 9."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "אחרי 9 יש `null`. האם הגענו אליו?",
     "האם p נשאר בהתחלה?",
     "ספרו את השורות שמזיזות את p."
    ],
    "cs": [
     null,
     "אחרי 9 יש `null`. האם הגענו אליו?",
     "האם p נשאר בהתחלה?",
     "ספרו את השורות שמזיזות את p."
    ]
   }
  },
  {
   "q": {
    "java": "כמה חוליות יש ברשימה?",
    "cs": "כמה חוליות יש ברשימה?"
   },
   "code": {
    "java": "Node<Integer> a = new Node<Integer>(1);\nNode<Integer> b = new Node<Integer>(2);\na.setNext(b);\nb.setNext(new Node<Integer>(3));",
    "cs": "Node<int> a = new Node<int>(1);\nNode<int> b = new Node<int>(2);\na.SetNext(b);\nb.SetNext(new Node<int>(3));"
   },
   "opts": {
    "java": [
     "1",
     "2",
     "3",
     "4"
    ],
    "cs": [
     "1",
     "2",
     "3",
     "4"
    ]
   },
   "ans": 2,
   "why": {
    "java": "a מפנה אל b, ו-b מפנה אל חוליה שלישית שנוצרה ישר בתוך הקריאה.",
    "cs": "a מפנה אל b, ו-b מפנה אל חוליה שלישית שנוצרה ישר בתוך הקריאה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "עקבו אחרי החיצים מ-a.",
     "כמה פעמים כתוב `new`?",
     null,
     "`null` בסוף הוא לא חוליה."
    ],
    "cs": [
     "עקבו אחרי החיצים מ-a.",
     "כמה פעמים כתוב `new`?",
     null,
     "`null` בסוף הוא לא חוליה."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(2, new Node<Integer>(5, new Node<Integer>(1)));\nint s = 0;\nwhile (p != null) {\n    s += p.getValue();\n    p = p.getNext();\n}\nSystem.out.println(s);",
    "cs": "Node<int> p = new Node<int>(2, new Node<int>(5, new Node<int>(1)));\nint s = 0;\nwhile (p != null) {\n    s += p.GetValue();\n    p = p.GetNext();\n}\nConsole.WriteLine(s);"
   },
   "opts": {
    "java": [
     "2",
     "3",
     "7",
     "8"
    ],
    "cs": [
     "2",
     "3",
     "7",
     "8"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הלולאה עוברת על כל החוליות עד `null`: 2 ועוד 5 ועוד 1.",
    "cs": "הלולאה עוברת על כל החוליות עד `null`: 2 ועוד 5 ועוד 1."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כמה סיבובים עושה הלולאה?",
     "מחברים ערכים, ולא סופרים חוליות.",
     "האם החוליה האחרונה נספרת? התנאי הוא `p != null`.",
     null
    ],
    "cs": [
     "כמה סיבובים עושה הלולאה?",
     "מחברים ערכים, ולא סופרים חוליות.",
     "האם החוליה האחרונה נספרת? התנאי הוא `p != null`.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה קורה כשהרשימה p היא `null` ומריצים את השורה?",
    "cs": "מה קורה כשהרשימה p היא `null` ומריצים את השורה?"
   },
   "code": {
    "java": "int x = p.getValue();",
    "cs": "int x = p.GetValue();"
   },
   "opts": {
    "java": [
     "לא קורה דבר",
     "שגיאה בזמן הריצה",
     "x מקבל null",
     "x מקבל 0"
    ],
    "cs": [
     "לא קורה דבר",
     "שגיאה בזמן הריצה",
     "x מקבל null",
     "x מקבל 0"
    ]
   },
   "ans": 1,
   "why": {
    "java": "אין חוליה, ולכן אין ממי לבקש ערך. בודקים קודם ש-p הוא לא `null`.",
    "cs": "אין חוליה, ולכן אין ממי לבקש ערך. בודקים קודם ש-p הוא לא `null`."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "השורה חייבת לחשב ערך. ממי?",
     null,
     "x הוא מסוג `int`. האם הוא יכול להיות null?",
     "0 הוא ערך אמיתי. מאיפה הוא יבוא?"
    ],
    "cs": [
     "השורה חייבת לחשב ערך. ממי?",
     null,
     "x הוא מסוג `int`. האם הוא יכול להיות null?",
     "0 הוא ערך אמיתי. מאיפה הוא יבוא?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(1, new Node<Integer>(2));\nNode<Integer> q = new Node<Integer>(0, p);\nSystem.out.println(q.getValue() + \" \" + q.getNext().getValue());",
    "cs": "Node<int> p = new Node<int>(1, new Node<int>(2));\nNode<int> q = new Node<int>(0, p);\nConsole.WriteLine(q.GetValue() + \" \" + q.GetNext().GetValue());"
   },
   "opts": {
    "java": [
     "1 2",
     "2 0",
     "0 2",
     "0 1"
    ],
    "cs": [
     "1 2",
     "2 0",
     "0 2",
     "0 1"
    ]
   },
   "ans": 3,
   "why": {
    "java": "החוליה החדשה 0 מפנה אל p, ולכן היא תחילת הרשימה החדשה: 0, 1, 2.",
    "cs": "החוליה החדשה 0 מפנה אל p, ולכן היא תחילת הרשימה החדשה: 0, 1, 2."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "q היא החוליה החדשה. מה הערך שלה?",
     "החוליה החדשה נוספה בהתחלה, ולא בסוף.",
     "לאן מפנה החוליה החדשה?",
     null
    ],
    "cs": [
     "q היא החוליה החדשה. מה הערך שלה?",
     "החוליה החדשה נוספה בהתחלה, ולא בסוף.",
     "לאן מפנה החוליה החדשה?",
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
    "java": "Node<Integer> p = new Node<Integer>(8, new Node<Integer>(3));\np.setValue(5);\nwhile (p != null) {\n    System.out.print(p.getValue() + \" \");\n    p = p.getNext();\n}",
    "cs": "Node<int> p = new Node<int>(8, new Node<int>(3));\np.SetValue(5);\nwhile (p != null) {\n    Console.Write(p.GetValue() + \" \");\n    p = p.GetNext();\n}"
   },
   "opts": {
    "java": [
     "8 3",
     "5 3",
     "8 5",
     "5 8 3"
    ],
    "cs": [
     "8 3",
     "5 3",
     "8 5",
     "5 8 3"
    ]
   },
   "ans": 1,
   "why": {
    "java": "הפעולה מחליפה את הערך בחוליה הקיימת, ולא מוסיפה חוליה.",
    "cs": "הפעולה מחליפה את הערך בחוליה הקיימת, ולא מוסיפה חוליה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "הערך של p השתנה לפני ההדפסה.",
     null,
     "על איזו חוליה הופעל השינוי?",
     "האם נוצרה כאן חוליה חדשה?"
    ],
    "cs": [
     "הערך של p השתנה לפני ההדפסה.",
     null,
     "על איזו חוליה הופעל השינוי?",
     "האם נוצרה כאן חוליה חדשה?"
    ]
   }
  },
  {
   "q": {
    "java": "איזה ערך ידפיס `10`?",
    "cs": "איזה ערך ידפיס `10`?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(?, new Node<Integer>(4));\nSystem.out.println(p.getValue() + p.getNext().getValue());",
    "cs": "Node<int> p = new Node<int>(?, new Node<int>(4));\nConsole.WriteLine(p.GetValue() + p.GetNext().GetValue());"
   },
   "opts": {
    "java": [
     "4",
     "6",
     "10",
     "14"
    ],
    "cs": [
     "4",
     "6",
     "10",
     "14"
    ]
   },
   "ans": 1,
   "why": {
    "java": "מחברים את הערך הראשון ל-4.",
    "cs": "מחברים את הערך הראשון ל-4."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כמה זה 4 ועוד 4?",
     null,
     "כמה זה 10 ועוד 4?",
     "הסכום צריך להיות 10."
    ],
    "cs": [
     "כמה זה 4 ועוד 4?",
     null,
     "כמה זה 10 ועוד 4?",
     "הסכום צריך להיות 10."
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
    "java": "Node<Integer> p = new Node<Integer>(1, new Node<Integer>(2, new Node<Integer>(3, new Node<Integer>(4))));\np.setNext(p.getNext().getNext());\nwhile (p != null) {\n    System.out.print(p.getValue() + \" \");\n    p = p.getNext();\n}",
    "cs": "Node<int> p = new Node<int>(1, new Node<int>(2, new Node<int>(3, new Node<int>(4))));\np.SetNext(p.GetNext().GetNext());\nwhile (p != null) {\n    Console.Write(p.GetValue() + \" \");\n    p = p.GetNext();\n}"
   },
   "opts": {
    "java": [
     "1 3 4",
     "1 2 3 4",
     "1 2 4",
     "3 4"
    ],
    "cs": [
     "1 3 4",
     "1 2 3 4",
     "1 2 4",
     "3 4"
    ]
   },
   "ans": 0,
   "why": {
    "java": "1 מפנה עכשיו ישר אל 3, ולכן 2 נמחקה מהרשימה.",
    "cs": "1 מפנה עכשיו ישר אל 3, ולכן 2 נמחקה מהרשימה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "ההפניה של 1 השתנתה.",
     "על מי מדלגים: מה בא אחרי p?",
     "p עצמו עדיין מפנה אל 1."
    ],
    "cs": [
     null,
     "ההפניה של 1 השתנתה.",
     "על מי מדלגים: מה בא אחרי p?",
     "p עצמו עדיין מפנה אל 1."
    ]
   }
  },
  {
   "q": {
    "java": "המתכנת רצה להכניס 2 בין 1 ל-3. מה יודפס בפועל?",
    "cs": "המתכנת רצה להכניס 2 בין 1 ל-3. מה יודפס בפועל?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(1, new Node<Integer>(3));\nNode<Integer> x = new Node<Integer>(2);\np.setNext(x);\nx.setNext(p.getNext());\nSystem.out.println(p.getNext().getNext().getValue());",
    "cs": "Node<int> p = new Node<int>(1, new Node<int>(3));\nNode<int> x = new Node<int>(2);\np.SetNext(x);\nx.SetNext(p.GetNext());\nConsole.WriteLine(p.GetNext().GetNext().GetValue());"
   },
   "opts": {
    "java": [
     "1",
     "2",
     "null",
     "3"
    ],
    "cs": [
     "1",
     "2",
     "null",
     "3"
    ]
   },
   "ans": 1,
   "why": {
    "java": "אחרי השורה הראשונה הבאה של p היא x. אז השורה השנייה גורמת ל-x להפנות אל עצמו, והחוליה 3 אבדה. קודם מחברים את החדשה.",
    "cs": "אחרי השורה הראשונה הבאה של p היא x. אז השורה השנייה גורמת ל-x להפנות אל עצמו, והחוליה 3 אבדה. קודם מחברים את החדשה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אף אחד לא מפנה בחזרה אל 1.",
     null,
     "אל מי מפנה x? בדקו מה הייתה הבאה של p באותו רגע.",
     "זה מה שהמתכנת רצה. מה מחזירה `p.getNext()` בשורה השנייה?"
    ],
    "cs": [
     "אף אחד לא מפנה בחזרה אל 1.",
     null,
     "אל מי מפנה x? בדקו מה הייתה הבאה של p באותו רגע.",
     "זה מה שהמתכנת רצה. מה מחזירה `p.GetNext()` בשורה השנייה?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(4, new Node<Integer>(9, new Node<Integer>(2, new Node<Integer>(7))));\nint m = p.getValue();\nwhile (p != null) {\n    if (p.getValue() < m)\n        m = p.getValue();\n    p = p.getNext();\n}\nSystem.out.println(m);",
    "cs": "Node<int> p = new Node<int>(4, new Node<int>(9, new Node<int>(2, new Node<int>(7))));\nint m = p.GetValue();\nwhile (p != null) {\n    if (p.GetValue() < m)\n        m = p.GetValue();\n    p = p.GetNext();\n}\nConsole.WriteLine(m);"
   },
   "opts": {
    "java": [
     "2",
     "4",
     "7",
     "9"
    ],
    "cs": [
     "2",
     "4",
     "7",
     "9"
    ]
   },
   "ans": 0,
   "why": {
    "java": "הלולאה שומרת את הערך הקטן ביותר ברשימה.",
    "cs": "הלולאה שומרת את הערך הקטן ביותר ברשימה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "זה הערך ההתחלתי. האם מצאנו קטן ממנו?",
     "זה הערך האחרון, ולא הקטן ביותר.",
     "בדקו את כיוון הסימן בתנאי."
    ],
    "cs": [
     null,
     "זה הערך ההתחלתי. האם מצאנו קטן ממנו?",
     "זה הערך האחרון, ולא הקטן ביותר.",
     "בדקו את כיוון הסימן בתנאי."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(5, new Node<Integer>(6, new Node<Integer>(7)));\nwhile (p.hasNext()) {\n    System.out.print(p.getValue() + \" \");\n    p = p.getNext();\n}",
    "cs": "Node<int> p = new Node<int>(5, new Node<int>(6, new Node<int>(7)));\nwhile (p.HasNext()) {\n    Console.Write(p.GetValue() + \" \");\n    p = p.GetNext();\n}"
   },
   "opts": {
    "java": [
     "5 6 7",
     "5 6",
     "7",
     "6 7"
    ],
    "cs": [
     "5 6 7",
     "5 6",
     "7",
     "6 7"
    ]
   },
   "ans": 1,
   "why": {
    "java": "הלולאה נעצרת על החוליה האחרונה, לפני שהיא מודפסת.",
    "cs": "הלולאה נעצרת על החוליה האחרונה, לפני שהיא מודפסת."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כש-p עומד על 7, האם יש לו חוליה הבאה?",
     null,
     "גם החוליות הראשונות מודפסות.",
     "מה מתבצע קודם, ההדפסה או ההתקדמות?"
    ],
    "cs": [
     "כש-p עומד על 7, האם יש לו חוליה הבאה?",
     null,
     "גם החוליות הראשונות מודפסות.",
     "מה מתבצע קודם, ההדפסה או ההתקדמות?"
    ]
   }
  },
  {
   "q": {
    "java": "מה עושה הפעולה?",
    "cs": "מה עושה הפעולה?"
   },
   "code": {
    "java": "public static int f(Node<Integer> p, int x)\n{\n    int c = 0;\n    while (p != null) {\n        if (p.getValue() == x)\n            c++;\n        p = p.getNext();\n    }\n    return c;\n}",
    "cs": "public static int F(Node<int> p, int x)\n{\n    int c = 0;\n    while (p != null) {\n        if (p.GetValue() == x)\n            c++;\n        p = p.GetNext();\n    }\n    return c;\n}"
   },
   "opts": {
    "java": [
     "סופרת כמה פעמים x מופיע ברשימה",
     "סופרת כמה חוליות יש ברשימה",
     "בודקת אם x נמצא ברשימה",
     "מחזירה את המקום של x ברשימה"
    ],
    "cs": [
     "סופרת כמה פעמים x מופיע ברשימה",
     "סופרת כמה חוליות יש ברשימה",
     "בודקת אם x נמצא ברשימה",
     "מחזירה את המקום של x ברשימה"
    ]
   },
   "ans": 0,
   "why": {
    "java": "המונה גדל רק כשהערך שווה ל-x, ועוברים על כל הרשימה.",
    "cs": "המונה גדל רק כשהערך שווה ל-x, ועוברים על כל הרשימה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "האם c גדל בכל חוליה?",
     "מוחזר מספר, ולא true או false.",
     "אם x מופיע פעמיים, מה חוזר?"
    ],
    "cs": [
     null,
     "האם c גדל בכל חוליה?",
     "מוחזר מספר, ולא true או false.",
     "אם x מופיע פעמיים, מה חוזר?"
    ]
   }
  },
  {
   "q": {
    "java": "מה מחזירה הקריאה `f(p)` עבור הרשימה 2, 4, 6?",
    "cs": "מה מחזירה הקריאה `F(p)` עבור הרשימה 2, 4, 6?"
   },
   "code": {
    "java": "public static int f(Node<Integer> p)\n{\n    if (p == null)\n        return 0;\n    return p.getValue() + f(p.getNext());\n}\n\n// main\nNode<Integer> p = new Node<Integer>(2, new Node<Integer>(4, new Node<Integer>(6)));\nSystem.out.println(f(p));",
    "cs": "public static int F(Node<int> p)\n{\n    if (p == null)\n        return 0;\n    return p.GetValue() + F(p.GetNext());\n}\n\n// main\nNode<int> p = new Node<int>(2, new Node<int>(4, new Node<int>(6)));\nConsole.WriteLine(F(p));"
   },
   "opts": {
    "java": [
     "0",
     "3",
     "6",
     "12"
    ],
    "cs": [
     "0",
     "3",
     "6",
     "12"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הערך של כל חוליה מתווסף לסכום של שאר הרשימה: 2 ועוד 4 ועוד 6 ועוד 0.",
    "cs": "הערך של כל חוליה מתווסף לסכום של שאר הרשימה: 2 ועוד 4 ועוד 6 ועוד 0."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "0 חוזר רק עבור הרשימה הריקה.",
     "מחברים ערכים, ולא סופרים חוליות.",
     "זה הערך האחרון. מה מוסיפים לו בחזרה מהרקורסיה?",
     null
    ],
    "cs": [
     "0 חוזר רק עבור הרשימה הריקה.",
     "מחברים ערכים, ולא סופרים חוליות.",
     "זה הערך האחרון. מה מוסיפים לו בחזרה מהרקורסיה?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה הסיבוכיות של הוספת חוליה בסוף רשימה עם n חוליות, כשמחזיקים רק את הראשונה?",
    "cs": "מה הסיבוכיות של הוספת חוליה בסוף רשימה עם n חוליות, כשמחזיקים רק את הראשונה?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "O(n²)",
     "O(log n)",
     "O(n)",
     "O(1)"
    ],
    "cs": [
     "O(n²)",
     "O(log n)",
     "O(n)",
     "O(1)"
    ]
   },
   "ans": 2,
   "why": {
    "java": "צריך לעבור על כל הרשימה כדי להגיע לחוליה האחרונה. הוספה בהתחלה, לעומת זאת, היא O(1).",
    "cs": "צריך לעבור על כל הרשימה כדי להגיע לחוליה האחרונה. הוספה בהתחלה, לעומת זאת, היא O(1)."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "עוברים על הרשימה פעם אחת.",
     "האם אפשר לקפוץ לאמצע הרשימה?",
     null,
     "החיבור עצמו מהיר. אבל איך מגיעים לסוף?"
    ],
    "cs": [
     "עוברים על הרשימה פעם אחת.",
     "האם אפשר לקפוץ לאמצע הרשימה?",
     null,
     "החיבור עצמו מהיר. אבל איך מגיעים לסוף?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(1, new Node<Integer>(2, new Node<Integer>(3)));\nNode<Integer> q = p;\nq = q.getNext();\nq.setValue(8);\nwhile (p != null) {\n    System.out.print(p.getValue() + \" \");\n    p = p.getNext();\n}",
    "cs": "Node<int> p = new Node<int>(1, new Node<int>(2, new Node<int>(3)));\nNode<int> q = p;\nq = q.GetNext();\nq.SetValue(8);\nwhile (p != null) {\n    Console.Write(p.GetValue() + \" \");\n    p = p.GetNext();\n}"
   },
   "opts": {
    "java": [
     "1 8 3",
     "8 2 3",
     "1 2 3",
     "8 3"
    ],
    "cs": [
     "1 8 3",
     "8 2 3",
     "1 2 3",
     "8 3"
    ]
   },
   "ans": 0,
   "why": {
    "java": "q ו-p מפנים לאותה רשימה. השינוי נעשה בחוליה השנייה, ו-p עדיין בהתחלה.",
    "cs": "q ו-p מפנים לאותה רשימה. השינוי נעשה בחוליה השנייה, ו-p עדיין בהתחלה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "על איזו חוליה עמד q כשהערך השתנה?",
     "האם נוצר עותק של הרשימה?",
     "איזה משתנה זז, p או q?"
    ],
    "cs": [
     null,
     "על איזו חוליה עמד q כשהערך השתנה?",
     "האם נוצר עותק של הרשימה?",
     "איזה משתנה זז, p או q?"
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
    "java": "Node<Integer> p = new Node<Integer>(1, new Node<Integer>(2, new Node<Integer>(3)));\nNode<Integer> r = null;\nwhile (p != null) {\n    Node<Integer> t = p.getNext();\n    p.setNext(r);\n    r = p;\n    p = t;\n}\nwhile (r != null) {\n    System.out.print(r.getValue() + \" \");\n    r = r.getNext();\n}",
    "cs": "Node<int> p = new Node<int>(1, new Node<int>(2, new Node<int>(3)));\nNode<int> r = null;\nwhile (p != null) {\n    Node<int> t = p.GetNext();\n    p.SetNext(r);\n    r = p;\n    p = t;\n}\nwhile (r != null) {\n    Console.Write(r.GetValue() + \" \");\n    r = r.GetNext();\n}"
   },
   "opts": {
    "java": [
     "1 2 3",
     "3 2 1",
     "3",
     "1"
    ],
    "cs": [
     "1 2 3",
     "3 2 1",
     "3",
     "1"
    ]
   },
   "ans": 1,
   "why": {
    "java": "כל חוליה מופנית אל זו שלפניה, ולכן הרשימה מתהפכת. t שומר את ההמשך לפני שההפניה משתנה.",
    "cs": "כל חוליה מופנית אל זו שלפניה, ולכן הרשימה מתהפכת. t שומר את ההמשך לפני שההפניה משתנה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "לאן מפנה כל חוליה אחרי `p.setNext(r)`?",
     null,
     "r מפנה אל 3, ולאן מפנה 3?",
     "ההמשך לא אבד: בשביל מה המשתנה t?"
    ],
    "cs": [
     "לאן מפנה כל חוליה אחרי `p.SetNext(r)`?",
     null,
     "r מפנה אל 3, ולאן מפנה 3?",
     "ההמשך לא אבד: בשביל מה המשתנה t?"
    ]
   }
  },
  {
   "q": {
    "java": "מה מחזירה הפעולה עבור הרשימה 1, 2, 3, 4, 5?",
    "cs": "מה מחזירה הפעולה עבור הרשימה 1, 2, 3, 4, 5?"
   },
   "code": {
    "java": "public static int f(Node<Integer> p)\n{\n    Node<Integer> slow = p, fast = p;\n    while (fast != null && fast.getNext() != null) {\n        slow = slow.getNext();\n        fast = fast.getNext().getNext();\n    }\n    return slow.getValue();\n}\n\n// main\nNode<Integer> p = new Node<Integer>(1, new Node<Integer>(2, new Node<Integer>(3, new Node<Integer>(4, new Node<Integer>(5)))));\nSystem.out.println(f(p));",
    "cs": "public static int F(Node<int> p)\n{\n    Node<int> slow = p, fast = p;\n    while (fast != null && fast.GetNext() != null) {\n        slow = slow.GetNext();\n        fast = fast.GetNext().GetNext();\n    }\n    return slow.GetValue();\n}\n\n// main\nNode<int> p = new Node<int>(1, new Node<int>(2, new Node<int>(3, new Node<int>(4, new Node<int>(5)))));\nConsole.WriteLine(F(p));"
   },
   "opts": {
    "java": [
     "2",
     "3",
     "4",
     "5"
    ],
    "cs": [
     "2",
     "3",
     "4",
     "5"
    ]
   },
   "ans": 1,
   "why": {
    "java": "fast מתקדם פי שניים מהר. כשהוא מגיע לסוף, slow נמצא באמצע.",
    "cs": "fast מתקדם פי שניים מהר. כשהוא מגיע לסוף, slow נמצא באמצע."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כמה סיבובים יש? עקבו: fast על 1, 3, 5.",
     null,
     "slow מתקדם צעד אחד בכל סיבוב, ויש שני סיבובים.",
     "זה המקום של fast. מה מוחזר?"
    ],
    "cs": [
     "כמה סיבובים יש? עקבו: fast על 1, 3, 5.",
     null,
     "slow מתקדם צעד אחד בכל סיבוב, ויש שני סיבובים.",
     "זה המקום של fast. מה מוחזר?"
    ]
   }
  },
  {
   "q": {
    "java": "הפעולה אמורה למחוק את כל המופעים של x, מלבד החוליה הראשונה. עבור איזו רשימה היא טועה, כש-x הוא 5?",
    "cs": "הפעולה אמורה למחוק את כל המופעים של x, מלבד החוליה הראשונה. עבור איזו רשימה היא טועה, כש-x הוא 5?"
   },
   "code": {
    "java": "while (p.hasNext()) {\n    if (p.getNext().getValue() == x)\n        p.setNext(p.getNext().getNext());\n    p = p.getNext();\n}",
    "cs": "while (p.HasNext()) {\n    if (p.GetNext().GetValue() == x)\n        p.SetNext(p.GetNext().GetNext());\n    p = p.GetNext();\n}"
   },
   "opts": {
    "java": [
     "1, 5, 2, 5, 3",
     "1, 5, 5, 2",
     "1, 2, 3",
     "1, 2, 5, 3"
    ],
    "cs": [
     "1, 5, 2, 5, 3",
     "1, 5, 5, 2",
     "1, 2, 3",
     "1, 2, 5, 3"
    ]
   },
   "ans": 1,
   "why": {
    "java": "אחרי המחיקה p מתקדם מיד, אל ה-5 השני, ולא בודק אותו. מתקדמים רק אם לא מחקנו.",
    "cs": "אחרי המחיקה p מתקדם מיד, אל ה-5 השני, ולא בודק אותו. מתקדמים רק אם לא מחקנו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כאן אחרי כל 5 יש מספר אחר. האם משהו מתפספס?",
     null,
     "אין כאן 5. מה נמחק?",
     "אחרי מחיקת 5 מתקדמים אל 3. האם משהו לא נבדק?"
    ],
    "cs": [
     "כאן אחרי כל 5 יש מספר אחר. האם משהו מתפספס?",
     null,
     "אין כאן 5. מה נמחק?",
     "אחרי מחיקת 5 מתקדמים אל 3. האם משהו לא נבדק?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public static void f(Node<Integer> p)\n{\n    if (p != null) {\n        f(p.getNext());\n        System.out.print(p.getValue() + \" \");\n    }\n}\n\n// main\nNode<Integer> p = new Node<Integer>(7, new Node<Integer>(8, new Node<Integer>(9)));\nf(p);",
    "cs": "public static void F(Node<int> p)\n{\n    if (p != null) {\n        F(p.GetNext());\n        Console.Write(p.GetValue() + \" \");\n    }\n}\n\n// main\nNode<int> p = new Node<int>(7, new Node<int>(8, new Node<int>(9)));\nF(p);"
   },
   "opts": {
    "java": [
     "9",
     "9 8 7",
     "7 8 9",
     "7"
    ],
    "cs": [
     "9",
     "9 8 7",
     "7 8 9",
     "7"
    ]
   },
   "ans": 1,
   "why": {
    "java": "ההדפסה באה אחרי הקריאה הרקורסיבית, ולכן קודם מודפס סוף הרשימה.",
    "cs": "ההדפסה באה אחרי הקריאה הרקורסיבית, ולכן קודם מודפס סוף הרשימה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אחרי שהקריאה הפנימית חוזרת, מה עוד נשאר לעשות?",
     null,
     "מה מתבצע קודם, ההדפסה או הקריאה לשאר הרשימה?",
     "גם החוליות הבאות מודפסות."
    ],
    "cs": [
     "אחרי שהקריאה הפנימית חוזרת, מה עוד נשאר לעשות?",
     null,
     "מה מתבצע קודם, ההדפסה או הקריאה לשאר הרשימה?",
     "גם החוליות הבאות מודפסות."
    ]
   }
  },
  {
   "q": {
    "java": "הרשימה ממוינת מהקטן לגדול. מה יודפס?",
    "cs": "הרשימה ממוינת מהקטן לגדול. מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(1, new Node<Integer>(1, new Node<Integer>(2, new Node<Integer>(2, new Node<Integer>(2, new Node<Integer>(5))))));\nNode<Integer> first = p;\nwhile (p.hasNext()) {\n    if ((int) p.getValue() == (int) p.getNext().getValue())\n        p.setNext(p.getNext().getNext());\n    else\n        p = p.getNext();\n}\np = first;\nwhile (p != null) {\n    System.out.print(p.getValue() + \" \");\n    p = p.getNext();\n}",
    "cs": "Node<int> p = new Node<int>(1, new Node<int>(1, new Node<int>(2, new Node<int>(2, new Node<int>(2, new Node<int>(5))))));\nNode<int> first = p;\nwhile (p.HasNext()) {\n    if ((int) p.GetValue() == (int) p.GetNext().GetValue())\n        p.SetNext(p.GetNext().GetNext());\n    else\n        p = p.GetNext();\n}\np = first;\nwhile (p != null) {\n    Console.Write(p.GetValue() + \" \");\n    p = p.GetNext();\n}"
   },
   "opts": {
    "java": [
     "1 2 5",
     "5",
     "1 1 2 2 2 5",
     "1 2 2 5"
    ],
    "cs": [
     "1 2 5",
     "5",
     "1 1 2 2 2 5",
     "1 2 2 5"
    ]
   },
   "ans": 0,
   "why": {
    "java": "כל עוד הבאה שווה לנוכחית, מוחקים אותה ונשארים במקום. לכן גם שלוש חוליות שוות הופכות לאחת.",
    "cs": "כל עוד הבאה שווה לנוכחית, מוחקים אותה ונשארים במקום. לכן גם שלוש חוליות שוות הופכות לאחת."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "חוליה אחת מכל ערך נשארת.",
     "איזה חלק של ה-`if` מוחק חוליות?",
     "אחרי מחיקה p לא מתקדם. מה נבדק בסיבוב הבא?"
    ],
    "cs": [
     null,
     "חוליה אחת מכל ערך נשארת.",
     "איזה חלק של ה-`if` מוחק חוליות?",
     "אחרי מחיקה p לא מתקדם. מה נבדק בסיבוב הבא?"
    ]
   }
  },
  {
   "q": {
    "java": "מה הסיבוכיות? n הוא אורך הרשימה.",
    "cs": "מה הסיבוכיות? n הוא אורך הרשימה."
   },
   "code": {
    "java": "public static int f(Node<Integer> p)\n{\n    int c = 0;\n    while (p != null) {\n        Node<Integer> q = p.getNext();\n        while (q != null) {\n            if (q.getValue() == p.getValue())\n                c++;\n            q = q.getNext();\n        }\n        p = p.getNext();\n    }\n    return c;\n}",
    "cs": "public static int F(Node<int> p)\n{\n    int c = 0;\n    while (p != null) {\n        Node<int> q = p.GetNext();\n        while (q != null) {\n            if (q.GetValue() == p.GetValue())\n                c++;\n            q = q.GetNext();\n        }\n        p = p.GetNext();\n    }\n    return c;\n}"
   },
   "opts": {
    "java": [
     "O(n)",
     "O(n log n)",
     "O(n²)",
     "O(2n)"
    ],
    "cs": [
     "O(n)",
     "O(n log n)",
     "O(n²)",
     "O(2n)"
    ]
   },
   "ans": 2,
   "why": {
    "java": "לכל חוליה עוברים על כל מה שאחריה: n פחות 1, n פחות 2 וכן הלאה. הסכום מסדר גודל של n בריבוע.",
    "cs": "לכל חוליה עוברים על כל מה שאחריה: n פחות 1, n פחות 2 וכן הלאה. הסכום מסדר גודל של n בריבוע."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "יש כאן לולאה בתוך לולאה.",
     "כמה סיבובים עושה הפנימית? האם היא חוצה את הרשימה?",
     null,
     "q מתחיל מחדש בכל סיבוב של p. וגם: קבועים לא נכתבים בסיבוכיות."
    ],
    "cs": [
     "יש כאן לולאה בתוך לולאה.",
     "כמה סיבובים עושה הפנימית? האם היא חוצה את הרשימה?",
     null,
     "q מתחיל מחדש בכל סיבוב של p. וגם: קבועים לא נכתבים בסיבוכיות."
    ]
   }
  },
  {
   "q": {
    "java": "מה מחזירה הפעולה עבור הרשימה 3, 5, 9, 4, 6?",
    "cs": "מה מחזירה הפעולה עבור הרשימה 3, 5, 9, 4, 6?"
   },
   "code": {
    "java": "public static int f(Node<Integer> p)\n{\n    int best = 1, len = 1;\n    while (p.hasNext()) {\n        if (p.getNext().getValue() > p.getValue())\n            len++;\n        else\n            len = 1;\n        if (len > best)\n            best = len;\n        p = p.getNext();\n    }\n    return best;\n}\n\n// main\nNode<Integer> p = new Node<Integer>(3, new Node<Integer>(5, new Node<Integer>(9, new Node<Integer>(4, new Node<Integer>(6)))));\nSystem.out.println(f(p));",
    "cs": "public static int F(Node<int> p)\n{\n    int best = 1, len = 1;\n    while (p.HasNext()) {\n        if (p.GetNext().GetValue() > p.GetValue())\n            len++;\n        else\n            len = 1;\n        if (len > best)\n            best = len;\n        p = p.GetNext();\n    }\n    return best;\n}\n\n// main\nNode<int> p = new Node<int>(3, new Node<int>(5, new Node<int>(9, new Node<int>(4, new Node<int>(6)))));\nConsole.WriteLine(F(p));"
   },
   "opts": {
    "java": [
     "2",
     "3",
     "4",
     "5"
    ],
    "cs": [
     "2",
     "3",
     "4",
     "5"
    ]
   },
   "ans": 1,
   "why": {
    "java": "הרצפים העולים הם 3, 5, 9 (אורך 3) ו-4, 6 (אורך 2). הארוך ביותר הוא 3.",
    "cs": "הרצפים העולים הם 3, 5, 9 (אורך 3) ו-4, 6 (אורך 2). הארוך ביותר הוא 3."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה אורך הרצף האחרון. האם היה ארוך ממנו?",
     null,
     "מה קורה ל-len כשמגיעים ל-4?",
     "זה אורך כל הרשימה. האם היא כולה עולה?"
    ],
    "cs": [
     "זה אורך הרצף האחרון. האם היה ארוך ממנו?",
     null,
     "מה קורה ל-len כשמגיעים ל-4?",
     "זה אורך כל הרשימה. האם היא כולה עולה?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Node<Integer> p = new Node<Integer>(1, new Node<Integer>(2));\nNode<Integer> q = p.getNext();\nq.setNext(p);\nfor (int i = 0; i < 5; i++) {\n    System.out.print(p.getValue() + \" \");\n    p = p.getNext();\n}",
    "cs": "Node<int> p = new Node<int>(1, new Node<int>(2));\nNode<int> q = p.GetNext();\nq.SetNext(p);\nfor (int i = 0; i < 5; i++) {\n    Console.Write(p.GetValue() + \" \");\n    p = p.GetNext();\n}"
   },
   "opts": {
    "java": [
     "1 2 ואז שגיאה",
     "1 2",
     "1 2 1 2 1",
     "1 1 1 1 1"
    ],
    "cs": [
     "1 2 ואז שגיאה",
     "1 2",
     "1 2 1 2 1",
     "1 1 1 1 1"
    ]
   },
   "ans": 2,
   "why": {
    "java": "החוליה האחרונה מפנה בחזרה אל הראשונה, ולכן הרשימה היא מעגל ואין בה `null`. לולאה עם `p != null` לא הייתה נגמרת.",
    "cs": "החוליה האחרונה מפנה בחזרה אל הראשונה, ולכן הרשימה היא מעגל ואין בה `null`. לולאה עם `p != null` לא הייתה נגמרת."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "לאן מפנה 2 אחרי השורה השלישית?",
     "מתי הלולאה נעצרת? התנאי הוא על i.",
     null,
     "p מתקדם בכל סיבוב."
    ],
    "cs": [
     "לאן מפנה 2 אחרי השורה השלישית?",
     "מתי הלולאה נעצרת? התנאי הוא על i.",
     null,
     "p מתקדם בכל סיבוב."
    ]
   }
  }
 ]
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

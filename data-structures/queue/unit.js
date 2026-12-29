// made by units/engine.py from units/queue.py: change it there
"use strict";
const LEVELS = [
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(4);\nq.insert(7);\nq.insert(1);\nSystem.out.println(q.remove());",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(4);\nq.Insert(7);\nq.Insert(1);\nConsole.WriteLine(q.Remove());"
   },
   "opts": {
    "java": [
     "1",
     "4",
     "7",
     "12"
    ],
    "cs": [
     "1",
     "4",
     "7",
     "12"
    ]
   },
   "ans": 1,
   "why": {
    "java": "מוציאים את מי שנכנס ראשון, כלומר 4.",
    "cs": "מוציאים את מי שנכנס ראשון, כלומר 4."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מי נכנס אחרון? האם הוא יוצא ראשון?",
     null,
     "האם אפשר להוציא מאמצע התור?",
     "הוצאה מחזירה איבר אחד בלבד."
    ],
    "cs": [
     "מי נכנס אחרון? האם הוא יוצא ראשון?",
     null,
     "האם אפשר להוציא מאמצע התור?",
     "הוצאה מחזירה איבר אחד בלבד."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(4);\nq.insert(7);\nSystem.out.print(q.head() + \" \");\nSystem.out.print(q.head());",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(4);\nq.Insert(7);\nConsole.Write(q.Head() + \" \");\nConsole.Write(q.Head());"
   },
   "opts": {
    "java": [
     "7 4",
     "7 7",
     "4 7",
     "4 4"
    ],
    "cs": [
     "7 4",
     "7 7",
     "4 7",
     "4 4"
    ]
   },
   "ans": 3,
   "why": {
    "java": "ההצצה לא מוציאה את האיבר, ולכן גם בפעם השנייה 4 עומד בראש.",
    "cs": "ההצצה לא מוציאה את האיבר, ולכן גם בפעם השנייה 4 עומד בראש."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "הראש לא משתנה כל עוד לא הוצאנו איבר.",
     "מי נכנס ראשון?",
     "האם `head()` מוציא את האיבר מהתור?",
     null
    ],
    "cs": [
     "הראש לא משתנה כל עוד לא הוצאנו איבר.",
     "מי נכנס ראשון?",
     "האם `Head()` מוציא את האיבר מהתור?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "כמה איברים נשארו בתור?",
    "cs": "כמה איברים נשארו בתור?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(2);\nq.insert(4);\nq.insert(6);\nq.remove();\nq.insert(8);\nq.remove();",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(2);\nq.Insert(4);\nq.Insert(6);\nq.Remove();\nq.Insert(8);\nq.Remove();"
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
   "ans": 1,
   "why": {
    "java": "נכנסו ארבעה איברים ויצאו שניים. נשארו 6 ו-8.",
    "cs": "נכנסו ארבעה איברים ויצאו שניים. נשארו 6 ו-8."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "האם ספרתם את 8?",
     null,
     "ספרו כמה הוצאות יש.",
     "זה מספר ההכנסות. ומה עם ההוצאות?"
    ],
    "cs": [
     "האם ספרתם את 8?",
     null,
     "ספרו כמה הוצאות יש.",
     "זה מספר ההכנסות. ומה עם ההוצאות?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(1);\nq.insert(2);\nq.insert(3);\nwhile (!q.isEmpty())\n    System.out.print(q.remove() + \" \");",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(1);\nq.Insert(2);\nq.Insert(3);\nwhile (!q.IsEmpty())\n    Console.Write(q.Remove() + \" \");"
   },
   "opts": {
    "java": [
     "3 2 1",
     "1 2 3",
     "1",
     "1 1 1"
    ],
    "cs": [
     "3 2 1",
     "1 2 3",
     "1",
     "1 1 1"
    ]
   },
   "ans": 1,
   "why": {
    "java": "האיברים יוצאים באותו סדר שבו נכנסו.",
    "cs": "האיברים יוצאים באותו סדר שבו נכנסו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "באיזה מבנה האחרון יוצא ראשון? האם זה תור?",
     null,
     "הלולאה ממשיכה כל עוד התור לא ריק.",
     "כל הוצאה מסירה את האיבר, ולכן הראש משתנה."
    ],
    "cs": [
     "באיזה מבנה האחרון יוצא ראשון? האם זה תור?",
     null,
     "הלולאה ממשיכה כל עוד התור לא ריק.",
     "כל הוצאה מסירה את האיבר, ולכן הראש משתנה."
    ]
   }
  },
  {
   "q": {
    "java": "מה קורה אם מוציאים איבר מתור ריק?",
    "cs": "מה קורה אם מוציאים איבר מתור ריק?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "חוזר 0",
     "שגיאה בזמן הריצה",
     "חוזר האיבר האחרון שיצא",
     "לא קורה דבר"
    ],
    "cs": [
     "חוזר 0",
     "שגיאה בזמן הריצה",
     "חוזר האיבר האחרון שיצא",
     "לא קורה דבר"
    ]
   },
   "ans": 1,
   "why": {
    "java": "אין מה להוציא, והתוכנית נופלת. לכן בודקים לפני כל הוצאה שהתור לא ריק.",
    "cs": "אין מה להוציא, והתוכנית נופלת. לכן בודקים לפני כל הוצאה שהתור לא ריק."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "0 הוא ערך כמו כל ערך אחר. איך יידעו שהתור ריק?",
     null,
     "איבר שיצא כבר לא שמור בתור.",
     "ההוצאה חייבת להחזיר ערך. איזה ערך יש לה?"
    ],
    "cs": [
     "0 הוא ערך כמו כל ערך אחר. איך יידעו שהתור ריק?",
     null,
     "איבר שיצא כבר לא שמור בתור.",
     "ההוצאה חייבת להחזיר ערך. איזה ערך יש לה?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(5);\nq.insert(q.remove() + 1);\nSystem.out.println(q.head());",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(5);\nq.Insert(q.Remove() + 1);\nConsole.WriteLine(q.Head());"
   },
   "opts": {
    "java": [
     "1",
     "5",
     "6",
     "51"
    ],
    "cs": [
     "1",
     "5",
     "6",
     "51"
    ]
   },
   "ans": 2,
   "why": {
    "java": "מוציאים את 5, מוסיפים לו 1 ומכניסים 6. זה האיבר היחיד בתור.",
    "cs": "מוציאים את 5, מוסיפים לו 1 ומכניסים 6. זה האיבר היחיד בתור."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מה מכניסים לתור, את 1 או את הסכום?",
     "האם 5 עדיין בתור?",
     null,
     "אלה מספרים, ולכן `+` מחבר אותם."
    ],
    "cs": [
     "מה מכניסים לתור, את 1 או את הסכום?",
     "האם 5 עדיין בתור?",
     null,
     "אלה מספרים, ולכן `+` מחבר אותם."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(3);\nq.insert(8);\nq.insert(5);\nint s = 0;\nwhile (!q.isEmpty())\n    s += q.remove();\nSystem.out.println(s + \" \" + (q.isEmpty() ? \"empty\" : \"full\"));",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(3);\nq.Insert(8);\nq.Insert(5);\nint s = 0;\nwhile (!q.IsEmpty())\n    s += q.Remove();\nConsole.WriteLine(s + \" \" + (q.IsEmpty() ? \"empty\" : \"full\"));"
   },
   "opts": {
    "java": [
     "16 empty",
     "3 full",
     "0 empty",
     "16 full"
    ],
    "cs": [
     "16 empty",
     "3 full",
     "0 empty",
     "16 full"
    ]
   },
   "ans": 0,
   "why": {
    "java": "הלולאה מוציאה את כל האיברים, ולכן התור ריק בסוף.",
    "cs": "הלולאה מוציאה את כל האיברים, ולכן התור ריק בסוף."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "כמה סיבובים עושה הלולאה?",
     "s לא מתאפס. מה נוסף לו בכל סיבוב?",
     "מתי הלולאה נעצרת? מה מצב התור אז?"
    ],
    "cs": [
     null,
     "כמה סיבובים עושה הלולאה?",
     "s לא מתאפס. מה נוסף לו בכל סיבוב?",
     "מתי הלולאה נעצרת? מה מצב התור אז?"
    ]
   }
  },
  {
   "q": {
    "java": "איזה ערך של x ידפיס `9`?",
    "cs": "איזה ערך של x ידפיס `9`?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(?);\nq.insert(4);\nSystem.out.println(q.remove() + q.remove());",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(?);\nq.Insert(4);\nConsole.WriteLine(q.Remove() + q.Remove());"
   },
   "opts": {
    "java": [
     "4",
     "5",
     "9",
     "13"
    ],
    "cs": [
     "4",
     "5",
     "9",
     "13"
    ]
   },
   "ans": 1,
   "why": {
    "java": "שתי ההוצאות מחזירות את x ואת 4. הסכום הוא 9 כש-x הוא 5.",
    "cs": "שתי ההוצאות מחזירות את x ואת 4. הסכום הוא 9 כש-x הוא 5."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כמה זה 4 ועוד 4?",
     null,
     "כמה זה 9 ועוד 4?",
     "מחברים את שני האיברים. מה חסר ל-4 כדי להגיע ל-9?"
    ],
    "cs": [
     "כמה זה 4 ועוד 4?",
     null,
     "כמה זה 9 ועוד 4?",
     "מחברים את שני האיברים. מה חסר ל-4 כדי להגיע ל-9?"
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
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(1);\nq.insert(2);\nq.insert(3);\nq.insert(4);\nfor (int i = 0; i < 2; i++)\n    q.insert(q.remove());\nwhile (!q.isEmpty())\n    System.out.print(q.remove() + \" \");",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(1);\nq.Insert(2);\nq.Insert(3);\nq.Insert(4);\nfor (int i = 0; i < 2; i++)\n    q.Insert(q.Remove());\nwhile (!q.IsEmpty())\n    Console.Write(q.Remove() + \" \");"
   },
   "opts": {
    "java": [
     "3 4 1 2",
     "4 3 2 1",
     "1 2 3 4",
     "2 3 4 1"
    ],
    "cs": [
     "3 4 1 2",
     "4 3 2 1",
     "1 2 3 4",
     "2 3 4 1"
    ]
   },
   "ans": 0,
   "why": {
    "java": "כל סיבוב מעביר את הראשון לסוף: אחרי הראשון 2 3 4 1, ואחרי השני 3 4 1 2.",
    "cs": "כל סיבוב מעביר את הראשון לסוף: אחרי הראשון 2 3 4 1, ואחרי השני 3 4 1 2."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "העברה לסוף אינה היפוך.",
     "הלולאה הראשונה משנה את הסדר. מה היא עושה לאיבר הראשון?",
     "כמה סיבובים יש ללולאה הראשונה?"
    ],
    "cs": [
     null,
     "העברה לסוף אינה היפוך.",
     "הלולאה הראשונה משנה את הסדר. מה היא עושה לאיבר הראשון?",
     "כמה סיבובים יש ללולאה הראשונה?"
    ]
   }
  },
  {
   "q": {
    "java": "הקוד אמור להדפיס את האיברים הגדולים מ-5. מה יודפס בפועל?",
    "cs": "הקוד אמור להדפיס את האיברים הגדולים מ-5. מה יודפס בפועל?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(8);\nq.insert(1);\nq.insert(9);\nq.insert(6);\nwhile (!q.isEmpty())\n    if (q.remove() > 5)\n        System.out.print(q.remove() + \" \");",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(8);\nq.Insert(1);\nq.Insert(9);\nq.Insert(6);\nwhile (!q.IsEmpty())\n    if (q.Remove() > 5)\n        Console.Write(q.Remove() + \" \");"
   },
   "opts": {
    "java": [
     "8 9 6",
     "8 9",
     "1 6",
     "1 9 6"
    ],
    "cs": [
     "8 9 6",
     "8 9",
     "1 6",
     "1 9 6"
    ]
   },
   "ans": 2,
   "why": {
    "java": "בכל סיבוב מוציאים פעמיים: 8 נבדק ו-1 מודפס, 9 נבדק ו-6 מודפס. התיקון: לשמור את האיבר במשתנה.",
    "cs": "בכל סיבוב מוציאים פעמיים: 8 נבדק ו-1 מודפס, 9 נבדק ו-6 מודפס. התיקון: לשמור את האיבר במשתנה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה מה שהיה צריך לצאת. כמה פעמים מוציאים בכל סיבוב?",
     "האיבר שנבדק הוא לא האיבר שמודפס.",
     null,
     "אחרי ש-1 הודפס, מי נבדק בסיבוב השני?"
    ],
    "cs": [
     "זה מה שהיה צריך לצאת. כמה פעמים מוציאים בכל סיבוב?",
     "האיבר שנבדק הוא לא האיבר שמודפס.",
     null,
     "אחרי ש-1 הודפס, מי נבדק בסיבוב השני?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(2);\nq.insert(5);\nq.insert(3);\nint m = q.remove();\nwhile (!q.isEmpty()) {\n    int x = q.remove();\n    if (x > m)\n        m = x;\n}\nSystem.out.println(m);",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(2);\nq.Insert(5);\nq.Insert(3);\nint m = q.Remove();\nwhile (!q.IsEmpty()) {\n    int x = q.Remove();\n    if (x > m)\n        m = x;\n}\nConsole.WriteLine(m);"
   },
   "opts": {
    "java": [
     "2",
     "3",
     "5",
     "10"
    ],
    "cs": [
     "2",
     "3",
     "5",
     "10"
    ]
   },
   "ans": 2,
   "why": {
    "java": "m מתחיל מהאיבר הראשון, ומתעדכן רק כשמוצאים גדול ממנו.",
    "cs": "m מתחיל מהאיבר הראשון, ומתעדכן רק כשמוצאים גדול ממנו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "m מתחיל מ-2. האם הוא משתנה?",
     "זה האיבר האחרון. האם הוא גדול מ-m?",
     null,
     "אין כאן סכום."
    ],
    "cs": [
     "m מתחיל מ-2. האם הוא משתנה?",
     "זה האיבר האחרון. האם הוא גדול מ-m?",
     null,
     "אין כאן סכום."
    ]
   }
  },
  {
   "q": {
    "java": "מה יש בתור q בסוף, מהראשון לאחרון?",
    "cs": "מה יש בתור q בסוף, מהראשון לאחרון?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(6);\nq.insert(7);\nQueue<Integer> t = new Queue<Integer>();\nt.insert(9);\nwhile (!q.isEmpty())\n    t.insert(q.remove());\nwhile (!t.isEmpty())\n    q.insert(t.remove());",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(6);\nq.Insert(7);\nQueue<int> t = new Queue<int>();\nt.Insert(9);\nwhile (!q.IsEmpty())\n    t.Insert(q.Remove());\nwhile (!t.IsEmpty())\n    q.Insert(t.Remove());"
   },
   "opts": {
    "java": [
     "9 6 7",
     "6 7 9",
     "6 7",
     "9 7 6"
    ],
    "cs": [
     "9 6 7",
     "6 7 9",
     "6 7",
     "9 7 6"
    ]
   },
   "ans": 0,
   "why": {
    "java": "9 כבר היה בתור העזר, ולכן הוא הראשון שיצא ממנו.",
    "cs": "9 כבר היה בתור העזר, ולכן הוא הראשון שיצא ממנו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "מי נכנס לתור העזר ראשון?",
     "גם 9 עובר בחזרה.",
     "בין תור לתור הסדר נשמר, ולא מתהפך."
    ],
    "cs": [
     null,
     "מי נכנס לתור העזר ראשון?",
     "גם 9 עובר בחזרה.",
     "בין תור לתור הסדר נשמר, ולא מתהפך."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(4);\nq.insert(4);\nq.insert(7);\nq.insert(7);\nq.insert(7);\nint c = 1, prev = q.remove();\nwhile (!q.isEmpty()) {\n    int x = q.remove();\n    if (x != prev)\n        c++;\n    prev = x;\n}\nSystem.out.println(c);",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(4);\nq.Insert(4);\nq.Insert(7);\nq.Insert(7);\nq.Insert(7);\nint c = 1, prev = q.Remove();\nwhile (!q.IsEmpty()) {\n    int x = q.Remove();\n    if (x != prev)\n        c++;\n    prev = x;\n}\nConsole.WriteLine(c);"
   },
   "opts": {
    "java": [
     "1",
     "2",
     "3",
     "5"
    ],
    "cs": [
     "1",
     "2",
     "3",
     "5"
    ]
   },
   "ans": 1,
   "why": {
    "java": "c סופר כמה רצפים של ערכים שווים יש: רצף של 4 ורצף של 7.",
    "cs": "c סופר כמה רצפים של ערכים שווים יש: רצף של 4 ורצף של 7."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "האם כל האיברים שווים?",
     null,
     "כמה פעמים הערך מתחלף? וממה c מתחיל?",
     "c גדל רק כשהאיבר שונה מהקודם."
    ],
    "cs": [
     "האם כל האיברים שווים?",
     null,
     "כמה פעמים הערך מתחלף? וממה c מתחיל?",
     "c גדל רק כשהאיבר שונה מהקודם."
    ]
   }
  },
  {
   "q": {
    "java": "הלולאה לא נגמרת. למה?",
    "cs": "הלולאה לא נגמרת. למה?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(1);\nq.insert(2);\nint s = 0;\nwhile (!q.isEmpty())\n    s += q.head();",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(1);\nq.Insert(2);\nint s = 0;\nwhile (!q.IsEmpty())\n    s += q.Head();"
   },
   "opts": {
    "java": [
     "אין בלולאה הוצאה, ולכן התור לא מתרוקן",
     "חסר תור עזר",
     "אסור לקרוא ל-`head()` בתוך לולאה",
     "s צריך להתאפס בכל סיבוב"
    ],
    "cs": [
     "אין בלולאה הוצאה, ולכן התור לא מתרוקן",
     "חסר תור עזר",
     "אסור לקרוא ל-`Head()` בתוך לולאה",
     "s צריך להתאפס בכל סיבוב"
    ]
   },
   "ans": 0,
   "why": {
    "java": "ההצצה רק מסתכלת על האיבר הראשון. צריך להוציא אותו עם `remove()`.",
    "cs": "ההצצה רק מסתכלת על האיבר הראשון. צריך להוציא אותו עם `Remove()`."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "תור עזר נחוץ רק אם רוצים לשמור על האיברים.",
     "מותר לקרוא לה. מה היא עושה לתור?",
     "האם הערך של s משפיע על התנאי של הלולאה?"
    ],
    "cs": [
     null,
     "תור עזר נחוץ רק אם רוצים לשמור על האיברים.",
     "מותר לקרוא לה. מה היא עושה לתור?",
     "האם הערך של s משפיע על התנאי של הלולאה?"
    ]
   }
  },
  {
   "q": {
    "java": "מה הסיבוכיות של ספירת האיברים בתור עם n איברים, כשמחזירים אותם אחר כך מתור העזר?",
    "cs": "מה הסיבוכיות של ספירת האיברים בתור עם n איברים, כשמחזירים אותם אחר כך מתור העזר?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "O(n²)",
     "O(n)",
     "O(1)",
     "O(log n)"
    ],
    "cs": [
     "O(n²)",
     "O(n)",
     "O(1)",
     "O(log n)"
    ]
   },
   "ans": 1,
   "why": {
    "java": "כל איבר עובר פעם אחת לתור העזר ופעם אחת בחזרה: 2n פעולות, כלומר O(n).",
    "cs": "כל איבר עובר פעם אחת לתור העזר ופעם אחת בחזרה: 2n פעולות, כלומר O(n)."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "שתי הלולאות באות זו אחרי זו, ולא זו בתוך זו.",
     null,
     "אין לתור פעולה שמחזירה את הגודל. איך סופרים?",
     "האם מדלגים על איברים?"
    ],
    "cs": [
     "שתי הלולאות באות זו אחרי זו, ולא זו בתוך זו.",
     null,
     "אין לתור פעולה שמחזירה את הגודל. איך סופרים?",
     "האם מדלגים על איברים?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> a = new Queue<Integer>();\nQueue<Integer> b = a;\na.insert(1);\nb.insert(2);\nSystem.out.print(a.remove() + \" \" + a.remove());",
    "cs": "Queue<int> a = new Queue<int>();\nQueue<int> b = a;\na.Insert(1);\nb.Insert(2);\nConsole.Write(a.Remove() + \" \" + a.Remove());"
   },
   "opts": {
    "java": [
     "1 1",
     "1 2",
     "2 1",
     "1 ואז שגיאה, כי a מתרוקן"
    ],
    "cs": [
     "1 1",
     "1 2",
     "2 1",
     "1 ואז שגיאה, כי a מתרוקן"
    ]
   },
   "ans": 1,
   "why": {
    "java": "`b = a` לא יוצר תור חדש. שני המשתנים מפנים לאותו תור, ולכן שני האיברים נמצאים בו.",
    "cs": "`b = a` לא יוצר תור חדש. שני המשתנים מפנים לאותו תור, ולכן שני האיברים נמצאים בו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אחרי ההוצאה הראשונה 1 כבר לא בתור.",
     null,
     "מי נכנס ראשון?",
     "כמה תורים נוצרו עם `new`?"
    ],
    "cs": [
     "אחרי ההוצאה הראשונה 1 כבר לא בתור.",
     null,
     "מי נכנס ראשון?",
     "כמה תורים נוצרו עם `new`?"
    ]
   }
  }
 ],
 [
  {
   "q": {
    "java": "מה מחזירה הפעולה עבור התור 5, 2, 8, 2, 2 (5 בראש) ו-x = 2?",
    "cs": "מה מחזירה הפעולה עבור התור 5, 2, 8, 2, 2 (5 בראש) ו-x = 2?"
   },
   "code": {
    "java": "public static int f(Queue<Integer> q, int x)\n{\n    int c = 0, place = 0, last = 0;\n    while (!q.isEmpty()) {\n        place++;\n        if (q.remove() == x) {\n            c++;\n            last = place;\n        }\n    }\n    return c * 10 + last;\n}\n\n// main\nQueue<Integer> q = new Queue<Integer>();\nq.insert(5);\nq.insert(2);\nq.insert(8);\nq.insert(2);\nq.insert(2);\nSystem.out.println(f(q, 2));",
    "cs": "public static int F(Queue<int> q, int x)\n{\n    int c = 0, place = 0, last = 0;\n    while (!q.IsEmpty()) {\n        place++;\n        if (q.Remove() == x) {\n            c++;\n            last = place;\n        }\n    }\n    return c * 10 + last;\n}\n\n// main\nQueue<int> q = new Queue<int>();\nq.Insert(5);\nq.Insert(2);\nq.Insert(8);\nq.Insert(2);\nq.Insert(2);\nConsole.WriteLine(F(q, 2));"
   },
   "opts": {
    "java": [
     "32",
     "34",
     "35",
     "53"
    ],
    "cs": [
     "32",
     "34",
     "35",
     "53"
    ]
   },
   "ans": 2,
   "why": {
    "java": "2 מופיע 3 פעמים, והפעם האחרונה היא במקום החמישי: 3 כפול 10 ועוד 5.",
    "cs": "2 מופיע 3 פעמים, והפעם האחרונה היא במקום החמישי: 3 כפול 10 ועוד 5."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "last מתעדכן בכל פעם ש-x נמצא, ולא רק בראשונה.",
     "place מתחיל מ-0 וגדל לפני הבדיקה. מה המקום של הראשון?",
     null,
     "איזה מהם מוכפל ב-10, המונה או המקום?"
    ],
    "cs": [
     "last מתעדכן בכל פעם ש-x נמצא, ולא רק בראשונה.",
     "place מתחיל מ-0 וגדל לפני הבדיקה. מה המקום של הראשון?",
     null,
     "איזה מהם מוכפל ב-10, המונה או המקום?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(1);\nq.insert(2);\nq.insert(3);\nq.insert(4);\nq.insert(5);\nQueue<Integer> a = new Queue<Integer>(), b = new Queue<Integer>();\nwhile (!q.isEmpty()) {\n    int x = q.remove();\n    if (x % 2 == 0)\n        a.insert(x);\n    else\n        b.insert(x);\n}\nwhile (!b.isEmpty())\n    a.insert(b.remove());\nwhile (!a.isEmpty())\n    System.out.print(a.remove() + \" \");",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(1);\nq.Insert(2);\nq.Insert(3);\nq.Insert(4);\nq.Insert(5);\nQueue<int> a = new Queue<int>(), b = new Queue<int>();\nwhile (!q.IsEmpty()) {\n    int x = q.Remove();\n    if (x % 2 == 0)\n        a.Insert(x);\n    else\n        b.Insert(x);\n}\nwhile (!b.IsEmpty())\n    a.Insert(b.Remove());\nwhile (!a.IsEmpty())\n    Console.Write(a.Remove() + \" \");"
   },
   "opts": {
    "java": [
     "2 4 5 3 1",
     "1 2 3 4 5",
     "1 3 5 2 4",
     "2 4 1 3 5"
    ],
    "cs": [
     "2 4 5 3 1",
     "1 2 3 4 5",
     "1 3 5 2 4",
     "2 4 1 3 5"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הזוגיים ב-a, האי-זוגיים ב-b, ואז b מצטרף לסוף של a. הסדר בתוך כל קבוצה נשמר.",
    "cs": "הזוגיים ב-a, האי-זוגיים ב-b, ואז b מצטרף לסוף של a. הסדר בתוך כל קבוצה נשמר."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מעבר בין תורים לא הופך את הסדר.",
     "האיברים התפצלו לשני תורים.",
     "לאיזה תור מוסיפים בסוף, ומי כבר נמצא בו?",
     null
    ],
    "cs": [
     "מעבר בין תורים לא הופך את הסדר.",
     "האיברים התפצלו לשני תורים.",
     "לאיזה תור מוסיפים בסוף, ומי כבר נמצא בו?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה עושה הפעולה?",
    "cs": "מה עושה הפעולה?"
   },
   "code": {
    "java": "public static void f(Queue<Integer> q)\n{\n    if (q.isEmpty())\n        return;\n    int x = q.remove();\n    f(q);\n    q.insert(x);\n}",
    "cs": "public static void F(Queue<int> q)\n{\n    if (q.IsEmpty())\n        return;\n    int x = q.Remove();\n    F(q);\n    q.Insert(x);\n}"
   },
   "opts": {
    "java": [
     "מעבירה את הראשון לסוף",
     "מרוקנת את התור",
     "הופכת את סדר האיברים בתור",
     "לא משנה את התור"
    ],
    "cs": [
     "מעבירה את הראשון לסוף",
     "מרוקנת את התור",
     "הופכת את סדר האיברים בתור",
     "לא משנה את התור"
    ]
   },
   "ans": 2,
   "why": {
    "java": "כל איבר ממתין עד שכל האחרים חזרו לתור. האחרון שיצא חוזר ראשון, ולכן הסדר מתהפך.",
    "cs": "כל איבר ממתין עד שכל האחרים חזרו לתור. האחרון שיצא חוזר ראשון, ולכן הסדר מתהפך."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כל הקריאות ברקורסיה מחזירות איבר, ולא רק הראשונה.",
     "כל איבר שיצא גם חוזר. מתי?",
     null,
     "נסו עם התור 1, 2. מי נכנס ראשון בחזרה?"
    ],
    "cs": [
     "כל הקריאות ברקורסיה מחזירות איבר, ולא רק הראשונה.",
     "כל איבר שיצא גם חוזר. מתי?",
     null,
     "נסו עם התור 1, 2. מי נכנס ראשון בחזרה?"
    ]
   }
  },
  {
   "q": {
    "java": "שני התורים ממוינים מהקטן לגדול. מה יודפס?",
    "cs": "שני התורים ממוינים מהקטן לגדול. מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> a = new Queue<Integer>(), b = new Queue<Integer>();\na.insert(1); a.insert(5); a.insert(6);\nb.insert(2); b.insert(3);\nwhile (!a.isEmpty() && !b.isEmpty()) {\n    if (a.head() < b.head())\n        System.out.print(a.remove() + \" \");\n    else\n        System.out.print(b.remove() + \" \");\n}",
    "cs": "Queue<int> a = new Queue<int>(), b = new Queue<int>();\na.Insert(1); a.Insert(5); a.Insert(6);\nb.Insert(2); b.Insert(3);\nwhile (!a.IsEmpty() && !b.IsEmpty()) {\n    if (a.Head() < b.Head())\n        Console.Write(a.Remove() + \" \");\n    else\n        Console.Write(b.Remove() + \" \");\n}"
   },
   "opts": {
    "java": [
     "1 2 5 3 6",
     "1 2 3 5 6",
     "1 5 6 2 3",
     "1 2 3"
    ],
    "cs": [
     "1 2 5 3 6",
     "1 2 3 5 6",
     "1 5 6 2 3",
     "1 2 3"
    ]
   },
   "ans": 3,
   "why": {
    "java": "בכל סיבוב יוצא הקטן מבין שני הראשים. כש-b מתרוקן הלולאה נעצרת, ו-5 ו-6 נשארים ב-a.",
    "cs": "בכל סיבוב יוצא הקטן מבין שני הראשים. כש-b מתרוקן הלולאה נעצרת, ו-5 ו-6 נשארים ב-a."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אחרי 2, מי בראש של b?",
     "מה קורה ללולאה כשאחד התורים מתרוקן?",
     "משווים בכל פעם את שני הראשים.",
     null
    ],
    "cs": [
     "אחרי 2, מי בראש של b?",
     "מה קורה ללולאה כשאחד התורים מתרוקן?",
     "משווים בכל פעם את שני הראשים.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "הפעולה מחזירה true אם יש בתור שני איברים סמוכים שסכומם k. איזה תנאי חסר?",
    "cs": "הפעולה מחזירה true אם יש בתור שני איברים סמוכים שסכומם k. איזה תנאי חסר?"
   },
   "code": {
    "java": "public static boolean f(Queue<Integer> q, int k)\n{\n    if (q.isEmpty())\n        return false;\n    int a = q.remove();\n    while (!q.isEmpty()) {\n        if (?)\n            return true;\n        a = q.remove();\n    }\n    return false;\n}",
    "cs": "public static bool F(Queue<int> q, int k)\n{\n    if (q.IsEmpty())\n        return false;\n    int a = q.Remove();\n    while (!q.IsEmpty()) {\n        if (?)\n            return true;\n        a = q.Remove();\n    }\n    return false;\n}"
   },
   "opts": {
    "java": [
     "a + q.remove() == k",
     "q.remove() + q.remove() == k",
     "a == k - a",
     "a + q.head() == k"
    ],
    "cs": [
     "a + q.Remove() == k",
     "q.Remove() + q.Remove() == k",
     "a == k - a",
     "a + q.Head() == k"
    ]
   },
   "ans": 3,
   "why": {
    "java": "ההצצה משאירה את האיבר בתור, ולכן השורה הבאה יכולה להוציא אותו ולשמור אותו ב-a.",
    "cs": "ההצצה משאירה את האיבר בתור, ולכן השורה הבאה יכולה להוציא אותו ולשמור אותו ב-a."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אחרי ההוצאה בתנאי, מי יוצא בשורה `a = q.remove()`?",
     "כמה איברים יוצאים בכל סיבוב, ומה אם נשאר רק אחד?",
     "כאן לא מסתכלים בכלל על האיבר הבא.",
     null
    ],
    "cs": [
     "אחרי ההוצאה בתנאי, מי יוצא בשורה `a = q.Remove()`?",
     "כמה איברים יוצאים בכל סיבוב, ומה אם נשאר רק אחד?",
     "כאן לא מסתכלים בכלל על האיבר הבא.",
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
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(3);\nq.insert(1);\nq.insert(2);\nQueue<Integer> t = new Queue<Integer>();\nwhile (!q.isEmpty()) {\n    int x = q.remove();\n    for (int i = 0; i < x; i++)\n        t.insert(x);\n}\nint c = 0;\nwhile (!t.isEmpty()) {\n    t.remove();\n    c++;\n}\nSystem.out.println(c);",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(3);\nq.Insert(1);\nq.Insert(2);\nQueue<int> t = new Queue<int>();\nwhile (!q.IsEmpty()) {\n    int x = q.Remove();\n    for (int i = 0; i < x; i++)\n        t.Insert(x);\n}\nint c = 0;\nwhile (!t.IsEmpty()) {\n    t.Remove();\n    c++;\n}\nConsole.WriteLine(c);"
   },
   "opts": {
    "java": [
     "3",
     "5",
     "6",
     "9"
    ],
    "cs": [
     "3",
     "5",
     "6",
     "9"
    ]
   },
   "ans": 2,
   "why": {
    "java": "כל x נכנס x פעמים: 3 ועוד 1 ועוד 2.",
    "cs": "כל x נכנס x פעמים: 3 ועוד 1 ועוד 2."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה מספר האיברים בתור המקורי. מה עושה לולאת ה-`for`?",
     "חברו שוב: כמה פעמים נכנס כל ערך?",
     null,
     "מספר הסיבובים של ה-`for` משתנה בכל פעם."
    ],
    "cs": [
     "זה מספר האיברים בתור המקורי. מה עושה לולאת ה-`for`?",
     "חברו שוב: כמה פעמים נכנס כל ערך?",
     null,
     "מספר הסיבובים של ה-`for` משתנה בכל פעם."
    ]
   }
  },
  {
   "q": {
    "java": "בתור יש n איברים. מה הסיבוכיות?",
    "cs": "בתור יש n איברים. מה הסיבוכיות?"
   },
   "code": {
    "java": "while (!q.isEmpty()) {\n    int x = q.remove();\n    Queue<Integer> t = new Queue<Integer>();\n    while (!q.isEmpty())\n        t.insert(q.remove());\n    q = t;\n}",
    "cs": "while (!q.IsEmpty()) {\n    int x = q.Remove();\n    Queue<int> t = new Queue<int>();\n    while (!q.IsEmpty())\n        t.Insert(q.Remove());\n    q = t;\n}"
   },
   "opts": {
    "java": [
     "O(n²)",
     "O(2n)",
     "O(1)",
     "O(n)"
    ],
    "cs": [
     "O(n²)",
     "O(2n)",
     "O(1)",
     "O(n)"
    ]
   },
   "ans": 0,
   "why": {
    "java": "כל סיבוב חיצוני מוציא איבר אחד לתמיד ומעביר את כל השאר: n פחות 1, n פחות 2 וכן הלאה. הסכום הוא מסדר גודל של n בריבוע.",
    "cs": "כל סיבוב חיצוני מוציא איבר אחד לתמיד ומעביר את כל השאר: n פחות 1, n פחות 2 וכן הלאה. הסכום הוא מסדר גודל של n בריבוע."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "קבועים לא נכתבים בסיבוכיות. וגם: האם באמת עוברים רק פעמיים?",
     "מספר הפעולות גדל כשהתור גדל.",
     "כמה איברים מועברים בכל סיבוב של הלולאה החיצונית?"
    ],
    "cs": [
     null,
     "קבועים לא נכתבים בסיבוכיות. וגם: האם באמת עוברים רק פעמיים?",
     "מספר הפעולות גדל כשהתור גדל.",
     "כמה איברים מועברים בכל סיבוב של הלולאה החיצונית?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "Queue<Integer> q = new Queue<Integer>();\nq.insert(1);\nq.insert(2);\nq.insert(3);\nq.insert(4);\nq.insert(5);\nint x = 0;\nwhile (!q.isEmpty()) {\n    x = q.remove();\n    if (!q.isEmpty())\n        q.insert(q.remove());\n}\nSystem.out.println(x);",
    "cs": "Queue<int> q = new Queue<int>();\nq.Insert(1);\nq.Insert(2);\nq.Insert(3);\nq.Insert(4);\nq.Insert(5);\nint x = 0;\nwhile (!q.IsEmpty()) {\n    x = q.Remove();\n    if (!q.IsEmpty())\n        q.Insert(q.Remove());\n}\nConsole.WriteLine(x);"
   },
   "opts": {
    "java": [
     "1",
     "2",
     "4",
     "5"
    ],
    "cs": [
     "1",
     "2",
     "4",
     "5"
    ]
   },
   "ans": 1,
   "why": {
    "java": "בכל סיבוב אחד יוצא לתמיד והבא אחריו עובר לסוף. יוצאים 1, 3, 5, 4 ובסוף 2.",
    "cs": "בכל סיבוב אחד יוצא לתמיד והבא אחריו עובר לסוף. יוצאים 1, 3, 5, 4 ובסוף 2."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "1 יוצא כבר בסיבוב הראשון.",
     null,
     "רשמו את התור אחרי כל סיבוב: 3 4 5 2, אחר כך 5 2 4.",
     "5 יוצא לתמיד בסיבוב השלישי. מי עוד בתור?"
    ],
    "cs": [
     "1 יוצא כבר בסיבוב הראשון.",
     null,
     "רשמו את התור אחרי כל סיבוב: 3 4 5 2, אחר כך 5 2 4.",
     "5 יוצא לתמיד בסיבוב השלישי. מי עוד בתור?"
    ]
   }
  }
 ]
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

// made by units/engine.py from units/strings.py: change it there
"use strict";
const LEVELS = [
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"school\";\nSystem.out.println(s.length());",
    "cs": "string s = \"school\";\nConsole.WriteLine(s.Length);"
   },
   "opts": {
    "java": [
     "5",
     "6",
     "7",
     "8"
    ],
    "cs": [
     "5",
     "6",
     "7",
     "8"
    ]
   },
   "ans": 1,
   "why": {
    "java": "במילה school יש 6 תווים.",
    "cs": "במילה school יש 6 תווים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "המקום האחרון הוא 5. ומה האורך?",
     null,
     "ספרו רק את התווים שבתוך הגרשיים.",
     "הגרשיים עצמם לא חלק מהמחרוזת."
    ],
    "cs": [
     "המקום האחרון הוא 5. ומה האורך?",
     null,
     "ספרו רק את התווים שבתוך הגרשיים.",
     "הגרשיים עצמם לא חלק מהמחרוזת."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"school\";\nSystem.out.println(s.charAt(2));",
    "cs": "string s = \"school\";\nConsole.WriteLine(s[2]);"
   },
   "opts": {
    "java": [
     "c",
     "o",
     "h",
     "s"
    ],
    "cs": [
     "c",
     "o",
     "h",
     "s"
    ]
   },
   "ans": 2,
   "why": {
    "java": "המקומות מתחילים מ-0: s במקום 0, c במקום 1, h במקום 2.",
    "cs": "המקומות מתחילים מ-0: s במקום 0, c במקום 1, h במקום 2."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מאיזה מספר מתחילים לספור מקומות?",
     "ספרו את המקומות באצבע, החל מ-0.",
     null,
     "זה התו במקום 0."
    ],
    "cs": [
     "מאיזה מספר מתחילים לספור מקומות?",
     "ספרו את המקומות באצבע, החל מ-0.",
     null,
     "זה התו במקום 0."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "System.out.println(\"5\" + 3);",
    "cs": "Console.WriteLine(\"5\" + 3);"
   },
   "opts": {
    "java": [
     "8",
     "15",
     "5 3",
     "53"
    ],
    "cs": [
     "8",
     "15",
     "5 3",
     "53"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הסימן `+` מחבר כאן מחרוזת למספר, ולכן 3 נכתב אחרי 5.",
    "cs": "הסימן `+` מחבר כאן מחרוזת למספר, ולכן 3 נכתב אחרי 5."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "5 נמצא בתוך גרשיים. האם הוא מספר או טקסט?",
     "אין כאן כפל.",
     "החיבור לא מוסיף רווח מעצמו.",
     null
    ],
    "cs": [
     "5 נמצא בתוך גרשיים. האם הוא מספר או טקסט?",
     "אין כאן כפל.",
     "החיבור לא מוסיף רווח מעצמו.",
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
    "java": "String s = \"good day\";\nSystem.out.println(s.length());",
    "cs": "string s = \"good day\";\nConsole.WriteLine(s.Length);"
   },
   "opts": {
    "java": [
     "2",
     "7",
     "8",
     "9"
    ],
    "cs": [
     "2",
     "7",
     "8",
     "9"
    ]
   },
   "ans": 2,
   "why": {
    "java": "גם הרווח הוא תו: 4 ועוד 1 ועוד 3.",
    "cs": "גם הרווח הוא תו: 4 ועוד 1 ועוד 3."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "האורך סופר תווים, ולא מילים.",
     "האם ספרתם את הרווח?",
     null,
     "ספרו שוב: כמה תווים יש לפני הרווח וכמה אחריו?"
    ],
    "cs": [
     "האורך סופר תווים, ולא מילים.",
     "האם ספרתם את הרווח?",
     null,
     "ספרו שוב: כמה תווים יש לפני הרווח וכמה אחריו?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"level\";\nint c = 0;\nfor (int i = 0; i < s.length(); i++)\n    if (s.charAt(i) == 'e')\n        c++;\nSystem.out.println(c);",
    "cs": "string s = \"level\";\nint c = 0;\nfor (int i = 0; i < s.Length; i++)\n    if (s[i] == 'e')\n        c++;\nConsole.WriteLine(c);"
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
    "java": "האות e מופיעה פעמיים ב-level.",
    "cs": "האות e מופיעה פעמיים ב-level."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "האם הלולאה נעצרת אחרי שמוצאים e אחת?",
     null,
     "איזו אות סופרים, e או l?",
     "c גדל רק כשהתנאי נכון."
    ],
    "cs": [
     "האם הלולאה נעצרת אחרי שמוצאים e אחת?",
     null,
     "איזו אות סופרים, e או l?",
     "c גדל רק כשהתנאי נכון."
    ]
   }
  },
  {
   "q": {
    "java": "מה קורה כשמריצים את הקוד?",
    "cs": "מה קורה כשמריצים את הקוד?"
   },
   "code": {
    "java": "String s = \"cat\";\nSystem.out.println(s.charAt(3));",
    "cs": "string s = \"cat\";\nConsole.WriteLine(s[3]);"
   },
   "opts": {
    "java": [
     "מודפס t",
     "מודפס 3",
     "מודפס רווח",
     "שגיאה בזמן הריצה"
    ],
    "cs": [
     "מודפס t",
     "מודפס 3",
     "מודפס רווח",
     "שגיאה בזמן הריצה"
    ]
   },
   "ans": 3,
   "why": {
    "java": "המקומות ב-cat הם 0, 1, 2. אין תו במקום 3.",
    "cs": "המקומות ב-cat הם 0, 1, 2. אין תו במקום 3."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "באיזה מקום נמצאת האות t?",
     "הקוד מדפיס תו, ולא את המספר של המקום.",
     "מה המקום האחרון במחרוזת באורך 3?",
     null
    ],
    "cs": [
     "באיזה מקום נמצאת האות t?",
     "הקוד מדפיס תו, ולא את המספר של המקום.",
     "מה המקום האחרון במחרוזת באורך 3?",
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
    "java": "String a = \"sun\", b = \"day\";\nString c = b + a;\nSystem.out.println(c);",
    "cs": "string a = \"sun\", b = \"day\";\nstring c = b + a;\nConsole.WriteLine(c);"
   },
   "opts": {
    "java": [
     "daysun",
     "day sun",
     "sunday",
     "ba"
    ],
    "cs": [
     "daysun",
     "day sun",
     "sunday",
     "ba"
    ]
   },
   "ans": 0,
   "why": {
    "java": "החיבור הוא לפי הסדר שכתוב: קודם b ואחר כך a.",
    "cs": "החיבור הוא לפי הסדר שכתוב: קודם b ואחר כך a."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "החיבור לא מוסיף רווח.",
     "מה כתוב קודם בחיבור, a או b?",
     "a ו-b כאן הם משתנים, ולא אותיות בתוך גרשיים."
    ],
    "cs": [
     null,
     "החיבור לא מוסיף רווח.",
     "מה כתוב קודם בחיבור, a או b?",
     "a ו-b כאן הם משתנים, ולא אותיות בתוך גרשיים."
    ]
   }
  },
  {
   "q": {
    "java": "איזה ערך של s ידפיס `4`?",
    "cs": "איזה ערך של s ידפיס `4`?"
   },
   "code": {
    "java": "String s = ?;\nSystem.out.println(s.length());",
    "cs": "string s = ?;\nConsole.WriteLine(s.Length);"
   },
   "opts": {
    "java": [
     "\"abc\"",
     "\"four\"  + \"4\"",
     "\"a b \"",
     "\"\""
    ],
    "cs": [
     "\"abc\"",
     "\"four\"  + \"4\"",
     "\"a b \"",
     "\"\""
    ]
   },
   "ans": 2,
   "why": {
    "java": "יש כאן a, רווח, b ועוד רווח: ארבעה תווים.",
    "cs": "יש כאן a, רווח, b ועוד רווח: ארבעה תווים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "ספרו את התווים שבין הגרשיים.",
     "כמה תווים יש אחרי החיבור?",
     null,
     "מחרוזת ריקה: כמה תווים יש בה?"
    ],
    "cs": [
     "ספרו את התווים שבין הגרשיים.",
     "כמה תווים יש אחרי החיבור?",
     null,
     "מחרוזת ריקה: כמה תווים יש בה?"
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
    "java": "String s = \"stop\", r = \"\";\nfor (int i = 0; i < s.length(); i++)\n    r = s.charAt(i) + r;\nSystem.out.println(r);",
    "cs": "string s = \"stop\", r = \"\";\nfor (int i = 0; i < s.Length; i++)\n    r = s[i] + r;\nConsole.WriteLine(r);"
   },
   "opts": {
    "java": [
     "p",
     "pots",
     "tops",
     "stop"
    ],
    "cs": [
     "p",
     "pots",
     "tops",
     "stop"
    ]
   },
   "ans": 1,
   "why": {
    "java": "כל תו נכנס לפני מה שכבר יש ב-r, ולכן המילה מתהפכת.",
    "cs": "כל תו נכנס לפני מה שכבר יש ב-r, ולכן המילה מתהפכת."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "r שומר גם את התווים הקודמים.",
     null,
     "רשמו את r אחרי כל סיבוב: s, אחר כך ts, וכן הלאה.",
     "באיזה צד של r נכנס התו החדש?"
    ],
    "cs": [
     "r שומר גם את התווים הקודמים.",
     null,
     "רשמו את r אחרי כל סיבוב: s, אחר כך ts, וכן הלאה.",
     "באיזה צד של r נכנס התו החדש?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "System.out.println(2 + 3 + \"x\" + 2 + 3);",
    "cs": "Console.WriteLine(2 + 3 + \"x\" + 2 + 3);"
   },
   "opts": {
    "java": [
     "23x23",
     "23x5",
     "5x5",
     "5x23"
    ],
    "cs": [
     "23x23",
     "23x5",
     "5x5",
     "5x23"
    ]
   },
   "ans": 3,
   "why": {
    "java": "החישוב משמאל לימין: 2 ועוד 3 הם 5, ומהרגע שיש מחרוזת, כל מה שאחריה נדבק כטקסט.",
    "cs": "החישוב משמאל לימין: 2 ועוד 3 הם 5, ומהרגע שיש מחרוזת, כל מה שאחריה נדבק כטקסט."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "לפני x יש שני מספרים בלבד. מה עושה ביניהם `+`?",
     "מה קורה לפני x, ומה אחריו? שני הצדדים לא מתנהגים אותו דבר.",
     "אחרי x כבר יש מחרוזת. האם 2 ו-3 עדיין מתחברים כמספרים?",
     null
    ],
    "cs": [
     "לפני x יש שני מספרים בלבד. מה עושה ביניהם `+`?",
     "מה קורה לפני x, ומה אחריו? שני הצדדים לא מתנהגים אותו דבר.",
     "אחרי x כבר יש מחרוזת. האם 2 ו-3 עדיין מתחברים כמספרים?",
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
    "java": "String s = \"programming\", r = \"\";\nfor (int i = 0; i < s.length(); i += 3)\n    r = r + s.charAt(i);\nSystem.out.println(r);",
    "cs": "string s = \"programming\", r = \"\";\nfor (int i = 0; i < s.Length; i += 3)\n    r = r + s[i];\nConsole.WriteLine(r);"
   },
   "opts": {
    "java": [
     "pro",
     "pgmn",
     "programming",
     "pgm"
    ],
    "cs": [
     "pro",
     "pgmn",
     "programming",
     "pgm"
    ]
   },
   "ans": 1,
   "why": {
    "java": "i מקבל 0, 3, 6, 9: האותיות p, g, m, n.",
    "cs": "i מקבל 0, 3, 6, 9: האותיות p, g, m, n."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "i גדל ב-3 בכל סיבוב, ולא ב-1.",
     null,
     "כמה תווים מדלגים בכל סיבוב?",
     "כש-i הוא 9, האם הוא קטן מהאורך 11?"
    ],
    "cs": [
     "i גדל ב-3 בכל סיבוב, ולא ב-1.",
     null,
     "כמה תווים מדלגים בכל סיבוב?",
     "כש-i הוא 9, האם הוא קטן מהאורך 11?"
    ]
   }
  },
  {
   "q": {
    "java": "כמה פעמים יודפס `*`?",
    "cs": "כמה פעמים יודפס `*`?"
   },
   "code": {
    "java": "String s = \"aabbbc\";\nint c = 0;\nfor (int i = 0; i < s.length() - 1; i++)\n    if (s.charAt(i) == s.charAt(i + 1)) {\n        System.out.print(\"*\");\n        c++;\n    }",
    "cs": "string s = \"aabbbc\";\nint c = 0;\nfor (int i = 0; i < s.Length - 1; i++)\n    if (s[i] == s[i + 1]) {\n        Console.Write(\"*\");\n        c++;\n    }"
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
    "java": "הזוגות הסמוכים השווים הם aa, bb ועוד bb.",
    "cs": "הזוגות הסמוכים השווים הם aa, bb ועוד bb."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "ב-bbb יש שני זוגות סמוכים: הראשון עם השני, והשני עם השלישי.",
     null,
     "האם b ו-c שווים?",
     "זה מספר הסיבובים. בכמה מהם שני התווים שווים?"
    ],
    "cs": [
     "ב-bbb יש שני זוגות סמוכים: הראשון עם השני, והשני עם השלישי.",
     null,
     "האם b ו-c שווים?",
     "זה מספר הסיבובים. בכמה מהם שני התווים שווים?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"a1b22\";\nint sum = 0;\nfor (int i = 0; i < s.length(); i++)\n    if (s.charAt(i) >= '0' && s.charAt(i) <= '9')\n        sum += s.charAt(i) - '0';\nSystem.out.println(sum);",
    "cs": "string s = \"a1b22\";\nint sum = 0;\nfor (int i = 0; i < s.Length; i++)\n    if (s[i] >= '0' && s[i] <= '9')\n        sum += s[i] - '0';\nConsole.WriteLine(sum);"
   },
   "opts": {
    "java": [
     "3",
     "5",
     "23",
     "122"
    ],
    "cs": [
     "3",
     "5",
     "23",
     "122"
    ]
   },
   "ans": 1,
   "why": {
    "java": "ההפחתה של '0' הופכת תו של ספרה למספר: 1 ועוד 2 ועוד 2.",
    "cs": "ההפחתה של '0' הופכת תו של ספרה למספר: 1 ועוד 2 ועוד 2."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "ספרות, או סכום הספרות? בדקו מה מוסיפים ל-sum.",
     null,
     "כל תו הוא ספרה אחת. האם 22 נקרא כאן כמספר אחד?",
     "sum הוא מספר, ולכן `+=` מחבר ולא מדביק."
    ],
    "cs": [
     "ספרות, או סכום הספרות? בדקו מה מוסיפים ל-sum.",
     null,
     "כל תו הוא ספרה אחת. האם 22 נקרא כאן כמספר אחד?",
     "sum הוא מספר, ולכן `+=` מחבר ולא מדביק."
    ]
   }
  },
  {
   "q": {
    "java": "מה צריך לכתוב במקום סימן השאלה כדי להדפיס את התו האחרון, `k`?",
    "cs": "מה צריך לכתוב במקום סימן השאלה כדי להדפיס את התו האחרון, `k`?"
   },
   "code": {
    "java": "String s = \"book\";\nSystem.out.println(s.charAt(?));",
    "cs": "string s = \"book\";\nConsole.WriteLine(s[?]);"
   },
   "opts": {
    "java": [
     "0",
     "s.length()",
     "s.length() - 1",
     "s.length() - 2"
    ],
    "cs": [
     "0",
     "s.Length",
     "s.Length - 1",
     "s.Length - 2"
    ]
   },
   "ans": 2,
   "why": {
    "java": "המקום האחרון הוא תמיד האורך פחות 1.",
    "cs": "המקום האחרון הוא תמיד האורך פחות 1."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה המקום הראשון.",
     "האורך הוא 4. האם יש תו במקום 4?",
     null,
     "איזה תו נמצא במקום 2?"
    ],
    "cs": [
     "זה המקום הראשון.",
     "האורך הוא 4. האם יש תו במקום 4?",
     null,
     "איזה תו נמצא במקום 2?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"noon\";\nboolean ok = true;\nfor (int i = 0; i < s.length() / 2; i++)\n    if (s.charAt(i) != s.charAt(s.length() - 1 - i))\n        ok = false;\nif (ok)\n    System.out.println(\"yes \" + s.length() / 2);\nelse\n    System.out.println(\"no\");",
    "cs": "string s = \"noon\";\nbool ok = true;\nfor (int i = 0; i < s.Length / 2; i++)\n    if (s[i] != s[s.Length - 1 - i])\n        ok = false;\nif (ok)\n    Console.WriteLine(\"yes \" + s.Length / 2);\nelse\n    Console.WriteLine(\"no\");"
   },
   "opts": {
    "java": [
     "no",
     "yes 4",
     "yes 2",
     "yes 1"
    ],
    "cs": [
     "no",
     "yes 4",
     "yes 2",
     "yes 1"
    ]
   },
   "ans": 2,
   "why": {
    "java": "משווים את התו הראשון לאחרון, ואת השני לזה שלפני האחרון. כולם שווים, ומספיק לעבור על חצי מהמילה.",
    "cs": "משווים את התו הראשון לאחרון, ואת השני לזה שלפני האחרון. כולם שווים, ומספיק לעבור על חצי מהמילה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "השוו את התו במקום 0 לתו במקום 3, ואת 1 ל-2.",
     "מודפס חצי מהאורך, ולא האורך כולו.",
     null,
     "כמה זה 4 חלקי 2?"
    ],
    "cs": [
     "השוו את התו במקום 0 לתו במקום 3, ואת 1 ל-2.",
     "מודפס חצי מהאורך, ולא האורך כולו.",
     null,
     "כמה זה 4 חלקי 2?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"Hello World\", r = \"\";\nfor (int i = 0; i < s.length(); i++)\n    if (s.charAt(i) >= 'A' && s.charAt(i) <= 'Z')\n        r = r + s.charAt(i);\nSystem.out.println(r);",
    "cs": "string s = \"Hello World\", r = \"\";\nfor (int i = 0; i < s.Length; i++)\n    if (s[i] >= 'A' && s[i] <= 'Z')\n        r = r + s[i];\nConsole.WriteLine(r);"
   },
   "opts": {
    "java": [
     "WH",
     "HW",
     "H",
     "ello orld"
    ],
    "cs": [
     "WH",
     "HW",
     "H",
     "ello orld"
    ]
   },
   "ans": 1,
   "why": {
    "java": "התנאי נכון רק לאותיות גדולות, והן נוספות לסוף של r.",
    "cs": "התנאי נכון רק לאותיות גדולות, והן נוספות לסוף של r."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "באיזה צד של r נוסף התו?",
     null,
     "האם הלולאה נעצרת אחרי האות הגדולה הראשונה?",
     "התנאי בוחר אותיות גדולות או קטנות?"
    ],
    "cs": [
     "באיזה צד של r נוסף התו?",
     null,
     "האם הלולאה נעצרת אחרי האות הגדולה הראשונה?",
     "התנאי בוחר אותיות גדולות או קטנות?"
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
    "java": "String s = \"aaabbc\", r = \"\";\nint c = 1;\nfor (int i = 1; i <= s.length(); i++) {\n    if (i < s.length() && s.charAt(i) == s.charAt(i - 1))\n        c++;\n    else {\n        r = r + s.charAt(i - 1) + c;\n        c = 1;\n    }\n}\nSystem.out.println(r);",
    "cs": "string s = \"aaabbc\", r = \"\";\nint c = 1;\nfor (int i = 1; i <= s.Length; i++) {\n    if (i < s.Length && s[i] == s[i - 1])\n        c++;\n    else {\n        r = r + s[i - 1] + c;\n        c = 1;\n    }\n}\nConsole.WriteLine(r);"
   },
   "opts": {
    "java": [
     "a3b2",
     "a2b1c0",
     "3a2b1c",
     "a3b2c1"
    ],
    "cs": [
     "a3b2",
     "a2b1c0",
     "3a2b1c",
     "a3b2c1"
    ]
   },
   "ans": 3,
   "why": {
    "java": "c סופר כמה תווים שווים יש ברצף. כשהרצף נגמר מוסיפים את התו ואת המונה. הסיבוב האחרון, שבו i שווה לאורך, מוסיף את הרצף האחרון.",
    "cs": "c סופר כמה תווים שווים יש ברצף. כשהרצף נגמר מוסיפים את התו ואת המונה. הסיבוב האחרון, שבו i שווה לאורך, מוסיף את הרצף האחרון."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "הלולאה רצה גם כש-i שווה לאורך. מה קורה בסיבוב הזה?",
     "מאיזה ערך מתחיל c בכל רצף?",
     "מה מוסיפים קודם ל-r, את התו או את המונה?",
     null
    ],
    "cs": [
     "הלולאה רצה גם כש-i שווה לאורך. מה קורה בסיבוב הזה?",
     "מאיזה ערך מתחיל c בכל רצף?",
     "מה מוסיפים קודם ל-r, את התו או את המונה?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "המתכנת רצה לבדוק אם יש `x` במחרוזת. מה יודפס בפועל?",
    "cs": "המתכנת רצה לבדוק אם יש `x` במחרוזת. מה יודפס בפועל?"
   },
   "code": {
    "java": "String s = \"axb\";\nboolean found = false;\nfor (int i = 0; i < s.length(); i++)\n    if (s.charAt(i) == 'x')\n        found = true;\n    else\n        found = false;\nif (found)\n    System.out.println(\"yes\");\nelse\n    System.out.println(\"no\");",
    "cs": "string s = \"axb\";\nbool found = false;\nfor (int i = 0; i < s.Length; i++)\n    if (s[i] == 'x')\n        found = true;\n    else\n        found = false;\nif (found)\n    Console.WriteLine(\"yes\");\nelse\n    Console.WriteLine(\"no\");"
   },
   "opts": {
    "java": [
     "לא מודפס דבר",
     "yes",
     "yes no",
     "no"
    ],
    "cs": [
     "לא מודפס דבר",
     "yes",
     "yes no",
     "no"
    ]
   },
   "ans": 3,
   "why": {
    "java": "התו האחרון, b, הופך את found בחזרה ל-false. התיקון: למחוק את ה-`else`. אחרי שמצאנו, לא מבטלים.",
    "cs": "התו האחרון, b, הופך את found בחזרה ל-false. התיקון: למחוק את ה-`else`. אחרי שמצאנו, לא מבטלים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "יש `if` ויש `else` בסוף. האם ייתכן שלא יודפס כלום?",
     "ב-x הערך של found הוא true. ומה קורה בתו שאחריו?",
     "ה-`if` האחרון נמצא אחרי הלולאה. כמה פעמים הוא מתבצע?",
     null
    ],
    "cs": [
     "יש `if` ויש `else` בסוף. האם ייתכן שלא יודפס כלום?",
     "ב-x הערך של found הוא true. ומה קורה בתו שאחריו?",
     "ה-`if` האחרון נמצא אחרי הלולאה. כמה פעמים הוא מתבצע?",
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
    "java": "String s = \"abcde\";\nint i = 0, j = s.length() - 1;\nwhile (i < j) {\n    System.out.print(s.charAt(i) + \"\" + s.charAt(j) + \" \");\n    i++;\n    j--;\n}",
    "cs": "string s = \"abcde\";\nint i = 0, j = s.Length - 1;\nwhile (i < j) {\n    Console.Write(s[i] + \"\" + s[j] + \" \");\n    i++;\n    j--;\n}"
   },
   "opts": {
    "java": [
     "ae bd",
     "ae bd cc",
     "ab cd",
     "ae bd db ea"
    ],
    "cs": [
     "ae bd",
     "ae bd cc",
     "ab cd",
     "ae bd db ea"
    ]
   },
   "ans": 0,
   "why": {
    "java": "i ו-j מתקרבים זה לזה. כששניהם על c, `i < j` לא נכון והלולאה נגמרת.",
    "cs": "i ו-j מתקרבים זה לזה. כששניהם על c, `i < j` לא נכון והלולאה נגמרת."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "כש-i ו-j שניהם 2, האם 2 קטן מ-2?",
     "j מתחיל מהסוף, ולא מהמקום שאחרי i.",
     "מתי הלולאה נעצרת?"
    ],
    "cs": [
     null,
     "כש-i ו-j שניהם 2, האם 2 קטן מ-2?",
     "j מתחיל מהסוף, ולא מהמקום שאחרי i.",
     "מתי הלולאה נעצרת?"
    ]
   }
  },
  {
   "q": {
    "java": "מה עושה `(char)(c + 1)` לתו? מה יודפס?",
    "cs": "מה עושה `(char)(c + 1)` לתו? מה יודפס?"
   },
   "code": {
    "java": "String s = \"HAL\", r = \"\";\nfor (int i = 0; i < s.length(); i++)\n    r = r + (char)(s.charAt(i) + 1);\nSystem.out.println(r);",
    "cs": "string s = \"HAL\", r = \"\";\nfor (int i = 0; i < s.Length; i++)\n    r = r + (char)(s[i] + 1);\nConsole.WriteLine(r);"
   },
   "opts": {
    "java": [
     "IBM",
     "GZK",
     "HAL1",
     "H1A1L1"
    ],
    "cs": [
     "IBM",
     "GZK",
     "HAL1",
     "H1A1L1"
    ]
   },
   "ans": 0,
   "why": {
    "java": "הוספה של 1 לתו נותנת את התו הבא באלף-בית: H הופך ל-I, A ל-B, L ל-M.",
    "cs": "הוספה של 1 לתו נותנת את התו הבא באלף-בית: H הופך ל-I, A ל-B, L ל-M."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "מוסיפים 1. האם זה התו הבא או הקודם?",
     "ההוספה היא לתו עצמו, ולא לסוף המחרוזת.",
     "ה-1 מחובר למספר של התו, ואז `(char)` הופך אותו בחזרה לתו."
    ],
    "cs": [
     null,
     "מוסיפים 1. האם זה התו הבא או הקודם?",
     "ההוספה היא לתו עצמו, ולא לסוף המחרוזת.",
     "ה-1 מחובר למספר של התו, ואז `(char)` הופך אותו בחזרה לתו."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"one two  three\";\nint c = 1;\nfor (int i = 0; i < s.length(); i++)\n    if (s.charAt(i) == ' ')\n        c++;\nSystem.out.println(c);",
    "cs": "string s = \"one two  three\";\nint c = 1;\nfor (int i = 0; i < s.Length; i++)\n    if (s[i] == ' ')\n        c++;\nConsole.WriteLine(c);"
   },
   "opts": {
    "java": [
     "2",
     "3",
     "4",
     "13"
    ],
    "cs": [
     "2",
     "3",
     "4",
     "13"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הקוד סופר רווחים ומוסיף 1. בין two ל-three יש שני רווחים, ולכן יוצא 4 למרות שיש רק 3 מילים.",
    "cs": "הקוד סופר רווחים ומוסיף 1. בין two ל-three יש שני רווחים, ולכן יוצא 4 למרות שיש רק 3 מילים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מאיזה ערך מתחיל c, וכמה רווחים יש?",
     "זה מספר המילים. ספרו בעיון את הרווחים בקוד.",
     null,
     "סופרים רק רווחים."
    ],
    "cs": [
     "מאיזה ערך מתחיל c, וכמה רווחים יש?",
     "זה מספר המילים. ספרו בעיון את הרווחים בקוד.",
     null,
     "סופרים רק רווחים."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"mississippi\";\nint best = 0;\nfor (int i = 0; i < s.length(); i++) {\n    int c = 0;\n    for (int j = 0; j < s.length(); j++)\n        if (s.charAt(i) == s.charAt(j))\n            c++;\n    if (c > best)\n        best = c;\n}\nSystem.out.println(best);",
    "cs": "string s = \"mississippi\";\nint best = 0;\nfor (int i = 0; i < s.Length; i++) {\n    int c = 0;\n    for (int j = 0; j < s.Length; j++)\n        if (s[i] == s[j])\n            c++;\n    if (c > best)\n        best = c;\n}\nConsole.WriteLine(best);"
   },
   "opts": {
    "java": [
     "2",
     "4",
     "5",
     "11"
    ],
    "cs": [
     "2",
     "4",
     "5",
     "11"
    ]
   },
   "ans": 1,
   "why": {
    "java": "לכל תו סופרים כמה פעמים הוא מופיע, ושומרים את הגדול ביותר. i מופיעה 4 פעמים וגם s.",
    "cs": "לכל תו סופרים כמה פעמים הוא מופיע, ושומרים את הגדול ביותר. i מופיעה 4 פעמים וגם s."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "c סופר את כל ההופעות במילה, ולא רק תווים סמוכים.",
     null,
     "ספרו שוב כמה פעמים מופיעה i.",
     "זה האורך. האם כל התווים שווים?"
    ],
    "cs": [
     "c סופר את כל ההופעות במילה, ולא רק תווים סמוכים.",
     null,
     "ספרו שוב כמה פעמים מופיעה i.",
     "זה האורך. האם כל התווים שווים?"
    ]
   }
  },
  {
   "q": {
    "java": "איזה ערך של s ידפיס `yes`?",
    "cs": "איזה ערך של s ידפיס `yes`?"
   },
   "code": {
    "java": "String s = ?;\nboolean ok = s.length() >= 6;\nint d = 0;\nfor (int i = 0; i < s.length(); i++)\n    if (s.charAt(i) >= '0' && s.charAt(i) <= '9')\n        d++;\nif (ok && d >= 2 && d < s.length())\n    System.out.println(\"yes\");\nelse\n    System.out.println(\"no\");",
    "cs": "string s = ?;\nbool ok = s.Length >= 6;\nint d = 0;\nfor (int i = 0; i < s.Length; i++)\n    if (s[i] >= '0' && s[i] <= '9')\n        d++;\nif (ok && d >= 2 && d < s.Length)\n    Console.WriteLine(\"yes\");\nelse\n    Console.WriteLine(\"no\");"
   },
   "opts": {
    "java": [
     "\"code42\"",
     "\"123456\"",
     "\"secret7\"",
     "\"abc12\""
    ],
    "cs": [
     "\"code42\"",
     "\"123456\"",
     "\"secret7\"",
     "\"abc12\""
    ]
   },
   "ans": 0,
   "why": {
    "java": "יש לפחות 6 תווים, לפחות שתי ספרות, ולא הכול ספרות.",
    "cs": "יש לפחות 6 תווים, לפחות שתי ספרות, ולא הכול ספרות."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "d צריך להיות קטן מהאורך. האם יש כאן תו שאינו ספרה?",
     "כמה ספרות יש כאן?",
     "מה האורך של המחרוזת הזו?"
    ],
    "cs": [
     null,
     "d צריך להיות קטן מהאורך. האם יש כאן תו שאינו ספרה?",
     "כמה ספרות יש כאן?",
     "מה האורך של המחרוזת הזו?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "String s = \"abc\", r = \"\";\nfor (int i = 0; i < s.length(); i++)\n    for (int j = 0; j <= i; j++)\n        r = r + s.charAt(j);\nSystem.out.println(r);",
    "cs": "string s = \"abc\", r = \"\";\nfor (int i = 0; i < s.Length; i++)\n    for (int j = 0; j <= i; j++)\n        r = r + s[j];\nConsole.WriteLine(r);"
   },
   "opts": {
    "java": [
     "abcabcabc",
     "aababc",
     "abbccc",
     "abcabca"
    ],
    "cs": [
     "abcabcabc",
     "aababc",
     "abbccc",
     "abcabca"
    ]
   },
   "ans": 1,
   "why": {
    "java": "בכל סיבוב של i מוסיפים את התחלת המילה עד המקום i: a, אחר כך ab, אחר כך abc.",
    "cs": "בכל סיבוב של i מוסיפים את התחלת המילה עד המקום i: a, אחר כך ab, אחר כך abc."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "j מגיע רק עד i, ולא עד סוף המילה.",
     null,
     "איזה מקום מוסיפים, i או j?",
     "הקטעים הולכים ומתארכים, ולא מתקצרים."
    ],
    "cs": [
     "j מגיע רק עד i, ולא עד סוף המילה.",
     null,
     "איזה מקום מוסיפים, i או j?",
     "הקטעים הולכים ומתארכים, ולא מתקצרים."
    ]
   }
  }
 ]
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

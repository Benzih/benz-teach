// made by units/engine.py from units/binary-tree.py: change it there
"use strict";
const LEVELS = [
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "//       1\n//      / \\\n//     2   3\n//    / \\\n//   4   5\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(4), 2, new BinNode<Integer>(5)), 1, new BinNode<Integer>(3));\nSystem.out.println(t.getLeft().getValue());",
    "cs": "//       1\n//      / \\\n//     2   3\n//    / \\\n//   4   5\nBinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3));\nConsole.WriteLine(t.GetLeft().GetValue());"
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
    "java": "t הוא השורש 1, והבן השמאלי שלו הוא 2.",
    "cs": "t הוא השורש 1, והבן השמאלי שלו הוא 2."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה הערך של השורש עצמו.",
     null,
     "זה הבן הימני.",
     "כמה פעמים יורדים שמאלה?"
    ],
    "cs": [
     "זה הערך של השורש עצמו.",
     null,
     "זה הבן הימני.",
     "כמה פעמים יורדים שמאלה?"
    ]
   }
  },
  {
   "q": {
    "java": "כמה עלים יש בעץ?",
    "cs": "כמה עלים יש בעץ?"
   },
   "code": {
    "java": "//       1\n//      / \\\n//     2   3\n//    / \\\n//   4   5",
    "cs": "//       1\n//      / \\\n//     2   3\n//    / \\\n//   4   5"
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
    "java": "עלה הוא צומת בלי בנים: 4, 5 ו-3.",
    "cs": "עלה הוא צומת בלי בנים: 4, 5 ו-3."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "גם ל-3 אין בנים.",
     null,
     "האם ל-2 יש בנים?",
     "זה מספר הצמתים. לאילו מהם אין בנים?"
    ],
    "cs": [
     "גם ל-3 אין בנים.",
     null,
     "האם ל-2 יש בנים?",
     "זה מספר הצמתים. לאילו מהם אין בנים?"
    ]
   }
  },
  {
   "q": {
    "java": "מה מדפיסה הסריקה התחילית (צומת, שמאל, ימין)?",
    "cs": "מה מדפיסה הסריקה התחילית (צומת, שמאל, ימין)?"
   },
   "code": {
    "java": "public static void f(BinNode<Integer> t)\n{\n    if (t != null) {\n        System.out.print(t.getValue() + \" \");\n        f(t.getLeft());\n        f(t.getRight());\n    }\n}\n\n// main\n//       1\n//      / \\\n//     2   3\n//    / \\\n//   4   5\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(4), 2, new BinNode<Integer>(5)), 1, new BinNode<Integer>(3));\nf(t);",
    "cs": "public static void F(BinNode<int> t)\n{\n    if (t != null) {\n        Console.Write(t.GetValue() + \" \");\n        F(t.GetLeft());\n        F(t.GetRight());\n    }\n}\n\n// main\n//       1\n//      / \\\n//     2   3\n//    / \\\n//   4   5\nBinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3));\nF(t);"
   },
   "opts": {
    "java": [
     "4 2 5 1 3",
     "4 5 2 3 1",
     "1 2 4 5 3",
     "1 2 3 4 5"
    ],
    "cs": [
     "4 2 5 1 3",
     "4 5 2 3 1",
     "1 2 4 5 3",
     "1 2 3 4 5"
    ]
   },
   "ans": 2,
   "why": {
    "java": "קודם השורש, אחר כך כל תת-העץ השמאלי, ורק אז הימני.",
    "cs": "קודם השורש, אחר כך כל תת-העץ השמאלי, ורק אז הימני."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כאן הצומת מודפס בין הבנים. איפה עומדת ההדפסה בקוד?",
     "כאן הצומת מודפס אחרון.",
     null,
     "זו סריקה לפי רמות. האם 3 מודפס לפני הבנים של 2?"
    ],
    "cs": [
     "כאן הצומת מודפס בין הבנים. איפה עומדת ההדפסה בקוד?",
     "כאן הצומת מודפס אחרון.",
     null,
     "זו סריקה לפי רמות. האם 3 מודפס לפני הבנים של 2?"
    ]
   }
  },
  {
   "q": {
    "java": "מה הגובה של העץ?",
    "cs": "מה הגובה של העץ?"
   },
   "code": {
    "java": "//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9",
    "cs": "//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9"
   },
   "opts": {
    "java": [
     "1",
     "2",
     "3",
     "6"
    ],
    "cs": [
     "1",
     "2",
     "3",
     "6"
    ]
   },
   "ans": 1,
   "why": {
    "java": "הגובה הוא מספר הקשתות במסלול הארוך: מ-5 ל-3 ומ-3 ל-1.",
    "cs": "הגובה הוא מספר הקשתות במסלול הארוך: מ-5 ל-3 ומ-3 ל-1."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "האם יש מסלול ארוך יותר?",
     null,
     "סופרים קשתות, ולא צמתים.",
     "זה מספר הצמתים בעץ."
    ],
    "cs": [
     "האם יש מסלול ארוך יותר?",
     null,
     "סופרים קשתות, ולא צמתים.",
     "זה מספר הצמתים בעץ."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public static int f(BinNode<Integer> t)\n{\n    if (t == null)\n        return 0;\n    return t.getValue() + f(t.getLeft()) + f(t.getRight());\n}\n\n// main\n//       1\n//      / \\\n//     2   3\n//    / \\\n//   4   5\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(4), 2, new BinNode<Integer>(5)), 1, new BinNode<Integer>(3));\nSystem.out.println(f(t));",
    "cs": "public static int F(BinNode<int> t)\n{\n    if (t == null)\n        return 0;\n    return t.GetValue() + F(t.GetLeft()) + F(t.GetRight());\n}\n\n// main\n//       1\n//      / \\\n//     2   3\n//    / \\\n//   4   5\nBinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(4), 2, new BinNode<int>(5)), 1, new BinNode<int>(3));\nConsole.WriteLine(F(t));"
   },
   "opts": {
    "java": [
     "0",
     "5",
     "6",
     "15"
    ],
    "cs": [
     "0",
     "5",
     "6",
     "15"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הפעולה מחברת את כל הערכים: 1, 2, 3, 4, 5.",
    "cs": "הפעולה מחברת את כל הערכים: 1, 2, 3, 4, 5."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "0 חוזר רק עבור עץ ריק.",
     "זה מספר הצמתים. מה מוסיפים בכל צומת?",
     "יורדים גם אל הבנים של 2.",
     null
    ],
    "cs": [
     "0 חוזר רק עבור עץ ריק.",
     "זה מספר הצמתים. מה מוסיפים בכל צומת?",
     "יורדים גם אל הבנים של 2.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "בעץ חיפוש שהשורש שלו 20, איפה ייכנס הערך 13?",
    "cs": "בעץ חיפוש שהשורש שלו 20, איפה ייכנס הערך 13?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "בכל מקום פנוי",
     "בתת-העץ הימני",
     "במקום השורש",
     "בתת-העץ השמאלי"
    ],
    "cs": [
     "בכל מקום פנוי",
     "בתת-העץ הימני",
     "במקום השורש",
     "בתת-העץ השמאלי"
    ]
   },
   "ans": 3,
   "why": {
    "java": "13 קטן מ-20, וכל הקטנים מהשורש נמצאים משמאלו.",
    "cs": "13 קטן מ-20, וכל הקטנים מהשורש נמצאים משמאלו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אז איך היינו מוצאים אותו בחיפוש?",
     "מה נמצא מימין לשורש, הגדולים או הקטנים?",
     "השורש לא מוחלף בהכנסה.",
     null
    ],
    "cs": [
     "אז איך היינו מוצאים אותו בחיפוש?",
     "מה נמצא מימין לשורש, הגדולים או הקטנים?",
     "השורש לא מוחלף בהכנסה.",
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
    "java": "BinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(2), 7, null);\nSystem.out.println((t.hasLeft() ? \"L\" : \"-\") + (t.hasRight() ? \"R\" : \"-\"));",
    "cs": "BinNode<int> t = new BinNode<int>(new BinNode<int>(2), 7, null);\nConsole.WriteLine((t.HasLeft() ? \"L\" : \"-\") + (t.HasRight() ? \"R\" : \"-\"));"
   },
   "opts": {
    "java": [
     "--",
     "-R",
     "L-",
     "LR"
    ],
    "cs": [
     "--",
     "-R",
     "L-",
     "LR"
    ]
   },
   "ans": 2,
   "why": {
    "java": "לשורש 7 יש בן שמאלי, 2, ואין בן ימני.",
    "cs": "לשורש 7 יש בן שמאלי, 2, ואין בן ימני."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "איפה נמצא 2?",
     "הראשון בבנאי הוא הבן השמאלי.",
     null,
     "מה הועבר במקום הבן הימני?"
    ],
    "cs": [
     "איפה נמצא 2?",
     "הראשון בבנאי הוא הבן השמאלי.",
     null,
     "מה הועבר במקום הבן הימני?"
    ]
   }
  },
  {
   "q": {
    "java": "באיזו סריקה של עץ חיפוש הערכים מודפסים מהקטן לגדול?",
    "cs": "באיזו סריקה של עץ חיפוש הערכים מודפסים מהקטן לגדול?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "סופית (שמאל, ימין, צומת)",
     "תוכית (שמאל, צומת, ימין)",
     "תחילית (צומת, שמאל, ימין)",
     "לפי רמות"
    ],
    "cs": [
     "סופית (שמאל, ימין, צומת)",
     "תוכית (שמאל, צומת, ימין)",
     "תחילית (צומת, שמאל, ימין)",
     "לפי רמות"
    ]
   },
   "ans": 1,
   "why": {
    "java": "בכל צומת מדפיסים קודם את כל הקטנים ממנו, אחר כך אותו, ואז את הגדולים.",
    "cs": "בכל צומת מדפיסים קודם את כל הקטנים ממנו, אחר כך אותו, ואז את הגדולים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כאן השורש מודפס אחרון. האם הוא הגדול ביותר?",
     null,
     "כאן השורש מודפס ראשון. האם הוא הקטן ביותר?",
     "גם כאן השורש ראשון."
    ],
    "cs": [
     "כאן השורש מודפס אחרון. האם הוא הגדול ביותר?",
     null,
     "כאן השורש מודפס ראשון. האם הוא הקטן ביותר?",
     "גם כאן השורש ראשון."
    ]
   }
  }
 ],
 [
  {
   "q": {
    "java": "מה מדפיסה הפעולה?",
    "cs": "מה מדפיסה הפעולה?"
   },
   "code": {
    "java": "public static void f(BinNode<Integer> t)\n{\n    if (t != null) {\n        f(t.getLeft());\n        f(t.getRight());\n        System.out.print(t.getValue() + \" \");\n    }\n}\n\n// main\n//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(1), 3, new BinNode<Integer>(4)), 5, new BinNode<Integer>(null, 8, new BinNode<Integer>(9)));\nf(t);",
    "cs": "public static void F(BinNode<int> t)\n{\n    if (t != null) {\n        F(t.GetLeft());\n        F(t.GetRight());\n        Console.Write(t.GetValue() + \" \");\n    }\n}\n\n// main\n//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9\nBinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(1), 3, new BinNode<int>(4)), 5, new BinNode<int>(null, 8, new BinNode<int>(9)));\nF(t);"
   },
   "opts": {
    "java": [
     "1 3 4 5 8 9",
     "5 3 1 4 8 9",
     "1 4 3 9 8 5",
     "1 4 3 8 9 5"
    ],
    "cs": [
     "1 3 4 5 8 9",
     "5 3 1 4 8 9",
     "1 4 3 9 8 5",
     "1 4 3 8 9 5"
    ]
   },
   "ans": 2,
   "why": {
    "java": "זו סריקה סופית: כל צומת מודפס אחרי שני הבנים שלו.",
    "cs": "זו סריקה סופית: כל צומת מודפס אחרי שני הבנים שלו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כאן הצומת בין הבנים. איפה ההדפסה בקוד?",
     "כאן הצומת ראשון.",
     null,
     "9 הוא בן של 8. מי מודפס קודם?"
    ],
    "cs": [
     "כאן הצומת בין הבנים. איפה ההדפסה בקוד?",
     "כאן הצומת ראשון.",
     null,
     "9 הוא בן של 8. מי מודפס קודם?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public static int f(BinNode<Integer> t)\n{\n    if (t == null)\n        return 0;\n    if (!t.hasLeft() && !t.hasRight())\n        return 1;\n    return f(t.getLeft()) + f(t.getRight());\n}\n\n// main\n//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(1), 3, new BinNode<Integer>(4)), 5, new BinNode<Integer>(null, 8, new BinNode<Integer>(9)));\nSystem.out.println(f(t));",
    "cs": "public static int F(BinNode<int> t)\n{\n    if (t == null)\n        return 0;\n    if (!t.HasLeft() && !t.HasRight())\n        return 1;\n    return F(t.GetLeft()) + F(t.GetRight());\n}\n\n// main\n//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9\nBinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(1), 3, new BinNode<int>(4)), 5, new BinNode<int>(null, 8, new BinNode<int>(9)));\nConsole.WriteLine(F(t));"
   },
   "opts": {
    "java": [
     "2",
     "3",
     "4",
     "6"
    ],
    "cs": [
     "2",
     "3",
     "4",
     "6"
    ]
   },
   "ans": 1,
   "why": {
    "java": "הפעולה סופרת עלים: 1, 4 ו-9.",
    "cs": "הפעולה סופרת עלים: 1, 4 ו-9."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אל תשכחו את 9.",
     null,
     "האם 8 הוא עלה?",
     "האם צומת עם בנים מוסיף 1?"
    ],
    "cs": [
     "אל תשכחו את 9.",
     null,
     "האם 8 הוא עלה?",
     "האם צומת עם בנים מוסיף 1?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public static int f(BinNode<Integer> t)\n{\n    if (t == null)\n        return 0;\n    return Math.max(t.getValue(), Math.max(f(t.getLeft()), f(t.getRight())));\n}\n\n// main\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(7), 2, new BinNode<Integer>(new BinNode<Integer>(6), 3, null));\nSystem.out.println(f(t));",
    "cs": "public static int F(BinNode<int> t)\n{\n    if (t == null)\n        return 0;\n    return Math.Max(t.GetValue(), Math.Max(F(t.GetLeft()), F(t.GetRight())));\n}\n\n// main\nBinNode<int> t = new BinNode<int>(new BinNode<int>(7), 2, new BinNode<int>(new BinNode<int>(6), 3, null));\nConsole.WriteLine(F(t));"
   },
   "opts": {
    "java": [
     "2",
     "6",
     "7",
     "18"
    ],
    "cs": [
     "2",
     "6",
     "7",
     "18"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הפעולה מחזירה את הערך הגדול ביותר בעץ.",
    "cs": "הפעולה מחזירה את הערך הגדול ביותר בעץ."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה ערך השורש. האם יש גדול ממנו?",
     "בדקו גם את תת-העץ השמאלי.",
     null,
     "כאן לוקחים את הגדול, ולא מחברים."
    ],
    "cs": [
     "זה ערך השורש. האם יש גדול ממנו?",
     "בדקו גם את תת-העץ השמאלי.",
     null,
     "כאן לוקחים את הגדול, ולא מחברים."
    ]
   }
  },
  {
   "q": {
    "java": "כמה צמתים לכל היותר יש בעץ בינארי בגובה 3?",
    "cs": "כמה צמתים לכל היותר יש בעץ בינארי בגובה 3?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "7",
     "8",
     "15",
     "16"
    ],
    "cs": [
     "7",
     "8",
     "15",
     "16"
    ]
   },
   "ans": 2,
   "why": {
    "java": "ברמות יש 1, 2, 4, 8 צמתים, וביחד 15.",
    "cs": "ברמות יש 1, 2, 4, 8 צמתים, וביחד 15."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה עץ בגובה 2. סופרים קשתות, ולכן יש ארבע רמות.",
     "אלה רק העלים ברמה האחרונה.",
     null,
     "חברו שוב את ארבע הרמות."
    ],
    "cs": [
     "זה עץ בגובה 2. סופרים קשתות, ולכן יש ארבע רמות.",
     "אלה רק העלים ברמה האחרונה.",
     null,
     "חברו שוב את ארבע הרמות."
    ]
   }
  },
  {
   "q": {
    "java": "הפעולה אמורה להחזיר את מספר הצמתים. מה חסר?",
    "cs": "הפעולה אמורה להחזיר את מספר הצמתים. מה חסר?"
   },
   "code": {
    "java": "public static int f(BinNode<Integer> t)\n{\n    return 1 + f(t.getLeft()) + f(t.getRight());\n}",
    "cs": "public static int F(BinNode<int> t)\n{\n    return 1 + F(t.GetLeft()) + F(t.GetRight());\n}"
   },
   "opts": {
    "java": [
     "הוספת הערך של הצומת",
     "תנאי עצירה לעץ ריק",
     "בדיקה אם הצומת הוא השורש",
     "לולאה על כל הצמתים"
    ],
    "cs": [
     "הוספת הערך של הצומת",
     "תנאי עצירה לעץ ריק",
     "בדיקה אם הצומת הוא השורש",
     "לולאה על כל הצמתים"
    ]
   },
   "ans": 1,
   "why": {
    "java": "בלי `if (t == null)` הפעולה פונה לבנים של `null` ונופלת.",
    "cs": "בלי `if (t == null)` הפעולה פונה לבנים של `null` ונופלת."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "סופרים צמתים, ולא מחברים ערכים.",
     null,
     "כל צומת הוא שורש של תת-עץ.",
     "הרקורסיה כבר מגיעה לכל הצמתים. איפה היא נעצרת?"
    ],
    "cs": [
     "סופרים צמתים, ולא מחברים ערכים.",
     null,
     "כל צומת הוא שורש של תת-עץ.",
     "הרקורסיה כבר מגיעה לכל הצמתים. איפה היא נעצרת?"
    ]
   }
  },
  {
   "q": {
    "java": "מחפשים את 9 בעץ החיפוש. עם אילו ערכים משווים בדרך?",
    "cs": "מחפשים את 9 בעץ החיפוש. עם אילו ערכים משווים בדרך?"
   },
   "code": {
    "java": "//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9",
    "cs": "//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9"
   },
   "opts": {
    "java": [
     "9 בלבד",
     "5, 3, 1, 4, 8, 9",
     "5, 8, 9",
     "5, 3, 8, 9"
    ],
    "cs": [
     "9 בלבד",
     "5, 3, 1, 4, 8, 9",
     "5, 8, 9",
     "5, 3, 8, 9"
    ]
   },
   "ans": 2,
   "why": {
    "java": "9 גדול מ-5, ולכן פונים ימינה אל 8. 9 גדול גם מ-8, ופונים שוב ימינה.",
    "cs": "9 גדול מ-5, ולכן פונים ימינה אל 8. 9 גדול גם מ-8, ופונים שוב ימינה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מאיפה מתחיל כל חיפוש?",
     "זו סריקה של כל העץ. למה לא צריך אותה כאן?",
     null,
     "האם יש סיבה לפנות שמאלה?"
    ],
    "cs": [
     "מאיפה מתחיל כל חיפוש?",
     "זו סריקה של כל העץ. למה לא צריך אותה כאן?",
     null,
     "האם יש סיבה לפנות שמאלה?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public static void f(BinNode<Integer> t)\n{\n    if (t != null) {\n        t.setValue(t.getValue() * 2);\n        f(t.getLeft());\n    }\n}\n\n// main\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(1), 2, new BinNode<Integer>(3));\nf(t);\nSystem.out.println(t.getValue() + \" \" + t.getLeft().getValue() + \" \" + t.getRight().getValue());",
    "cs": "public static void F(BinNode<int> t)\n{\n    if (t != null) {\n        t.SetValue(t.GetValue() * 2);\n        F(t.GetLeft());\n    }\n}\n\n// main\nBinNode<int> t = new BinNode<int>(new BinNode<int>(1), 2, new BinNode<int>(3));\nF(t);\nConsole.WriteLine(t.GetValue() + \" \" + t.GetLeft().GetValue() + \" \" + t.GetRight().GetValue());"
   },
   "opts": {
    "java": [
     "4 1 3",
     "4 2 6",
     "4 2 3",
     "2 1 3"
    ],
    "cs": [
     "4 1 3",
     "4 2 6",
     "4 2 3",
     "2 1 3"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הפעולה יורדת רק שמאלה, ולכן הבן הימני לא השתנה.",
    "cs": "הפעולה יורדת רק שמאלה, ולכן הבן הימני לא השתנה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אחרי השורש ממשיכים אל הבן השמאלי.",
     "האם יש קריאה לבן הימני?",
     null,
     "הפעולה משנה את הצמתים עצמם, ולא עותק."
    ],
    "cs": [
     "אחרי השורש ממשיכים אל הבן השמאלי.",
     "האם יש קריאה לבן הימני?",
     null,
     "הפעולה משנה את הצמתים עצמם, ולא עותק."
    ]
   }
  },
  {
   "q": {
    "java": "מה הסיבוכיות של סריקה תוכית בעץ עם n צמתים?",
    "cs": "מה הסיבוכיות של סריקה תוכית בעץ עם n צמתים?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "O(2ⁿ)",
     "O(log n)",
     "O(n²)",
     "O(n)"
    ],
    "cs": [
     "O(2ⁿ)",
     "O(log n)",
     "O(n²)",
     "O(n)"
    ]
   },
   "ans": 3,
   "why": {
    "java": "כל צומת נבדק פעם אחת, ובכל אחד מספר קבוע של פעולות.",
    "cs": "כל צומת נבדק פעם אחת, ובכל אחד מספר קבוע של פעולות."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "יש שתי קריאות בכל צומת, אבל לצמתים שונים.",
     "זה מתאים לחיפוש בעץ חיפוש מאוזן. כאן עוברים על כולם.",
     "האם מגיעים לאותו צומת פעמים רבות?",
     null
    ],
    "cs": [
     "יש שתי קריאות בכל צומת, אבל לצמתים שונים.",
     "זה מתאים לחיפוש בעץ חיפוש מאוזן. כאן עוברים על כולם.",
     "האם מגיעים לאותו צומת פעמים רבות?",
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
    "java": "public static int f(BinNode<Integer> t, int d)\n{\n    if (t == null)\n        return 0;\n    if (d == 0)\n        return t.getValue();\n    return f(t.getLeft(), d - 1) + f(t.getRight(), d - 1);\n}\n\n// main\n//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(1), 3, new BinNode<Integer>(4)), 5, new BinNode<Integer>(null, 8, new BinNode<Integer>(9)));\nSystem.out.println(f(t, 2));",
    "cs": "public static int F(BinNode<int> t, int d)\n{\n    if (t == null)\n        return 0;\n    if (d == 0)\n        return t.GetValue();\n    return F(t.GetLeft(), d - 1) + F(t.GetRight(), d - 1);\n}\n\n// main\n//       5\n//      / \\\n//     3   8\n//    / \\   \\\n//   1   4   9\nBinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(1), 3, new BinNode<int>(4)), 5, new BinNode<int>(null, 8, new BinNode<int>(9)));\nConsole.WriteLine(F(t, 2));"
   },
   "opts": {
    "java": [
     "5",
     "11",
     "14",
     "30"
    ],
    "cs": [
     "5",
     "11",
     "14",
     "30"
    ]
   },
   "ans": 2,
   "why": {
    "java": "הפעולה מחברת את הערכים ברמה 2: 1, 4 ו-9.",
    "cs": "הפעולה מחברת את הערכים ברמה 2: 1, 4 ו-9."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "d הוא 0 רק ברמה המבוקשת.",
     "אלה הערכים ברמה 1. כמה פעמים d יורד?",
     null,
     "זה סכום כל העץ. באילו צמתים מוסיפים ערך?"
    ],
    "cs": [
     "d הוא 0 רק ברמה המבוקשת.",
     "אלה הערכים ברמה 1. כמה פעמים d יורד?",
     null,
     "זה סכום כל העץ. באילו צמתים מוסיפים ערך?"
    ]
   }
  },
  {
   "q": {
    "java": "הפעולה אמורה לבדוק אם העץ הוא עץ חיפוש. עבור איזה עץ היא טועה ומחזירה true?",
    "cs": "הפעולה אמורה לבדוק אם העץ הוא עץ חיפוש. עבור איזה עץ היא טועה ומחזירה true?"
   },
   "code": {
    "java": "public static boolean f(BinNode<Integer> t)\n{\n    if (t == null)\n        return true;\n    if (t.hasLeft() && t.getLeft().getValue() >= t.getValue())\n        return false;\n    if (t.hasRight() && t.getRight().getValue() <= t.getValue())\n        return false;\n    return f(t.getLeft()) && f(t.getRight());\n}",
    "cs": "public static bool F(BinNode<int> t)\n{\n    if (t == null)\n        return true;\n    if (t.HasLeft() && t.GetLeft().GetValue() >= t.GetValue())\n        return false;\n    if (t.HasRight() && t.GetRight().GetValue() <= t.GetValue())\n        return false;\n    return F(t.GetLeft()) && F(t.GetRight());\n}"
   },
   "opts": {
    "java": [
     "שורש 5 בלי בנים",
     "שורש 5, משמאלו 3, והבן הימני של 3 הוא 9",
     "שורש 5, משמאלו 7",
     "שורש 5, מימינו 8, והבן הימני של 8 הוא 9"
    ],
    "cs": [
     "שורש 5 בלי בנים",
     "שורש 5, משמאלו 3, והבן הימני של 3 הוא 9",
     "שורש 5, משמאלו 7",
     "שורש 5, מימינו 8, והבן הימני של 8 הוא 9"
    ]
   },
   "ans": 1,
   "why": {
    "java": "הפעולה משווה כל צומת רק לבנים שלו. 9 גדול מ-3 וזה תקין, אבל הוא נמצא משמאל ל-5 ולכן צריך להיות קטן ממנו.",
    "cs": "הפעולה משווה כל צומת רק לבנים שלו. 9 גדול מ-3 וזה תקין, אבל הוא נמצא משמאל ל-5 ולכן צריך להיות קטן ממנו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "עץ עם צומת אחד הוא עץ חיפוש.",
     null,
     "כאן הפעולה מחזירה false, וזו התשובה הנכונה.",
     "זה באמת עץ חיפוש."
    ],
    "cs": [
     "עץ עם צומת אחד הוא עץ חיפוש.",
     null,
     "כאן הפעולה מחזירה false, וזו התשובה הנכונה.",
     "זה באמת עץ חיפוש."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "BinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(null, 1, null), 2, null), 3, new BinNode<Integer>(4));\nQueue<BinNode<Integer>> q = new Queue<BinNode<Integer>>();\nq.insert(t);\nint last = 0;\nwhile (!q.isEmpty()) {\n    BinNode<Integer> x = q.remove();\n    last = x.getValue();\n    if (x.hasRight())\n        q.insert(x.getRight());\n    if (x.hasLeft())\n        q.insert(x.getLeft());\n}\nSystem.out.println(last);",
    "cs": "BinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(null, 1, null), 2, null), 3, new BinNode<int>(4));\nQueue<BinNode<int>> q = new Queue<BinNode<int>>();\nq.Insert(t);\nint last = 0;\nwhile (!q.IsEmpty()) {\n    BinNode<int> x = q.Remove();\n    last = x.GetValue();\n    if (x.HasRight())\n        q.Insert(x.GetRight());\n    if (x.HasLeft())\n        q.Insert(x.GetLeft());\n}\nConsole.WriteLine(last);"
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
   "ans": 0,
   "why": {
    "java": "זו סריקה לפי רמות, מימין לשמאל: 3, 4, 2, 1. האחרון הוא הצומת השמאלי ביותר ברמה התחתונה.",
    "cs": "זו סריקה לפי רמות, מימין לשמאל: 3, 4, 2, 1. האחרון הוא הצומת השמאלי ביותר ברמה התחתונה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "האם ל-2 יש בן?",
     "השורש יוצא מהתור ראשון.",
     "4 נמצא ברמה 1. האם יש רמה עמוקה יותר?"
    ],
    "cs": [
     null,
     "האם ל-2 יש בן?",
     "השורש יוצא מהתור ראשון.",
     "4 נמצא ברמה 1. האם יש רמה עמוקה יותר?"
    ]
   }
  },
  {
   "q": {
    "java": "הסריקה התחילית היא `6 3 1 4 8` והתוכית היא `1 3 4 6 8`. מי הבן הימני של 3?",
    "cs": "הסריקה התחילית היא `6 3 1 4 8` והתוכית היא `1 3 4 6 8`. מי הבן הימני של 3?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "אין לו בן ימני",
     "4",
     "8",
     "1"
    ],
    "cs": [
     "אין לו בן ימני",
     "4",
     "8",
     "1"
    ]
   },
   "ans": 1,
   "why": {
    "java": "6 הוא השורש. בתוכית משמאלו 1 3 4, ובתת-העץ הזה 3 הוא השורש: 1 משמאלו ו-4 מימינו.",
    "cs": "6 הוא השורש. בתוכית משמאלו 1 3 4, ובתת-העץ הזה 3 הוא השורש: 1 משמאלו ו-4 מימינו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מה בא אחרי 3 בתוכית, לפני 6?",
     null,
     "בסריקה התוכית 8 נמצא אחרי השורש 6. באיזה צד הוא?",
     "בתוכית 1 בא לפני 3."
    ],
    "cs": [
     "מה בא אחרי 3 בתוכית, לפני 6?",
     null,
     "בסריקה התוכית 8 נמצא אחרי השורש 6. באיזה צד הוא?",
     "בתוכית 1 בא לפני 3."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public static boolean g(BinNode<Integer> a, BinNode<Integer> b)\n{\n    if (a == null && b == null)\n        return true;\n    if (a == null || b == null)\n        return false;\n    return g(a.getLeft(), b.getRight()) && g(a.getRight(), b.getLeft());\n}\n\n// main\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(1), 2, null), 5, new BinNode<Integer>(null, 7, new BinNode<Integer>(9)));\nSystem.out.println(g(t.getLeft(), t.getRight()) ? \"yes\" : \"no\");",
    "cs": "public static bool G(BinNode<int> a, BinNode<int> b)\n{\n    if (a == null && b == null)\n        return true;\n    if (a == null || b == null)\n        return false;\n    return G(a.GetLeft(), b.GetRight()) && G(a.GetRight(), b.GetLeft());\n}\n\n// main\nBinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(1), 2, null), 5, new BinNode<int>(null, 7, new BinNode<int>(9)));\nConsole.WriteLine(G(t.GetLeft(), t.GetRight()) ? \"yes\" : \"no\");"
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
   "ans": 1,
   "why": {
    "java": "הפעולה בודקת אם שני הצדדים הם תמונת ראי זה של זה במבנה בלבד. הערכים לא מושווים.",
    "cs": "הפעולה בודקת אם שני הצדדים הם תמונת ראי זה של זה במבנה בלבד. הערכים לא מושווים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "יש הדפסה אחת, והיא תמיד מתבצעת.",
     null,
     "הפעולה מחזירה תשובה אחת.",
     "האם הערכים מושווים בקוד? ציירו את העץ ובדקו את הצורה."
    ],
    "cs": [
     "יש הדפסה אחת, והיא תמיד מתבצעת.",
     null,
     "הפעולה מחזירה תשובה אחת.",
     "האם הערכים מושווים בקוד? ציירו את העץ ובדקו את הצורה."
    ]
   }
  },
  {
   "q": {
    "java": "מכניסים לעץ חיפוש ריק את 1, 2, 3, 4, 5, 6, 7 בסדר הזה. מה גובה העץ?",
    "cs": "מכניסים לעץ חיפוש ריק את 1, 2, 3, 4, 5, 6, 7 בסדר הזה. מה גובה העץ?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "2",
     "3",
     "6",
     "7"
    ],
    "cs": [
     "2",
     "3",
     "6",
     "7"
    ]
   },
   "ans": 2,
   "why": {
    "java": "כל ערך גדול מכל הקודמים, ולכן הוא נכנס מימין לאחרון. העץ הוא שרשרת של 7 צמתים, כלומר 6 קשתות.",
    "cs": "כל ערך גדול מכל הקודמים, ולכן הוא נכנס מימין לאחרון. העץ הוא שרשרת של 7 צמתים, כלומר 6 קשתות."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה הגובה של עץ מאוזן. האם יש כאן צומת עם שני בנים?",
     "לאן נכנס 3 אחרי 1 ו-2?",
     null,
     "סופרים קשתות, ולא צמתים."
    ],
    "cs": [
     "זה הגובה של עץ מאוזן. האם יש כאן צומת עם שני בנים?",
     "לאן נכנס 3 אחרי 1 ו-2?",
     null,
     "סופרים קשתות, ולא צמתים."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public static int f(BinNode<Integer> t)\n{\n    if (t == null)\n        return 0;\n    int a = f(t.getLeft()), b = f(t.getRight());\n    if (Math.abs(a - b) > 1)\n        System.out.print(t.getValue() + \" \");\n    return 1 + a + b;\n}\n\n// main\nBinNode<Integer> t = new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(new BinNode<Integer>(1), 2, null), 3, null), 4, new BinNode<Integer>(5));\nf(t);",
    "cs": "public static int F(BinNode<int> t)\n{\n    if (t == null)\n        return 0;\n    int a = F(t.GetLeft()), b = F(t.GetRight());\n    if (Math.Abs(a - b) > 1)\n        Console.Write(t.GetValue() + \" \");\n    return 1 + a + b;\n}\n\n// main\nBinNode<int> t = new BinNode<int>(new BinNode<int>(new BinNode<int>(new BinNode<int>(1), 2, null), 3, null), 4, new BinNode<int>(5));\nF(t);"
   },
   "opts": {
    "java": [
     "3 4",
     "4 3",
     "3",
     "4"
    ],
    "cs": [
     "3 4",
     "4 3",
     "3",
     "4"
    ]
   },
   "ans": 0,
   "why": {
    "java": "הפעולה סופרת צמתים בכל צד ומדפיסה צומת שההפרש אצלו גדול מ-1. ב-3 ההפרש 2 פחות 0, וב-4 ההפרש 3 פחות 1. 3 נבדק לפני 4 כי ההדפסה באה אחרי הקריאות.",
    "cs": "הפעולה סופרת צמתים בכל צד ומדפיסה צומת שההפרש אצלו גדול מ-1. ב-3 ההפרש 2 פחות 0, וב-4 ההפרש 3 פחות 1. 3 נבדק לפני 4 כי ההדפסה באה אחרי הקריאות."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "מה מתבצע קודם, הקריאה לבנים או ההדפסה?",
     "בדקו גם את השורש: כמה צמתים בכל צד?",
     "בדקו גם את 3: כמה צמתים בכל צד?"
    ],
    "cs": [
     null,
     "מה מתבצע קודם, הקריאה לבנים או ההדפסה?",
     "בדקו גם את השורש: כמה צמתים בכל צד?",
     "בדקו גם את 3: כמה צמתים בכל צד?"
    ]
   }
  },
  {
   "q": {
    "java": "מה הסיבוכיות של חיפוש ערך בעץ חיפוש עם n צמתים, במקרה הגרוע?",
    "cs": "מה הסיבוכיות של חיפוש ערך בעץ חיפוש עם n צמתים, במקרה הגרוע?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "O(n²)",
     "O(log n)",
     "O(1)",
     "O(n)"
    ],
    "cs": [
     "O(n²)",
     "O(log n)",
     "O(1)",
     "O(n)"
    ]
   },
   "ans": 3,
   "why": {
    "java": "אם העץ הוא שרשרת, כל צעד מוריד רק צומת אחד. רק בעץ מאוזן החיפוש הוא O(log n).",
    "cs": "אם העץ הוא שרשרת, כל צעד מוריד רק צומת אחד. רק בעץ מאוזן החיפוש הוא O(log n)."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "יורדים במסלול אחד בלבד.",
     "זה נכון לעץ מאוזן. האם כל עץ חיפוש מאוזן?",
     "הערך לא תמיד בשורש.",
     null
    ],
    "cs": [
     "יורדים במסלול אחד בלבד.",
     "זה נכון לעץ מאוזן. האם כל עץ חיפוש מאוזן?",
     "הערך לא תמיד בשורש.",
     null
    ]
   }
  }
 ]
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

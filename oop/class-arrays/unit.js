// made by units/engine.py from units/class-arrays.py: change it there
"use strict";
const LEVELS = [
 [
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"bag\", 90);\na[2] = new Item(\"cup\", 20);\nSystem.out.println(a[1].getName());",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"bag\", 90);\na[2] = new Item(\"cup\", 20);\nConsole.WriteLine(a[1].GetName());"
   },
   "opts": {
    "java": [
     "90",
     "bag",
     "cup",
     "pen"
    ],
    "cs": [
     "90",
     "bag",
     "cup",
     "pen"
    ]
   },
   "ans": 1,
   "why": {
    "java": "המקומות מתחילים מ-0, ולכן במקום 1 נמצא השני.",
    "cs": "המקומות מתחילים מ-0, ולכן במקום 1 נמצא השני."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "איזו פעולה נקראה, השם או המחיר?",
     null,
     "זה המקום האחרון, 2.",
     "מאיזה מספר מתחילים המקומות?"
    ],
    "cs": [
     "איזו פעולה נקראה, השם או המחיר?",
     null,
     "זה המקום האחרון, 2.",
     "מאיזה מספר מתחילים המקומות?"
    ]
   }
  },
  {
   "q": {
    "java": "כמה עצמים מסוג `Item` נוצרו?",
    "cs": "כמה עצמים מסוג `Item` נוצרו?"
   },
   "code": {
    "java": "Item[] a = new Item[10];",
    "cs": "Item[] a = new Item[10];"
   },
   "opts": {
    "java": [
     "0",
     "1",
     "9",
     "10"
    ],
    "cs": [
     "0",
     "1",
     "9",
     "10"
    ]
   },
   "ans": 0,
   "why": {
    "java": "נוצר רק מערך, וכל המקומות בו `null`.",
    "cs": "נוצר רק מערך, וכל המקומות בו `null`."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "נוצר מערך אחד. האם הוא `Item`?",
     "ספרו קריאות לבנאי, ולא מקומות.",
     "האם הבנאי של `Item` הופעל?"
    ],
    "cs": [
     null,
     "נוצר מערך אחד. האם הוא `Item`?",
     "ספרו קריאות לבנאי, ולא מקומות.",
     "האם הבנאי של `Item` הופעל?"
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"bag\", 90);\na[2] = new Item(\"cup\", 20);\nint c = 0;\nfor (int i = 0; i < a.length; i++)\n    if (a[i].getPrice() < 50)\n        c++;\nSystem.out.println(c);",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"bag\", 90);\na[2] = new Item(\"cup\", 20);\nint c = 0;\nfor (int i = 0; i < a.Length; i++)\n    if (a[i].GetPrice() < 50)\n        c++;\nConsole.WriteLine(c);"
   },
   "opts": {
    "java": [
     "1",
     "2",
     "3",
     "25"
    ],
    "cs": [
     "1",
     "2",
     "3",
     "25"
    ]
   },
   "ans": 1,
   "why": {
    "java": "המחירים 5 ו-20 קטנים מ-50.",
    "cs": "המחירים 5 ו-20 קטנים מ-50."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "בדקו את שלושת המחירים.",
     null,
     "האם גם 90 קטן מ-50?",
     "c סופר, ולא מחבר מחירים."
    ],
    "cs": [
     "בדקו את שלושת המחירים.",
     null,
     "האם גם 90 קטן מ-50?",
     "c סופר, ולא מחבר מחירים."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Ticket\n{\n    private static int next = 1;\n    private int num;\n    public Ticket() { num = next; next++; }\n    public int getNum() { return num; }\n    public static int getNext() { return next; }\n}\n\n// main\nTicket a = new Ticket();\nTicket b = new Ticket();\nTicket c = new Ticket();\nSystem.out.println(b.getNum());",
    "cs": "public class Ticket\n{\n    private static int next = 1;\n    private int num;\n    public Ticket() { num = next; next++; }\n    public int GetNum() { return num; }\n    public static int GetNext() { return next; }\n}\n\n// main\nTicket a = new Ticket();\nTicket b = new Ticket();\nTicket c = new Ticket();\nConsole.WriteLine(b.GetNum());"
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
    "java": "b הוא הכרטיס השני שנוצר, והמספר שלו נשמר בו.",
    "cs": "b הוא הכרטיס השני שנוצר, והמספר שלו נשמר בו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה המספר של a.",
     null,
     "המספר של b נקבע כשהוא נוצר.",
     "זה המספר של הכרטיס הבא."
    ],
    "cs": [
     "זה המספר של a.",
     null,
     "המספר של b נקבע כשהוא נוצר.",
     "זה המספר של הכרטיס הבא."
    ]
   }
  },
  {
   "q": {
    "java": "ל-10 עצמים יש תכונת `static`. כמה עותקים שלה יש בזיכרון?",
    "cs": "ל-10 עצמים יש תכונת `static`. כמה עותקים שלה יש בזיכרון?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "0",
     "1",
     "10",
     "11"
    ],
    "cs": [
     "0",
     "1",
     "10",
     "11"
    ]
   },
   "ans": 1,
   "why": {
    "java": "תכונת `static` שייכת למחלקה, וכל העצמים חולקים אותה.",
    "cs": "תכונת `static` שייכת למחלקה, וכל העצמים חולקים אותה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "היא קיימת גם בלי עצמים.",
     null,
     "זה נכון לתכונה רגילה.",
     "לעצמים אין עותק משלהם."
    ],
    "cs": [
     "היא קיימת גם בלי עצמים.",
     null,
     "זה נכון לתכונה רגילה.",
     "לעצמים אין עותק משלהם."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\npublic class Cart\n{\n    private Item[] items;\n    private int count;\n    public Cart(int max) { items = new Item[max]; count = 0; }\n    public boolean add(Item it)\n    {\n        if (count == items.length)\n            return false;\n        items[count] = it;\n        count++;\n        return true;\n    }\n    public int total()\n    {\n        int s = 0;\n        for (int i = 0; i < count; i++)\n            s += items[i].getPrice();\n        return s;\n    }\n    public int getCount() { return count; }\n}\n\n// main\nCart c = new Cart(5);\nc.add(new Item(\"a\", 3));\nc.add(new Item(\"b\", 4));\nSystem.out.println(c.getCount());",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\npublic class Cart\n{\n    private Item[] items;\n    private int count;\n    public Cart(int max) { items = new Item[max]; count = 0; }\n    public bool Add(Item it)\n    {\n        if (count == items.Length)\n            return false;\n        items[count] = it;\n        count++;\n        return true;\n    }\n    public int Total()\n    {\n        int s = 0;\n        for (int i = 0; i < count; i++)\n            s += items[i].GetPrice();\n        return s;\n    }\n    public int GetCount() { return count; }\n}\n\n// main\nCart c = new Cart(5);\nc.Add(new Item(\"a\", 3));\nc.Add(new Item(\"b\", 4));\nConsole.WriteLine(c.GetCount());"
   },
   "opts": {
    "java": [
     "0",
     "2",
     "5",
     "7"
    ],
    "cs": [
     "0",
     "2",
     "5",
     "7"
    ]
   },
   "ans": 1,
   "why": {
    "java": "המונה אומר כמה פריטים נוספו, ולא כמה מקומות יש.",
    "cs": "המונה אומר כמה פריטים נוספו, ולא כמה מקומות יש."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כל הוספה מגדילה את המונה.",
     null,
     "זה אורך המערך.",
     "זה הסכום."
    ],
    "cs": [
     "כל הוספה מגדילה את המונה.",
     null,
     "זה אורך המערך.",
     "זה הסכום."
    ]
   }
  },
  {
   "q": {
    "java": "המחלקה `Item` נתונה. מה קורה בשורה השנייה?",
    "cs": "המחלקה `Item` נתונה. מה קורה בשורה השנייה?"
   },
   "code": {
    "java": "Item[] a = new Item[3];\nint p = a[0].getPrice();",
    "cs": "Item[] a = new Item[3];\nint p = a[0].getPrice();"
   },
   "opts": {
    "java": [
     "p מקבל 0",
     "p מקבל null",
     "שגיאה בזמן הריצה",
     "שגיאת הידור"
    ],
    "cs": [
     "p מקבל 0",
     "p מקבל null",
     "שגיאה בזמן הריצה",
     "שגיאת הידור"
    ]
   },
   "ans": 2,
   "why": {
    "java": "במקום 0 יש `null`, ואי אפשר לקרוא לפעולה של עצם שלא קיים.",
    "cs": "במקום 0 יש `null`, ואי אפשר לקרוא לפעולה של עצם שלא קיים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "מערך של `int` מתמלא ב-0. ומערך של עצמים?",
     "p הוא מסוג `int`.",
     null,
     "הקוד תקין מבחינת הטיפוסים."
    ],
    "cs": [
     "מערך של `int` מתמלא ב-0. ומערך של עצמים?",
     "p הוא מסוג `int`.",
     null,
     "הקוד תקין מבחינת הטיפוסים."
    ]
   }
  },
  {
   "q": {
    "java": "איך קוראים לפעולה `count`, שהיא `static` במחלקה `Ticket`?",
    "cs": "איך קוראים לפעולה `count`, שהיא `static` במחלקה `Ticket`?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "new Ticket.count()",
     "static.count()",
     "Ticket.count()",
     "this.count()"
    ],
    "cs": [
     "new Ticket.count()",
     "static.count()",
     "Ticket.count()",
     "this.count()"
    ]
   },
   "ans": 2,
   "why": {
    "java": "פעולת `static` שייכת למחלקה, ולכן קוראים לה דרך שם המחלקה.",
    "cs": "פעולת `static` שייכת למחלקה, ולכן קוראים לה דרך שם המחלקה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אין צורך ליצור עצם.",
     "`static` היא מילה בהגדרה, ולא בקריאה.",
     null,
     "`this` הוא העצם הנוכחי."
    ],
    "cs": [
     "אין צורך ליצור עצם.",
     "`static` היא מילה בהגדרה, ולא בקריאה.",
     null,
     "`this` הוא העצם הנוכחי."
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
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"bag\", 90);\na[2] = new Item(\"cup\", 20);\nItem t = a[0];\na[0] = a[2];\na[2] = t;\na[0].setPrice(1);\nSystem.out.println(t.getPrice() + \" \" + a[0].getName());",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"bag\", 90);\na[2] = new Item(\"cup\", 20);\nItem t = a[0];\na[0] = a[2];\na[2] = t;\na[0].SetPrice(1);\nConsole.WriteLine(t.GetPrice() + \" \" + a[0].GetName());"
   },
   "opts": {
    "java": [
     "1 cup",
     "5 cup",
     "5 pen",
     "1 pen"
    ],
    "cs": [
     "1 cup",
     "5 cup",
     "5 pen",
     "1 pen"
    ]
   },
   "ans": 1,
   "why": {
    "java": "אחרי ההחלפה במקום 0 נמצאת הכוס, ורק המחיר שלה השתנה.",
    "cs": "אחרי ההחלפה במקום 0 נמצאת הכוס, ורק המחיר שלה השתנה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "לאיזה עצם מפנה t?",
     null,
     "מי נמצא במקום 0 אחרי ההחלפה?",
     "t מפנה לעט, ו-`a[0]` לכוס."
    ],
    "cs": [
     "לאיזה עצם מפנה t?",
     null,
     "מי נמצא במקום 0 אחרי ההחלפה?",
     "t מפנה לעט, ו-`a[0]` לכוס."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\nItem x = new Item(\"pen\", 5);\nfor (int i = 0; i < 3; i++)\n    a[i] = x;\na[0].setPrice(8);\nSystem.out.println(a[2].getPrice());",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\nItem x = new Item(\"pen\", 5);\nfor (int i = 0; i < 3; i++)\n    a[i] = x;\na[0].SetPrice(8);\nConsole.WriteLine(a[2].GetPrice());"
   },
   "opts": {
    "java": [
     "0",
     "5",
     "8",
     "24"
    ],
    "cs": [
     "0",
     "5",
     "8",
     "24"
    ]
   },
   "ans": 2,
   "why": {
    "java": "שלושת המקומות מפנים לאותו עצם אחד.",
    "cs": "שלושת המקומות מפנים לאותו עצם אחד."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "המקום לא ריק: הוא קיבל את x.",
     "כמה פעמים כתוב `new Item(`?",
     null,
     "אין כאן סכום."
    ],
    "cs": [
     "המקום לא ריק: הוא קיבל את x.",
     "כמה פעמים כתוב `new Item(`?",
     null,
     "אין כאן סכום."
    ]
   }
  },
  {
   "q": {
    "java": "הלולאה בפעולה `total` של `Cart` נכתבה עד `items.length` במקום עד `count`. מה יקרה בעגלה שלא התמלאה?",
    "cs": "הלולאה בפעולה `total` של `Cart` נכתבה עד `items.Length` במקום עד `count`. מה יקרה בעגלה שלא התמלאה?"
   },
   "code": {
    "java": "for (int i = 0; i < items.length; i++)\n    s += items[i].getPrice();",
    "cs": "for (int i = 0; i < items.Length; i++)\n    s += items[i].getPrice();"
   },
   "opts": {
    "java": [
     "חריגה מגבולות המערך",
     "שגיאה בזמן הריצה, במקום ריק",
     "הסכום יהיה נכון",
     "הסכום יהיה קטן מדי"
    ],
    "cs": [
     "חריגה מגבולות המערך",
     "שגיאה בזמן הריצה, במקום ריק",
     "הסכום יהיה נכון",
     "הסכום יהיה קטן מדי"
    ]
   },
   "ans": 1,
   "why": {
    "java": "אחרי הפריטים שנוספו יש `null`, והקריאה ל-`getPrice` תיפול.",
    "cs": "אחרי הפריטים שנוספו יש `null`, והקריאה ל-`getPrice` תיפול."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "המקומות קיימים. מה יש בהם?",
     null,
     "מה יש במקומות שלא התמלאו?",
     "הלולאה עוברת על יותר מקומות, לא על פחות."
    ],
    "cs": [
     "המקומות קיימים. מה יש בהם?",
     null,
     "מה יש במקומות שלא התמלאו?",
     "הלולאה עוברת על יותר מקומות, לא על פחות."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Ticket\n{\n    private static int next = 1;\n    private int num;\n    public Ticket() { num = next; next++; }\n    public int getNum() { return num; }\n    public static int getNext() { return next; }\n}\n\n// main\nfor (int i = 0; i < 4; i++) {\n    Ticket t = new Ticket();\n    if (t.getNum() % 2 == 0)\n        new Ticket();\n}\nSystem.out.println(Ticket.getNext());",
    "cs": "public class Ticket\n{\n    private static int next = 1;\n    private int num;\n    public Ticket() { num = next; next++; }\n    public int GetNum() { return num; }\n    public static int GetNext() { return next; }\n}\n\n// main\nfor (int i = 0; i < 4; i++) {\n    Ticket t = new Ticket();\n    if (t.GetNum() % 2 == 0)\n        new Ticket();\n}\nConsole.WriteLine(Ticket.GetNext());"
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
   "ans": 3,
   "why": {
    "java": "סיבוב 1 נותן את 1. סיבוב 2 נותן את 2 וגם את 3. סיבוב 3 נותן את 4 וגם את 5. סיבוב 4 נותן את 6 וגם את 7. המספר הבא הוא 8.",
    "cs": "סיבוב 1 נותן את 1. סיבוב 2 נותן את 2 וגם את 3. סיבוב 3 נותן את 4 וגם את 5. סיבוב 4 נותן את 6 וגם את 7. המספר הבא הוא 8."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "יש גם כרטיסים שנוצרים בתוך ה-`if`.",
     "בסיבוב הרביעי הכרטיס מקבל את 6. האם הוא זוגי, ומה קורה אז?",
     "זה המספר האחרון שניתן. מה המספר הבא?",
     null
    ],
    "cs": [
     "יש גם כרטיסים שנוצרים בתוך ה-`if`.",
     "בסיבוב הרביעי הכרטיס מקבל את 6. האם הוא זוגי, ומה קורה אז?",
     "זה המספר האחרון שניתן. מה המספר הבא?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "הפעולה מחזירה את הפריט הזול ביותר בעגלה. מה חסר?",
    "cs": "הפעולה מחזירה את הפריט הזול ביותר בעגלה. מה חסר?"
   },
   "code": {
    "java": "Item m = items[0];\nfor (int i = 1; i < count; i++)\n    if (?)\n        m = items[i];\nreturn m;",
    "cs": "Item m = items[0];\nfor (int i = 1; i < count; i++)\n    if (?)\n        m = items[i];\nreturn m;"
   },
   "opts": {
    "java": [
     "items[i].getPrice() > m.getPrice()",
     "items[i].getPrice() < m",
     "items[i] < m",
     "items[i].getPrice() < m.getPrice()"
    ],
    "cs": [
     "items[i].getPrice() > m.getPrice()",
     "items[i].getPrice() < m",
     "items[i] < m",
     "items[i].getPrice() < m.getPrice()"
    ]
   },
   "ans": 3,
   "why": {
    "java": "משווים מחיר למחיר, ושומרים הפניה לעצם.",
    "cs": "משווים מחיר למחיר, ושומרים הפניה לעצם."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כך מוצאים את היקר ביותר.",
     "m הוא עצם. מה צריך לבקש ממנו?",
     "אי אפשר להשוות עצמים עם `<`.",
     null
    ],
    "cs": [
     "כך מוצאים את היקר ביותר.",
     "m הוא עצם. מה צריך לבקש ממנו?",
     "אי אפשר להשוות עצמים עם `<`.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "למה הפעולה הזו לא עוברת הידור?",
    "cs": "למה הפעולה הזו לא עוברת הידור?"
   },
   "code": {
    "java": "public class Dog\n{\n    private String name;\n    public static void show()\n    {\n        System.out.println(name);\n    }\n}",
    "cs": "public class Dog\n{\n    private string name;\n    public static void Show()\n    {\n        Console.WriteLine(name);\n    }\n}"
   },
   "opts": {
    "java": [
     "לפעולת static אין עצם, ולכן אין לה name",
     "התכונה name צריכה להיות public",
     "פעולת static חייבת להחזיר ערך",
     "אסור להדפיס מתוך מחלקה"
    ],
    "cs": [
     "לפעולת static אין עצם, ולכן אין לה name",
     "התכונה name צריכה להיות public",
     "פעולת static חייבת להחזיר ערך",
     "אסור להדפיס מתוך מחלקה"
    ]
   },
   "ans": 0,
   "why": {
    "java": "כל כלב הוא עם שם משלו. בלי עצם אין דרך לדעת איזה שם להדפיס.",
    "cs": "כל כלב הוא עם שם משלו. בלי עצם אין דרך לדעת איזה שם להדפיס."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "הפעולה נמצאת בתוך המחלקה, ולכן `private` לא מפריע.",
     "`void` מותר גם כאן.",
     "מותר להדפיס בכל פעולה."
    ],
    "cs": [
     null,
     "הפעולה נמצאת בתוך המחלקה, ולכן `private` לא מפריע.",
     "`void` מותר גם כאן.",
     "מותר להדפיס בכל פעולה."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\npublic class Cart\n{\n    private Item[] items;\n    private int count;\n    public Cart(int max) { items = new Item[max]; count = 0; }\n    public boolean add(Item it)\n    {\n        if (count == items.length)\n            return false;\n        items[count] = it;\n        count++;\n        return true;\n    }\n    public int total()\n    {\n        int s = 0;\n        for (int i = 0; i < count; i++)\n            s += items[i].getPrice();\n        return s;\n    }\n    public int getCount() { return count; }\n}\n\n// main\nCart c = new Cart(2);\nint ok = 0;\nfor (int i = 1; i <= 4; i++)\n    if (c.add(new Item(\"x\", i * 10)))\n        ok++;\nSystem.out.println(ok + \" \" + c.total());",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\npublic class Cart\n{\n    private Item[] items;\n    private int count;\n    public Cart(int max) { items = new Item[max]; count = 0; }\n    public bool Add(Item it)\n    {\n        if (count == items.Length)\n            return false;\n        items[count] = it;\n        count++;\n        return true;\n    }\n    public int Total()\n    {\n        int s = 0;\n        for (int i = 0; i < count; i++)\n            s += items[i].GetPrice();\n        return s;\n    }\n    public int GetCount() { return count; }\n}\n\n// main\nCart c = new Cart(2);\nint ok = 0;\nfor (int i = 1; i <= 4; i++)\n    if (c.Add(new Item(\"x\", i * 10)))\n        ok++;\nConsole.WriteLine(ok + \" \" + c.Total());"
   },
   "opts": {
    "java": [
     "4 30",
     "4 100",
     "2 100",
     "2 30"
    ],
    "cs": [
     "4 30",
     "4 100",
     "2 100",
     "2 30"
    ]
   },
   "ans": 3,
   "why": {
    "java": "יש מקום לשניים בלבד: 10 ו-20. ההוספות הבאות מחזירות false.",
    "cs": "יש מקום לשניים בלבד: 10 ו-20. ההוספות הבאות מחזירות false."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "`ok` גדל רק כשההוספה הצליחה.",
     "כמה מקומות יש בעגלה?",
     "הפריטים שנדחו לא נכנסו לסכום.",
     null
    ],
    "cs": [
     "`ok` גדל רק כשההוספה הצליחה.",
     "כמה מקומות יש בעגלה?",
     "הפריטים שנדחו לא נכנסו לסכום.",
     null
    ]
   }
  },
  {
   "q": {
    "java": "מה הסיבוכיות של חיפוש פריט לפי שם בעגלה עם n פריטים?",
    "cs": "מה הסיבוכיות של חיפוש פריט לפי שם בעגלה עם n פריטים?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "O(log n)",
     "O(n²)",
     "O(1)",
     "O(n)"
    ],
    "cs": [
     "O(log n)",
     "O(n²)",
     "O(1)",
     "O(n)"
    ]
   },
   "ans": 3,
   "why": {
    "java": "הפריטים לא ממוינים, ובמקרה הגרוע עוברים על כולם.",
    "cs": "הפריטים לא ממוינים, ובמקרה הגרוע עוברים על כולם."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "חיפוש בינארי דורש מערך ממוין לפי שם.",
     "עוברים על המערך פעם אחת.",
     "לא יודעים באיזה מקום הפריט.",
     null
    ],
    "cs": [
     "חיפוש בינארי דורש מערך ממוין לפי שם.",
     "עוברים על המערך פעם אחת.",
     "לא יודעים באיזה מקום הפריט.",
     null
    ]
   }
  }
 ],
 [
  {
   "q": {
    "java": "מה מכיל האוסף אחרי הפעולה `remove(1)`, אם לפניה היו בו לפי הסדר A, B, C, D?",
    "cs": "מה מכיל האוסף אחרי הפעולה `Remove(1)`, אם לפניה היו בו לפי הסדר A, B, C, D?"
   },
   "code": {
    "java": "public void remove(int i)\n{\n    items[i] = items[count - 1];\n    items[count - 1] = null;\n    count--;\n}",
    "cs": "public void Remove(int i)\n{\n    items[i] = items[count - 1];\n    items[count - 1] = null;\n    count--;\n}"
   },
   "opts": {
    "java": [
     "A, null, C, D",
     "A, D, C",
     "A, B, C",
     "A, C, D"
    ],
    "cs": [
     "A, null, C, D",
     "A, D, C",
     "A, B, C",
     "A, C, D"
    ]
   },
   "ans": 1,
   "why": {
    "java": "האחרון עובר אל המקום שהתפנה. זה מהיר, אבל הסדר לא נשמר.",
    "cs": "האחרון עובר אל המקום שהתפנה. זה מהיר, אבל הסדר לא נשמר."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "המקום 1 קיבל ערך חדש.",
     null,
     "המקום 1 הוא השני.",
     "האם יש כאן לולאה שמזיזה את כולם?"
    ],
    "cs": [
     "המקום 1 קיבל ערך חדש.",
     null,
     "המקום 1 הוא השני.",
     "האם יש כאן לולאה שמזיזה את כולם?"
    ]
   }
  },
  {
   "q": {
    "java": "הפעולה אמורה למחוק את כל הפריטים שמחירם 0, אבל היא מפספסת לפעמים. מתי?",
    "cs": "הפעולה אמורה למחוק את כל הפריטים שמחירם 0, אבל היא מפספסת לפעמים. מתי?"
   },
   "code": {
    "java": "for (int i = 0; i < count; i++)\n    if (items[i].getPrice() == 0) {\n        for (int j = i; j < count - 1; j++)\n            items[j] = items[j + 1];\n        count--;\n    }",
    "cs": "for (int i = 0; i < count; i++)\n    if (items[i].getPrice() == 0) {\n        for (int j = i; j < count - 1; j++)\n            items[j] = items[j + 1];\n        count--;\n    }"
   },
   "opts": {
    "java": [
     "כשאין אף פריט כזה",
     "כשיש שני פריטים כאלה זה אחר זה",
     "כשהפריט האחרון הוא כזה",
     "כשהפריט הראשון הוא כזה"
    ],
    "cs": [
     "כשאין אף פריט כזה",
     "כשיש שני פריטים כאלה זה אחר זה",
     "כשהפריט האחרון הוא כזה",
     "כשהפריט הראשון הוא כזה"
    ]
   },
   "ans": 1,
   "why": {
    "java": "אחרי ההזזה הפריט הבא נמצא במקום i, אבל i גדל ומדלג עליו. מקטינים את i אחרי מחיקה, או עוברים מהסוף להתחלה.",
    "cs": "אחרי ההזזה הפריט הבא נמצא במקום i, אבל i גדל ומדלג עליו. מקטינים את i אחרי מחיקה, או עוברים מהסוף להתחלה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "אז לא מוחקים דבר, וזה נכון.",
     null,
     "אז אין מה להזיז, והמונה קטן.",
     "המקום 0 נבדק כמו כל מקום אחר."
    ],
    "cs": [
     "אז לא מוחקים דבר, וזה נכון.",
     null,
     "אז אין מה להזיז, והמונה קטן.",
     "המקום 0 נבדק כמו כל מקום אחר."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\npublic class Box\n{\n    private Item[] a;\n    public Box(Item[] x)\n    {\n        a = new Item[x.length];\n        for (int i = 0; i < x.length; i++)\n            a[i] = x[i];\n    }\n    public Item get(int i) { return a[i]; }\n}\n\n// main\nItem[] x = new Item[2];\nx[0] = new Item(\"pen\", 5);\nx[1] = new Item(\"cup\", 20);\nBox b = new Box(x);\nx[0].setPrice(7);\nx[1] = new Item(\"bag\", 90);\nSystem.out.println(b.get(0).getPrice() + \" \" + b.get(1).getPrice());",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\npublic class Box\n{\n    private Item[] a;\n    public Box(Item[] x)\n    {\n        a = new Item[x.Length];\n        for (int i = 0; i < x.Length; i++)\n            a[i] = x[i];\n    }\n    public Item Get(int i) { return a[i]; }\n}\n\n// main\nItem[] x = new Item[2];\nx[0] = new Item(\"pen\", 5);\nx[1] = new Item(\"cup\", 20);\nBox b = new Box(x);\nx[0].SetPrice(7);\nx[1] = new Item(\"bag\", 90);\nConsole.WriteLine(b.Get(0).GetPrice() + \" \" + b.Get(1).GetPrice());"
   },
   "opts": {
    "java": [
     "5 90",
     "7 90",
     "5 20",
     "7 20"
    ],
    "cs": [
     "5 90",
     "7 90",
     "5 20",
     "7 20"
    ]
   },
   "ans": 3,
   "why": {
    "java": "המערך הועתק, ולכן החלפת איבר ב-x לא משפיעה. אבל העצמים משותפים, ולכן שינוי המחיר כן משפיע.",
    "cs": "המערך הועתק, ולכן החלפת איבר ב-x לא משפיעה. אבל העצמים משותפים, ולכן שינוי המחיר כן משפיע."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "בדקו כל מקום לחוד: שינוי של עצם, או החלפת הפניה.",
     "`Box` יצרה מערך משלה.",
     "הועתקו הפניות. האם נוצרו עצמים חדשים?",
     null
    ],
    "cs": [
     "בדקו כל מקום לחוד: שינוי של עצם, או החלפת הפניה.",
     "`Box` יצרה מערך משלה.",
     "הועתקו הפניות. האם נוצרו עצמים חדשים?",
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
    "java": "public class C\n{\n    private static int all = 0;\n    private int mine;\n    public C() { mine = 0; }\n    public void hit() { mine++; all++; }\n    public int f() { return mine * 10 + all; }\n}\n\n// main\nC a = new C(), b = new C();\na.hit();\nb.hit();\nb.hit();\nSystem.out.println(a.f() + \" \" + b.f());",
    "cs": "public class C\n{\n    private static int all = 0;\n    private int mine;\n    public C() { mine = 0; }\n    public void Hit() { mine++; all++; }\n    public int F() { return mine * 10 + all; }\n}\n\n// main\nC a = new C(), b = new C();\na.Hit();\nb.Hit();\nb.Hit();\nConsole.WriteLine(a.F() + \" \" + b.F());"
   },
   "opts": {
    "java": [
     "11 22",
     "13 33",
     "13 23",
     "33 33"
    ],
    "cs": [
     "11 22",
     "13 33",
     "13 23",
     "33 33"
    ]
   },
   "ans": 2,
   "why": {
    "java": "`all` משותפת ושווה 3. לכל עצם יש `mine` משלו: 1 ו-2.",
    "cs": "`all` משותפת ושווה 3. לכל עצם יש `mine` משלו: 1 ו-2."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "`all` סופרת את הקריאות של שני העצמים.",
     "כמה קריאות היו ל-b?",
     null,
     "`mine` היא תכונה רגילה."
    ],
    "cs": [
     "`all` סופרת את הקריאות של שני העצמים.",
     "כמה קריאות היו ל-b?",
     null,
     "`mine` היא תכונה רגילה."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"bag\", 90);\na[2] = new Item(\"cup\", 20);\nfor (int i = 0; i < a.length - 1; i++)\n    if (a[i].getPrice() > a[i + 1].getPrice()) {\n        Item t = a[i];\n        a[i] = a[i + 1];\n        a[i + 1] = t;\n    }\nfor (int i = 0; i < a.length; i++)\n    System.out.print(a[i].getName() + \" \");",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\n\n// main\nItem[] a = new Item[3];\na[0] = new Item(\"pen\", 5);\na[1] = new Item(\"bag\", 90);\na[2] = new Item(\"cup\", 20);\nfor (int i = 0; i < a.Length - 1; i++)\n    if (a[i].GetPrice() > a[i + 1].GetPrice()) {\n        Item t = a[i];\n        a[i] = a[i + 1];\n        a[i + 1] = t;\n    }\nfor (int i = 0; i < a.Length; i++)\n    Console.Write(a[i].GetName() + \" \");"
   },
   "opts": {
    "java": [
     "bag cup pen",
     "cup pen bag",
     "pen bag cup",
     "pen cup bag"
    ],
    "cs": [
     "bag cup pen",
     "cup pen bag",
     "pen bag cup",
     "pen cup bag"
    ]
   },
   "ans": 3,
   "why": {
    "java": "מעבר אחד של מיון בועות דוחף את היקר ביותר לסוף.",
    "cs": "מעבר אחד של מיון בועות דוחף את היקר ביותר לסוף."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "הסדר הוא מהזול ליקר.",
     "5 קטן מ-90, ולכן אין החלפה בהתחלה.",
     "במקום 1 נמצא 90 ואחריו 20. האם מחליפים?",
     null
    ],
    "cs": [
     "הסדר הוא מהזול ליקר.",
     "5 קטן מ-90, ולכן אין החלפה בהתחלה.",
     "במקום 1 נמצא 90 ואחריו 20. האם מחליפים?",
     null
    ]
   }
  },
  {
   "q": {
    "java": "בכיתה n תלמידים, ולכל תלמיד מערך של m ציונים. מה הסיבוכיות של מציאת התלמיד עם הממוצע הגבוה ביותר, כשהממוצע מחושב מהמערך?",
    "cs": "בכיתה n תלמידים, ולכל תלמיד מערך של m ציונים. מה הסיבוכיות של מציאת התלמיד עם הממוצע הגבוה ביותר, כשהממוצע מחושב מהמערך?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "O(n)",
     "O(n²)",
     "O(n·m)",
     "O(n + m)"
    ],
    "cs": [
     "O(n)",
     "O(n²)",
     "O(n·m)",
     "O(n + m)"
    ]
   },
   "ans": 2,
   "why": {
    "java": "לכל אחד מ-n התלמידים עוברים על m ציונים.",
    "cs": "לכל אחד מ-n התלמידים עוברים על m ציונים."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "כמה עולה לחשב ממוצע אחד?",
     "לא משווים כל תלמיד לכל תלמיד.",
     null,
     "המעבר על הציונים קורה עבור כל תלמיד מחדש."
    ],
    "cs": [
     "כמה עולה לחשב ממוצע אחד?",
     "לא משווים כל תלמיד לכל תלמיד.",
     null,
     "המעבר על הציונים קורה עבור כל תלמיד מחדש."
    ]
   }
  },
  {
   "q": {
    "java": "מה יודפס?",
    "cs": "מה יודפס?"
   },
   "code": {
    "java": "public class Item\n{\n    private String name;\n    private int price;\n    public Item(String name, int price) { this.name = name; this.price = price; }\n    public String getName() { return name; }\n    public int getPrice() { return price; }\n    public void setPrice(int p) { price = p; }\n}\npublic class Shop\n{\n    private Item[] a = new Item[10];\n    private int n = 0;\n    public void add(Item it)\n    {\n        int i = n;\n        while (i > 0 && a[i - 1].getPrice() > it.getPrice()) {\n            a[i] = a[i - 1];\n            i--;\n        }\n        a[i] = it;\n        n++;\n    }\n    public String names()\n    {\n        String s = \"\";\n        for (int i = 0; i < n; i++)\n            s += a[i].getName();\n        return s;\n    }\n}\n\n// main\nShop s = new Shop();\ns.add(new Item(\"A\", 30));\ns.add(new Item(\"B\", 10));\ns.add(new Item(\"C\", 20));\ns.add(new Item(\"D\", 10));\nSystem.out.println(s.names());",
    "cs": "public class Item\n{\n    private string name;\n    private int price;\n    public Item(string name, int price) { this.name = name; this.price = price; }\n    public string GetName() { return name; }\n    public int GetPrice() { return price; }\n    public void SetPrice(int p) { price = p; }\n}\npublic class Shop\n{\n    private Item[] a = new Item[10];\n    private int n = 0;\n    public void Add(Item it)\n    {\n        int i = n;\n        while (i > 0 && a[i - 1].GetPrice() > it.GetPrice()) {\n            a[i] = a[i - 1];\n            i--;\n        }\n        a[i] = it;\n        n++;\n    }\n    public string Names()\n    {\n        string s = \"\";\n        for (int i = 0; i < n; i++)\n            s += a[i].GetName();\n        return s;\n    }\n}\n\n// main\nShop s = new Shop();\ns.Add(new Item(\"A\", 30));\ns.Add(new Item(\"B\", 10));\ns.Add(new Item(\"C\", 20));\ns.Add(new Item(\"D\", 10));\nConsole.WriteLine(s.Names());"
   },
   "opts": {
    "java": [
     "BDCA",
     "ABCD",
     "ACBD",
     "DBCA"
    ],
    "cs": [
     "BDCA",
     "ABCD",
     "ACBD",
     "DBCA"
    ]
   },
   "ans": 0,
   "why": {
    "java": "כל פריט נכנס למקומו לפי המחיר. D שווה ל-B, ולכן הוא נעצר אחריו.",
    "cs": "כל פריט נכנס למקומו לפי המחיר. D שווה ל-B, ולכן הוא נעצר אחריו."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     null,
     "זה סדר ההוספה. מה עושה לולאת ה-`while`?",
     "הסדר הוא מהזול ליקר.",
     "התנאי הוא גדול ממש. האם B זז בשביל D?"
    ],
    "cs": [
     null,
     "זה סדר ההוספה. מה עושה לולאת ה-`while`?",
     "הסדר הוא מהזול ליקר.",
     "התנאי הוא גדול ממש. האם B זז בשביל D?"
    ]
   }
  },
  {
   "q": {
    "java": "מחלקה `School` מחזיקה מערך של `ClassRoom`, וכל `ClassRoom` מחזיקה מערך של `Student`. איך נכון לספור את כל התלמידים בבית הספר?",
    "cs": "מחלקה `School` מחזיקה מערך של `ClassRoom`, וכל `ClassRoom` מחזיקה מערך של `Student`. איך נכון לספור את כל התלמידים בבית הספר?"
   },
   "code": {
    "java": "",
    "cs": ""
   },
   "opts": {
    "java": [
     "כל תלמיד מחזיק את מספר התלמידים",
     "סופרים כמה כיתות יש ומכפילים ב-30",
     "School מבקשת מכל כיתה כמה תלמידים יש בה, ומחברת",
     "School ניגשת ישר למערך הפרטי של כל כיתה"
    ],
    "cs": [
     "כל תלמיד מחזיק את מספר התלמידים",
     "סופרים כמה כיתות יש ומכפילים ב-30",
     "School מבקשת מכל כיתה כמה תלמידים יש בה, ומחברת",
     "School ניגשת ישר למערך הפרטי של כל כיתה"
    ]
   },
   "ans": 2,
   "why": {
    "java": "כל מחלקה אחראית לנתונים שלה. כך לא חושפים את המערך הפנימי של הכיתה.",
    "cs": "כל מחלקה אחראית לנתונים שלה. כך לא חושפים את המערך הפנימי של הכיתה."
   },
   "say": {
    "java": "",
    "cs": ""
   },
   "h": {
    "java": [
     "זה לא נתון של תלמיד אחד.",
     "לא בכל כיתה יש אותו מספר תלמידים.",
     null,
     "המערך של הכיתה פרטי."
    ],
    "cs": [
     "זה לא נתון של תלמיד אחד.",
     "לא בכל כיתה יש אותו מספר תלמידים.",
     null,
     "המערך של הכיתה פרטי."
    ]
   }
  }
 ]
];
if (typeof module !== "undefined" && module.exports) module.exports = { LEVELS };

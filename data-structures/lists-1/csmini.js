// csmini.js — a small C# subset -> JavaScript translator for Benz Teach code practice (Benzi TG 16.12.2026).
// Runs in the student's browser (no server; the code never leaves the page). Also loadable in Node for tests.
// Subset: static methods; int/long/double/bool/string/char and 1-D arrays; if/else, while, do, for, return,
// break, continue; + - * / % with C# int semantics (truncating division, 32-bit wrap, DivideByZero);
// && || ! ?: comparisons; ++ -- and compound assignment; casts (int)/(double); Math.Abs/Max/Min/Pow/Sqrt/Floor/
// Ceiling/Round; arr.Length, new T[n], array initializers {1, 2} / new int[] {1, 2}, foreach (20.12); Console.Write/WriteLine (collected, not shown as the answer).
// Classes (28.12, C# only): fields, constructors, instance and static methods, this, private; Node<T>, Queue<T>, Stack<T> of the
// Ministry of Education (Unit4) are built in; generic methods (static int Len<T>(Node<T> p)). Not here: inheritance, properties, static fields.
// Errors are reported in Hebrew with a line number, in the spirit of the C# compiler message.
// Java dialect (20.12, the 10th-grade fundamentals class works in Java): compile(src, {lang: "java"}) - boolean/String,
// arr.length / s.length() / s.charAt(i), for (int x : arr), System.out.print/println, Math.abs/max/min/pow/sqrt/floor/ceil/round,
// "true"/"false" when printed, javac-style messages (missing return statement). Without the option nothing changes (C#).
(function (root) {
  "use strict";
  class CsError extends Error { constructor(msg, line) { super(msg); this.line = line || 0; this.cs = true; } }

  const KW = new Set(["public", "private", "protected", "internal", "static", "class", "return", "if", "else", "while",
    "for", "do", "break", "continue", "true", "false", "new", "void", "int", "long", "double", "float", "bool",
    "boolean", "string", "String", "char", "using", "namespace", "var", "null", "foreach", "in"]);
  const TYPES = { int: "int", long: "long", double: "double", float: "double", bool: "bool", boolean: "bool",
    string: "string", String: "string", char: "char", void: "void" };

  function tokenize(src, java) {
    const t = []; let i = 0, line = 1; const n = src.length;
    const P3 = [">>=", "<<="], P2 = ["==", "!=", "<=", ">=", "&&", "||", "++", "--", "+=", "-=", "*=", "/=", "%=", "=>"];
    while (i < n) {
      const c = src[i];
      if (c === "\n") { line++; i++; continue; }
      if (/\s/.test(c)) { i++; continue; }
      if (c === "/" && src[i + 1] === "/") { while (i < n && src[i] !== "\n") i++; continue; }
      if (c === "/" && src[i + 1] === "*") { i += 2; while (i < n && !(src[i] === "*" && src[i + 1] === "/")) { if (src[i] === "\n") line++; i++; } i += 2; continue; }
      if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(src[i + 1] || ""))) {
        let j = i; while (j < n && /[0-9]/.test(src[j])) j++;
        let dbl = false;
        if (src[j] === "." && /[0-9]/.test(src[j + 1] || "")) { dbl = true; j++; while (j < n && /[0-9]/.test(src[j])) j++; }
        if (/[eE]/.test(src[j] || "")) { dbl = true; j++; if (/[+-]/.test(src[j])) j++; while (j < n && /[0-9]/.test(src[j])) j++; }
        let txt = src.slice(i, j);
        if (/[dDfFmM]/.test(src[j] || "")) { dbl = true; j++; } else if (/[lL]/.test(src[j] || "")) { j++; }
        t.push({ k: "num", v: txt, dbl, line }); i = j; continue;
      }
      if (/[A-Za-z_֐-׿]/.test(c)) {
        let j = i; while (j < n && /[A-Za-z0-9_֐-׿]/.test(src[j])) j++;
        const w = src.slice(i, j); t.push({ k: KW.has(w) && !(java && w === "in") ? "kw" : "id", v: w, line }); i = j; continue;
      }
      if (c === '"') {
        let j = i + 1, s = "";
        while (j < n && src[j] !== '"') { if (src[j] === "\\") { const e = src[j + 1]; s += e === "n" ? "\n" : e === "t" ? "\t" : e; j += 2; } else { if (src[j] === "\n") throw new CsError("מחרוזת לא נסגרה (חסר \")", line); s += src[j++]; } }
        if (j >= n) throw new CsError("מחרוזת לא נסגרה (חסר \")", line);
        t.push({ k: "str", v: s, line }); i = j + 1; continue;
      }
      if (c === "'") {
        let j = i + 1, ch = src[j];
        if (ch === "\\") { const e = src[j + 1]; ch = e === "n" ? "\n" : e === "t" ? "\t" : e; j += 2; } else j++;
        if (src[j] !== "'") throw new CsError("תו (char) לא תקין", line);
        t.push({ k: "chr", v: ch, line }); i = j + 1; continue;
      }
      const three = src.substr(i, 3), two = src.substr(i, 2);
      if (P3.includes(three)) { t.push({ k: "op", v: three, line }); i += 3; continue; }
      if (P2.includes(two)) { t.push({ k: "op", v: two, line }); i += 2; continue; }
      if ("{}()[];,.+-*/%<>=!?:&|^~".includes(c)) { t.push({ k: "op", v: c, line }); i++; continue; }
      throw new CsError("תו לא מוכר: " + c, line);
    }
    t.push({ k: "eof", v: "<סוף הקוד>", line });
    return t;
  }

  function isNum(ty) { return ty === "int" || ty === "long" || ty === "double" || ty === "char"; }
  function isIntish(ty) { return ty === "int" || ty === "long" || ty === "char"; }
  function heType(ty) { return ty; }

  function compile(src, opts) {
    const JAVA = !!(opts && opts.lang === "java");
    const T = tokenize(src, JAVA); let p = 0;
    const peek = (o = 0) => T[p + o];
    const at = (v) => T[p].v === v && T[p].k !== "str" && T[p].k !== "chr";
    const eat = (v) => { if (at(v)) { p++; return true; } return false; };
    const expect = (v, what) => {
      if (at(v)) return T[p++];
      const got = T[p];
      throw new CsError(`חסר ${v === ";" ? "נקודה-פסיק ;" : "'" + v + "'"}${what ? " " + what : ""} (נמצא '${got.v}')`, v === ";" && p > 0 ? T[p - 1].line : got.line);
    };
    const isTypeTok = (tk) => tk && (tk.k === "kw" && (tk.v in TYPES || tk.v === "var"));

    // ---- classes and generics (C# only) ----
    const BUILTIN = {
      Node: { GetValue: [[], "T"], GetNext: [[], "Node<T>"], SetValue: [["T"], "void"], SetNext: [["Node<T>"], "void"], HasNext: [[], "bool"] },
      Queue: { Insert: [["T"], "void"], Remove: [[], "T"], Head: [[], "T"], IsEmpty: [[], "bool"] },
      Stack: { Push: [["T"], "void"], Pop: [[], "T"], Top: [[], "T"], IsEmpty: [[], "bool"] },
    };
    const ALIAS = {
      Node: { value: "GetValue()", info: "GetValue()", next: "GetNext()", GetInfo: "GetValue()", SetInfo: "SetValue(x)", Value: "GetValue()", Next: "GetNext()" },
      Queue: { Enqueue: "Insert(x)", Dequeue: "Remove()", Peek: "Head()", Push: "Insert(x)", Pop: "Remove()", Top: "Head()", Add: "Insert(x)" },
      Stack: { Peek: "Top()", Insert: "Push(x)", Remove: "Pop()", Head: "Top()", Add: "Push(x)" },
    };
    const MODS = new Set(["override", "virtual", "readonly", "const", "sealed", "abstract"]);
    const classes = Object.create(null);      // classes that describe objects (they have a field or a constructor)
    const classNames = new Set();             // every class name in the code
    let tps = new Set(), curCls = null;       // type parameters of the method being read; the class being read
    const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
    const genOf = (ty) => { const m = /^(\w+)<(.*)>$/.exec(ty); return m && has(BUILTIN, m[1]) ? { base: m[1], inner: m[2] } : null; };
    const isObj = (ty) => !JAVA && (ty in classes || !!genOf(ty));
    const isRef = (ty) => ty === "string" || ty.endsWith("[]") || isObj(ty);
    const subst = (ty, map) => ty.replace(/[A-Za-z_֐-׿][\w֐-׿]*/g, (w) => (has(map, w) ? map[w] : w));
    function typeEnd(q) {   // index after a type that starts at q, or -1 (names are not checked)
      let r;
      if (isTypeTok(T[q])) r = q + 1;
      else if (!JAVA && T[q].k === "id") {
        r = q + 1;
        if (T[r].k === "op" && T[r].v === "<") { const i = typeEnd(r + 1); if (i < 0 || T[i].k !== "op" || T[i].v !== ">") return -1; r = i + 1; }
      } else return -1;
      while (T[r].k === "op" && T[r].v === "[" && T[r + 1].v === "]") r += 2;
      return r;
    }
    function classBase() {   // a class name used as a type: Point / Node<int> / T
      const tk = T[p], n = tk.v;
      if (tps.has(n) || n in classes) { p++; if (at("<")) throw new CsError(`${n} לא מקבל טיפוס בתוך < >`, tk.line); return n; }
      if (has(BUILTIN, n)) {
        p++; if (!at("<")) throw new CsError(`חסר הטיפוס של ${n}: כותבים למשל ${n}<int>`, tk.line);
        p++; const inner = parseType();
        if (inner === "var" || inner === "void") throw new CsError(`בתוך < > של ${n} צריך טיפוס, למשל ${n}<int>`, tk.line);
        expect(">", `אחרי הטיפוס של ${n}`); return n + "<" + inner + ">";
      }
      if (n === "List") throw new CsError("List לא נתמך כאן. עובדים עם Node<T>, Queue<T>, Stack<T> או מערך", tk.line);
      if (classNames.has(n)) throw new CsError(`למחלקה ${n} אין תכונות ואין בנאי, ולכן אי אפשר ליצור ממנה עצם כאן`, tk.line);
      throw new CsError(`ציפיתי לטיפוס (כמו int) ונמצא '${n}'`, tk.line);
    }
    if (!JAVA) for (let i = 0; i < T.length; i++) {   // which classes describe objects
      if (!(T[i].k === "kw" && T[i].v === "class" && T[i + 1].k === "id")) continue;
      const cn = T[i + 1].v; classNames.add(cn);
      let q = i + 2; while (T[q].k !== "eof" && T[q].v !== "{") q++;
      let d = 0, start = false, obj = false;
      for (; T[q].k !== "eof"; q++) {
        if (start && d === 1) {
          let j = q; while ((T[j].k === "kw" && ["public", "private", "protected", "internal", "static"].includes(T[j].v)) || (T[j].k === "id" && MODS.has(T[j].v) && T[j + 1].k !== "op")) j++;
          if (T[j].k === "id" && T[j].v === cn && T[j + 1].v === "(") { obj = true; break; }
          const e = typeEnd(j);
          if (e > 0 && T[e].k === "id" && T[e + 1].k === "op" && [";", "=", ",", "{"].includes(T[e + 1].v)) { obj = true; break; }
        }
        start = false;
        if (T[q].k !== "op") continue;
        if (T[q].v === "{") { d++; start = true; } else if (T[q].v === "}") { if (--d === 0) break; start = true; } else if (T[q].v === ";") start = true;
      }
      if (obj && !has(BUILTIN, cn)) classes[cn] = { name: cn, fields: Object.create(null), ctors: [], meths: Object.create(null), line: T[i].line };
    }

    // ---- pass 1: method signatures ----
    const methods = Object.create(null);
    function parseType() {
      const tk = T[p];
      if (!JAVA && tk.k === "id") { let ty = classBase(); while (at("[") && peek(1).v === "]") { p += 2; ty += "[]"; } return ty; }
      if (!isTypeTok(tk)) throw new CsError(`ציפיתי לטיפוס (כמו int) ונמצא '${tk.v}'`, tk.line);
      if (JAVA && tk.v === "bool") throw new CsError("ב-Java כותבים boolean ולא bool", tk.line);
      if (JAVA && tk.v === "string") throw new CsError("ב-Java כותבים String באות S גדולה", tk.line);
      p++; let ty = tk.v === "var" ? "var" : TYPES[tk.v];
      while (at("[") && peek(1).v === "]") { p += 2; ty = ty + "[]"; }
      return ty;
    }
    function skipModifiers() { while ((T[p].k === "kw" && ["public", "private", "protected", "internal", "static"].includes(T[p].v)) || (!JAVA && T[p].k === "id" && MODS.has(T[p].v) && T[p + 1].k !== "op")) p++; }
    function skipBlock() {
      expect("{"); let d = 1;
      while (d > 0) { if (T[p].k === "eof") throw new CsError("חסר '}' לסגירת בלוק", T[p].line); if (at("{")) d++; else if (at("}")) d--; p++; }
    }
    const decls = [];
    function topLevel(stopAtBrace) {
      while (T[p].k !== "eof" && !(stopAtBrace && at("}"))) {
        if (JAVA && T[p].k === "id" && (T[p].v === "import" || T[p].v === "package")) { while (!at(";") && T[p].k !== "eof") p++; expect(";"); continue; }
        if (at("using")) { while (!at(";") && T[p].k !== "eof") p++; expect(";"); continue; }
        if (at("namespace")) { p++; while (T[p].k === "id" || at(".")) p++; expect("{"); topLevel(true); expect("}", "בסוף ה-namespace"); continue; }
        const save = p; skipModifiers();
        if (at("class")) { p++; if (T[p].k !== "id") throw new CsError("חסר שם למחלקה", T[p].line);
          const ct = T[p++];
          if (!JAVA) {
            if (has(BUILTIN, ct.v)) throw new CsError(`המחלקה ${ct.v} כבר מוכנה כאן. מוחקים אותה מהקוד ומשתמשים בה ישר`, ct.line);
            if (at("<")) throw new CsError("כאן אי אפשר לכתוב מחלקה גנרית משלכם. המחלקות Node, Queue ו-Stack כבר מוכנות", ct.line);
            if (at(":")) throw new CsError("ירושה לא נתמכת כאן", ct.line);
          }
          const outer = curCls; curCls = JAVA ? null : classes[ct.v] || null;
          if (curCls) { if (curCls.seen) throw new CsError(`המחלקה ${ct.v} מוגדרת פעמיים`, ct.line); curCls.seen = true; }
          expect("{"); topLevel(true); expect("}", "בסוף המחלקה"); curCls = outer; continue; }
        if (at(";")) { p++; continue; }
        const line = T[p].line;
        const hadStatic = T.slice(save, p).some((x) => x.v === "static");
        const mods = T.slice(save, p).map((x) => x.v);
        const access = mods.includes("public") || mods.includes("internal") ? "public" : "private";
        tps = new Set();
        let ctor = false;
        if (curCls && T[p].k === "id" && peek(1).v === "(") {
          if (T[p].v !== curCls.name) throw new CsError(`חסר טיפוס החזרה לפעולה ${T[p].v}. אם זה הבנאי, השם שלו צריך להיות בדיוק ${curCls.name}`, line);
          ctor = true;
        }
        if (!JAVA && !ctor) {   // Len<T>( : T is a type inside this method
          const e = typeEnd(p);
          if (e > 0 && T[e].k === "id" && T[e + 1].k === "op" && T[e + 1].v === "<") { let q = e + 2; while (T[q].k === "id" || T[q].v === ",") { if (T[q].k === "id") tps.add(T[q].v); q++; } }
        }
        const rt = ctor ? "void" : parseType();
        if (T[p].k !== "id") throw new CsError(`ציפיתי לשם הפעולה ונמצא '${T[p].v}'`, T[p].line);
        const name = T[p++].v;
        if (curCls && !ctor && (at(";") || at("=") || at(",") || at("{"))) {   // a field
          if (at("{")) throw new CsError(`תכונה עם get ו-set לא נתמכת כאן. כותבים private ${rt} ${name}; ופעולות Get ו-Set`, line);
          if (hadStatic || mods.includes("const")) throw new CsError(`משתנה static של מחלקה לא נתמך כאן (${name})`, line);
          if (rt === "void" || rt === "var") throw new CsError(`לתכונה ${name} צריך טיפוס, למשל int`, line);
          p--;
          do {
            if (T[p].k !== "id") throw new CsError("חסר שם לתכונה", T[p].line);
            const fn = T[p].v, f = { name: fn, type: rt, access, line: T[p].line, init: -1 }; p++;
            if (curCls.fields[fn]) throw new CsError(`התכונה ${fn} מוגדרת פעמיים`, f.line);
            if (eat("=")) { f.init = p; let d = 0; while (T[p].k !== "eof" && !(d === 0 && (at(";") || at(",")))) { if (at("(") || at("{") || at("[")) d++; else if (at(")") || at("}") || at("]")) d--; p++; } }
            curCls.fields[fn] = f;
          } while (eat(","));
          expect(";", "בסוף התכונה"); continue;
        }
        if (curCls && !ctor && name === curCls.name) throw new CsError(`זה הבנאי של ${name}: בבנאי לא כותבים ${rt} לפני השם`, line);
        if (tps.size) { while (!at(">") && T[p].k !== "eof") p++; expect(">"); }
        expect("(", "אחרי שם הפעולה");
        const params = [];
        if (!at(")")) {
          do {
            const pt = parseType();
            if (T[p].k !== "id") throw new CsError("חסר שם לפרמטר", T[p].line);
            params.push({ type: pt, name: T[p++].v });
          } while (eat(","));
        }
        expect(")", "בסוף רשימת הפרמטרים");
        if (ctor && at(":")) throw new CsError("בנאי שקורא לבנאי אחר לא נתמך כאן", T[p].line);
        const bodyStart = p; skipBlock();
        if (curCls && !hadStatic) {
          const m = { name, rt, params, bodyStart, line, hadStatic, cls: curCls, ctor, access, tps, key: curCls.name + "." + (ctor ? "new" + curCls.ctors.length : name) };
          if (ctor) { m.js = "k_" + curCls.name + "_" + curCls.ctors.length; curCls.ctors.push(m); }
          else {
            if (curCls.meths[name]) throw new CsError(`הפעולה ${name} מוגדרת פעמיים`, line);
            m.js = "c_" + curCls.name + "_" + name; curCls.meths[name] = m;
          }
          decls.push(m); continue;
        }
        if (methods[name]) throw new CsError(`הפעולה ${name} מוגדרת פעמיים`, line);
        methods[name] = { name, rt, params, bodyStart, line, hadStatic, tps, key: name, js: "m_" + name, inCls: curCls };
        decls.push(methods[name]);
      }
    }
    topLevel(false);
    if (!decls.length && !Object.keys(classes).length) throw new CsError("לא מצאתי אף פעולה בקוד", 1);

    // ---- pass 2: bodies ----
    let scopes, cur;
    const scope = () => Object.create(null);
    const lookup = (name) => { for (let i = scopes.length - 1; i >= 0; i--) if (name in scopes[i]) return scopes[i][name]; return null; };
    const declare = (name, ty, line) => {
      if (lookup(name)) throw new CsError(`המשתנה ${name} כבר הוגדר`, line);
      scopes[scopes.length - 1][name] = ty;
    };
    const J = (n) => "v_" + n;

    function coerce(e, to, line, what) {
      if (to === e.type || to === "var") return e.c;
      if (to === "double" && isNum(e.type)) return e.c;
      if ((to === "int" || to === "long") && e.type === "char") return e.c;
      if (to === "long" && e.type === "int") return e.c;
      if (to === "string" && e.type === "null") return e.c;
      if (e.type === "null" && isRef(to)) return e.c;
      if ((to === "int" || to === "long") && e.type === "double")
        throw new CsError(`אי אפשר לשים double ב-${to} בלי המרה (${what || "השמה"}). אפשר להשתמש ב-(int)`, line);
      throw new CsError(`סוג לא מתאים: ציפיתי ל-${to} וקיבלתי ${e.type}${what ? " (" + what + ")" : ""}`, line);
    }

    function block() {
      expect("{"); scopes.push(scope()); const out = []; let t = false;
      while (!at("}")) { if (T[p].k === "eof") throw new CsError("חסר '}' לסגירת בלוק", T[p].line); out.push(stmt()); if (term) t = true; }
      p++; scopes.pop(); term = t; return "{" + out.join("\n") + "}";
    }
    function looksLikeDecl() {
      const q = typeEnd(p); return q > 0 && T[q].k === "id";
    }
    function declStmt(needSemi) {
      const line = T[p].line; let ty = parseType(); const parts = [];
      do {
        if (T[p].k !== "id") throw new CsError("חסר שם למשתנה", T[p].line);
        const name = T[p++].v; let init = null;
        if (eat("=")) {
          if (at("{")) {   // int[] a = {1, 2, 3};
            if (!ty.endsWith("[]")) throw new CsError(`אתחול עם { } מתאים רק למערך, ו-${name} הוא ${ty}`, line);
            init = arrInit(ty.slice(0, -2), line).c;
          } else { const e = expr(); if (ty === "var") ty = e.type; init = coerce(e, ty, line, "אתחול " + name); }
        }
        else if (ty === "var") throw new CsError("var חייב אתחול", line);
        declare(name, ty, line);
        parts.push(J(name) + " = " + (init !== null ? init : "__undef"));
      } while (eat(","));
      if (needSemi) expect(";", "בסוף ההגדרה");
      return "let " + parts.join(", ") + ";";
    }
    function cond(what) {
      const line = T[p].line; const e = expr();
      if (e.type !== "bool") throw new CsError(`התנאי ב-${what} חייב להיות true/false (bool), וקיבלתי ${e.type}`, line);
      return e.c;
    }
    let loopDepth = 0, term = false;   // term: this statement never falls through (C# "all code paths return")
    const RO = new Set(); let uid = 0;   // RO: foreach variables (read-only); uid: unique names for generated loops
    function arrInit(et, line) {   // { e1, e2, ... } with each element converted to the element type
      expect("{"); const el = [];
      if (!at("}")) { do { if (at("}")) break; el.push(coerce(expr(), et, line, "איבר במערך")); } while (eat(",")); }
      expect("}", "בסוף רשימת האיברים");
      return { c: "[" + el.join(", ") + "]", n: el.length };
    }
    function stmt() { term = false; return stmt0(T[p]); }
    function stmt0(tk) {
      if (at("{")) return block();
      if (at(";")) { p++; return ";"; }
      if (at("return")) {
        p++; cur.hasReturn = true;
        if (cur.rt === "void") { if (!at(";")) throw new CsError("פעולה void לא מחזירה ערך", tk.line); expect(";"); term = true; return "return;"; }
        if (at(";")) throw new CsError(`הפעולה ${cur.name} צריכה להחזיר ${cur.rt}`, tk.line);
        const e = expr(); const c = coerce(e, cur.rt, tk.line, "ערך ההחזרה");
        expect(";", "אחרי return"); term = true; return "return " + c + ";";
      }
      if (at("if")) {
        p++; expect("(", "אחרי if"); const c = cond("if"); expect(")", "בסוף התנאי");
        const a = stmtScoped(); const ta = term; let s = "if (" + c + ") " + a, tb = false;
        if (eat("else")) { s += " else " + stmtScoped(); tb = term; }
        term = ta && tb; return s;
      }
      if (at("while")) {
        p++; expect("(", "אחרי while"); const c = cond("while"); expect(")", "בסוף התנאי");
        cur.hasLoop = true; loopDepth++; const b = stmtScoped(); loopDepth--;
        term = c === "true"; return "while (" + c + ") { __tick(); " + b + " }";
      }
      if (at("do")) {
        p++; cur.hasLoop = true; loopDepth++; const b = stmtScoped(); loopDepth--;
        expect("while", "אחרי הגוף של do"); expect("("); const c = cond("do-while"); expect(")"); expect(";");
        term = false; return "do { __tick(); " + b + " } while (" + c + ");";
      }
      if (at("for")) {
        p++; expect("(", "אחרי for"); scopes.push(scope()); cur.hasLoop = true;
        if (JAVA && looksLikeDecl()) {   // for (int x : arr) - Java's loop over every element
          const save = p, line = T[p].line; let ty = parseType(); const name = T[p++].v;
          if (eat(":")) {
            const src = expr(); expect(")", "בסוף ה-for");
            if (!src.type.endsWith("[]")) throw new CsError("לולאת for (int x : ...) עוברת רק על מערך", line);
            const et = src.type.slice(0, -2);
            if (ty === "var") ty = et; else coerce({ c: "", type: et }, ty, line, "משתנה הלולאה");
            declare(name, ty, line);
            const k = "__k" + (++uid), a = "__a" + uid;
            loopDepth++; const b = stmtScoped(); loopDepth--; scopes.pop();
            term = false;
            return "for (let " + k + " = 0, " + a + " = __nn(" + src.c + "); " + k + " < " + a + ".length; " + k + "++) { __tick(); let " + J(name) + " = " + a + "[" + k + "]; " + b + " }";
          }
          p = save;
        }
        let init = "";
        if (!at(";")) { init = looksLikeDecl() ? declStmt(false).slice(0, -1) : exprList(); }
        expect(";", "אחרי האתחול של for");
        const c = at(";") ? "true" : cond("for"); expect(";", "אחרי התנאי של for");
        const upd = at(")") ? "" : exprList(); expect(")", "בסוף ה-for");
        loopDepth++; const b = stmtScoped(); loopDepth--; scopes.pop();
        term = c === "true"; return "for (" + init + "; " + c + "; " + upd + ") { __tick(); " + b + " }";
      }
      if (at("foreach")) {   // foreach (int x in arr) ...  - the loop variable is read-only, as in C#
        if (JAVA) throw new CsError("ב-Java אין foreach. לולאה על כל האיברים כותבים כך: for (int x : arr)", tk.line);
        p++; expect("(", "אחרי foreach"); scopes.push(scope()); cur.hasLoop = true;
        const line = T[p].line; let ty = parseType();
        if (T[p].k !== "id") throw new CsError("חסר שם למשתנה של ה-foreach", T[p].line);
        const name = T[p++].v; expect("in", "ב-foreach (למשל foreach (int x in arr))");
        const src = expr(); expect(")", "בסוף ה-foreach");
        if (!src.type.endsWith("[]") && src.type !== "string") throw new CsError("foreach עובר רק על מערך או מחרוזת", line);
        const et = src.type === "string" ? "char" : src.type.slice(0, -2);
        if (ty === "var") ty = et; else coerce({ c: "", type: et }, ty, line, "משתנה ה-foreach");
        declare(name, ty, line); RO.add(name);
        const k = "__k" + (++uid), a = "__a" + uid;
        loopDepth++; const b = stmtScoped(); loopDepth--; RO.delete(name); scopes.pop();
        term = false;
        return "for (let " + k + " = 0, " + a + " = __nn(" + src.c + "); " + k + " < " + a + ".length; " + k + "++) { __tick(); let " + J(name) + " = " +
          (src.type === "string" ? a + ".charCodeAt(" + k + ")" : a + "[" + k + "]") + "; " + b + " }";
      }
      if (at("break") || at("continue")) {
        p++; if (!loopDepth) throw new CsError(tk.v + " מחוץ ללולאה", tk.line); expect(";"); term = true; return tk.v + ";";
      }
      if (at("else")) throw new CsError("else בלי if לפניו", tk.line);
      if (looksLikeDecl()) return declStmt(true);
      const e = exprStmt(); expect(";", "בסוף הפקודה"); return e + ";";
    }
    function stmtScoped() { scopes.push(scope()); const s = stmt(); scopes.pop(); return "{" + s + "}"; }
    function exprList() { const a = [exprStmt()]; while (eat(",")) a.push(exprStmt()); return a.join(", "); }
    function exprStmt() {
      const line = T[p].line; const e = expr();
      if (!e.sidefx) throw new CsError("זו לא פקודה: ביטוי שאף אחד לא משתמש בתוצאה שלו (אולי חסר return או השמה?)", line);
      return e.c;
    }

    // ---- expressions ----
    function expr() { return assign(); }
    function lvalue(e, line) {
      if (e.ro) throw new CsError(`אי אפשר לשנות את ${e.ro}: זה המשתנה של ה-foreach. כדי לשנות את המערך, השתמשו בלולאת for עם אינדקס`, line);
      if (!e.lv) throw new CsError("אפשר לשנות רק משתנה או תא במערך", line); return e;
    }
    // x.f += 1 / a[i++] += 1: the object and the index are computed once, also when computing them changes something (q.Remove())
    const dirty = (c) => /(^|\W)[mck]_|[^=!<>]=[^=]|=>|\)\.[A-Z]/.test(c);
    const once = (e, force, f) => (e.ref && (force || dirty(e.ref.as)) ? "((" + e.ref.ps + ") => " + f(e.ref.c) + ")(" + e.ref.as + ")" : f(e.c));
    function assign() {
      const line = T[p].line; const left = ternary();
      if (T[p].k === "op" && ["=", "+=", "-=", "*=", "/=", "%="].includes(T[p].v)) {
        const op = T[p++].v; lvalue(left, line); const right = assign();
        if (op === "=") return { c: once(left, left.ref && left.ref.dupe, (c) => "(" + c + " = " + coerce(right, left.type, line) + ")"), type: left.type, sidefx: true };
        return { c: once(left, false, (c) => "(" + c + " = " + coerce(binop(op[0], { c, type: left.type }, right, line), left.type === "char" ? "char" : left.type, line) + ")"), type: left.type, sidefx: true };
      }
      return left;
    }
    function ternary() {
      const line = T[p].line; const c = orE();
      if (eat("?")) {
        if (c.type !== "bool") throw new CsError("לפני ? צריך תנאי bool", line);
        const a = assign(); expect(":", "בביטוי ?:"); const b = assign();
        let ty = a.type === b.type ? a.type : (isNum(a.type) && isNum(b.type) ? (a.type === "double" || b.type === "double" ? "double" : "int") : null);
        if (!ty && a.type === "null" && isRef(b.type)) ty = b.type;
        if (!ty && b.type === "null" && isRef(a.type)) ty = a.type;
        if (!ty) throw new CsError("שני הצדדים של ?: צריכים להיות מאותו סוג", line);
        return { c: "(" + c.c + " ? " + a.c + " : " + b.c + ")", type: ty };
      }
      return c;
    }
    function boolBin(next, ops) {
      return function () {
        let l = next();
        while (T[p].k === "op" && ops.includes(T[p].v)) {
          const line = T[p].line, op = T[p++].v; const r = next();
          if (l.type !== "bool" || r.type !== "bool") throw new CsError(`${op} עובד רק על true/false`, line);
          l = { c: "(" + l.c + " " + op + " " + r.c + ")", type: "bool" };
        }
        return l;
      };
    }
    function eqE() {
      let l = relE();
      while (at("==") || at("!=")) {
        const line = T[p].line, op = T[p++].v; const r = relE();
        const ok = (isNum(l.type) && isNum(r.type)) || l.type === r.type || r.type === "null" || l.type === "null";
        if (ok && tps.has(l.type) && tps.has(r.type)) throw new CsError(`ערכים מטיפוס ${l.type} לא משווים עם ${op}. כותבים x.Equals(y)`, line);
        if (!ok) throw new CsError(`אי אפשר להשוות ${l.type} ל-${r.type}`, line);
        l = { c: "(" + l.c + (op === "==" ? " === " : " !== ") + r.c + ")", type: "bool" };
      }
      return l;
    }
    function relE() {
      let l = addE();
      while (["<", ">", "<=", ">="].includes(T[p].v) && T[p].k === "op") {
        const line = T[p].line, op = T[p++].v; const r = addE();
        if (!isNum(l.type) || !isNum(r.type)) throw new CsError(`${op} עובד רק על מספרים`, line);
        l = { c: "(" + l.c + " " + op + " " + r.c + ")", type: "bool" };
      }
      return l;
    }
    const stag = (ty) => (JAVA && ty === "bool" ? "jbool" : ty);
    function binop(op, l, r, line) {
      if (op === "+" && (l.type === "string" || r.type === "string"))
        return { c: "(__str(" + l.c + "," + JSON.stringify(stag(l.type)) + ") + __str(" + r.c + "," + JSON.stringify(stag(r.type)) + "))", type: "string" };
      if (!isNum(l.type) || !isNum(r.type)) throw new CsError(`הפעולה ${op} עובדת רק על מספרים (קיבלתי ${l.type} ו-${r.type})`, line);
      if (l.type === "double" || r.type === "double") {
        if (op === "%") return { c: "(" + l.c + " % " + r.c + ")", type: "double" };
        return { c: "(" + l.c + " " + op + " " + r.c + ")", type: "double" };
      }
      const ty = l.type === "long" || r.type === "long" ? "long" : "int";
      if (ty === "long") {
        if (op === "/") return { c: "__ldiv(" + l.c + ", " + r.c + ")", type: ty };
        if (op === "%") return { c: "__lmod(" + l.c + ", " + r.c + ")", type: ty };
        return { c: "(" + l.c + " " + op + " " + r.c + ")", type: ty };
      }
      if (op === "/") return { c: "__idiv(" + l.c + ", " + r.c + ")", type: ty };
      if (op === "%") return { c: "__imod(" + l.c + ", " + r.c + ")", type: ty };
      if (op === "*") return { c: "Math.imul(" + l.c + ", " + r.c + ")", type: ty };
      return { c: "((" + l.c + " " + op + " " + r.c + ") | 0)", type: ty };
    }
    function addE() {
      let l = mulE();
      while ((at("+") || at("-")) && T[p].k === "op") { const line = T[p].line, op = T[p++].v; l = binop(op, l, mulE(), line); }
      return l;
    }
    function mulE() {
      let l = unary();
      while ((at("*") || at("/") || at("%")) && T[p].k === "op") { const line = T[p].line, op = T[p++].v; l = binop(op, l, unary(), line); }
      return l;
    }
    function unary() {
      const tk = T[p];
      if (tk.k === "op" && tk.v === "-") { p++; const e = unary(); if (!isNum(e.type)) throw new CsError("מינוס רק על מספר", tk.line); return { c: e.type === "double" || e.type === "long" ? "(-" + e.c + ")" : "((-" + e.c + ") | 0)", type: e.type === "char" ? "int" : e.type }; }
      if (tk.k === "op" && tk.v === "+") { p++; return unary(); }
      if (tk.k === "op" && tk.v === "!") { p++; const e = unary(); if (e.type !== "bool") throw new CsError("! רק על bool", tk.line); return { c: "(!" + e.c + ")", type: "bool" }; }
      if (tk.k === "op" && (tk.v === "++" || tk.v === "--")) {
        p++; const e = lvalue(unary(), tk.line);
        const one = e.type === "double" ? "" : " | 0";
        return { c: once(e, false, (c) => "(" + c + " = (" + c + (tk.v === "++" ? " + 1" : " - 1") + ")" + one + ")"), type: e.type, sidefx: true };
      }
      if (tk.k === "op" && tk.v === "(" && isTypeTok(peek(1)) && peek(1).v !== "var" && peek(2).v === ")") {
        p++; const to = TYPES[T[p++].v]; p++; const e = unary();
        if (to === "int" || to === "long") { if (!isNum(e.type)) throw new CsError("המרה ל-" + to + " רק ממספר", tk.line); return { c: "__toInt(" + e.c + ")", type: to }; }
        if (to === "double") { if (!isNum(e.type)) throw new CsError("המרה ל-double רק ממספר", tk.line); return { c: e.c, type: "double" }; }
        if (to === "char") return { c: "__toInt(" + e.c + ")", type: "char" };
        return coerce(e, to, tk.line) && { c: e.c, type: to };
      }
      return postfix();
    }
    function postfix() {
      let e = primary();
      for (;;) {
        const tk = T[p];
        if (tk.k === "op" && tk.v === "[") {
          p++; const ix = expr(); expect("]");
          if (!e.type.endsWith("[]") && e.type !== "string") throw new CsError("אפשר לגשת עם [ ] רק למערך", tk.line);
          if (!isIntish(ix.type)) throw new CsError("האינדקס חייב להיות מספר שלם", tk.line);
          if (e.type === "string") e = { c: "__chr(" + e.c + ", " + ix.c + ")", type: "char" };
          else {
            const dupe = dirty(e.c);
            e = { c: dupe ? "__at(" + e.c + ", " + ix.c + ")" : e.c + "[__ix(" + e.c + ", " + ix.c + ")]", type: e.type.slice(0, -2), lv: true,
              ref: { ps: "__a, __i", as: e.c + ", " + ix.c, c: "__a[__ix(__a, __i)]", dupe } };
          }
          continue;
        }
        if (JAVA && tk.k === "op" && tk.v === "." && peek(1).k === "id" && (peek(1).v === "length" || peek(1).v === "Length" || peek(1).v === "charAt")) {
          const w = peek(1).v; p += 2; const call = at("(");
          if (w === "Length") throw new CsError("ב-Java כותבים length באות קטנה: arr.length", tk.line);
          if (w === "charAt") {
            if (e.type !== "string") throw new CsError("charAt רק למחרוזת (String)", tk.line);
            const a = args(); if (a.length !== 1 || !isIntish(a[0].type)) throw new CsError("charAt מקבלת מקום אחד (מספר שלם)", tk.line);
            e = { c: "__chr(" + e.c + ", " + a[0].c + ")", type: "char" }; continue;
          }
          if (e.type === "string") { if (!call) throw new CsError("אורך של מחרוזת כותבים עם סוגריים: s.length()", tk.line); if (args().length) throw new CsError("length() לא מקבלת ארגומנטים", tk.line); }
          else if (e.type.endsWith("[]")) { if (call) throw new CsError("אורך של מערך כותבים בלי סוגריים: arr.length", tk.line); }
          else throw new CsError(".length רק למערך או מחרוזת", tk.line);
          e = { c: "__nn(" + e.c + ").length", type: "int" }; continue;
        }
        if (tk.k === "op" && tk.v === "." && peek(1).k === "id" && peek(1).v === "Length" && !isObj(e.type)) {
          p += 2; if (!e.type.endsWith("[]") && e.type !== "string") throw new CsError(".Length רק למערך או מחרוזת", tk.line);
          e = { c: "__nn(" + e.c + ").length", type: "int" }; continue;
        }
        if (tk.k === "op" && tk.v === "." && peek(1).k === "id" && peek(1).v === "length" && !isObj(e.type))
          throw new CsError("ב-C# כותבים Length באות L גדולה: arr.Length", tk.line);
        if (!JAVA && tk.k === "op" && tk.v === ".") {
          if (peek(1).k !== "id") throw new CsError("אחרי הנקודה צריך שם של פעולה או תכונה", tk.line);
          const nm = peek(1).v; p += 2; e = member(e, nm, tk.line); continue;
        }
        if (tk.k === "op" && (tk.v === "++" || tk.v === "--")) {
          p++; lvalue(e, tk.line);
          const one = e.type === "double" ? "" : " | 0";
          e = { c: "(" + once(e, false, (c) => "(" + c + " = (" + c + (tk.v === "++" ? " + 1" : " - 1") + ")" + one + ")") + (tk.v === "++" ? " - 1" : " + 1") + ")", type: e.type, sidefx: true };
          if (e.type !== "double") e.c = "(" + e.c + " | 0)";
          continue;
        }
        return e;
      }
    }
    const inst = () => (cur && cur.cls && !cur.hadStatic ? cur.cls : null);   // the class of «this», or null
    function field(cls, objc, nm, line) {
      const f = cls.fields[nm];
      if (f.access !== "public" && (!cur || (cur.cls || cur.inCls) !== cls)) {
        const g = Object.keys(cls.meths).find((x) => x.toLowerCase() === "get" + nm.toLowerCase());
        throw new CsError(`התכונה ${nm} של ${cls.name} היא private, ואי אפשר לגשת אליה מבחוץ` + (g ? `. משתמשים ב-${g}()` : ""), line);
      }
      return { c: objc + ".f_" + nm, type: f.type, lv: true, ref: { ps: "__o", as: objc, c: "__o.f_" + nm } };
    }
    function callArgs(m, a, line, map) {   // argument count, T from the arguments, conversions
      const nm = m.ctor ? "הבנאי של " + m.name : "הפעולה " + m.name;
      if (a.length !== m.params.length) throw new CsError(`${nm} מקבלת ${m.params.length} ארגומנטים, ונשלחו ${a.length}`.replace("הבנאי של " + m.name + " מקבלת", "הבנאי של " + m.name + " מקבל"), line);
      map = map || Object.create(null);
      const uni = (pt, at2) => {
        if (m.tps && m.tps.has(pt)) { if (!has(map, pt) && at2 !== "null") map[pt] = at2; return; }
        if (pt.endsWith("[]") && at2.endsWith("[]")) return uni(pt.slice(0, -2), at2.slice(0, -2));
        const g = genOf(pt), h = genOf(at2); if (g && h && g.base === h.base) uni(g.inner, h.inner);
      };
      if (m.tps && m.tps.size) {
        m.params.forEach((q, i) => uni(q.type, a[i].type));
        for (const t of m.tps) if (!has(map, t)) throw new CsError(`אי אפשר להבין מהארגומנטים מה הטיפוס ${t} בקריאה ל-${m.name}`, line);
      }
      const cs = a.map((x, i) => coerce(x, m.tps && m.tps.size ? subst(m.params[i].type, map) : m.params[i].type, line, `ארגומנט ${i + 1} של ${m.name}`));
      if (cur) { if (m === cur) cur.selfCall = true; cur.calls.add(m.key); }
      return { cs, rt: m.tps && m.tps.size ? subst(m.rt, map) : m.rt };
    }
    function method(cls, objc, nm, line) {
      const m = cls.meths[nm];
      if (m.access !== "public" && (!cur || (cur.cls || cur.inCls) !== cls)) throw new CsError(`הפעולה ${nm} של ${cls.name} היא private. כדי לקרוא לה מבחוץ כותבים לפניה public`, line);
      const r = callArgs(m, args(), line);
      return { c: m.js + "(" + [objc, ...r.cs].join(", ") + ")", type: r.rt, sidefx: true };
    }
    function member(e, nm, line) {
      const call = at("(");
      if (nm === "Equals" && call && !(e.type in classes && classes[e.type].meths.Equals)) {
        const a = args(); if (a.length !== 1) throw new CsError("Equals מקבלת ערך אחד", line);
        if (a[0].type !== e.type && !(isNum(e.type) && isNum(a[0].type)) && a[0].type !== "null") throw new CsError(`Equals משווה ${e.type} ל-${a[0].type}, והם לא מאותו טיפוס`, line);
        return { c: "(" + (isRef(e.type) ? "__nn(" + e.c + ")" : e.c) + " === " + a[0].c + ")", type: "bool", sidefx: true };
      }
      if (nm === "ToString" && call) {
        if (args().length) throw new CsError("ToString לא מקבלת ארגומנטים", line);
        return { c: "__str(" + (isRef(e.type) ? "__nn(" + e.c + ")" : e.c) + "," + JSON.stringify(e.type) + ")", type: "string", sidefx: true };
      }
      const g = genOf(e.type);
      if (g) {
        const B = BUILTIN[g.base], sig = has(B, nm) ? B[nm] : null;
        if (!sig) {
          const low = Object.keys(B).find((k) => k.toLowerCase() === nm.toLowerCase());
          const alt = low ? low + "()" : has(ALIAS[g.base], nm) ? ALIAS[g.base][nm] : null;
          throw new CsError(`ל-${g.base} אין ${nm}. ` + (alt ? `כותבים ${alt}` : `הפעולות שלו: ${Object.keys(B).join(", ")}`), line);
        }
        if (!call) throw new CsError(`חסרים סוגריים: ${nm}()`, line);
        const a = args(); if (a.length !== sig[0].length) throw new CsError(sig[0].length ? `${nm} מקבלת ערך אחד בסוגריים` : `${nm} לא מקבלת ארגומנטים`, line);
        const map = { T: g.inner }, cs = a.map((x, i) => coerce(x, subst(sig[0][i], map), line, "ארגומנט של " + nm));
        return { c: "__nn(" + e.c + ")." + nm + "(" + cs.join(", ") + ")", type: subst(sig[1], map), sidefx: true };
      }
      const cls = e.type in classes ? classes[e.type] : null;
      if (!cls) throw new CsError(`ל-${e.type} אין כאן ${nm}`, line);
      const objc = e.c === "__this" ? e.c : "__nn(" + e.c + ")";
      if (call) {
        if (cls.meths[nm]) return method(cls, objc, nm, line);
        if (methods[nm] && methods[nm].inCls === cls) throw new CsError(`${nm} היא פעולה static. קוראים לה כך: ${cls.name}.${nm}()`, line);
        const low = Object.keys(cls.meths).find((k) => k.toLowerCase() === nm.toLowerCase());
        throw new CsError(`במחלקה ${cls.name} אין פעולה ${nm}` + (low ? `. אולי ${low}?` : ""), line);
      }
      if (cls.fields[nm]) return field(cls, objc, nm, line);
      if (cls.meths[nm]) throw new CsError(`חסרים סוגריים: ${nm}()`, line);
      throw new CsError(`במחלקה ${cls.name} אין תכונה ${nm}`, line);
    }
    function construct(ty, line) {   // new X(...)
      const a = args(), g = genOf(ty);
      if (g) {
        const tag = JSON.stringify(g.inner);
        if (g.base !== "Node") { if (a.length) throw new CsError(`new ${ty}() בלי כלום בסוגריים. מכניסים ערכים עם ${g.base === "Queue" ? "Insert" : "Push"}`, line); return { c: "(new __" + g.base + "(" + tag + "))", type: ty, sidefx: true }; }
        if (a.length < 1 || a.length > 2) throw new CsError(`לבנאי של Node יש ערך, ואפשר גם את החוליה הבאה: new ${ty}(x) או new ${ty}(x, next)`, line);
        return { c: "(new __Node(" + [tag, coerce(a[0], g.inner, line, "הערך של Node"), a[1] ? coerce(a[1], ty, line, "החוליה הבאה") : "null"].join(", ") + "))", type: ty, sidefx: true };
      }
      const cls = classes[ty];
      if (!cls) throw new CsError(`אי אפשר ליצור new ${ty}()`, line);
      if (!cls.ctors.length) {
        if (a.length) throw new CsError(`למחלקה ${ty} אין בנאי שמקבל ${a.length} ערכים. צריך לכתוב בנאי: public ${ty}(...)`, line);
        return { c: "k_" + ty + "_0()", type: ty, sidefx: true };
      }
      const fit = cls.ctors.filter((k) => k.params.length === a.length);
      if (!fit.length) throw new CsError(`הבנאי של ${ty} מקבל ${cls.ctors.map((k) => k.params.length).join(" או ")} ערכים, ונשלחו ${a.length}`, line);
      let first = null;
      for (const k of fit) { try { return { c: k.js + "(" + callArgs(k, a, line).cs.join(", ") + ")", type: ty, sidefx: true }; } catch (e) { if (!e.cs) throw e; first = first || e; } }
      throw first;
    }
    const MATH = {
      Abs: (a) => ({ c: a[0].type === "int" ? "(Math.abs(" + a[0].c + ") | 0)" : "Math.abs(" + a[0].c + ")", type: a[0].type === "char" ? "int" : a[0].type }),
      Max: (a) => ({ c: "Math.max(" + a[0].c + ", " + a[1].c + ")", type: a[0].type === "double" || a[1].type === "double" ? "double" : "int" }),
      Min: (a) => ({ c: "Math.min(" + a[0].c + ", " + a[1].c + ")", type: a[0].type === "double" || a[1].type === "double" ? "double" : "int" }),
      Pow: (a) => ({ c: "Math.pow(" + a[0].c + ", " + a[1].c + ")", type: "double" }),
      Sqrt: (a) => ({ c: "Math.sqrt(" + a[0].c + ")", type: "double" }),
      Floor: (a) => ({ c: "Math.floor(" + a[0].c + ")", type: "double" }),
      Ceiling: (a) => ({ c: "Math.ceil(" + a[0].c + ")", type: "double" }),
      Round: (a) => ({ c: "__round(" + a[0].c + ")", type: "double" }),
    };
    const MATH_N = { Abs: 1, Max: 2, Min: 2, Pow: 2, Sqrt: 1, Floor: 1, Ceiling: 1, Round: 1 };
    function args() { expect("("); const a = []; if (!at(")")) { do a.push(expr()); while (eat(",")); } expect(")", "בסוף הארגומנטים"); return a; }
    function primary() {
      const tk = T[p];
      if (tk.k === "num") { p++; return { c: tk.dbl ? String(parseFloat(tk.v)) : String(parseInt(tk.v, 10)), type: tk.dbl ? "double" : "int" }; }
      if (tk.k === "str") { p++; return { c: JSON.stringify(tk.v), type: "string" }; }
      if (tk.k === "chr") { p++; return { c: String(tk.v.charCodeAt(0)), type: "char" }; }
      if (tk.k === "kw" && (tk.v === "true" || tk.v === "false")) { p++; return { c: tk.v, type: "bool" }; }
      if (tk.k === "kw" && tk.v === "null") { p++; return { c: "null", type: "null" }; }
      if (tk.k === "op" && tk.v === "(") { p++; const e = expr(); expect(")", "בסוף הסוגריים"); return { c: "(" + e.c + ")", type: e.type, sidefx: e.sidefx }; }
      if (tk.k === "kw" && tk.v === "new") {
        p++; const et = T[p]; let ety;
        if (!JAVA && et.k === "id") {
          ety = classBase(); if (at("(")) return construct(ety, tk.line);
          if (!at("[")) throw new CsError(`חסרים סוגריים: new ${ety}()`, tk.line);
          p++;
        } else {
          if (!isTypeTok(et) || et.v === "var") throw new CsError("אחרי new צריך טיפוס", tk.line);
          p++; expect("[", "(מערך: new int[גודל])");
          ety = TYPES[et.v];
        }
        if (eat("]")) {   // new int[] {1, 2, 3}
          if (!at("{")) throw new CsError("ב-new int[] בלי גודל צריך רשימת איברים, למשל new int[] {1, 2, 3}", tk.line);
          return { c: arrInit(ety, tk.line).c, type: ety + "[]" };
        }
        const n = expr(); expect("]");
        if (!isIntish(n.type)) throw new CsError("גודל המערך חייב להיות מספר שלם", tk.line);
        if (at("{")) {    // new int[3] {1, 2, 3}: the size must be a number equal to the count
          const lit = arrInit(ety, tk.line), cnt = lit.n;
          if (JAVA) throw new CsError("ב-Java לא כותבים גודל יחד עם רשימת איברים. כותבים new int[] {1, 2, 3}", tk.line);
          if (!/^\d+$/.test(n.c)) throw new CsError("כשכותבים רשימת איברים, גודל המערך חייב להיות מספר קבוע", tk.line);
          if (+n.c !== cnt) throw new CsError(`גודל המערך הוא ${n.c} אבל ברשימה יש ${cnt} איברים`, tk.line);
          return { c: lit.c, type: ety + "[]" };
        }
        const fill = isNum(ety) ? "0" : ety === "bool" ? "false" : "null";
        return { c: "__newArr(" + n.c + ", " + fill + ")", type: ety + "[]" };
      }
      if (JAVA && tk.k === "id" && tk.v === "Math" && peek(1).v === ".") {
        p += 2; const fn = T[p];
        const JM = { abs: "Abs", max: "Max", min: "Min", pow: "Pow", sqrt: "Sqrt", floor: "Floor", ceil: "Ceiling", round: "Round" };
        if (fn.k !== "id" || !(fn.v in JM)) {
          const low = Object.keys(JM).find((k) => JM[k] === fn.v);
          throw new CsError(low ? `ב-Java כותבים Math.${low} באות קטנה` : "Math." + fn.v + " לא נתמך כאן", fn.line);
        }
        p++; const a = args(), cs = JM[fn.v];
        if (a.length !== MATH_N[cs]) throw new CsError(`Math.${fn.v} מקבלת ${MATH_N[cs]} ארגומנטים`, fn.line);
        a.forEach((x) => { if (!isNum(x.type)) throw new CsError(`Math.${fn.v} עובדת על מספרים`, fn.line); });
        if (cs === "Round") return { c: "Math.floor(" + a[0].c + " + 0.5)", type: "long" };
        return MATH[cs](a);
      }
      if (JAVA && tk.k === "id" && tk.v === "System" && peek(1).v === "." && peek(2).v === "out" && peek(3).v === ".") {
        p += 4; const fn = T[p++];
        if (!["println", "print"].includes(fn.v)) throw new CsError("System.out." + fn.v + " לא נתמך כאן", fn.line);
        const a = args();
        if (a.length > 1 || (fn.v === "print" && !a.length)) throw new CsError(`System.out.${fn.v} מקבלת ערך אחד`, fn.line);
        return { c: "__print(" + (a.length ? "__str(" + a[0].c + "," + JSON.stringify(stag(a[0].type)) + ")" : '""') + ", " + (fn.v === "println") + ")", type: "void", sidefx: true };
      }
      if (JAVA && tk.k === "id" && tk.v === "Console" && peek(1).v === ".") throw new CsError("ב-Java מדפיסים עם System.out.println", tk.line);
      if (tk.k === "id" && tk.v === "Math" && peek(1).v === ".") {
        p += 2; const fn = T[p]; if (fn.k !== "id" || !(fn.v in MATH)) throw new CsError("Math." + fn.v + " לא נתמך כאן", fn.line);
        p++; const a = args();
        if (a.length !== MATH_N[fn.v]) throw new CsError(`Math.${fn.v} מקבלת ${MATH_N[fn.v]} ארגומנטים`, fn.line);
        a.forEach((x) => { if (!isNum(x.type)) throw new CsError(`Math.${fn.v} עובדת על מספרים`, fn.line); });
        return MATH[fn.v](a);
      }
      if (tk.k === "id" && tk.v === "Console" && peek(1).v === ".") {
        p += 2; const fn = T[p++]; const a = args();
        if (!["WriteLine", "Write"].includes(fn.v)) throw new CsError("Console." + fn.v + " לא נתמך כאן", fn.line);
        return { c: "__print(" + (a.length ? "__str(" + a[0].c + "," + JSON.stringify(a[0].type) + ")" : '""') + ", " + (fn.v === "WriteLine") + ")", type: "void", sidefx: true };
      }
      if (!JAVA && tk.k === "id" && tk.v === "this" && !lookup("this")) {
        if (!inst()) throw new CsError("this קיים רק בפעולה של עצם, ולא בפעולה static", tk.line);
        p++; return { c: "__this", type: inst().name };
      }
      if (!JAVA && tk.k === "id" && classNames.has(tk.v) && peek(1).k === "op" && peek(1).v === "." && !lookup(tk.v)) {   // Program.Sum(...)
        const nm = peek(2);
        if (methods[nm.v] && peek(3).v === "(") p += 2;   // falls into the plain call below
        else throw new CsError(classes[tk.v] && classes[tk.v].meths[nm.v] ? `${nm.v} היא פעולה של עצם. קודם יוצרים עצם עם new ${tk.v}(...), ואז קוראים לה דרכו` : `במחלקה ${tk.v} אין פעולה static בשם ${nm.v}`, tk.line);
        return primary();
      }
      if (tk.k === "id") {
        p++;
        if (!JAVA && methods[tk.v] && methods[tk.v].tps.size && at("<")) {   // Len<int>(p)
          const m = methods[tk.v], map = Object.create(null); p++;
          for (const t of m.tps) { map[t] = parseType(); eat(","); }
          expect(">"); const r = callArgs(m, args(), tk.line, map);
          return { c: m.js + "(" + r.cs.join(", ") + ")", type: r.rt, sidefx: true };
        }
        if (at("(")) {
          const I = JAVA ? null : inst();
          if (I && I.meths[tk.v]) return method(I, "__this", tk.v, tk.line);
          const m = methods[tk.v];
          if (!m && !JAVA && cur.inCls && cur.inCls.meths[tk.v]) throw new CsError(`${tk.v} היא פעולה של עצם, ופעולה static לא יכולה לקרוא לה בלי עצם`, tk.line);
          if (!m) throw new CsError(`הפעולה ${tk.v} לא קיימת`, tk.line);
          if (m.tps && m.tps.size) { const r = callArgs(m, args(), tk.line); return { c: m.js + "(" + r.cs.join(", ") + ")", type: r.rt, sidefx: true }; }
          const a = args();
          if (a.length !== m.params.length) throw new CsError(`הפעולה ${tk.v} מקבלת ${m.params.length} ארגומנטים, ונשלחו ${a.length}`, tk.line);
          const cs = a.map((x, i) => coerce(x, m.params[i].type, tk.line, `ארגומנט ${i + 1} של ${tk.v}`));
          if (m === cur) cur.selfCall = true;
          cur.calls.add(tk.v);
          return { c: "m_" + tk.v + "(" + cs.join(", ") + ")", type: m.rt, sidefx: true };
        }
        const ty = lookup(tk.v);
        if (!ty && !JAVA && inst() && inst().fields[tk.v]) return field(inst(), "__this", tk.v, tk.line);
        if (!ty && !JAVA && cur.inCls && cur.inCls.fields[tk.v]) throw new CsError(`${tk.v} היא תכונה של עצם, ופעולה static לא מכירה אותה`, tk.line);
        if (!ty) throw new CsError(`השם '${tk.v}' לא קיים כאן (לא הוגדר משתנה כזה)`, tk.line);
        return RO.has(tk.v) ? { c: J(tk.v), type: ty, ro: tk.v } : { c: J(tk.v), type: ty, lv: true };
      }
      throw new CsError(`ביטוי לא תקין ליד '${tk.v}'`, tk.line);
    }
    const orE = boolBin(boolBin(eqE, ["&&"]), ["||"]);

    const out = [], inits = Object.create(null);
    for (const c of Object.values(classes)) {   // a new object: defaults, then «= value» of the fields
      const fs = Object.values(c.fields), d = (t) => (isNum(t) ? "0" : t === "bool" ? "false" : "null");
      cur = { name: c.name, rt: "void", calls: new Set(), inCls: c }; tps = new Set(); scopes = [scope()];
      inits[c.name] = "const __this = { __c: " + JSON.stringify(c.name) + fs.map((f) => ", f_" + f.name + ": " + d(f.type)).join("") + " };" +
        fs.filter((f) => f.init >= 0).map((f) => { p = f.init; const v = coerce(expr(), f.type, f.line, "אתחול " + f.name); if (!at(";") && !at(",")) expect(";", "בסוף התכונה"); return " __this.f_" + f.name + " = " + v + ";"; }).join("");
      if (!c.ctors.length) out.push("function k_" + c.name + "_0() { __enter(); try { " + inits[c.name] + " return __this; } finally { __depth--; } }");
    }
    for (const m of decls) {
      tps = m.tps || new Set();
      cur = m; m.selfCall = false; m.hasLoop = false; m.hasReturn = false; m.calls = new Set();
      scopes = [scope()]; m.params.forEach((q) => declare(q.name, q.type, m.line));
      p = m.bodyStart; const body = block();
      if (m.ctor) { out.push("function " + m.js + "(" + m.params.map((q) => J(q.name)).join(", ") + ") { __enter(); try { " + inits[m.cls.name] + " (() => " + body + ")(); return __this; } finally { __depth--; } }"); continue; }
      if (m.rt !== "void" && !term && JAVA) throw new CsError(`חסר return: לא בכל המסלולים בפעולה ${m.name} יש return (בשפת Java: «missing return statement»). מה הפעולה מחזירה אם אף if לא מתקיים?`, T[p - 1].line);
      if (m.rt !== "void" && !term) throw new CsError(`לא בכל המסלולים בפעולה ${m.name} יש return (בשפת C#: «not all code paths return a value»). מה הפעולה מחזירה אם אף if לא מתקיים?`, T[p - 1].line);
      out.push("function " + m.js + "(" + (m.cls ? ["__this"] : []).concat(m.params.map((q) => J(q.name))).join(", ") + ") { __enter(); try " + body +
        " finally { __depth--; } " + (m.rt === "void" ? "" : "return __noret(" + JSON.stringify(m.name) + ");") + " }");
    }
    const info = {}, all = Object.create(null), cinfo = {};
    for (const m of decls) all[m.key] = m;
    const stat = decls.filter((m) => !m.cls);
    for (const c of Object.values(classes)) cinfo[c.name] = {
      fields: Object.values(c.fields).map((f) => ({ name: f.name, type: f.type, access: f.access })),
      ctors: c.ctors.map((k) => k.params.map((q) => q.type)),
      methods: Object.values(c.meths).map((m) => ({ name: m.name, rt: m.rt, params: m.params, access: m.access, hasLoop: m.hasLoop })) };
    const ts = Object.values(classes).filter((c) => c.meths.ToString && !c.meths.ToString.params.length).map((c) => c.name + ": c_" + c.name + "_ToString");
    if (ts.length) out.push("__ts = { " + ts.join(", ") + " };");
    for (const m of stat) info[m.name] = { rt: m.rt, params: m.params, selfCall: m.selfCall, hasLoop: m.hasLoop, calls: [...m.calls], line: m.line, isStatic: m.hadStatic };
    // a method is recursive if it reaches itself through the call graph (direct or through helpers)
    for (const m of stat) {
      const seen = new Set(); const st = [...m.calls];
      while (st.length) { const x = st.pop(); if (seen.has(x)) continue; seen.add(x); if (all[x]) st.push(...all[x].calls); }
      info[m.name].recursive = seen.has(m.name);
      info[m.name].usesLoop = m.hasLoop || [...seen].some((x) => all[x] && all[x].hasLoop && x !== m.name);
    }
    return { js: out.join("\n"), methods: info, classes: cinfo };
  }

  const RUNTIME = `"use strict";
    const __undef = undefined;
    let __depth = 0, __ticks = 0, __out = "";
    const __MAXDEPTH = 9000, __MAXTICKS = 3000000;
    class __RtErr extends Error { constructor(kind, msg) { super(msg); this.kind = kind; } }
    function __enter() { __tick(); if (++__depth > __MAXDEPTH) { throw new __RtErr("stack", "StackOverflow"); } }
    function __tick() { if (++__ticks > __MAXTICKS) throw new __RtErr("loop", "loop"); }
    function __idiv(a, b) { if (b === 0) throw new __RtErr("div0", "DivideByZeroException"); return (a / b) | 0; }
    function __imod(a, b) { if (b === 0) throw new __RtErr("div0", "DivideByZeroException"); return (a % b) | 0; }
    function __ldiv(a, b) { if (b === 0) throw new __RtErr("div0", "DivideByZeroException"); return Math.trunc(a / b); }
    function __lmod(a, b) { if (b === 0) throw new __RtErr("div0", "DivideByZeroException"); return a % b; }
    function __toInt(x) { if (!isFinite(x)) return -2147483648; return Math.trunc(x) | 0; }
    function __round(x) { const f = Math.floor(x), d = x - f; if (d > 0.5) return f + 1; if (d < 0.5) return f; return f % 2 === 0 ? f : f + 1; }
    function __nn(a) { if (a === null || a === undefined) throw new __RtErr("null", "NullReferenceException"); return a; }
    function __ix(a, i) { __nn(a); if (i < 0 || i >= a.length) throw new __RtErr("index", "IndexOutOfRangeException"); return i; }
    function __chr(s, i) { __ix(s, i); return s.charCodeAt(i); }
    function __newArr(n, f) { if (n < 0) throw new __RtErr("index", "OverflowException"); if (n > 1000000) throw new __RtErr("mem", "OutOfMemory"); __ticks += n; if (__ticks > __MAXTICKS) throw new __RtErr("loop", "loop"); return new Array(n).fill(f); }
    function __at(a, i) { return a[__ix(a, i)]; }
    let __ts = {};
    class __Node { constructor(t, v, n) { this.t = t; this.v = v; this.n = n; }
      GetValue() { return this.v; } GetNext() { return this.n; } SetValue(v) { this.v = v; } SetNext(n) { this.n = n; } HasNext() { return this.n !== null; }
      __s() { return __str(this.v, this.t); } }
    class __Queue { constructor(t) { this.t = t; this.a = []; this.h = 0; }
      Insert(v) { __tick0(); this.a.push(v); } IsEmpty() { return this.h >= this.a.length; }
      Remove() { if (this.IsEmpty()) throw new __RtErr("empty", "Remove"); const v = this.a[this.h++]; if (this.h > 1000) { this.a = this.a.slice(this.h); this.h = 0; } return v; }
      Head() { if (this.IsEmpty()) throw new __RtErr("empty", "Head"); return this.a[this.h]; }
      __s() { return "[" + this.a.slice(this.h).map((x) => __str(x, this.t)).join(", ") + "]"; } }
    class __Stack { constructor(t) { this.t = t; this.a = []; }
      Push(v) { __tick0(); this.a.push(v); } IsEmpty() { return !this.a.length; }
      Pop() { if (!this.a.length) throw new __RtErr("empty", "Pop"); return this.a.pop(); }
      Top() { if (!this.a.length) throw new __RtErr("empty", "Top"); return this.a[this.a.length - 1]; }
      __s() { return "[" + this.a.slice().reverse().map((x) => __str(x, this.t)).join(", ") + "]"; } }
    function __tick0() { if (__ticks > __MAXTICKS) throw new __RtErr("loop", "loop"); }
    function __mk(kind, a, t) {   // for the grader: a JS array -> list / queue / stack (first = head / top)
      if (kind === "list") { let p = null; for (let i = a.length - 1; i >= 0; i--) p = new __Node(t, a[i], p); return p; }
      const q = kind === "queue" ? new __Queue(t) : new __Stack(t); q.a = kind === "queue" ? a.slice() : a.slice().reverse(); return q;
    }
    function __un(v) {   // and back: {kind, a, cyc}
      if (v instanceof __Queue) return { kind: "queue", a: v.a.slice(v.h) };
      if (v instanceof __Stack) return { kind: "stack", a: v.a.slice().reverse() };
      if (v === null || v instanceof __Node) { const a = [], seen = new Set(); while (v) { if (seen.has(v)) return { kind: "list", a, cyc: true }; seen.add(v); a.push(v.v); v = v.n; } return { kind: "list", a }; }
      return null;
    }
    function __str(v, t) { if (v && typeof v === "object" && !Array.isArray(v)) return v.__s ? v.__s() : __ts[v.__c] ? __ts[v.__c](v) : v.__c; if (t === "jbool") return v ? "true" : "false"; if (t === "bool") return v ? "True" : "False"; if (t === "char") return String.fromCharCode(v); if (v === null) return ""; return String(v); }
    function __print(s, nl) { if (__out.length < 20000) __out += s + (nl ? "\\n" : ""); }
    function __noret(n) { throw new __RtErr("noret", n); }
  `;

  // Build a runner: returns call(name, args) -> {ok, value} | {ok:false, kind, msg}; both carry ticks = loop iterations +
  // method entries + allocated array cells of THIS call (complexity unit, 21.12: the grader compares it to a budget).
  function makeRunner(compiled) {
    const body = RUNTIME + compiled.js + `
      const __call = function (name, args) {
        __depth = 0; __ticks = 0; __out = "";
        try { const v = eval("m_" + name).apply(null, args); return { ok: true, value: v, out: __out, ticks: __ticks }; }
        catch (e) {
          if (e instanceof __RtErr) return { ok: false, kind: e.kind, msg: e.message, out: __out, ticks: __ticks };
          if (e instanceof RangeError) return { ok: false, kind: "stack", msg: "StackOverflow", out: __out, ticks: __ticks };
          return { ok: false, kind: "crash", msg: String(e && e.message || e), out: __out, ticks: __ticks };
        }
      };
      __call.mk = __mk; __call.un = __un; return __call;`;
    return new Function(body)();
  }

  const api = { compile, makeRunner, CsError, tokenize };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.CsMini = api;
})(typeof self !== "undefined" ? self : this);

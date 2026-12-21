// csmini.js — a small C# subset -> JavaScript translator for Benz Teach code practice (Benzi TG 16.12.2026).
// Runs in the student's browser (no server; the code never leaves the page). Also loadable in Node for tests.
// Subset: static methods; int/long/double/bool/string/char and 1-D arrays; if/else, while, do, for, return,
// break, continue; + - * / % with C# int semantics (truncating division, 32-bit wrap, DivideByZero);
// && || ! ?: comparisons; ++ -- and compound assignment; casts (int)/(double); Math.Abs/Max/Min/Pow/Sqrt/Floor/
// Ceiling/Round; arr.Length, new T[n], array initializers {1, 2} / new int[] {1, 2}, foreach (20.12); Console.Write/WriteLine (collected, not shown as the answer).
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

    // ---- pass 1: method signatures ----
    const methods = Object.create(null);
    function parseType() {
      const tk = T[p];
      if (!isTypeTok(tk)) throw new CsError(`ציפיתי לטיפוס (כמו int) ונמצא '${tk.v}'`, tk.line);
      if (JAVA && tk.v === "bool") throw new CsError("ב-Java כותבים boolean ולא bool", tk.line);
      if (JAVA && tk.v === "string") throw new CsError("ב-Java כותבים String באות S גדולה", tk.line);
      p++; let ty = tk.v === "var" ? "var" : TYPES[tk.v];
      while (at("[") && peek(1).v === "]") { p += 2; ty = ty + "[]"; }
      return ty;
    }
    function skipModifiers() { while (T[p].k === "kw" && ["public", "private", "protected", "internal", "static"].includes(T[p].v)) p++; }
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
        if (at("class")) { p++; if (T[p].k !== "id") throw new CsError("חסר שם למחלקה", T[p].line); p++; expect("{"); topLevel(true); expect("}", "בסוף המחלקה"); continue; }
        if (at(";")) { p++; continue; }
        const line = T[p].line;
        const hadStatic = T.slice(save, p).some((x) => x.v === "static");
        const rt = parseType();
        if (T[p].k !== "id") throw new CsError(`ציפיתי לשם הפעולה ונמצא '${T[p].v}'`, T[p].line);
        const name = T[p++].v;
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
        const bodyStart = p; skipBlock();
        if (methods[name]) throw new CsError(`הפעולה ${name} מוגדרת פעמיים`, line);
        methods[name] = { name, rt, params, bodyStart, line, hadStatic };
        decls.push(methods[name]);
      }
    }
    topLevel(false);
    if (!decls.length) throw new CsError("לא מצאתי אף פעולה בקוד", 1);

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
      if (to.endsWith("[]") && e.type === "null") return e.c;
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
      const tk = T[p]; if (!isTypeTok(tk)) return false;
      let q = p + 1; while (T[q].v === "[" && T[q + 1].v === "]") q += 2;
      return T[q].k === "id";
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
    function assign() {
      const line = T[p].line; const left = ternary();
      if (T[p].k === "op" && ["=", "+=", "-=", "*=", "/=", "%="].includes(T[p].v)) {
        const op = T[p++].v; lvalue(left, line); const right = assign();
        if (op === "=") return { c: "(" + left.c + " = " + coerce(right, left.type, line) + ")", type: left.type, sidefx: true };
        const bin = binop(op[0], left, right, line);
        return { c: "(" + left.c + " = " + coerce(bin, left.type === "char" ? "char" : left.type, line) + ")", type: left.type, sidefx: true };
      }
      return left;
    }
    function ternary() {
      const line = T[p].line; const c = orE();
      if (eat("?")) {
        if (c.type !== "bool") throw new CsError("לפני ? צריך תנאי bool", line);
        const a = assign(); expect(":", "בביטוי ?:"); const b = assign();
        let ty = a.type === b.type ? a.type : (isNum(a.type) && isNum(b.type) ? (a.type === "double" || b.type === "double" ? "double" : "int") : null);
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
        return { c: "(" + e.c + " = (" + e.c + (tk.v === "++" ? " + 1" : " - 1") + ")" + one + ")", type: e.type, sidefx: true };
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
          else e = { c: e.c + "[__ix(" + e.c + ", " + ix.c + ")]", type: e.type.slice(0, -2), lv: true };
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
        if (tk.k === "op" && tk.v === "." && peek(1).k === "id" && peek(1).v === "Length") {
          p += 2; if (!e.type.endsWith("[]") && e.type !== "string") throw new CsError(".Length רק למערך או מחרוזת", tk.line);
          e = { c: "__nn(" + e.c + ").length", type: "int" }; continue;
        }
        if (tk.k === "op" && tk.v === "." && peek(1).k === "id" && peek(1).v === "length")
          throw new CsError("ב-C# כותבים Length באות L גדולה: arr.Length", tk.line);
        if (tk.k === "op" && (tk.v === "++" || tk.v === "--")) {
          p++; lvalue(e, tk.line);
          const one = e.type === "double" ? "" : " | 0";
          e = { c: "((" + e.c + " = (" + e.c + (tk.v === "++" ? " + 1" : " - 1") + ")" + one + ")" + (tk.v === "++" ? " - 1" : " + 1") + ")", type: e.type, sidefx: true };
          if (e.type !== "double") e.c = "(" + e.c + " | 0)";
          continue;
        }
        return e;
      }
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
        p++; const et = T[p]; if (!isTypeTok(et) || et.v === "var") throw new CsError("אחרי new צריך טיפוס", tk.line);
        p++; expect("[", "(מערך: new int[גודל])");
        const ety = TYPES[et.v];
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
      if (tk.k === "id") {
        p++;
        if (at("(")) {
          const m = methods[tk.v];
          if (!m) throw new CsError(`הפעולה ${tk.v} לא קיימת`, tk.line);
          const a = args();
          if (a.length !== m.params.length) throw new CsError(`הפעולה ${tk.v} מקבלת ${m.params.length} ארגומנטים, ונשלחו ${a.length}`, tk.line);
          const cs = a.map((x, i) => coerce(x, m.params[i].type, tk.line, `ארגומנט ${i + 1} של ${tk.v}`));
          if (m === cur) cur.selfCall = true;
          cur.calls.add(tk.v);
          return { c: "m_" + tk.v + "(" + cs.join(", ") + ")", type: m.rt, sidefx: true };
        }
        const ty = lookup(tk.v);
        if (!ty) throw new CsError(`השם '${tk.v}' לא קיים כאן (לא הוגדר משתנה כזה)`, tk.line);
        return RO.has(tk.v) ? { c: J(tk.v), type: ty, ro: tk.v } : { c: J(tk.v), type: ty, lv: true };
      }
      throw new CsError(`ביטוי לא תקין ליד '${tk.v}'`, tk.line);
    }
    const orE = boolBin(boolBin(eqE, ["&&"]), ["||"]);

    const out = [];
    for (const m of decls) {
      cur = m; m.selfCall = false; m.hasLoop = false; m.hasReturn = false; m.calls = new Set();
      scopes = [scope()]; m.params.forEach((q) => declare(q.name, q.type, m.line));
      p = m.bodyStart; const body = block();
      if (m.rt !== "void" && !term && JAVA) throw new CsError(`חסר return: לא בכל המסלולים בפעולה ${m.name} יש return (בשפת Java: «missing return statement»). מה הפעולה מחזירה אם אף if לא מתקיים?`, T[p - 1].line);
      if (m.rt !== "void" && !term) throw new CsError(`לא בכל המסלולים בפעולה ${m.name} יש return (בשפת C#: «not all code paths return a value»). מה הפעולה מחזירה אם אף if לא מתקיים?`, T[p - 1].line);
      out.push("function m_" + m.name + "(" + m.params.map((q) => J(q.name)).join(", ") + ") { __enter(); try " + body +
        " finally { __depth--; } " + (m.rt === "void" ? "" : "return __noret(" + JSON.stringify(m.name) + ");") + " }");
    }
    const info = {};
    for (const m of decls) info[m.name] = { rt: m.rt, params: m.params, selfCall: m.selfCall, hasLoop: m.hasLoop, calls: [...m.calls], line: m.line, isStatic: m.hadStatic };
    // a method is recursive if it reaches itself through the call graph (direct or through helpers)
    for (const m of decls) {
      const seen = new Set(); const st = [...m.calls];
      while (st.length) { const x = st.pop(); if (seen.has(x)) continue; seen.add(x); if (methods[x]) st.push(...methods[x].calls); }
      info[m.name].recursive = seen.has(m.name);
      info[m.name].usesLoop = m.hasLoop || [...seen].some((x) => methods[x] && methods[x].hasLoop && x !== m.name);
    }
    return { js: out.join("\n"), methods: info };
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
    function __str(v, t) { if (t === "jbool") return v ? "true" : "false"; if (t === "bool") return v ? "True" : "False"; if (t === "char") return String.fromCharCode(v); if (v === null) return ""; return String(v); }
    function __print(s, nl) { if (__out.length < 20000) __out += s + (nl ? "\\n" : ""); }
    function __noret(n) { throw new __RtErr("noret", n); }
  `;

  // Build a runner: returns call(name, args) -> {ok, value} | {ok:false, kind, msg}; both carry ticks = loop iterations +
  // method entries + allocated array cells of THIS call (complexity unit, 21.12: the grader compares it to a budget).
  function makeRunner(compiled) {
    const body = RUNTIME + compiled.js + `
      return function (name, args) {
        __depth = 0; __ticks = 0; __out = "";
        try { const v = eval("m_" + name).apply(null, args); return { ok: true, value: v, out: __out, ticks: __ticks }; }
        catch (e) {
          if (e instanceof __RtErr) return { ok: false, kind: e.kind, msg: e.message, out: __out, ticks: __ticks };
          if (e instanceof RangeError) return { ok: false, kind: "stack", msg: "StackOverflow", out: __out, ticks: __ticks };
          return { ok: false, kind: "crash", msg: String(e && e.message || e), out: __out, ticks: __ticks };
        }
      };`;
    return new Function(body)();
  }

  const api = { compile, makeRunner, CsError, tokenize };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.CsMini = api;
})(typeof self !== "undefined" ? self : this);

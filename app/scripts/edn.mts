// A small EDN reader for build-time use only. It reads the plain data forms
// the realty namespaces keep their catalogs in: maps, vectors, lists, sets,
// strings, keywords, symbols, numbers, booleans, nil, comments and #_ discard.
// Keywords become strings without the leading colon; sets become sorted
// arrays. Anything else (tagged literals, reader conditionals, regexes) is
// refused instead of guessed.

export type EdnValue =
  | null
  | boolean
  | number
  | string
  | EdnValue[]
  | { list: EdnValue[] }
  | { symbol: string }
  | { [key: string]: EdnValue };

export function readAll(text: string): EdnValue[] {
  const forms: EdnValue[] = [];
  let i = 0;
  const n = text.length;
  const fail = (msg: string): never => {
    throw new SyntaxError(`${msg} at offset ${i}`);
  };
  const ws = (): void => {
    while (i < n) {
      const c = text[i];
      if (c === ";") {
        while (i < n && text[i] !== "\n") i++;
      } else if (c === "," || /\s/.test(c)) {
        i++;
      } else if (c === "#" && text[i + 1] === "_") {
        i += 2;
        read();
      } else {
        break;
      }
    }
  };
  const seq = (close: string): EdnValue[] => {
    const out: EdnValue[] = [];
    for (;;) {
      ws();
      if (i >= n) fail(`unterminated collection, expected ${close}`);
      if (text[i] === close) {
        i++;
        return out;
      }
      out.push(read());
    }
  };
  const str = (): string => {
    i++;
    let s = "";
    while (i < n && text[i] !== '"') {
      if (text[i] === "\\") {
        const e = text[++i];
        const map: Record<string, string> = {
          n: "\n",
          t: "\t",
          r: "\r",
          '"': '"',
          "\\": "\\",
          b: "\b",
          f: "\f",
        };
        if (e === "u") {
          s += String.fromCharCode(parseInt(text.slice(i + 1, i + 5), 16));
          i += 5;
          continue;
        }
        if (!(e in map)) fail(`unknown string escape \\${e}`);
        s += map[e];
        i++;
      } else {
        s += text[i++];
      }
    }
    if (i >= n) fail("unterminated string");
    i++;
    return s;
  };
  const token = (): string => {
    const start = i;
    while (i < n && !/[\s,;()[\]{}"]/.test(text[i])) i++;
    return text.slice(start, i);
  };
  function read(): EdnValue {
    ws();
    if (i >= n) fail("unexpected end of input");
    const c = text[i];
    if (c === "(") {
      i++;
      return { list: seq(")") };
    }
    if (c === "[") {
      i++;
      return seq("]");
    }
    if (c === "{") {
      i++;
      const items = seq("}");
      if (items.length % 2) fail("map with an odd number of forms");
      const m: Record<string, EdnValue> = {};
      for (let k = 0; k < items.length; k += 2) {
        const key = items[k];
        if (typeof key !== "string") {
          throw new SyntaxError(`only keyword or string map keys are supported at offset ${i}`);
        }
        if (Object.hasOwn(m, key)) fail(`duplicate map key ${key}`);
        m[key] = items[k + 1];
      }
      return m;
    }
    if (c === "#" && text[i + 1] === "{") {
      i += 2;
      const items = seq("}");
      if (new Set(items.map((x) => JSON.stringify(x))).size !== items.length) {
        fail("duplicate set member");
      }
      return [...items].sort((a, b) => String(a).localeCompare(String(b)));
    }
    if (c === '"') return str();
    if (c === ")" || c === "]" || c === "}") fail(`unexpected ${c}`);
    if (c === "#") fail("tagged literals and reader macros are not supported");
    const t = token();
    if (t === "nil") return null;
    if (t === "true") return true;
    if (t === "false") return false;
    if (t.startsWith(":")) return t.slice(1);
    if (/^[+-]?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(t)) return Number(t);
    if (t === "") fail("empty token");
    return { symbol: t };
  }
  for (;;) {
    ws();
    if (i >= n) return forms;
    forms.push(read());
  }
}

/** The value of `(def name ...)` in a namespace source, docstring skipped. */
export function readDef(text: string, name: string): EdnValue {
  for (const form of readAll(text)) {
    if (!form || typeof form !== "object" || Array.isArray(form) || !("list" in form)) continue;
    const xs = (form as { list: EdnValue[] }).list;
    const head = xs[0];
    const target = xs[1];
    if (
      !head ||
      typeof head !== "object" ||
      !("symbol" in head) ||
      (head as { symbol: string }).symbol !== "def" ||
      !target ||
      typeof target !== "object" ||
      !("symbol" in target) ||
      (target as { symbol: string }).symbol !== name
    ) {
      continue;
    }
    return xs.length === 4 ? xs[3] : xs[2];
  }
  throw new Error(`(def ${name} ...) not found`);
}

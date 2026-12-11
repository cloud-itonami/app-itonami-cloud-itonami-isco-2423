// Reads the operator-console sample that the repository's own actor renders
// (docs/samples/operator-console.html) into plain data. The app shows that
// data with DOM text nodes; no markup from the sample reaches the page.
const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  middot: "·",
  mdash: "—",
  ndash: "–",
  hellip: "…",
  rarr: "→",
  larr: "←",
  times: "×",
  le: "≤",
  ge: "≥",
};

export type CellTone = "ok" | "warn" | "critical";

export interface ConsoleCell {
  readonly text: string;
  readonly tone?: CellTone;
}

export interface ConsoleTable {
  readonly columns: string[];
  readonly rows: ConsoleCell[][];
}

export interface ConsoleSection {
  readonly heading: string;
  readonly notes: string[];
  readonly tables: ConsoleTable[];
}

export interface ExtractedConsole {
  readonly title: string;
  readonly badge: string;
  readonly sections: ConsoleSection[];
}

export function plainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z]+);/g, (whole: string, name: string) => {
      if (name[0] === "#") {
        const cp =
          name[1] === "x" || name[1] === "X"
            ? parseInt(name.slice(2), 16)
            : parseInt(name.slice(1), 10);
        return Number.isInteger(cp) && cp > 0 && cp <= 0x10ffff
          ? String.fromCodePoint(cp)
          : whole;
      }
      return Object.hasOwn(ENTITIES, name) ? ENTITIES[name] : whole;
    })
    .replace(/\s+/g, " ")
    .trim();
}

const first = (re: RegExp, text: string): string => {
  const m = re.exec(text);
  return m ? plainText(m[1]) : "";
};
const all = (re: RegExp, text: string): string[] => [...text.matchAll(re)].map((m) => m[1]);
const TONES = new Set<CellTone>(["ok", "warn", "critical"]);

const readCell = (attrs: string, cell: string): ConsoleCell => {
  const span = /<span\b[^>]*class="([^"]*)"/i
    .exec(cell)?.[1]
    .split(/\s+/)
    .find((c): c is CellTone => TONES.has(c as CellTone));
  const direct = span
    ? undefined
    : /class="([^"]*)"/i
        .exec(attrs)?.[1]
        .split(/\s+/)
        .find((c): c is CellTone => TONES.has(c as CellTone));
  const tone = span ?? direct;
  return tone ? { text: plainText(cell), tone } : { text: plainText(cell) };
};

const readTables = (block: string): ConsoleTable[] => {
  const tables: ConsoleTable[] = [];
  for (const table of all(/<table\b[^>]*>([\s\S]*?)<\/table>/gi, block)) {
    const head = /<thead\b[^>]*>([\s\S]*?)<\/thead>/i.exec(table);
    const rowsHtml = /<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i.exec(table);
    let columns = head ? all(/<th\b[^>]*>([\s\S]*?)<\/th>/gi, head[1]).map(plainText) : [];
    let rowsSource = rowsHtml
      ? rowsHtml[1]
      : head
        ? table.replace(/<thead\b[\s\S]*?<\/thead>/gi, "")
        : table;
    if (!head) {
      const firstRow = /<tr\b[^>]*>([\s\S]*?)<\/tr>/i.exec(rowsSource);
      if (firstRow && /<th\b/i.test(firstRow[1])) {
        columns = all(/<th\b[^>]*>([\s\S]*?)<\/th>/gi, firstRow[1]).map(plainText);
        rowsSource = rowsSource.replace(firstRow[0], "");
      }
    }
    const rows: ConsoleCell[][] = [];
    for (const row of all(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, rowsSource)) {
      const cells = [...row.matchAll(/<t[dh]\b([^>]*)>([\s\S]*?)<\/t[dh]>/gi)].map((m) =>
        readCell(m[1], m[2]),
      );
      if (cells.length) rows.push(cells);
    }
    if (columns.length || rows.length) tables.push({ columns, rows });
  }
  return tables;
};

const readNotes = (block: string): string[] =>
  all(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, block.replace(/<table\b[\s\S]*?<\/table>/gi, ""))
    .map(plainText)
    .filter(Boolean);

/** null when the text holds no console section this reader understands. */
export function extractConsole(html: string): ExtractedConsole | null {
  const start = html.search(/<body[\s>]/i);
  const body = start < 0 ? html : html.slice(start);
  const sections: ConsoleSection[] = [];
  for (const block of all(/<section\b[^>]*>([\s\S]*?)<\/section>/gi, body)) {
    const heading = first(/<h2\b[^>]*>([\s\S]*?)<\/h2>/i, block);
    if (!heading) continue;
    sections.push({ heading, notes: readNotes(block), tables: readTables(block) });
  }
  if (!sections.length) {
    const heads = [...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)];
    for (let i = 0; i < heads.length; i++) {
      const heading = plainText(heads[i][1]);
      if (!heading) continue;
      const from = (heads[i].index ?? 0) + heads[i][0].length;
      const to = i + 1 < heads.length ? (heads[i + 1].index ?? body.length) : body.length;
      const chunk = body.slice(from, to);
      sections.push({ heading, notes: readNotes(chunk), tables: readTables(chunk) });
    }
  }
  if (!sections.length) return null;
  return {
    title: first(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i, body),
    badge: first(/<span\b[^>]*class="badge"[^>]*>([\s\S]*?)<\/span>/i, body),
    sections,
  };
}

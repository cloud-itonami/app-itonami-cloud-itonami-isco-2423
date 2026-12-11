// The app's identity comes from the repository's own name, so the same
// app/ directory can be stamped into every repository of the
// classification series without a hand-written name anywhere. The
// blueprint is checked against that name, never trusted for naming: some
// repositories carry a blueprint id with the scheme part missing, so the
// blueprint id must be either the repository source or the source with its
// "<scheme>-" part removed, and anything else fails closed.
import { readAll, type EdnValue } from "./edn.mts";

export type SchemeId = "isic" | "isco" | "jsic" | "cofog" | "unspsc";

export interface SchemeMeta {
  readonly label: string;
  readonly colour: string;
}

export const SCHEMES: Record<SchemeId, SchemeMeta> = {
  isic: { label: "ISIC", colour: "#1F4E79" },
  isco: { label: "ISCO-08", colour: "#2E6B4F" },
  jsic: { label: "JSIC", colour: "#7A3B1E" },
  cofog: { label: "COFOG", colour: "#5B3A7A" },
  unspsc: { label: "UNSPSC", colour: "#3D4A57" },
};

export interface ClassificationKeySpec {
  readonly scheme: SchemeId;
  readonly edition: string;
  readonly levels?: readonly string[];
}

// The blueprint keys that name the classification, as the merged series
// blueprints spell them, each with its scheme and edition. A blueprint holds
// exactly one of them; the edition shown in the app comes from that key.
export const CLASSIFICATION_KEYS: Record<string, ClassificationKeySpec> = {
  "itonami.blueprint/isic-rev4": { scheme: "isic", edition: "ISIC Rev.4" },
  "itonami.blueprint/isic-rev5": { scheme: "isic", edition: "ISIC Rev.5" },
  "itonami.blueprint/isco-08": { scheme: "isco", edition: "ISCO-08" },
  "itonami.blueprint/jsic-code": { scheme: "jsic", edition: "JSIC" },
  "itonami.blueprint/cofog": { scheme: "cofog", edition: "COFOG" },
  "itonami.blueprint/unspsc-segment": {
    scheme: "unspsc",
    edition: "UNSPSC",
    levels: ["segment"],
  },
};

// The level of a code follows from its shape, per scheme. A code of any
// other shape fails closed.
const LEVELS: Record<SchemeId, ReadonlyArray<readonly [RegExp, string]>> = {
  isic: [
    [/^[A-U]$/, "section"],
    [/^[0-9]{2}$/, "division"],
    [/^[0-9]{3}$/, "group"],
    [/^[0-9]{4}$/, "class"],
  ],
  isco: [
    [/^[0-9]$/, "major group"],
    [/^[0-9]{2}$/, "sub-major group"],
    [/^[0-9]{3}$/, "minor group"],
    [/^[0-9]{4}$/, "unit group"],
  ],
  jsic: [
    [/^[A-T]$/, "division"],
    [/^[0-9]{2}$/, "major group"],
    [/^[0-9]{3}$/, "group"],
    [/^[0-9]{4}$/, "industry"],
  ],
  cofog: [
    [/^[0-9]{2}$/, "division"],
    [/^[0-9]{2}\.[0-9]$/, "group"],
    [/^[0-9]{2}\.[0-9]\.[0-9]$/, "class"],
  ],
  unspsc: [
    [/^[0-9]{2}$/, "segment"],
    [/^[0-9]{4}$/, "family"],
    [/^[0-9]{6}$/, "class"],
    [/^[0-9]{8}$/, "commodity"],
  ],
};

const APP_PREFIX = "app-itonami-";
const SERIES_PREFIX = "cloud-itonami-";
const SCHEME = Object.keys(SCHEMES).join("|");
const SOURCE = new RegExp(`^${SERIES_PREFIX}(${SCHEME})-(.+)$`);
const CODE = /^[0-9A-Za-z][0-9A-Za-z.]*$/;
const SUFFIX_PART = /^[0-9a-z]+$/;

export type BlueprintMap = Record<string, EdnValue>;

export interface ParsedSource {
  readonly source: string;
  readonly scheme: SchemeId;
  readonly code: string;
  readonly variant: string | null;
  readonly slug: string;
}

export interface ClassificationInfo {
  readonly key: string;
  readonly edition: string;
  readonly level: string;
}

export interface DerivedIdentity {
  readonly source: string;
  readonly scheme: SchemeId;
  readonly code: string;
  readonly variant: string | null;
  readonly slug: string;
  readonly id: string;
  readonly title: string;
  readonly productName: string;
  readonly edition: string;
  readonly level: string;
  readonly classification: string;
  readonly stateSchema: string;
}

/** The single blueprint map of a blueprint.edn text. */
export function readBlueprint(text: string): BlueprintMap {
  const forms = readAll(text);
  const top = forms.length === 1 && Array.isArray(forms[0]) ? forms[0] : forms;
  const maps = top.filter(
    (x): x is BlueprintMap =>
      x !== null && typeof x === "object" && !Array.isArray(x) && "itonami.blueprint/id" in x,
  );
  if (maps.length !== 1) {
    throw new Error(`blueprint.edn must hold exactly one blueprint map, found ${maps.length}`);
  }
  return maps[0];
}

/**
 * Parse a series repository name into its parts. Accepts the name with or
 * without the `app-itonami-` prefix. Returns the canonical source (without
 * the prefix) plus scheme, bare code, suffix variant (or null) and slug.
 */
export function parseSource(source: unknown): ParsedSource {
  const raw = source;
  const name =
    typeof source === "string" && source.startsWith(APP_PREFIX)
      ? source.slice(APP_PREFIX.length)
      : source;
  const m = typeof name === "string" ? SOURCE.exec(name) : null;
  if (!m || typeof name !== "string") {
    throw new Error(`not a classification-series repository name: ${JSON.stringify(raw)}`);
  }
  const scheme = m[1] as SchemeId;
  const tail = m[2];
  const [code, ...suffix] = tail.split("-");
  if (!CODE.test(code)) {
    throw new Error(`not a classification-series repository name: ${JSON.stringify(raw)}`);
  }
  for (const part of suffix) {
    if (!SUFFIX_PART.test(part)) {
      throw new Error(`not a classification-series repository name: ${JSON.stringify(raw)}`);
    }
  }
  const variant = suffix.length > 0 ? suffix.join("-") : null;
  const slug = (scheme + code + suffix.join("")).toLowerCase().replace(/[^0-9a-z]/g, "");
  return { source: name, scheme, code, variant, slug };
}

/**
 * Identity of the app for one series repository.
 */
export function deriveIdentity(source: unknown, blueprint: BlueprintMap): DerivedIdentity {
  const { source: canonical, scheme, code, variant, slug } = parseSource(source);
  const blueprintId = blueprint?.["itonami.blueprint/id"];
  const short = shortId(canonical, scheme);
  if (blueprintId !== canonical && blueprintId !== short) {
    throw new Error(
      `blueprint id ${JSON.stringify(blueprintId)} does not match repository source ${JSON.stringify(canonical)} ` +
        `(expected ${JSON.stringify(canonical)} or ${JSON.stringify(short)})`,
    );
  }
  const name = blueprint["itonami.blueprint/name"];
  if (typeof name !== "string" || !name.trim()) {
    throw new Error("blueprint has no :itonami.blueprint/name");
  }
  const title = name.trim();
  if (/[\u0000-\u001f]/.test(title)) {
    throw new Error(`blueprint name is not usable as a product name: ${JSON.stringify(name)}`);
  }
  const productName = title.replace(/[\\/:*?"<>|]/g, " ").replace(/\s+/g, " ").trim();
  if (!productName) {
    throw new Error(`blueprint name is not usable as a product name: ${JSON.stringify(name)}`);
  }
  const classification = readClassification(blueprint, scheme, code);
  return {
    source: canonical,
    scheme,
    code,
    variant,
    slug,
    id: `network.itonami.${slug}`,
    title,
    productName,
    edition: classification.edition,
    level: classification.level,
    classification: `${classification.edition} ${classification.level} ${code}`,
    stateSchema: `itonami.series.${slug}.v1`,
  };
}

/** The source with its "<scheme>-" part removed (the scheme-less blueprint form). */
function shortId(canonical: string, scheme: SchemeId): string {
  return `${SERIES_PREFIX}${canonical.slice(SERIES_PREFIX.length).replace(`${scheme}-`, "")}`;
}

/** Edition and level of the blueprint's one classification key, checked against the repository code. */
export function readClassification(
  blueprint: BlueprintMap,
  scheme: SchemeId,
  code: string,
): ClassificationInfo {
  const keys = Object.keys(CLASSIFICATION_KEYS).filter((k) => blueprint && k in blueprint);
  const accepted = Object.keys(CLASSIFICATION_KEYS)
    .map((k) => `:${k}`)
    .join(", ");
  if (keys.length === 0) {
    throw new Error(`blueprint has no classification key (accepted: ${accepted})`);
  }
  if (keys.length > 1) {
    throw new Error(
      `blueprint has more than one classification key: ${keys.map((k) => `:${k}`).join(", ")}`,
    );
  }
  const key = keys[0];
  const { scheme: keyScheme, edition, levels } = CLASSIFICATION_KEYS[key];
  if (keyScheme !== scheme) {
    throw new Error(
      `classification key :${key} is for ${keyScheme}, but the repository is ${scheme}`,
    );
  }
  const value = blueprint[key];
  if (typeof value !== "string") {
    throw new Error(`classification :${key} must be a string, got ${JSON.stringify(value)}`);
  }
  if (value !== code) {
    throw new Error(
      `classification :${key} ${JSON.stringify(value)} does not match the repository code ${JSON.stringify(code)}`,
    );
  }
  const level = LEVELS[scheme].find(([shape]) => shape.test(code))?.[1];
  if (!level || (levels && !levels.includes(level))) {
    throw new Error(`classification :${key} ${JSON.stringify(code)} has no known ${edition} level`);
  }
  return { key, edition, level };
}

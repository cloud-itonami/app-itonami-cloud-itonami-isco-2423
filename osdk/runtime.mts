import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { createClient, type Client } from "@osdk/client";
import { readAll, type EdnValue } from "../app/scripts/edn.mts";
import { deriveIdentity, readBlueprint, type DerivedIdentity } from "../app/scripts/identity.mts";
import { extractConsole } from "../app/scripts/console.mts";
import { profileOf, type AppPackageMeta, type RuntimeProfile } from "../app/scripts/build.mts";
import {
  ADVISORY_OPS,
  CLIENT_RUNTIME_PROFILES,
  CONFIDENCE_FLOOR_BPS,
  EXECUTION_PLANES,
  GOVERNOR_VERDICTS,
  GREEN_CROSS_POLICY,
  ISCO_CODE,
  ONTOLOGY_API_NAME,
  OPERATION_STATUSES,
  PHYSICS_KINDS,
  PHYSICS_SCHEMA_V1,
  type AdvisoryOp,
  type ExecutionMode,
  type GovernorVerdict,
  type PhysicsKind,
} from "./constants.mts";
import {
  $Actions,
  $Interfaces,
  $Objects,
  $ontologyRid,
  recordAppReleaseBuild,
  recordCareerAdvisoryCase,
  recordConsoleRenderSnapshot,
  registerOccupationUnit,
  registerPhysicsSpecGate,
} from "./sdk/dist/index.js";

const osdkDir = import.meta.dirname;
const defaultRepoRoot = resolve(osdkDir, "..");

export const DEFAULT_METADATA_PATH = join(osdkDir, "ontology-metadata.json");
export const ONTOLOGY_RID = $ontologyRid;

const SHA256_HEX_RE = /^[0-9a-f]{64}$/;
const GIT_COMMIT_RE = /^[0-9a-f]{40}$/;
const ISO_TS_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/;
const FORBIDDEN_HOST_RE = /(^|\.)gftd(\.|$)/i;

const FORBIDDEN_CREDENTIAL_KEYS = new Set([
  "privatekey",
  "private_key",
  "passphrase",
  "rawpassphrase",
  "raw_passphrase",
  "secrettoken",
  "secret_token",
  "apikey",
  "api_key",
  "password",
  "accesstoken",
  "access_token",
  "clientsecret",
  "client_secret",
  "authorization",
  "bearer",
  "cookie",
]);

const SECRET_LEAK_PATTERNS: ReadonlyArray<{ name: string; re: RegExp }> = [
  { name: "postgres-uri", re: /postgres(?:ql)?:\/\/[^/\s]+:[^@\s]+@/i },
  { name: "github-pat", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/ },
  { name: "github-fine-grained-pat", re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
  { name: "aws-access-key", re: /\bAKIA[0-9A-Z]{16}\b/ },
  {
    name: "private-key-pem",
    re: new RegExp(`-----${"BEGIN"} (?:RSA |EC |ED25519 |OPENSSH )?PRIVATE KEY-----`),
  },
  {
    name: "credential-assignment-marker",
    re: /\b(?:private[_-]?key|passphrase|secret[_-]?token|api[_-]?secret|signing[_-]?key|bearer[_-]?secret)\s*[:=]/i,
  },
  { name: "macos-keychain-cli", re: /\bsecurity\s+find-generic-password\b/i },
];

export type ActionApiName =
  | "register-occupation-unit"
  | "record-career-advisory-case"
  | "register-physics-spec-gate"
  | "record-console-render-snapshot"
  | "record-app-release-build";

type ActionBinding = {
  objectType:
    | "OccupationUnit"
    | "CareerAdvisoryCase"
    | "PhysicsSpecGate"
    | "ConsoleRenderSnapshot"
    | "AppReleaseBuild";
  primaryKey: string;
};

export const ACTION_BINDINGS: Record<ActionApiName, ActionBinding> = {
  "register-occupation-unit": {
    objectType: "OccupationUnit",
    primaryKey: "unitId",
  },
  "record-career-advisory-case": {
    objectType: "CareerAdvisoryCase",
    primaryKey: "caseId",
  },
  "register-physics-spec-gate": {
    objectType: "PhysicsSpecGate",
    primaryKey: "gateId",
  },
  "record-console-render-snapshot": {
    objectType: "ConsoleRenderSnapshot",
    primaryKey: "snapshotId",
  },
  "record-app-release-build": {
    objectType: "AppReleaseBuild",
    primaryKey: "releaseId",
  },
};

export type StoredObject = Record<string, unknown> & {
  __apiName: string;
  __primaryKey: string;
  __title: string;
};

export type StoreSnapshot = {
  objects: Record<string, Record<string, StoredObject>>;
};

export type FoundryValidationResult = {
  result: "VALID" | "INVALID";
  submissionCriteria: Array<{
    result: "VALID" | "INVALID";
    configuredFailureMessage?: string;
  }>;
  parameters: Record<string, unknown>;
};

export interface PhysicsCaseSummary {
  readonly caseKey: string;
  readonly kind: PhysicsKind;
  readonly sweepParam: string;
  readonly sweepCount: number;
  readonly quantity: string;
  readonly limitMaxBasis: string;
  readonly boundaryValid: boolean;
}

export interface VerifiedRepositoryArtifacts {
  readonly ok: boolean;
  readonly repoRoot: string;
  readonly identity: DerivedIdentity;
  readonly blueprint: {
    readonly sha256: string;
    readonly domain: string;
    readonly governorName: string;
    readonly license: string;
    readonly roboticsEnabled: boolean;
  };
  readonly physics: {
    readonly schemaVersion: string;
    readonly sha256: string;
    readonly cases: PhysicsCaseSummary[];
  };
  readonly consoleSample: {
    readonly sha256: string;
    readonly title: string;
    readonly sectionCount: number;
    readonly tableCount: number;
    readonly noRawHtmlVerified: boolean;
  };
  readonly appMeta: {
    readonly appId: string;
    readonly appVersion: string;
    readonly runtimeProfile: RuntimeProfile;
  };
  readonly errors: string[];
}

export function assertSafeEndpoint(endpointUrl: string): void {
  const parsed = new URL(endpointUrl);
  const port = Number(parsed.port || (parsed.protocol === "https:" ? 443 : 80));
  if (port === GREEN_CROSS_POLICY.reservedPort) {
    throw new Error(
      `RESERVED_PORT_8788: refusing to bind or target Yataverse reserved port ${GREEN_CROSS_POLICY.reservedPort}`,
    );
  }
  if (FORBIDDEN_HOST_RE.test(parsed.hostname)) {
    throw new Error(`GREEN_CROSS_FORBIDDEN_HOST: refusing forbidden host "${parsed.hostname}"`);
  }
  const isLoopback =
    parsed.hostname === "127.0.0.1" ||
    parsed.hostname === "localhost" ||
    parsed.hostname === "::1";
  if (!isLoopback) {
    throw new Error(
      `GREEN_CROSS_EGRESS_DENIED: ADR-2608130100 prohibits remote egress to "${parsed.hostname}"`,
    );
  }
}

export function scanSecrets(value: unknown, pathPrefix = "parameters"): string[] {
  const hits: string[] = [];
  if (value === null || value === undefined) return hits;
  if (typeof value === "string") {
    for (const pattern of SECRET_LEAK_PATTERNS) {
      if (pattern.re.test(value)) {
        hits.push(`CREDENTIAL_CARD_VIOLATION (${pattern.name}) at ${pathPrefix}`);
      }
    }
    return hits;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => {
      hits.push(...scanSecrets(item, `${pathPrefix}[${idx}]`));
    });
    return hits;
  }
  if (typeof value === "object") {
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (FORBIDDEN_CREDENTIAL_KEYS.has(key.toLowerCase())) {
        hits.push(`CREDENTIAL_CARD_FORBIDDEN_KEY "${key}" at ${pathPrefix}`);
      }
      hits.push(...scanSecrets(val, `${pathPrefix}.${key}`));
    }
  }
  return hits;
}

export function canonicalizeValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalizeValue);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      out[key] = canonicalizeValue((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

export function computeActionDigest(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
): string {
  const stripped: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(parameters)) {
    if (
      k === "executionMode" ||
      k === "validationDigest" ||
      k === "dryRunVerified" ||
      k === "status"
    ) {
      continue;
    }
    stripped[k] = v;
  }
  const canonical = JSON.stringify({
    ontology: ONTOLOGY_API_NAME,
    action: actionApiName,
    parameters: canonicalizeValue(stripped),
  });
  return createHash("sha256").update(canonical, "utf8").digest("hex");
}

function sha256File(filePath: string): { text: string; sha256: string } {
  const bytes = readFileSync(filePath);
  return {
    text: bytes.toString("utf8"),
    sha256: createHash("sha256").update(bytes).digest("hex"),
  };
}

export function inspectRepositoryArtifacts(
  repoRoot = defaultRepoRoot,
): VerifiedRepositoryArtifacts {
  const errors: string[] = [];

  const blueprintFile = sha256File(join(repoRoot, "blueprint.edn"));
  const blueprint = readBlueprint(blueprintFile.text);
  const appMetaRaw = JSON.parse(
    readFileSync(join(repoRoot, "app/package.json"), "utf8"),
  ) as AppPackageMeta;
  const sourceName = String(appMetaRaw.itonami?.source ?? "");
  const identity = deriveIdentity(sourceName, blueprint);
  const runtimeProfile = profileOf(appMetaRaw);

  if (identity.code !== ISCO_CODE) {
    errors.push(`Expected ISCO code ${ISCO_CODE}, got ${identity.code}`);
  }

  const physicsFile = sha256File(join(repoRoot, "physics.edn"));
  const physicsForms = readAll(physicsFile.text);
  const physicsDoc = physicsForms[0] as Record<string, EdnValue> | undefined;
  const physicsSchema = String(physicsDoc?.["physics/schema"] ?? "");
  const rawCases = Array.isArray(physicsDoc?.cases)
    ? (physicsDoc.cases as Array<Record<string, EdnValue>>)
    : [];
  const physicsCases: PhysicsCaseSummary[] = rawCases.map((entry) => {
    const sweep = (entry.sweep ?? {}) as Record<string, EdnValue>;
    const limit = (entry.limit ?? {}) as Record<string, EdnValue>;
    const boundary = (entry.boundary ?? {}) as Record<string, EdnValue>;
    const lo = typeof boundary.lo === "number" ? boundary.lo : NaN;
    const hi = typeof boundary.hi === "number" ? boundary.hi : NaN;
    const sweepValues = Array.isArray(sweep.values) ? sweep.values : [];
    return {
      caseKey: String(entry.id ?? ""),
      kind: String(entry.kind ?? "manipulator") as PhysicsKind,
      sweepParam: String(sweep.param ?? ""),
      sweepCount: sweepValues.length,
      quantity: String(entry.quantity ?? ""),
      limitMaxBasis: String(limit.basis ?? ""),
      boundaryValid: Number.isFinite(lo) && Number.isFinite(hi) && lo < hi && sweepValues.length > 0,
    };
  });
  if (physicsSchema !== PHYSICS_SCHEMA_V1) {
    errors.push(`Unexpected physics schema "${physicsSchema}"`);
  }
  if (physicsCases.length === 0) {
    errors.push("physics.edn has no cases");
  }

  const consoleFile = sha256File(join(repoRoot, "docs/samples/operator-console.html"));
  const extracted = extractConsole(consoleFile.text);
  if (!extracted) {
    errors.push("docs/samples/operator-console.html could not be parsed into console sections");
  }
  const sectionCount = extracted?.sections.length ?? 0;
  const tableCount =
    extracted?.sections.reduce((acc, s) => acc + s.tables.length, 0) ?? 0;
  const noRawHtmlVerified =
    extracted !== null &&
    !extracted.title.includes("<") &&
    extracted.sections.every(
      (s) =>
        !s.heading.includes("<") &&
        s.notes.every((n) => !n.includes("<")) &&
        s.tables.every(
          (t) =>
            t.columns.every((c) => !c.includes("<")) &&
            t.rows.every((r) => r.every((cell) => !cell.text.includes("<"))),
        ),
    );
  if (!noRawHtmlVerified) {
    errors.push("operator-console plain-text extraction failed raw-HTML exclusion check");
  }

  return {
    ok: errors.length === 0,
    repoRoot,
    identity,
    blueprint: {
      sha256: blueprintFile.sha256,
      domain: String(blueprint["itonami.blueprint/domain"] ?? ""),
      governorName: String(blueprint["itonami.blueprint/governor"] ?? ""),
      license: String(blueprint["itonami.blueprint/license"] ?? ""),
      roboticsEnabled: blueprint["itonami.blueprint/robotics"] === true,
    },
    physics: {
      schemaVersion: physicsSchema,
      sha256: physicsFile.sha256,
      cases: physicsCases,
    },
    consoleSample: {
      sha256: consoleFile.sha256,
      title: extracted?.title ?? "",
      sectionCount,
      tableCount,
      noRawHtmlVerified,
    },
    appMeta: {
      appId: String(appMetaRaw.itonami?.id ?? ""),
      appVersion: appMetaRaw.version,
      runtimeProfile,
    },
    errors,
  };
}

export function evaluateGovernorInvariants(params: {
  opKind: AdvisoryOp;
  effectKind: string;
  clientRegistered: boolean;
  candidateRegistered: boolean;
  vacancyRegistered: boolean;
  candidateConsentRecorded: boolean;
  skillsSubsetSatisfied: boolean;
  confidenceBps: number;
}): {
  hardViolations: string[];
  verdict: GovernorVerdict;
  requiresHumanSignoff: boolean;
} {
  const hardViolations: string[] = [];
  if (!params.clientRegistered) {
    hardViolations.push("HARD_NO_CLIENT: practice client must be registered");
  }
  if (params.effectKind !== "propose") {
    hardViolations.push("HARD_NO_ACTUATION: effectKind must be 'propose'");
  }
  if (params.opKind === "propose-placement") {
    if (!params.candidateRegistered) {
      hardViolations.push("HARD_UNKNOWN_CANDIDATE: placement requires a registered candidate");
    }
    if (!params.vacancyRegistered) {
      hardViolations.push("HARD_UNKNOWN_VACANCY: placement requires a registered vacancy");
    }
    if (!params.candidateConsentRecorded) {
      hardViolations.push(
        "HARD_NO_CONSENT: candidate consent is mandatory and cannot be overridden by approval",
      );
    }
    if (!params.skillsSubsetSatisfied) {
      hardViolations.push(
        "HARD_SKILLS_GAP: vacancy required skills must be a subset of candidate registered skills",
      );
    }
  }
  if (hardViolations.length > 0) {
    return {
      hardViolations,
      verdict: "held-hard-violation",
      requiresHumanSignoff: false,
    };
  }
  const requiresHumanSignoff =
    params.opKind === "send-referral" || params.confidenceBps < CONFIDENCE_FLOOR_BPS;
  return {
    hardViolations: [],
    verdict: requiresHumanSignoff ? "escalated-human-signoff" : "approved",
    requiresHumanSignoff,
  };
}

function validateDomainParameters(
  actionApiName: ActionApiName,
  parameters: Record<string, unknown>,
  mode: ExecutionMode,
  objects: Record<string, Record<string, StoredObject>>,
  repoArtifacts?: VerifiedRepositoryArtifacts,
): string[] {
  const failures: string[] = [];
  const str = (key: string): string => String(parameters[key] ?? "");
  const num = (key: string): number => Number(parameters[key]);

  failures.push(...scanSecrets(parameters));

  if (parameters.egressPermitted !== false) {
    failures.push(
      "GREEN_CROSS_EGRESS_VIOLATION: ADR-2608130100 requires egressPermitted=false by default",
    );
  }
  if (parameters.executionMode !== mode) {
    failures.push(
      `EXECUTION_MODE_MISMATCH: parameter executionMode="${str("executionMode")}" != request mode "${mode}"`,
    );
  }
  if (!OPERATION_STATUSES.includes(str("status") as (typeof OPERATION_STATUSES)[number])) {
    failures.push(`INVALID_STATUS: "${str("status")}"`);
  }
  if (mode === "VALIDATE_AND_EXECUTE" && parameters.dryRunVerified !== true) {
    failures.push(
      "MISSING_DRY_RUN_FLAG: VALIDATE_AND_EXECUTE requires dryRunVerified=true after VALIDATE_ONLY",
    );
  }

  if (actionApiName === "register-occupation-unit") {
    if (!str("unitId")) failures.push("unitId is required");
    if (str("iscoCode") !== ISCO_CODE) {
      failures.push(`ISCO_CODE_MISMATCH: expected "${ISCO_CODE}", got "${str("iscoCode")}"`);
    }
    if (!SHA256_HEX_RE.test(str("blueprintSha256"))) {
      failures.push("blueprintSha256 must be 64 lowercase hex chars");
    }
    if (repoArtifacts && str("blueprintSha256") !== repoArtifacts.blueprint.sha256) {
      failures.push("BLUEPRINT_SHA256_MISMATCH: does not match repository blueprint.edn");
    }
    if (!ISO_TS_RE.test(str("verifiedAt"))) {
      failures.push("verifiedAt must be a UTC ISO timestamp ending in Z");
    }
  } else if (actionApiName === "record-career-advisory-case") {
    if (!objects.OccupationUnit?.[str("unitId")]) {
      failures.push(`LINK_INTEGRITY_ERROR: OccupationUnit "${str("unitId")}" not found`);
    }
    const opKind = str("opKind") as AdvisoryOp;
    if (!ADVISORY_OPS.includes(opKind)) {
      failures.push(`INVALID_ADVISORY_OP: "${opKind}"`);
    }
    const confidenceBps = num("confidenceBps");
    if (!Number.isInteger(confidenceBps) || confidenceBps < 0 || confidenceBps > 10000) {
      failures.push("confidenceBps must be an integer between 0 and 10000");
    }
    const evaluated = evaluateGovernorInvariants({
      opKind,
      effectKind: str("effectKind"),
      clientRegistered: parameters.clientRegistered === true,
      candidateRegistered: parameters.candidateRegistered === true,
      vacancyRegistered: parameters.vacancyRegistered === true,
      candidateConsentRecorded: parameters.candidateConsentRecorded === true,
      skillsSubsetSatisfied: parameters.skillsSubsetSatisfied === true,
      confidenceBps,
    });
    const declaredVerdict = str("governorVerdict");
    if (!GOVERNOR_VERDICTS.includes(declaredVerdict as GovernorVerdict)) {
      failures.push(`INVALID_GOVERNOR_VERDICT: "${declaredVerdict}"`);
    }
    if (declaredVerdict !== evaluated.verdict) {
      failures.push(
        `CAREERS_GOVERNOR_VERDICT_MISMATCH: expected "${evaluated.verdict}", got "${declaredVerdict}" (${evaluated.hardViolations.join("; ")})`,
      );
    }
    if (num("hardViolationCount") !== evaluated.hardViolations.length) {
      failures.push(
        `HARD_VIOLATION_COUNT_MISMATCH: expected ${evaluated.hardViolations.length}, got ${String(parameters.hardViolationCount)}`,
      );
    }
    if (parameters.requiresHumanSignoff !== evaluated.requiresHumanSignoff) {
      failures.push(
        `HUMAN_SIGNOFF_FLAG_MISMATCH: expected ${String(evaluated.requiresHumanSignoff)}`,
      );
    }
    if (declaredVerdict === "approved" && evaluated.hardViolations.length > 0) {
      failures.push(
        `CAREERS_GOVERNOR_HARD_BLOCK: cannot approve case with hard violations (${evaluated.hardViolations.join("; ")})`,
      );
    }
    if (!ISO_TS_RE.test(str("evaluatedAt"))) {
      failures.push("evaluatedAt must be a UTC ISO timestamp ending in Z");
    }
  } else if (actionApiName === "register-physics-spec-gate") {
    if (!objects.OccupationUnit?.[str("unitId")]) {
      failures.push(`LINK_INTEGRITY_ERROR: OccupationUnit "${str("unitId")}" not found`);
    }
    if (str("schemaVersion") !== PHYSICS_SCHEMA_V1) {
      failures.push(`PHYSICS_SCHEMA_MISMATCH: expected "${PHYSICS_SCHEMA_V1}"`);
    }
    if (!PHYSICS_KINDS.includes(str("kind") as PhysicsKind)) {
      failures.push(`INVALID_PHYSICS_KIND: "${str("kind")}"`);
    }
    if (!Number.isInteger(num("sweepCount")) || num("sweepCount") < 1) {
      failures.push("sweepCount must be an integer >= 1");
    }
    if (parameters.boundaryValid !== true) {
      failures.push("PHYSICS_BOUNDARY_INVALID: boundaryValid must be true");
    }
    if (!SHA256_HEX_RE.test(str("physicsSha256"))) {
      failures.push("physicsSha256 must be 64 lowercase hex chars");
    }
    if (repoArtifacts && str("physicsSha256") !== repoArtifacts.physics.sha256) {
      failures.push("PHYSICS_SHA256_MISMATCH: does not match repository physics.edn");
    }
    if (!ISO_TS_RE.test(str("verifiedAt"))) {
      failures.push("verifiedAt must be a UTC ISO timestamp ending in Z");
    }
  } else if (actionApiName === "record-console-render-snapshot") {
    if (!objects.OccupationUnit?.[str("unitId")]) {
      failures.push(`LINK_INTEGRITY_ERROR: OccupationUnit "${str("unitId")}" not found`);
    }
    if (!Number.isInteger(num("sectionCount")) || num("sectionCount") < 1) {
      failures.push("sectionCount must be an integer >= 1");
    }
    if (!Number.isInteger(num("tableCount")) || num("tableCount") < 1) {
      failures.push("tableCount must be an integer >= 1");
    }
    if (parameters.noRawHtmlVerified !== true) {
      failures.push("CONSOLE_RAW_HTML_VIOLATION: noRawHtmlVerified must be true");
    }
    if (!SHA256_HEX_RE.test(str("sampleSha256"))) {
      failures.push("sampleSha256 must be 64 lowercase hex chars");
    }
    if (repoArtifacts && str("sampleSha256") !== repoArtifacts.consoleSample.sha256) {
      failures.push("CONSOLE_SHA256_MISMATCH: does not match docs/samples/operator-console.html");
    }
    if (!ISO_TS_RE.test(str("verifiedAt"))) {
      failures.push("verifiedAt must be a UTC ISO timestamp ending in Z");
    }
  } else if (actionApiName === "record-app-release-build") {
    if (!objects.OccupationUnit?.[str("unitId")]) {
      failures.push(`LINK_INTEGRITY_ERROR: OccupationUnit "${str("unitId")}" not found`);
    }
    if (!CLIENT_RUNTIME_PROFILES.includes(str("runtimeProfile") as RuntimeProfile)) {
      failures.push(`INVALID_RUNTIME_PROFILE: "${str("runtimeProfile")}"`);
    }
    if (!EXECUTION_PLANES.includes(str("executionPlane") as (typeof EXECUTION_PLANES)[number])) {
      failures.push(`INVALID_EXECUTION_PLANE: "${str("executionPlane")}"`);
    }
    if (!GIT_COMMIT_RE.test(str("sourceCommit"))) {
      failures.push("sourceCommit must be a 40-char lowercase git commit SHA");
    }
    if (!SHA256_HEX_RE.test(str("sdkTreeSha256"))) {
      failures.push("sdkTreeSha256 must be 64 lowercase hex chars");
    }
    if (!SHA256_HEX_RE.test(str("sdkSha256"))) {
      failures.push("sdkSha256 must be 64 lowercase hex chars");
    }
    if (!Number.isInteger(num("pinnedFileCount")) || num("pinnedFileCount") < 1) {
      failures.push("pinnedFileCount must be an integer >= 1");
    }
    if (!Number.isInteger(num("pinnedSourceCount")) || num("pinnedSourceCount") < 1) {
      failures.push("pinnedSourceCount must be an integer >= 1");
    }
    if (num("shellScriptCount") !== 0) {
      failures.push(
        `ZERO_SH_VIOLATION: shellScriptCount must be 0 (got ${String(parameters.shellScriptCount)})`,
      );
    }
    if (num("mjsFileCount") !== 0) {
      failures.push(
        `ZERO_MJS_VIOLATION: mjsFileCount must be 0 (got ${String(parameters.mjsFileCount)})`,
      );
    }
    if (parameters.hygieneClean !== true) {
      failures.push("HYGIENE_NOT_CLEAN: hygieneClean must be true");
    }
    if (!ISO_TS_RE.test(str("verifiedAt"))) {
      failures.push("verifiedAt must be a UTC ISO timestamp ending in Z");
    }
  }

  return failures;
}

type OntologyMetadataShape = {
  ontology: {
    rid: string;
    apiName: string;
    displayName: string;
    description: string;
  };
  objectTypes: Record<string, { objectType: { apiName: string; titleProperty: string } }>;
  actionTypes: Record<string, { apiName: string }>;
};

export interface Isco2423OsdkRuntime {
  readonly client: Client;
  readonly ontologyRid: string;
  readonly endpointUrl: string;
  readonly requests: ReadonlyArray<{ method: string; path: string; body?: unknown }>;
  getSnapshot(): StoreSnapshot;
  hasValidationTicket(digest: string): boolean;
}

export function createIsco2423OsdkRuntime(options?: {
  endpointUrl?: string;
  storagePath?: string;
  metadataPath?: string;
  token?: string;
  repoRoot?: string | false;
}): Isco2423OsdkRuntime {
  const endpointUrl = options?.endpointUrl ?? "http://127.0.0.1:18936";
  assertSafeEndpoint(endpointUrl);

  const metadataPath = options?.metadataPath ?? DEFAULT_METADATA_PATH;
  const metadata = JSON.parse(readFileSync(metadataPath, "utf8")) as OntologyMetadataShape;
  const repoArtifacts =
    options?.repoRoot === false
      ? undefined
      : inspectRepositoryArtifacts(options?.repoRoot ?? defaultRepoRoot);

  const objects: Record<string, Record<string, StoredObject>> = {
    OccupationUnit: {},
    CareerAdvisoryCase: {},
    PhysicsSpecGate: {},
    ConsoleRenderSnapshot: {},
    AppReleaseBuild: {},
  };

  if (options?.storagePath && existsSync(options.storagePath)) {
    const saved = JSON.parse(readFileSync(options.storagePath, "utf8")) as StoreSnapshot;
    for (const [typeName, entries] of Object.entries(saved.objects ?? {})) {
      objects[typeName] = { ...(objects[typeName] ?? {}), ...entries };
    }
  }

  const persist = () => {
    if (!options?.storagePath) return;
    mkdirSync(dirname(options.storagePath), { recursive: true });
    const tmpPath = `${options.storagePath}.${process.pid}.tmp`;
    writeFileSync(tmpPath, `${JSON.stringify({ objects }, null, 2)}\n`, "utf8");
    renameSync(tmpPath, options.storagePath);
  };

  const validationTickets = new Map<string, { actionApiName: string; validatedAt: string }>();
  const requests: Array<{ method: string; path: string; body?: unknown }> = [];

  const actionMetaByApiName = new Map<string, OntologyMetadataShape["actionTypes"][string]>();
  for (const [key, value] of Object.entries(metadata.actionTypes)) {
    actionMetaByApiName.set(key, value);
    actionMetaByApiName.set(value.apiName, value);
  }

  const jsonResponse = (payload: unknown, status = 200) =>
    new Response(JSON.stringify(payload), {
      status,
      headers: { "content-type": "application/json" },
    });

  const fetchImpl: typeof fetch = async (input, init) => {
    const reqUrl = input instanceof Request ? input.url : String(input);
    const parsed = new URL(reqUrl);
    const pathname = parsed.pathname;
    const method = (input instanceof Request ? input.method : init?.method ?? "GET").toUpperCase();

    let rawBody = "";
    if (input instanceof Request) {
      rawBody = await input.clone().text();
    } else if (typeof init?.body === "string") {
      rawBody = init.body;
    }
    const parsedBody = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : undefined;
    requests.push({ method, path: pathname + parsed.search, body: parsedBody });

    if (method === "GET" && pathname === "/api/v2/ontologies") {
      return jsonResponse({ data: [metadata.ontology] });
    }

    const objMetaMatch = pathname.match(
      /^\/api\/v2\/ontologies\/[^/]+\/objectTypes\/([^/]+)\/fullMetadata$/,
    );
    if (method === "GET" && objMetaMatch) {
      const typeName = decodeURIComponent(objMetaMatch[1]);
      const objMeta = metadata.objectTypes[typeName];
      if (!objMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectTypeNotFound" }, 404);
      }
      return jsonResponse(objMeta);
    }

    const actMetaMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actionTypes\/([^/]+)$/);
    if (method === "GET" && actMetaMatch) {
      const apiName = decodeURIComponent(actMetaMatch[1]);
      const actMeta = actionMetaByApiName.get(apiName);
      if (!actMeta) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }
      return jsonResponse(actMeta);
    }

    const getObjMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/objects\/([^/]+)\/([^/]+)$/);
    if (method === "GET" && getObjMatch) {
      const typeName = decodeURIComponent(getObjMatch[1]);
      const pk = decodeURIComponent(getObjMatch[2]);
      const record = objects[typeName]?.[pk];
      if (!record) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ObjectNotFound" }, 404);
      }
      return jsonResponse(record);
    }

    if (method === "POST" && pathname.endsWith("/objectSets/loadObjects")) {
      const objectSet = parsedBody?.objectSet as Record<string, unknown> | undefined;
      const pageSize = typeof parsedBody?.pageSize === "number" ? parsedBody.pageSize : 100;
      let rows: StoredObject[] = [];

      if (objectSet?.type === "base" && typeof objectSet.objectType === "string") {
        rows = Object.values(objects[objectSet.objectType] ?? {});
      } else if (objectSet?.type === "filter") {
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const where = objectSet.where as
          | { type?: string; field?: string; value?: unknown }
          | undefined;
        if (inner?.type === "base" && typeof inner.objectType === "string") {
          rows = Object.values(objects[inner.objectType] ?? {});
          if (where?.type === "eq" && typeof where.field === "string") {
            rows = rows.filter((row) => row[where.field!] === where.value);
          }
        }
      } else if (objectSet?.type === "searchAround" && typeof objectSet.link === "string") {
        const link = objectSet.link;
        const inner = objectSet.objectSet as Record<string, unknown> | undefined;
        const filterIds = new Set<string>();
        if (inner?.type === "filter") {
          const where = inner.where as { type?: string; value?: unknown } | undefined;
          if (where?.type === "eq" && typeof where.value === "string") {
            filterIds.add(where.value);
          }
        }
        const linkTarget: Record<string, string> = {
          advisoryCases: "CareerAdvisoryCase",
          physicsSpecGates: "PhysicsSpecGate",
          consoleSnapshots: "ConsoleRenderSnapshot",
          releaseBuilds: "AppReleaseBuild",
        };
        const targetType = linkTarget[link];
        if (targetType) {
          rows = Object.values(objects[targetType] ?? {}).filter(
            (row) => filterIds.size === 0 || filterIds.has(String(row.unitId ?? "")),
          );
        }
      }

      const slice = rows.slice(0, pageSize);
      return jsonResponse({
        data: slice,
        totalCount: String(rows.length),
      });
    }

    const applyMatch = pathname.match(/^\/api\/v2\/ontologies\/[^/]+\/actions\/([^/]+)\/apply$/);
    if (method === "POST" && applyMatch) {
      const rawActionName = decodeURIComponent(applyMatch[1]);
      const resolvedApiName =
        rawActionName in ACTION_BINDINGS
          ? (rawActionName as ActionApiName)
          : (Object.keys(ACTION_BINDINGS) as ActionApiName[]).find(
              (kebab) =>
                kebab.replace(/-([a-z])/g, (_, ch: string) => ch.toUpperCase()) === rawActionName,
            );
      const binding: ActionBinding | undefined = resolvedApiName
        ? ACTION_BINDINGS[resolvedApiName]
        : undefined;
      if (!binding || !resolvedApiName) {
        return jsonResponse({ errorCode: "NOT_FOUND", errorName: "ActionTypeNotFound" }, 404);
      }

      const parameters = (parsedBody?.parameters ?? {}) as Record<string, unknown>;
      const reqOptions = (parsedBody?.options ?? {}) as { mode?: string; returnEdits?: string };
      const mode: ExecutionMode =
        reqOptions.mode === "VALIDATE_ONLY" ? "VALIDATE_ONLY" : "VALIDATE_AND_EXECUTE";

      const failures = validateDomainParameters(
        resolvedApiName,
        parameters,
        mode,
        objects,
        repoArtifacts,
      );
      const computedDigest = computeActionDigest(resolvedApiName, parameters);
      const providedDigest = String(parameters.validationDigest ?? "");
      if (providedDigest !== computedDigest) {
        failures.push(
          `VALIDATION_DIGEST_MISMATCH: expected "${computedDigest}", got "${providedDigest}"`,
        );
      }

      if (mode === "VALIDATE_AND_EXECUTE") {
        const ticket = validationTickets.get(computedDigest);
        if (!ticket || ticket.actionApiName !== resolvedApiName) {
          failures.push(
            "MISSING_VALIDATE_ONLY_TICKET: run VALIDATE_ONLY before VALIDATE_AND_EXECUTE",
          );
        }
      }

      const validation: FoundryValidationResult = {
        result: failures.length === 0 ? "VALID" : "INVALID",
        submissionCriteria:
          failures.length === 0
            ? [{ result: "VALID" }]
            : failures.map((msg) => ({ result: "INVALID", configuredFailureMessage: msg })),
        parameters: {},
      };

      if (mode === "VALIDATE_ONLY") {
        if (validation.result === "VALID") {
          validationTickets.set(computedDigest, {
            actionApiName: resolvedApiName,
            validatedAt: new Date().toISOString(),
          });
        }
        return jsonResponse({ validation });
      }

      if (validation.result === "INVALID") {
        return jsonResponse({ validation });
      }

      const objMeta = metadata.objectTypes[binding.objectType]?.objectType;
      const pk = String(parameters[binding.primaryKey] ?? "");
      const titleProp = objMeta?.titleProperty ?? binding.primaryKey;
      const stored: StoredObject = {
        ...parameters,
        __apiName: binding.objectType,
        __primaryKey: pk,
        __title: String(parameters[titleProp] ?? pk),
      };
      objects[binding.objectType][pk] = stored;
      persist();

      return jsonResponse({
        validation,
        edits: {
          type: "edits",
          edits: [{ type: "addObject", primaryKey: pk, objectType: binding.objectType }],
          addedObjectCount: 1,
          modifiedObjectsCount: 0,
          deletedObjectsCount: 0,
          addedLinksCount: 0,
          deletedLinksCount: 0,
        },
      });
    }

    return jsonResponse({ errorCode: "NOT_FOUND", errorName: "NotFound" }, 404);
  };

  const client = createClient(
    endpointUrl,
    $ontologyRid,
    async () => options?.token ?? "awai-isco2423-local-osdk-token",
    undefined,
    fetchImpl,
  );

  return {
    client,
    ontologyRid: $ontologyRid,
    endpointUrl,
    requests,
    getSnapshot: () => structuredClone({ objects }),
    hasValidationTicket: (digest: string) => validationTickets.has(digest),
  };
}

export type GovernedExecutionResult = {
  executionMode: ExecutionMode;
  actionApiName: ActionApiName;
  validationDigest: string;
  validationResult: "VALID" | "INVALID";
  executed: boolean;
  receiptId: string;
  failureMessages: string[];
};

const ACTION_DEF_BY_API_NAME = {
  "register-occupation-unit": registerOccupationUnit,
  "record-career-advisory-case": recordCareerAdvisoryCase,
  "register-physics-spec-gate": registerPhysicsSpecGate,
  "record-console-render-snapshot": recordConsoleRenderSnapshot,
  "record-app-release-build": recordAppReleaseBuild,
} as const;

export async function runGovernedAction(
  runtime: Isco2423OsdkRuntime,
  actionApiName: ActionApiName,
  rawParameters: Record<string, unknown>,
  mode: ExecutionMode,
): Promise<GovernedExecutionResult> {
  const actionDef = ACTION_DEF_BY_API_NAME[actionApiName];
  const digest = computeActionDigest(actionApiName, rawParameters);
  const validationDigest =
    typeof rawParameters.validationDigest === "string" &&
    SHA256_HEX_RE.test(rawParameters.validationDigest)
      ? rawParameters.validationDigest
      : digest;

  const preflightFailures = scanSecrets(rawParameters);
  if (preflightFailures.length > 0) {
    return {
      executionMode: mode,
      actionApiName,
      validationDigest,
      validationResult: "INVALID",
      executed: false,
      receiptId: `${ONTOLOGY_API_NAME}:${actionApiName}:${mode === "VALIDATE_ONLY" ? "validate" : "exec"}:${validationDigest.slice(0, 12)}`,
      failureMessages: preflightFailures,
    };
  }

  const parameters: Record<string, unknown> = {
    ...rawParameters,
    executionMode: mode,
    validationDigest,
  };

  const actionClient = runtime.client(actionDef as never) as unknown as {
    applyAction: (
      params: Record<string, unknown>,
      options: { $validateOnly?: boolean; $returnEdits?: boolean },
    ) => Promise<
      | FoundryValidationResult
      | {
          validation?: FoundryValidationResult;
          type?: string;
        }
    >;
  };

  if (mode === "VALIDATE_ONLY") {
    const resp = await actionClient.applyAction(parameters, { $validateOnly: true });
    const validation: FoundryValidationResult =
      resp && "result" in resp
        ? resp
        : resp && "validation" in resp && resp.validation
          ? resp.validation
          : {
              result: "INVALID",
              submissionCriteria: [
                { result: "INVALID", configuredFailureMessage: "MISSING_VALIDATION_RESPONSE" },
              ],
              parameters: {},
            };
    const failureMessages = (validation.submissionCriteria ?? [])
      .filter((c) => c.result === "INVALID")
      .map((c) => c.configuredFailureMessage ?? "validation failed");
    return {
      executionMode: "VALIDATE_ONLY",
      actionApiName,
      validationDigest,
      validationResult: validation.result,
      executed: false,
      receiptId: `${ONTOLOGY_API_NAME}:${actionApiName}:validate:${validationDigest.slice(0, 12)}`,
      failureMessages,
    };
  }

  try {
    const resp = await actionClient.applyAction(parameters, { $returnEdits: true });
    const validation: FoundryValidationResult | undefined =
      resp && "result" in resp
        ? resp
        : resp && "validation" in resp
          ? resp.validation
          : undefined;
    if (validation && validation.result === "INVALID") {
      const failureMessages = (validation.submissionCriteria ?? [])
        .filter((c) => c.result === "INVALID")
        .map((c) => c.configuredFailureMessage ?? "execution rejected");
      return {
        executionMode: "VALIDATE_AND_EXECUTE",
        actionApiName,
        validationDigest,
        validationResult: "INVALID",
        executed: false,
        receiptId: `${ONTOLOGY_API_NAME}:${actionApiName}:exec:${validationDigest.slice(0, 12)}`,
        failureMessages,
      };
    }
    return {
      executionMode: "VALIDATE_AND_EXECUTE",
      actionApiName,
      validationDigest,
      validationResult: "VALID",
      executed: true,
      receiptId: `${ONTOLOGY_API_NAME}:${actionApiName}:exec:${validationDigest.slice(0, 12)}`,
      failureMessages: [],
    };
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return {
      executionMode: "VALIDATE_AND_EXECUTE",
      actionApiName,
      validationDigest,
      validationResult: "INVALID",
      executed: false,
      receiptId: `${ONTOLOGY_API_NAME}:${actionApiName}:exec:${validationDigest.slice(0, 12)}`,
      failureMessages: [msg],
    };
  }
}

export async function executeWithGovernance(
  runtime: Isco2423OsdkRuntime,
  actionApiName: ActionApiName,
  baseParameters: Record<string, unknown>,
  targetMode: ExecutionMode,
): Promise<{
  validation: GovernedExecutionResult;
  execution?: GovernedExecutionResult;
}> {
  const validation = await runGovernedAction(
    runtime,
    actionApiName,
    {
      ...baseParameters,
      dryRunVerified: false,
      status: "validated",
    },
    "VALIDATE_ONLY",
  );

  if (targetMode === "VALIDATE_ONLY" || validation.validationResult !== "VALID") {
    return { validation };
  }

  const execution = await runGovernedAction(
    runtime,
    actionApiName,
    {
      ...baseParameters,
      dryRunVerified: true,
      validationDigest: validation.validationDigest,
      status: "verified",
    },
    "VALIDATE_AND_EXECUTE",
  );

  return { validation, execution };
}

export { $Actions, $Interfaces, $Objects, $ontologyRid };

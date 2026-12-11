import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "../app/scripts/build.mts";
import { runHygieneCheck } from "../scripts/check-hygiene.mts";
import {
  ONTOLOGY_API_NAME,
  ONTOLOGY_RID,
  type ExecutionMode,
  type ExecutionPlane,
} from "./constants.mts";
import {
  createIsco2423OsdkRuntime,
  executeWithGovernance,
  inspectRepositoryArtifacts,
} from "./runtime.mts";

const osdkDir = import.meta.dirname;
const repoRoot = resolve(osdkDir, "..");

export interface SdkManifestShape {
  ontologyRid: string;
  ontologyApiName: string;
  sdkTreeSha256: string;
  sdkSha256: string;
  fileCount: number;
  ontologyJsonSha256: string;
  ontologyMetadataSha256: string;
  files: Array<{ path: string; sha256: string }>;
}

export async function verifySdkManifestIntegrity(): Promise<SdkManifestShape> {
  const manifestRaw = await readFile(join(osdkDir, "sdk-manifest.json"), "utf8");
  const manifest = JSON.parse(manifestRaw) as SdkManifestShape;
  if (manifest.ontologyRid !== ONTOLOGY_RID || manifest.ontologyApiName !== ONTOLOGY_API_NAME) {
    throw new Error("SDK manifest ontology identity mismatch");
  }

  const ontologyJson = await readFile(join(osdkDir, "ontology.json"), "utf8");
  const metadataJson = await readFile(join(osdkDir, "ontology-metadata.json"), "utf8");
  const ontologyJsonSha = createHash("sha256").update(ontologyJson, "utf8").digest("hex");
  const metadataJsonSha = createHash("sha256").update(metadataJson, "utf8").digest("hex");

  if (ontologyJsonSha !== manifest.ontologyJsonSha256) {
    throw new Error("osdk/ontology.json SHA-256 differs from sdk-manifest.json");
  }
  if (metadataJsonSha !== manifest.ontologyMetadataSha256) {
    throw new Error("osdk/ontology-metadata.json SHA-256 differs from sdk-manifest.json");
  }

  const treeEntries: Array<{ path: string; bytes: Buffer }> = [];
  const allEntries: Array<{ path: string; bytes: Buffer }> = [
    { path: "ontology.json", bytes: Buffer.from(ontologyJson, "utf8") },
    { path: "ontology-metadata.json", bytes: Buffer.from(metadataJson, "utf8") },
  ];

  for (const entry of manifest.files) {
    const bytes = await readFile(join(osdkDir, entry.path));
    const fileSha = createHash("sha256").update(bytes).digest("hex");
    if (fileSha !== entry.sha256) {
      throw new Error(`SDK file SHA-256 mismatch for ${entry.path}`);
    }
    treeEntries.push({ path: entry.path, bytes });
    allEntries.push({ path: entry.path, bytes });
  }

  treeEntries.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const treeHash = createHash("sha256");
  for (const { path, bytes } of treeEntries) {
    treeHash.update(`${path}\0${bytes.length}\0`).update(bytes);
  }
  const recomputedTree = treeHash.digest("hex");
  if (recomputedTree !== manifest.sdkTreeSha256) {
    throw new Error(
      `SDK tree SHA-256 mismatch: expected ${manifest.sdkTreeSha256}, got ${recomputedTree}`,
    );
  }

  allEntries.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const combined = createHash("sha256");
  for (const { path, bytes } of allEntries) {
    combined.update(`${path}\0${bytes.length}\0`).update(bytes);
  }
  const recomputedAll = combined.digest("hex");
  if (recomputedAll !== manifest.sdkSha256) {
    throw new Error(
      `Combined SDK SHA-256 mismatch: expected ${manifest.sdkSha256}, got ${recomputedAll}`,
    );
  }

  return manifest;
}

function detectExecutionPlane(): ExecutionPlane {
  return process.platform === "linux" ? "awai-vm-linux" : "local-node24";
}

function readFlagValue(argv: readonly string[], flag: string): string | undefined {
  const idx = argv.indexOf(flag);
  return idx >= 0 && idx + 1 < argv.length ? argv[idx + 1] : undefined;
}

async function runFullGovernanceCycle(targetMode: ExecutionMode, storagePath?: string) {
  const plane = detectExecutionPlane();
  const sdk = await verifySdkManifestIntegrity();
  const hygiene = await runHygieneCheck({ repoRoot });
  if (!hygiene.ok) {
    throw new Error(`Hygiene check failed: ${hygiene.errors.join("; ")}`);
  }

  const artifacts = inspectRepositoryArtifacts(repoRoot);
  if (!artifacts.ok) {
    throw new Error(`Repository artifact inspection failed: ${artifacts.errors.join("; ")}`);
  }

  const appBuild = await build(join(repoRoot, "app"));
  const sourceCommit =
    appBuild.release.source_commit ?? "0000000000000000000000000000000000000000";

  const runtime = createIsco2423OsdkRuntime(storagePath ? { storagePath } : undefined);
  const nowIso = "2026-12-12T00:00:00.000Z";
  const unitId = `unit-${artifacts.identity.slug}`;

  const unitRes = await executeWithGovernance(
    runtime,
    "register-occupation-unit",
    {
      unitId,
      sourceName: artifacts.identity.source,
      iscoCode: artifacts.identity.code,
      occupationTitle: artifacts.identity.title,
      classificationLabel: artifacts.identity.classification,
      domain: artifacts.blueprint.domain,
      governorName: artifacts.blueprint.governorName,
      license: artifacts.blueprint.license,
      roboticsEnabled: artifacts.blueprint.roboticsEnabled,
      blueprintSha256: artifacts.blueprint.sha256,
      egressPermitted: false,
      verifiedAt: nowIso,
    },
    targetMode === "VALIDATE_ONLY" ? "VALIDATE_AND_EXECUTE" : targetMode,
  );
  if (unitRes.validation.validationResult !== "VALID") {
    throw new Error(`register-occupation-unit failed: ${unitRes.validation.failureMessages.join("; ")}`);
  }

  const caseRes = await executeWithGovernance(
    runtime,
    "record-career-advisory-case",
    {
      caseId: `case-${plane}-consented-placement`,
      unitId,
      summary: "Consented placement matching registered candidate skills",
      opKind: "propose-placement",
      effectKind: "propose",
      clientRegistered: true,
      candidateRegistered: true,
      vacancyRegistered: true,
      candidateConsentRecorded: true,
      skillsSubsetSatisfied: true,
      confidenceBps: 8500,
      governorVerdict: "approved",
      hardViolationCount: 0,
      requiresHumanSignoff: false,
      egressPermitted: false,
      evaluatedAt: nowIso,
    },
    targetMode,
  );
  if (caseRes.validation.validationResult !== "VALID") {
    throw new Error(
      `record-career-advisory-case failed: ${caseRes.validation.failureMessages.join("; ")}`,
    );
  }

  const firstPhysics = artifacts.physics.cases[0];
  const physicsRes = await executeWithGovernance(
    runtime,
    "register-physics-spec-gate",
    {
      gateId: `physics-${firstPhysics.caseKey}`,
      unitId,
      schemaVersion: artifacts.physics.schemaVersion,
      caseKey: firstPhysics.caseKey,
      kind: firstPhysics.kind,
      sweepParam: firstPhysics.sweepParam,
      sweepCount: firstPhysics.sweepCount,
      quantity: firstPhysics.quantity,
      limitMaxBasis: firstPhysics.limitMaxBasis,
      boundaryValid: firstPhysics.boundaryValid,
      physicsSha256: artifacts.physics.sha256,
      egressPermitted: false,
      verifiedAt: nowIso,
    },
    targetMode,
  );
  if (physicsRes.validation.validationResult !== "VALID") {
    throw new Error(
      `register-physics-spec-gate failed: ${physicsRes.validation.failureMessages.join("; ")}`,
    );
  }

  const consoleRes = await executeWithGovernance(
    runtime,
    "record-console-render-snapshot",
    {
      snapshotId: `console-${artifacts.consoleSample.sha256.slice(0, 12)}`,
      unitId,
      consoleTitle: artifacts.consoleSample.title,
      sectionCount: artifacts.consoleSample.sectionCount,
      tableCount: artifacts.consoleSample.tableCount,
      sampleSha256: artifacts.consoleSample.sha256,
      noRawHtmlVerified: artifacts.consoleSample.noRawHtmlVerified,
      egressPermitted: false,
      verifiedAt: nowIso,
    },
    targetMode,
  );
  if (consoleRes.validation.validationResult !== "VALID") {
    throw new Error(
      `record-console-render-snapshot failed: ${consoleRes.validation.failureMessages.join("; ")}`,
    );
  }

  const releaseRes = await executeWithGovernance(
    runtime,
    "record-app-release-build",
    {
      releaseId: `release-${plane}-${sdk.sdkTreeSha256.slice(0, 12)}`,
      unitId,
      appId: artifacts.appMeta.appId,
      appVersion: artifacts.appMeta.appVersion,
      runtimeProfile: artifacts.appMeta.runtimeProfile,
      executionPlane: plane,
      sourceCommit,
      sdkTreeSha256: sdk.sdkTreeSha256,
      sdkSha256: sdk.sdkSha256,
      pinnedFileCount: Object.keys(appBuild.release.files).length,
      pinnedSourceCount: Object.keys(appBuild.release.sources).length,
      shellScriptCount: hygiene.shellScripts.length,
      mjsFileCount: hygiene.mjsFiles.length,
      hygieneClean: hygiene.ok,
      egressPermitted: false,
      verifiedAt: nowIso,
    },
    targetMode,
  );
  if (releaseRes.validation.validationResult !== "VALID") {
    throw new Error(
      `record-app-release-build failed: ${releaseRes.validation.failureMessages.join("; ")}`,
    );
  }

  return {
    ok: true,
    mode: targetMode,
    executionPlane: plane,
    ontologyRid: ONTOLOGY_RID,
    sdkTreeSha256: sdk.sdkTreeSha256,
    sdkSha256: sdk.sdkSha256,
    ontologyJsonSha256: sdk.ontologyJsonSha256,
    results: {
      unit: unitRes,
      advisoryCase: caseRes,
      physicsGate: physicsRes,
      consoleSnapshot: consoleRes,
      releaseBuild: releaseRes,
    },
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const command = process.argv[2] ?? "validate";
  const storagePath = readFlagValue(process.argv.slice(3), "--storage");

  if (command === "verify-sdk") {
    const manifest = await verifySdkManifestIntegrity();
    console.log(JSON.stringify(manifest, null, 2));
  } else if (command === "inspect") {
    const artifacts = inspectRepositoryArtifacts(repoRoot);
    console.log(JSON.stringify(artifacts, null, 2));
    if (!artifacts.ok) process.exit(1);
  } else if (command === "validate") {
    const out = await runFullGovernanceCycle("VALIDATE_ONLY", storagePath);
    console.log(JSON.stringify(out, null, 2));
  } else if (command === "execute") {
    const out = await runFullGovernanceCycle("VALIDATE_AND_EXECUTE", storagePath);
    console.log(JSON.stringify(out, null, 2));
  } else {
    console.error("usage: node osdk/cli.mts <validate|execute|verify-sdk|inspect> [--storage <path>]");
    process.exit(1);
  }
}

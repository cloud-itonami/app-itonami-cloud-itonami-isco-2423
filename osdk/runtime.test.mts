import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { build } from "../app/scripts/build.mts";
import { runHygieneCheck } from "../scripts/check-hygiene.mts";
import { verifySdkManifestIntegrity } from "./cli.mts";
import { ONTOLOGY_API_NAME, ONTOLOGY_RID } from "./constants.mts";
import {
  $Actions,
  $Interfaces,
  $Objects,
  assertSafeEndpoint,
  createIsco2423OsdkRuntime,
  evaluateGovernorInvariants,
  executeWithGovernance,
  inspectRepositoryArtifacts,
  runGovernedAction,
} from "./runtime.mts";

const repoRoot = resolve(import.meta.dirname, "..");
const NOW_ISO = "2026-12-12T06:00:00.000Z";
const SAMPLE_COMMIT = "0123456789abcdef0123456789abcdef01234567";

test("SDK manifest integrity and ontology exports match schema specification", async () => {
  const manifest = await verifySdkManifestIntegrity();
  assert.equal(manifest.ontologyRid, ONTOLOGY_RID);
  assert.equal(manifest.ontologyApiName, ONTOLOGY_API_NAME);
  assert.match(manifest.sdkTreeSha256, /^[0-9a-f]{64}$/);
  assert.match(manifest.sdkSha256, /^[0-9a-f]{64}$/);
  assert.match(manifest.ontologyJsonSha256, /^[0-9a-f]{64}$/);
  assert.ok(manifest.fileCount >= 18);

  assert.deepEqual(Object.keys($Interfaces).sort(), ["Isco2423GovernedArtifact"]);
  assert.deepEqual(Object.keys($Objects).sort(), [
    "AppReleaseBuild",
    "CareerAdvisoryCase",
    "ConsoleRenderSnapshot",
    "OccupationUnit",
    "PhysicsSpecGate",
  ]);
  assert.deepEqual(Object.keys($Actions).sort(), [
    "recordAppReleaseBuild",
    "recordCareerAdvisoryCase",
    "recordConsoleRenderSnapshot",
    "registerOccupationUnit",
    "registerPhysicsSpecGate",
  ]);
});

test("live repository hygiene and ISCO-2423 artifact inspection pass", async () => {
  const hygiene = await runHygieneCheck({ repoRoot });
  assert.equal(hygiene.ok, true, `hygiene errors: ${hygiene.errors.join("; ")}`);
  assert.equal(hygiene.shellScripts.length, 0);
  assert.equal(hygiene.mjsFiles.length, 0);
  assert.equal(hygiene.forbiddenLockfiles.length, 0);
  assert.equal(hygiene.missingRequiredFiles.length, 0);
  assert.equal(hygiene.packageManager, "pnpm@10.17.1");

  const artifacts = inspectRepositoryArtifacts(repoRoot);
  assert.equal(artifacts.ok, true, `artifact errors: ${artifacts.errors.join("; ")}`);
  assert.equal(artifacts.identity.code, "2423");
  assert.equal(artifacts.identity.id, "network.itonami.isco2423");
  assert.equal(artifacts.physics.cases.length, 2);
  assert.equal(artifacts.consoleSample.noRawHtmlVerified, true);
  assert.ok(artifacts.consoleSample.sectionCount >= 1);
  assert.ok(artifacts.consoleSample.tableCount >= 1);
});

test("assertSafeEndpoint fails closed on reserved port 8788, gftd hosts, and remote egress", () => {
  assert.throws(() => assertSafeEndpoint("http://127.0.0.1:8788"), /RESERVED_PORT_8788/);
  assert.throws(() => assertSafeEndpoint("https://api.gftd.ai"), /GREEN_CROSS_FORBIDDEN_HOST/);
  assert.throws(() => assertSafeEndpoint("https://example.com"), /GREEN_CROSS_EGRESS_DENIED/);
  assert.doesNotThrow(() => assertSafeEndpoint("http://127.0.0.1:18936"));
});

test("CareersGovernor hard invariants fail closed on missing consent, skills gap, and actuation", () => {
  const missingConsent = evaluateGovernorInvariants({
    opKind: "propose-placement",
    effectKind: "propose",
    clientRegistered: true,
    candidateRegistered: true,
    vacancyRegistered: true,
    candidateConsentRecorded: false,
    skillsSubsetSatisfied: true,
    confidenceBps: 9500,
  });
  assert.equal(missingConsent.verdict, "held-hard-violation");
  assert.equal(missingConsent.requiresHumanSignoff, false);
  assert.ok(missingConsent.hardViolations.some((v) => v.includes("HARD_NO_CONSENT")));

  const skillsGap = evaluateGovernorInvariants({
    opKind: "propose-placement",
    effectKind: "propose",
    clientRegistered: true,
    candidateRegistered: true,
    vacancyRegistered: true,
    candidateConsentRecorded: true,
    skillsSubsetSatisfied: false,
    confidenceBps: 9000,
  });
  assert.equal(skillsGap.verdict, "held-hard-violation");
  assert.ok(skillsGap.hardViolations.some((v) => v.includes("HARD_SKILLS_GAP")));

  const externalReferral = evaluateGovernorInvariants({
    opKind: "send-referral",
    effectKind: "propose",
    clientRegistered: true,
    candidateRegistered: true,
    vacancyRegistered: true,
    candidateConsentRecorded: true,
    skillsSubsetSatisfied: true,
    confidenceBps: 9000,
  });
  assert.equal(externalReferral.verdict, "escalated-human-signoff");
  assert.equal(externalReferral.requiresHumanSignoff, true);
});

test("direct VALIDATE_AND_EXECUTE without prior VALIDATE_ONLY ticket fails closed", async () => {
  const artifacts = inspectRepositoryArtifacts(repoRoot);
  const runtime = createIsco2423OsdkRuntime();

  const direct = await runGovernedAction(
    runtime,
    "register-occupation-unit",
    {
      unitId: "unit-direct-fail",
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
      dryRunVerified: true,
      status: "verified",
      verifiedAt: NOW_ISO,
    },
    "VALIDATE_AND_EXECUTE",
  );
  assert.equal(direct.validationResult, "INVALID");
  assert.equal(direct.executed, false);
  assert.ok(
    direct.failureMessages.some((m) => m.includes("MISSING_VALIDATE_ONLY_TICKET")),
    `expected MISSING_VALIDATE_ONLY_TICKET, got: ${direct.failureMessages.join("; ")}`,
  );
});

test("Credential Card ADR-0093 secret scanner and Green-Cross egress guard fail closed", async () => {
  const artifacts = inspectRepositoryArtifacts(repoRoot);
  const runtime = createIsco2423OsdkRuntime();

  const syntheticToken = ["ghp", "1234567890abcdefghijklmnopqrstuv"].join("_");
  const leaked = await runGovernedAction(
    runtime,
    "register-occupation-unit",
    {
      unitId: "unit-secret",
      sourceName: artifacts.identity.source,
      iscoCode: artifacts.identity.code,
      occupationTitle: syntheticToken,
      classificationLabel: artifacts.identity.classification,
      domain: artifacts.blueprint.domain,
      governorName: artifacts.blueprint.governorName,
      license: artifacts.blueprint.license,
      roboticsEnabled: artifacts.blueprint.roboticsEnabled,
      blueprintSha256: artifacts.blueprint.sha256,
      egressPermitted: false,
      dryRunVerified: false,
      status: "validated",
      verifiedAt: NOW_ISO,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(leaked.validationResult, "INVALID");
  assert.ok(leaked.failureMessages.some((m) => m.includes("CREDENTIAL_CARD_VIOLATION")));

  const egress = await runGovernedAction(
    runtime,
    "register-occupation-unit",
    {
      unitId: "unit-egress",
      sourceName: artifacts.identity.source,
      iscoCode: artifacts.identity.code,
      occupationTitle: artifacts.identity.title,
      classificationLabel: artifacts.identity.classification,
      domain: artifacts.blueprint.domain,
      governorName: artifacts.blueprint.governorName,
      license: artifacts.blueprint.license,
      roboticsEnabled: artifacts.blueprint.roboticsEnabled,
      blueprintSha256: artifacts.blueprint.sha256,
      egressPermitted: true,
      dryRunVerified: false,
      status: "validated",
      verifiedAt: NOW_ISO,
    },
    "VALIDATE_ONLY",
  );
  assert.equal(egress.validationResult, "INVALID");
  assert.ok(egress.failureMessages.some((m) => m.includes("GREEN_CROSS_EGRESS_VIOLATION")));
});

test("all 5 OSDK actions pass VALIDATE_ONLY -> VALIDATE_AND_EXECUTE, reject consent override, and persist", async () => {
  const tmpDir = mkdtempSync(join(tmpdir(), "isco2423-osdk-test-"));
  const storagePath = join(tmpDir, "store.json");
  try {
    const manifest = await verifySdkManifestIntegrity();
    const artifacts = inspectRepositoryArtifacts(repoRoot);
    const appBuild = await build(join(repoRoot, "app"));
    const runtime = createIsco2423OsdkRuntime({ storagePath });

    const unit = await executeWithGovernance(
      runtime,
      "register-occupation-unit",
      {
        unitId: "unit-isco2423",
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
        verifiedAt: NOW_ISO,
      },
      "VALIDATE_AND_EXECUTE",
    );
    assert.equal(unit.validation.validationResult, "VALID");
    assert.equal(unit.execution?.validationResult, "VALID");
    assert.equal(unit.execution?.executed, true);

    const illegalApproval = await executeWithGovernance(
      runtime,
      "record-career-advisory-case",
      {
        caseId: "case-illegal-consent-override",
        unitId: "unit-isco2423",
        summary: "Attempt to approve without candidate consent",
        opKind: "propose-placement",
        effectKind: "propose",
        clientRegistered: true,
        candidateRegistered: true,
        vacancyRegistered: true,
        candidateConsentRecorded: false,
        skillsSubsetSatisfied: true,
        confidenceBps: 9900,
        governorVerdict: "approved",
        hardViolationCount: 0,
        requiresHumanSignoff: false,
        egressPermitted: false,
        evaluatedAt: NOW_ISO,
      },
      "VALIDATE_AND_EXECUTE",
    );
    assert.equal(illegalApproval.validation.validationResult, "INVALID");
    assert.equal(illegalApproval.execution, undefined);
    assert.ok(
      illegalApproval.validation.failureMessages.some((m) =>
        m.includes("CAREERS_GOVERNOR_VERDICT_MISMATCH"),
      ),
    );

    const validCase = await executeWithGovernance(
      runtime,
      "record-career-advisory-case",
      {
        caseId: "case-consented-1",
        unitId: "unit-isco2423",
        summary: "Consented placement with matching registered skills",
        opKind: "propose-placement",
        effectKind: "propose",
        clientRegistered: true,
        candidateRegistered: true,
        vacancyRegistered: true,
        candidateConsentRecorded: true,
        skillsSubsetSatisfied: true,
        confidenceBps: 8800,
        governorVerdict: "approved",
        hardViolationCount: 0,
        requiresHumanSignoff: false,
        egressPermitted: false,
        evaluatedAt: NOW_ISO,
      },
      "VALIDATE_AND_EXECUTE",
    );
    assert.equal(validCase.execution?.executed, true);

    const firstPhysics = artifacts.physics.cases[0];
    const physics = await executeWithGovernance(
      runtime,
      "register-physics-spec-gate",
      {
        gateId: `gate-${firstPhysics.caseKey}`,
        unitId: "unit-isco2423",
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
        verifiedAt: NOW_ISO,
      },
      "VALIDATE_AND_EXECUTE",
    );
    assert.equal(physics.execution?.executed, true);

    const consoleSnap = await executeWithGovernance(
      runtime,
      "record-console-render-snapshot",
      {
        snapshotId: "snap-console-1",
        unitId: "unit-isco2423",
        consoleTitle: artifacts.consoleSample.title,
        sectionCount: artifacts.consoleSample.sectionCount,
        tableCount: artifacts.consoleSample.tableCount,
        sampleSha256: artifacts.consoleSample.sha256,
        noRawHtmlVerified: artifacts.consoleSample.noRawHtmlVerified,
        egressPermitted: false,
        verifiedAt: NOW_ISO,
      },
      "VALIDATE_AND_EXECUTE",
    );
    assert.equal(consoleSnap.execution?.executed, true);

    const release = await executeWithGovernance(
      runtime,
      "record-app-release-build",
      {
        releaseId: "rel-local-1",
        unitId: "unit-isco2423",
        appId: artifacts.appMeta.appId,
        appVersion: artifacts.appMeta.appVersion,
        runtimeProfile: artifacts.appMeta.runtimeProfile,
        executionPlane: process.platform === "linux" ? "awai-vm-linux" : "local-node24",
        sourceCommit: appBuild.release.source_commit ?? SAMPLE_COMMIT,
        sdkTreeSha256: manifest.sdkTreeSha256,
        sdkSha256: manifest.sdkSha256,
        pinnedFileCount: Object.keys(appBuild.release.files).length,
        pinnedSourceCount: Object.keys(appBuild.release.sources).length,
        shellScriptCount: 0,
        mjsFileCount: 0,
        hygieneClean: true,
        egressPermitted: false,
        verifiedAt: NOW_ISO,
      },
      "VALIDATE_AND_EXECUTE",
    );
    assert.equal(release.execution?.executed, true);

    // Reload from persisted JSON and query via @osdk/client
    const reloaded = createIsco2423OsdkRuntime({ storagePath });
    const unitsPage = await reloaded.client($Objects.OccupationUnit).fetchPage();
    assert.equal(unitsPage.data.length, 1);
    assert.equal(unitsPage.data[0].unitId, "unit-isco2423");

    const releasesPage = await reloaded.client($Objects.AppReleaseBuild).fetchPage();
    assert.equal(releasesPage.data.length, 1);
    assert.equal(releasesPage.data[0].shellScriptCount, 0);
    assert.equal(releasesPage.data[0].mjsFileCount, 0);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
});

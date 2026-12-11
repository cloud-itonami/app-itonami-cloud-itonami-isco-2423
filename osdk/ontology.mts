import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";
import {
  ADVISORY_OPS,
  CLIENT_RUNTIME_PROFILES,
  EXECUTION_MODES,
  EXECUTION_PLANES,
  GOVERNOR_VERDICTS,
  OPERATION_STATUSES,
  PHYSICS_KINDS,
} from "./constants.mts";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const requiredStr = () => ({ customParameterType: "string" as const, required: true });
const requiredInt = () => ({ customParameterType: "integer" as const, required: true });
const requiredBool = () => ({ customParameterType: "boolean" as const, required: true });
const requiredTs = () => ({ customParameterType: "timestamp" as const, required: true });
const requiredChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description:
    "Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});

export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).",
});

export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).",
});

export const sptStatus = defineSharedPropertyType({
  apiName: "status",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance status.",
});

export const isco2423GovernedArtifact = defineInterface({
  apiName: "Isco2423GovernedArtifact",
  displayName: "ISCO-2423 Governed Artifact",
  description:
    "Common interface for ISCO-08 2423 Community Careers Practice entities governed under Green-Cross (ADR-2608130100), Credential Cards (ADR-0093), CareersGovernor hard invariants, and deterministic SDK parity.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    status: sptStatus,
  },
});

const interfaceMapping = [
  {
    implements: isco2423GovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "status", mapsTo: "status" },
    ],
  },
];

export const occupationUnit = defineObject({
  apiName: "OccupationUnit",
  displayName: "Occupation Unit",
  pluralDisplayName: "Occupation Units",
  description:
    "Verified ISCO-08 2423 occupation blueprint identity derived from blueprint.edn and checked against repository source naming.",
  primaryKeyPropertyApiName: "unitId",
  titlePropertyApiName: "occupationTitle",
  implementsInterfaces: interfaceMapping,
  properties: {
    unitId: str(),
    sourceName: str(),
    iscoCode: str(),
    occupationTitle: str(),
    classificationLabel: str(),
    domain: str(),
    governorName: str(),
    license: str(),
    roboticsEnabled: bool(),
    blueprintSha256: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const careerAdvisoryCase = defineObject({
  apiName: "CareerAdvisoryCase",
  displayName: "Career Advisory Case",
  pluralDisplayName: "Career Advisory Cases",
  description:
    "Governed CareersAdvisor -> CareersGovernor case enforcing HARD invariants (registered client, :propose-only effect, registered candidate/vacancy, recorded candidate consent, and deterministic skills-subset inclusion).",
  primaryKeyPropertyApiName: "caseId",
  titlePropertyApiName: "summary",
  implementsInterfaces: interfaceMapping,
  properties: {
    caseId: str(),
    unitId: str(),
    summary: str(),
    opKind: str(),
    effectKind: str(),
    clientRegistered: bool(),
    candidateRegistered: bool(),
    vacancyRegistered: bool(),
    candidateConsentRecorded: bool(),
    skillsSubsetSatisfied: bool(),
    confidenceBps: int(),
    governorVerdict: str(),
    hardViolationCount: int(),
    requiresHumanSignoff: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    evaluatedAt: ts(),
  },
});

export const physicsSpecGate = defineObject({
  apiName: "PhysicsSpecGate",
  displayName: "Physics Spec Gate",
  pluralDisplayName: "Physics Spec Gates",
  description:
    "Physical-AI specification case declared in physics.edn (manipulator torque or AMR onboarding-kit delivery cycle-time boundary).",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "caseKey",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    unitId: str(),
    schemaVersion: str(),
    caseKey: str(),
    kind: str(),
    sweepParam: str(),
    sweepCount: int(),
    quantity: str(),
    limitMaxBasis: str(),
    boundaryValid: bool(),
    physicsSha256: str(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const consoleRenderSnapshot = defineObject({
  apiName: "ConsoleRenderSnapshot",
  displayName: "Console Render Snapshot",
  pluralDisplayName: "Console Render Snapshots",
  description:
    "Plain-text structured snapshot extracted from docs/samples/operator-console.html with zero raw HTML passthrough.",
  primaryKeyPropertyApiName: "snapshotId",
  titlePropertyApiName: "consoleTitle",
  implementsInterfaces: interfaceMapping,
  properties: {
    snapshotId: str(),
    unitId: str(),
    consoleTitle: str(),
    sectionCount: int(),
    tableCount: int(),
    sampleSha256: str(),
    noRawHtmlVerified: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const appReleaseBuild = defineObject({
  apiName: "AppReleaseBuild",
  displayName: "App Release Build",
  pluralDisplayName: "App Release Builds",
  description:
    "Headless verification and static release receipt across local-node24 (21mbp) and awai-vm-linux recording deterministic SDK SHA-256, zero-.sh/.mjs hygiene, and app/dist/release.json pin counts.",
  primaryKeyPropertyApiName: "releaseId",
  titlePropertyApiName: "appId",
  implementsInterfaces: interfaceMapping,
  properties: {
    releaseId: str(),
    unitId: str(),
    appId: str(),
    appVersion: str(),
    runtimeProfile: str(),
    executionPlane: str(),
    sourceCommit: str(),
    sdkTreeSha256: str(),
    sdkSha256: str(),
    pinnedFileCount: int(),
    pinnedSourceCount: int(),
    shellScriptCount: int(),
    mjsFileCount: int(),
    hygieneClean: bool(),
    egressPermitted: bool(),
    dryRunVerified: bool(),
    executionMode: str(),
    validationDigest: str(),
    status: str(),
    verifiedAt: ts(),
  },
});

export const unitAdvisoryCasesLink = defineLink({
  apiName: "unit-advisory-cases",
  one: {
    object: occupationUnit,
    metadata: {
      apiName: "advisoryCases",
      displayName: "Career Advisory Case",
      pluralDisplayName: "Career Advisory Cases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: careerAdvisoryCase,
    metadata: {
      apiName: "occupationUnit",
      displayName: "Occupation Unit",
      pluralDisplayName: "Occupation Units",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "unitId",
});

export const unitPhysicsGatesLink = defineLink({
  apiName: "unit-physics-gates",
  one: {
    object: occupationUnit,
    metadata: {
      apiName: "physicsSpecGates",
      displayName: "Physics Spec Gate",
      pluralDisplayName: "Physics Spec Gates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: physicsSpecGate,
    metadata: {
      apiName: "occupationUnit",
      displayName: "Occupation Unit",
      pluralDisplayName: "Occupation Units",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "unitId",
});

export const unitConsoleSnapshotsLink = defineLink({
  apiName: "unit-console-snapshots",
  one: {
    object: occupationUnit,
    metadata: {
      apiName: "consoleSnapshots",
      displayName: "Console Render Snapshot",
      pluralDisplayName: "Console Render Snapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: consoleRenderSnapshot,
    metadata: {
      apiName: "occupationUnit",
      displayName: "Occupation Unit",
      pluralDisplayName: "Occupation Units",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "unitId",
});

export const unitReleaseBuildsLink = defineLink({
  apiName: "unit-release-builds",
  one: {
    object: occupationUnit,
    metadata: {
      apiName: "releaseBuilds",
      displayName: "App Release Build",
      pluralDisplayName: "App Release Builds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: appReleaseBuild,
    metadata: {
      apiName: "occupationUnit",
      displayName: "Occupation Unit",
      pluralDisplayName: "Occupation Units",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "unitId",
});

export const registerOccupationUnit = defineCreateObjectAction({
  objectType: occupationUnit,
  apiName: "register-occupation-unit",
  displayName: "Register Occupation Unit",
  description:
    "Verify and register the ISCO-08 2423 OccupationUnit identity derived from blueprint.edn under ADR-2608130100 & ADR-0093.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    unitId: requiredStr(),
    sourceName: requiredStr(),
    iscoCode: requiredStr(),
    occupationTitle: requiredStr(),
    classificationLabel: requiredStr(),
    domain: requiredStr(),
    governorName: requiredStr(),
    license: requiredStr(),
    roboticsEnabled: requiredBool(),
    blueprintSha256: requiredStr(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const recordCareerAdvisoryCase = defineCreateObjectAction({
  objectType: careerAdvisoryCase,
  apiName: "record-career-advisory-case",
  displayName: "Record Career Advisory Case",
  description:
    "Evaluate and record a CareersAdvisor -> CareersGovernor case with fail-closed enforcement of consent, registered provenance, :propose-only effect, and deterministic skills inclusion.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    caseId: requiredStr(),
    unitId: requiredStr(),
    summary: requiredStr(),
    opKind: requiredChoice(ADVISORY_OPS),
    effectKind: requiredStr(),
    clientRegistered: requiredBool(),
    candidateRegistered: requiredBool(),
    vacancyRegistered: requiredBool(),
    candidateConsentRecorded: requiredBool(),
    skillsSubsetSatisfied: requiredBool(),
    confidenceBps: requiredInt(),
    governorVerdict: requiredChoice(GOVERNOR_VERDICTS),
    hardViolationCount: requiredInt(),
    requiresHumanSignoff: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    evaluatedAt: requiredTs(),
  },
});

export const registerPhysicsSpecGate = defineCreateObjectAction({
  objectType: physicsSpecGate,
  apiName: "register-physics-spec-gate",
  displayName: "Register Physics Spec Gate",
  description:
    "Verify and register a physical-AI specification case declared in physics.edn linked to its OccupationUnit.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    gateId: requiredStr(),
    unitId: requiredStr(),
    schemaVersion: requiredStr(),
    caseKey: requiredStr(),
    kind: requiredChoice(PHYSICS_KINDS),
    sweepParam: requiredStr(),
    sweepCount: requiredInt(),
    quantity: requiredStr(),
    limitMaxBasis: requiredStr(),
    boundaryValid: requiredBool(),
    physicsSha256: requiredStr(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const recordConsoleRenderSnapshot = defineCreateObjectAction({
  objectType: consoleRenderSnapshot,
  apiName: "record-console-render-snapshot",
  displayName: "Record Console Render Snapshot",
  description:
    "Verify and register an operator-console sample extraction snapshot with plain-text DOM safety.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    snapshotId: requiredStr(),
    unitId: requiredStr(),
    consoleTitle: requiredStr(),
    sectionCount: requiredInt(),
    tableCount: requiredInt(),
    sampleSha256: requiredStr(),
    noRawHtmlVerified: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

export const recordAppReleaseBuild = defineCreateObjectAction({
  objectType: appReleaseBuild,
  apiName: "record-app-release-build",
  displayName: "Record App Release Build",
  description:
    "Record a headless local-node24 or awai-vm-linux verification and static app build receipt with deterministic SDK SHA-256 and zero-.sh/.mjs hygiene.",
  primaryKeyOption: "userInput",
  parameterConfiguration: {
    releaseId: requiredStr(),
    unitId: requiredStr(),
    appId: requiredStr(),
    appVersion: requiredStr(),
    runtimeProfile: requiredChoice(CLIENT_RUNTIME_PROFILES),
    executionPlane: requiredChoice(EXECUTION_PLANES),
    sourceCommit: requiredStr(),
    sdkTreeSha256: requiredStr(),
    sdkSha256: requiredStr(),
    pinnedFileCount: requiredInt(),
    pinnedSourceCount: requiredInt(),
    shellScriptCount: requiredInt(),
    mjsFileCount: requiredInt(),
    hygieneClean: requiredBool(),
    egressPermitted: requiredBool(),
    dryRunVerified: requiredBool(),
    executionMode: requiredChoice(EXECUTION_MODES),
    validationDigest: requiredStr(),
    status: requiredChoice(OPERATION_STATUSES),
    verifiedAt: requiredTs(),
  },
});

import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCareerAdvisoryCase = defineObject({
  apiName: "CareerAdvisoryCase",
  displayName: "Career Advisory Case",
  pluralDisplayName: "Career Advisory Cases",
  description: "A single career-guidance engagement for a candidate, tracked through the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    candidateRef: str(),
    iscoCode: str(),
    consentRecorded: bool(),
    pipelineStage: str(),
    openedAt: ts(),
    lastUpdated: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOccupationUnit = defineObject({
  apiName: "OccupationUnit",
  displayName: "Occupation Unit",
  pluralDisplayName: "Occupation Units",
  description: "A registered ISCO-08 occupation unit with metadata, wave classification, and labour-exchange lane assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    occupationTitle: str(),
    occupationTitleJa: str(),
    waveClassification: str(),
    labourExchangeLane: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsSpecGate = defineObject({
  apiName: "PhysicsSpecGate",
  displayName: "Physics Spec Gate",
  pluralDisplayName: "Physics Spec Gates",
  description: "A governance gate that validates physics-spec compliance before an advisory case may proceed to execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specVersion: str(),
    gateVerdict: str(),
    checkedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppReleaseBuild = defineObject({
  apiName: "AppReleaseBuild",
  displayName: "App Release Build",
  pluralDisplayName: "App Release Builds",
  description: "A recorded release build artifact for the Tauri v3 application, with provenance and CI traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildVersion: str(),
    targetPlatform: str(),
    ciRunId: str(),
    artifactDigest: str(),
    builtAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsoleRenderSnapshot = defineObject({
  apiName: "ConsoleRenderSnapshot",
  displayName: "Console Render Snapshot",
  pluralDisplayName: "Console Render Snapshots",
  description: "A captured snapshot of the operator console UI state for audit and regression tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotDigest: str(),
    renderEngine: str(),
    viewportWidth: int(),
    viewportHeight: int(),
    capturedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCandidateProfile = defineObject({
  apiName: "CandidateProfile",
  displayName: "Candidate Profile",
  pluralDisplayName: "Candidate Profiles",
  description: "A registered candidate profile with consent status, skills inventory, and placement readiness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayAlias: str(),
    consentGranted: bool(),
    consentTimestamp: ts(),
    skillsScore: dbl(),
    placementReady: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdvisoryCaseOccupationUnit = defineLink({
  apiName: "advisoryCaseOccupationUnit",
  one: {
    object: objCareerAdvisoryCase,
    metadata: {
      apiName: "occupationUnit",
      displayName: "occupationUnit",
      pluralDisplayName: "occupationUnit",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOccupationUnit,
    metadata: {
      apiName: "advisoryCases",
      displayName: "advisoryCases",
      pluralDisplayName: "advisoryCases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisoryCaseCandidateProfile = defineLink({
  apiName: "advisoryCaseCandidateProfile",
  one: {
    object: objCareerAdvisoryCase,
    metadata: {
      apiName: "candidateProfile",
      displayName: "candidateProfile",
      pluralDisplayName: "candidateProfile",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCandidateProfile,
    metadata: {
      apiName: "advisoryCases",
      displayName: "advisoryCases",
      pluralDisplayName: "advisoryCases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhysicsSpecGateAdvisoryCase = defineLink({
  apiName: "physicsSpecGateAdvisoryCase",
  one: {
    object: objPhysicsSpecGate,
    metadata: {
      apiName: "advisoryCase",
      displayName: "advisoryCase",
      pluralDisplayName: "advisoryCase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareerAdvisoryCase,
    metadata: {
      apiName: "physicsSpecGates",
      displayName: "physicsSpecGates",
      pluralDisplayName: "physicsSpecGates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppReleaseBuildConsoleSnapshot = defineLink({
  apiName: "appReleaseBuildConsoleSnapshot",
  one: {
    object: objAppReleaseBuild,
    metadata: {
      apiName: "consoleSnapshots",
      displayName: "consoleSnapshots",
      pluralDisplayName: "consoleSnapshots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsoleRenderSnapshot,
    metadata: {
      apiName: "appReleaseBuild",
      displayName: "appReleaseBuild",
      pluralDisplayName: "appReleaseBuild",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCandidateProfileOccupationUnit = defineLink({
  apiName: "candidateProfileOccupationUnit",
  one: {
    object: objCandidateProfile,
    metadata: {
      apiName: "occupationUnits",
      displayName: "occupationUnits",
      pluralDisplayName: "occupationUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOccupationUnit,
    metadata: {
      apiName: "candidateProfiles",
      displayName: "candidateProfiles",
      pluralDisplayName: "candidateProfiles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "isco2423CareersPracticeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "isco2423CareersPracticeGovernedRecords",
      displayName: "isco2423CareersPracticeGovernedRecords",
      pluralDisplayName: "isco2423CareersPracticeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareerAdvisoryCase,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "isco2423CareersPracticeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "isco2423CareersPracticeDomainItems",
      displayName: "isco2423CareersPracticeDomainItems",
      pluralDisplayName: "isco2423CareersPracticeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareerAdvisoryCase,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordCareerAdvisoryCase = defineCreateObjectAction({
  objectType: objCareerAdvisoryCase,
  apiName: "record-career-advisory-case",
  displayName: "Record Career Advisory Case",
  description: "Opens a new career advisory case, enforcing the consent hard invariant before any referral can proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    candidateRef: reqStr(),
    iscoCode: reqStr(),
    consentRecorded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOccupationUnit = defineCreateObjectAction({
  objectType: objOccupationUnit,
  apiName: "register-occupation-unit",
  displayName: "Register Occupation Unit",
  description: "Registers a new ISCO-08 occupation unit with wave classification and labour-exchange lane assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    occupationTitle: reqStr(),
    occupationTitleJa: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPhysicsSpecGate = defineCreateObjectAction({
  objectType: objPhysicsSpecGate,
  apiName: "record-physics-spec-gate",
  displayName: "Record Physics Spec Gate",
  description: "Records a physics-specification governance gate check, binding validation digest to execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specVersion: reqStr(),
    gateVerdict: reqStr(),
    checkedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAppReleaseBuild = defineCreateObjectAction({
  objectType: objAppReleaseBuild,
  apiName: "record-app-release-build",
  displayName: "Record App Release Build",
  description: "Records a Tauri application release build with CI provenance and artifact digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    buildVersion: reqStr(),
    targetPlatform: reqStr(),
    ciRunId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordConsoleRenderSnapshot = defineCreateObjectAction({
  objectType: objConsoleRenderSnapshot,
  apiName: "record-console-render-snapshot",
  displayName: "Record Console Render Snapshot",
  description: "Captures an operator console render snapshot for audit trail and visual regression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotDigest: reqStr(),
    renderEngine: reqStr(),
    viewportWidth: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCandidateProfile = defineCreateObjectAction({
  objectType: objCandidateProfile,
  apiName: "register-candidate-profile",
  displayName: "Register Candidate Profile",
  description: "Registers a new candidate profile with consent status and initial skills assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayAlias: reqStr(),
    consentGranted: reqBool(),
    consentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

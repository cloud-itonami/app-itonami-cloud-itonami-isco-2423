export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2423" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-242-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco2423careerspractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2423" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Careers Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2423 (Personnel and Careers Professionals) covering candidate intake, consent-gated advisory, physics-spec governance, occupation registry, and release provenance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "isco2423CareersPracticeToRepositoryAnchor",
    "fromObject": "CareerAdvisoryCase",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "isco2423CareersPracticeToCanonicalParent",
    "fromObject": "CareerAdvisoryCase",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 7 as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-2423-careers-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CareerAdvisoryCase": "entityId",
  "OccupationUnit": "entityId",
  "PhysicsSpecGate": "entityId",
  "AppReleaseBuild": "entityId",
  "ConsoleRenderSnapshot": "entityId",
  "CandidateProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "record-career-advisory-case": {
    "objectType": "CareerAdvisoryCase",
    "primaryKey": "entityId"
  },
  "register-occupation-unit": {
    "objectType": "OccupationUnit",
    "primaryKey": "entityId"
  },
  "record-physics-spec-gate": {
    "objectType": "PhysicsSpecGate",
    "primaryKey": "entityId"
  },
  "record-app-release-build": {
    "objectType": "AppReleaseBuild",
    "primaryKey": "entityId"
  },
  "record-console-render-snapshot": {
    "objectType": "ConsoleRenderSnapshot",
    "primaryKey": "entityId"
  },
  "register-candidate-profile": {
    "objectType": "CandidateProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

export const ONTOLOGY_RID =
  "ri.ontology.itonami.ontology.app-itonami-cloud-itonami-isco-2423" as const;
export const ONTOLOGY_API_NAME = "app-itonami-cloud-itonami-isco-2423" as const;
export const ONTOLOGY_DISPLAY_NAME =
  "ISCO-08 2423 Community Careers Practice Governance Ontology" as const;

export const REPO_SLUG = "cloud-itonami/app-itonami-cloud-itonami-isco-2423" as const;
export const ISCO_CODE = "2423" as const;
export const PHYSICS_SCHEMA_V1 = "itonami.physical-ai.spec.v1" as const;
export const RELEASE_SCHEMA_V1 = "awai.app.artifact.v1" as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const OPERATION_STATUSES = ["validated", "planned", "verified", "rejected"] as const;
export type OperationStatus = (typeof OPERATION_STATUSES)[number];

export const EXECUTION_PLANES = ["awai-vm-linux", "local-node24"] as const;
export type ExecutionPlane = (typeof EXECUTION_PLANES)[number];

export const ADVISORY_OPS = [
  "propose-placement",
  "send-referral",
  "record-skills-update",
] as const;
export type AdvisoryOp = (typeof ADVISORY_OPS)[number];

export const GOVERNOR_VERDICTS = [
  "approved",
  "held-hard-violation",
  "escalated-human-signoff",
] as const;
export type GovernorVerdict = (typeof GOVERNOR_VERDICTS)[number];

export const PHYSICS_KINDS = ["manipulator", "transport"] as const;
export type PhysicsKind = (typeof PHYSICS_KINDS)[number];

export const CLIENT_RUNTIME_PROFILES = ["trusted-page-v1", "restricted-wasm-v1"] as const;
export type ClientRuntimeProfile = (typeof CLIENT_RUNTIME_PROFILES)[number];

export const CONFIDENCE_FLOOR_BPS = 6000 as const;

export const GREEN_CROSS_POLICY = {
  adr: "ADR-2608130100",
  credentialCardAdr: "ADR-0093",
  egressPermitted: false,
  keychainProhibited: true,
  reservedPort: 8788,
  zeroShellAndMjs: true,
} as const;

<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isco-2423 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-242-v1`
- **Display Name**: Community Careers Practice Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `isco2423CareersPracticeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isco2423CareersPracticeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CareerAdvisoryCase` (PK: `entityId`) — A single career-guidance engagement for a candidate, tracked through the langgraph StateGraph pipeline (intake → advise → govern → decide → commit/hold).
- `OccupationUnit` (PK: `entityId`) — A registered ISCO-08 occupation unit with metadata, wave classification, and labour-exchange lane assignment.
- `PhysicsSpecGate` (PK: `entityId`) — A governance gate that validates physics-spec compliance before an advisory case may proceed to execution.
- `AppReleaseBuild` (PK: `entityId`) — A recorded release build artifact for the Tauri v3 application, with provenance and CI traceability.
- `ConsoleRenderSnapshot` (PK: `entityId`) — A captured snapshot of the operator console UI state for audit and regression tracking.
- `CandidateProfile` (PK: `entityId`) — A registered candidate profile with consent status, skills inventory, and placement readiness.

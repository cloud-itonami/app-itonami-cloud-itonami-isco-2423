import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCareerAdvisoryCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    candidateConsentRecorded: {
      displayName: 'CandidateConsentRecorded';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    candidateRegistered: {
      displayName: 'CandidateRegistered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    caseId: {
      displayName: 'CaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    clientRegistered: {
      displayName: 'ClientRegistered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    confidenceBps: {
      displayName: 'ConfidenceBps';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    effectKind: {
      displayName: 'EffectKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorVerdict: {
      displayName: 'GovernorVerdict';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hardViolationCount: {
      displayName: 'HardViolationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    opKind: {
      displayName: 'OpKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanSignoff: {
      displayName: 'RequiresHumanSignoff';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    skillsSubsetSatisfied: {
      displayName: 'SkillsSubsetSatisfied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    summary: {
      displayName: 'Summary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitId: {
      displayName: 'UnitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vacancyRegistered: {
      displayName: 'VacancyRegistered';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluate and record a CareersAdvisor -> CareersGovernor case with fail-closed enforcement of consent, registered provenance, :propose-only effect, and deterministic skills inclusion.
   */
  export interface Params {
    readonly candidateConsentRecorded: ActionParam.PrimitiveType<'boolean'>;

    readonly candidateRegistered: ActionParam.PrimitiveType<'boolean'>;

    readonly caseId: ActionParam.PrimitiveType<'string'>;

    readonly clientRegistered: ActionParam.PrimitiveType<'boolean'>;

    readonly confidenceBps: ActionParam.PrimitiveType<'integer'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly effectKind: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governorVerdict: ActionParam.PrimitiveType<'string'>;

    readonly hardViolationCount: ActionParam.PrimitiveType<'integer'>;

    readonly opKind: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanSignoff: ActionParam.PrimitiveType<'boolean'>;

    readonly skillsSubsetSatisfied: ActionParam.PrimitiveType<'boolean'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly summary: ActionParam.PrimitiveType<'string'>;

    readonly unitId: ActionParam.PrimitiveType<'string'>;

    readonly vacancyRegistered: ActionParam.PrimitiveType<'boolean'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate and record a CareersAdvisor -> CareersGovernor case with fail-closed enforcement of consent, registered provenance, :propose-only effect, and deterministic skills inclusion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCareerAdvisoryCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCareerAdvisoryCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate and record a CareersAdvisor -> CareersGovernor case with fail-closed enforcement of consent, registered provenance, :propose-only effect, and deterministic skills inclusion.
 * @param {ActionParam.PrimitiveType<"boolean">} candidateConsentRecorded
 * @param {ActionParam.PrimitiveType<"boolean">} candidateRegistered
 * @param {ActionParam.PrimitiveType<"string">} caseId
 * @param {ActionParam.PrimitiveType<"boolean">} clientRegistered
 * @param {ActionParam.PrimitiveType<"integer">} confidenceBps
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"string">} effectKind
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} evaluatedAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governorVerdict
 * @param {ActionParam.PrimitiveType<"integer">} hardViolationCount
 * @param {ActionParam.PrimitiveType<"string">} opKind
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanSignoff
 * @param {ActionParam.PrimitiveType<"boolean">} skillsSubsetSatisfied
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} summary
 * @param {ActionParam.PrimitiveType<"string">} unitId
 * @param {ActionParam.PrimitiveType<"boolean">} vacancyRegistered
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCareerAdvisoryCase extends ActionDefinition<recordCareerAdvisoryCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCareerAdvisoryCase';
    description: 'Evaluate and record a CareersAdvisor -> CareersGovernor case with fail-closed enforcement of consent, registered provenance, :propose-only effect, and deterministic skills inclusion.';
    displayName: 'Record Career Advisory Case';
    modifiedEntities: {
      CareerAdvisoryCase: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCareerAdvisoryCase.ParamsDefinition;
    rid: 'ri.action.record-career-advisory-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-career-advisory-case';

    signatures: recordCareerAdvisoryCase.Signatures;
  };
  apiName: 'recordCareerAdvisoryCase';
  type: 'action';
  unsanitizedApiName: 'record-career-advisory-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCareerAdvisoryCase: recordCareerAdvisoryCase = {
  apiName: 'recordCareerAdvisoryCase',
  type: 'action',
  unsanitizedApiName: 'record-career-advisory-case',
  osdkMetadata: $osdkMetadata,
};

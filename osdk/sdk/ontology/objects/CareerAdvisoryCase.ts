import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OccupationUnit } from './OccupationUnit.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CareerAdvisoryCase {
  export type PropertyKeys =
    | 'candidateConsentRecorded'
    | 'candidateRegistered'
    | 'caseId'
    | 'clientRegistered'
    | 'confidenceBps'
    | 'dryRunVerified'
    | 'effectKind'
    | 'egressPermitted'
    | 'evaluatedAt'
    | 'executionMode'
    | 'governorVerdict'
    | 'hardViolationCount'
    | 'opKind'
    | 'requiresHumanSignoff'
    | 'skillsSubsetSatisfied'
    | 'status'
    | 'summary'
    | 'unitId'
    | 'vacancyRegistered'
    | 'validationDigest';

  export interface Links {
    readonly occupationUnit: $SingleLinkAccessor<OccupationUnit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CandidateConsentRecorded'
     */
    readonly candidateConsentRecorded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CandidateRegistered'
     */
    readonly candidateRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseId'
     */
    readonly caseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ClientRegistered'
     */
    readonly clientRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceBps'
     */
    readonly confidenceBps: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectKind'
     */
    readonly effectKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EvaluatedAt'
     */
    readonly evaluatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorVerdict'
     */
    readonly governorVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HardViolationCount'
     */
    readonly hardViolationCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OpKind'
     */
    readonly opKind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHumanSignoff'
     */
    readonly requiresHumanSignoff: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SkillsSubsetSatisfied'
     */
    readonly skillsSubsetSatisfied: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Summary'
     */
    readonly summary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitId'
     */
    readonly unitId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VacancyRegistered'
     */
    readonly vacancyRegistered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CareerAdvisoryCase, CareerAdvisoryCase.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CareerAdvisoryCase.Props = keyof CareerAdvisoryCase.Props,
  > = $Osdk.Instance<CareerAdvisoryCase, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CareerAdvisoryCase.Props = keyof CareerAdvisoryCase.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CareerAdvisoryCase extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CareerAdvisoryCase';
  primaryKeyApiName: 'caseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CareerAdvisoryCase.ObjectSet;
    props: CareerAdvisoryCase.Props;
    linksType: CareerAdvisoryCase.Links;
    strictProps: CareerAdvisoryCase.StrictProps;
    requiredProps: 'caseId';
    apiName: 'CareerAdvisoryCase';
    description: 'Governed CareersAdvisor -> CareersGovernor case enforcing HARD invariants (registered client, :propose-only effect, registered candidate/vacancy, recorded candidate consent, and deterministic skills-subset inclusion).';
    displayName: 'Career Advisory Case';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      Isco2423GovernedArtifact: {};
    };
    inverseInterfaceMap: {
      Isco2423GovernedArtifact: {};
    };
    links: {
      occupationUnit: $ObjectMetadata.Link<OccupationUnit, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'caseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CandidateConsentRecorded'
       */
      candidateConsentRecorded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CandidateRegistered'
       */
      candidateRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseId'
       */
      caseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClientRegistered'
       */
      clientRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceBps'
       */
      confidenceBps: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectKind'
       */
      effectKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvaluatedAt'
       */
      evaluatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorVerdict'
       */
      governorVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HardViolationCount'
       */
      hardViolationCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OpKind'
       */
      opKind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHumanSignoff'
       */
      requiresHumanSignoff: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SkillsSubsetSatisfied'
       */
      skillsSubsetSatisfied: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Summary'
       */
      summary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitId'
       */
      unitId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VacancyRegistered'
       */
      vacancyRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CareerAdvisoryCase';
    status: 'ACTIVE';
    titleProperty: 'summary';
    type: 'object';
    visibility: undefined;
  };
}

export const CareerAdvisoryCase = {
  type: 'object',
  apiName: 'CareerAdvisoryCase',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'caseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CareerAdvisoryCase',
  },
} satisfies CareerAdvisoryCase & { internalDoNotUseMetadata: { rid: string } } as CareerAdvisoryCase;

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerOccupationUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    labourExchangeLane: {
      displayName: 'LabourExchangeLane';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    occupationTitle: {
      displayName: 'OccupationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occupationTitleJa: {
      displayName: 'OccupationTitleJa';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    waveClassification: {
      displayName: 'WaveClassification';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Registers a new ISCO-08 occupation unit with wave classification and labour-exchange lane assignment.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly labourExchangeLane?: ActionParam.PrimitiveType<'string'> | null;

    readonly occupationTitle: ActionParam.PrimitiveType<'string'>;

    readonly occupationTitleJa: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly waveClassification?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new ISCO-08 occupation unit with wave classification and labour-exchange lane assignment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerOccupationUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerOccupationUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new ISCO-08 occupation unit with wave classification and labour-exchange lane assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} [labourExchangeLane]
 * @param {ActionParam.PrimitiveType<"string">} occupationTitle
 * @param {ActionParam.PrimitiveType<"string">} occupationTitleJa
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [waveClassification]
 */
export interface registerOccupationUnit extends ActionDefinition<registerOccupationUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOccupationUnit';
    description: 'Registers a new ISCO-08 occupation unit with wave classification and labour-exchange lane assignment.';
    displayName: 'Register Occupation Unit';
    modifiedEntities: {
      OccupationUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: registerOccupationUnit.ParamsDefinition;
    rid: 'ri.action.register-occupation-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-occupation-unit';

    signatures: registerOccupationUnit.Signatures;
  };
  apiName: 'registerOccupationUnit';
  type: 'action';
  unsanitizedApiName: 'register-occupation-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerOccupationUnit: registerOccupationUnit = {
  apiName: 'registerOccupationUnit',
  type: 'action',
  unsanitizedApiName: 'register-occupation-unit',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPhysicsSpecGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryValid: {
      displayName: 'BoundaryValid';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    caseKey: {
      displayName: 'CaseKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dryRunVerified: {
      displayName: 'DryRunVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kind: {
      displayName: 'Kind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    limitMaxBasis: {
      displayName: 'LimitMaxBasis';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    physicsSha256: {
      displayName: 'PhysicsSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sweepCount: {
      displayName: 'SweepCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sweepParam: {
      displayName: 'SweepParam';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Verify and register a physical-AI specification case declared in physics.edn linked to its OccupationUnit.
   */
  export interface Params {
    readonly boundaryValid: ActionParam.PrimitiveType<'boolean'>;

    readonly caseKey: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId: ActionParam.PrimitiveType<'string'>;

    readonly kind: ActionParam.PrimitiveType<'string'>;

    readonly limitMaxBasis: ActionParam.PrimitiveType<'string'>;

    readonly physicsSha256: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'string'>;

    readonly schemaVersion: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly sweepCount: ActionParam.PrimitiveType<'integer'>;

    readonly sweepParam: ActionParam.PrimitiveType<'string'>;

    readonly unitId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify and register a physical-AI specification case declared in physics.edn linked to its OccupationUnit.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPhysicsSpecGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPhysicsSpecGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify and register a physical-AI specification case declared in physics.edn linked to its OccupationUnit.
 * @param {ActionParam.PrimitiveType<"boolean">} boundaryValid
 * @param {ActionParam.PrimitiveType<"string">} caseKey
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateId
 * @param {ActionParam.PrimitiveType<"string">} kind
 * @param {ActionParam.PrimitiveType<"string">} limitMaxBasis
 * @param {ActionParam.PrimitiveType<"string">} physicsSha256
 * @param {ActionParam.PrimitiveType<"string">} quantity
 * @param {ActionParam.PrimitiveType<"string">} schemaVersion
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"integer">} sweepCount
 * @param {ActionParam.PrimitiveType<"string">} sweepParam
 * @param {ActionParam.PrimitiveType<"string">} unitId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface registerPhysicsSpecGate extends ActionDefinition<registerPhysicsSpecGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPhysicsSpecGate';
    description: 'Verify and register a physical-AI specification case declared in physics.edn linked to its OccupationUnit.';
    displayName: 'Register Physics Spec Gate';
    modifiedEntities: {
      PhysicsSpecGate: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPhysicsSpecGate.ParamsDefinition;
    rid: 'ri.action.register-physics-spec-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-physics-spec-gate';

    signatures: registerPhysicsSpecGate.Signatures;
  };
  apiName: 'registerPhysicsSpecGate';
  type: 'action';
  unsanitizedApiName: 'register-physics-spec-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPhysicsSpecGate: registerPhysicsSpecGate = {
  apiName: 'registerPhysicsSpecGate',
  type: 'action',
  unsanitizedApiName: 'register-physics-spec-gate',
  osdkMetadata: $osdkMetadata,
};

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
    blueprintSha256: {
      displayName: 'BlueprintSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    classificationLabel: {
      displayName: 'ClassificationLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    domain: {
      displayName: 'Domain';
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
    governorName: {
      displayName: 'GovernorName';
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
    license: {
      displayName: 'License';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occupationTitle: {
      displayName: 'OccupationTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsEnabled: {
      displayName: 'RoboticsEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceName: {
      displayName: 'SourceName';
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
   * Verify and register the ISCO-08 2423 OccupationUnit identity derived from blueprint.edn under ADR-2608130100 & ADR-0093.
   */
  export interface Params {
    readonly blueprintSha256: ActionParam.PrimitiveType<'string'>;

    readonly classificationLabel: ActionParam.PrimitiveType<'string'>;

    readonly domain: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governorName: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly license: ActionParam.PrimitiveType<'string'>;

    readonly occupationTitle: ActionParam.PrimitiveType<'string'>;

    readonly roboticsEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly unitId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify and register the ISCO-08 2423 OccupationUnit identity derived from blueprint.edn under ADR-2608130100 & ADR-0093.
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
 * Verify and register the ISCO-08 2423 OccupationUnit identity derived from blueprint.edn under ADR-2608130100 & ADR-0093.
 * @param {ActionParam.PrimitiveType<"string">} blueprintSha256
 * @param {ActionParam.PrimitiveType<"string">} classificationLabel
 * @param {ActionParam.PrimitiveType<"string">} domain
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governorName
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} license
 * @param {ActionParam.PrimitiveType<"string">} occupationTitle
 * @param {ActionParam.PrimitiveType<"boolean">} roboticsEnabled
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} unitId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface registerOccupationUnit extends ActionDefinition<registerOccupationUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerOccupationUnit';
    description: 'Verify and register the ISCO-08 2423 OccupationUnit identity derived from blueprint.edn under ADR-2608130100 & ADR-0093.';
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

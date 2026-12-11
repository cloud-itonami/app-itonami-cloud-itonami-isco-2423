import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAppReleaseBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appId: {
      displayName: 'AppId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    appVersion: {
      displayName: 'AppVersion';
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
    executionPlane: {
      displayName: 'ExecutionPlane';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hygieneClean: {
      displayName: 'HygieneClean';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    mjsFileCount: {
      displayName: 'MjsFileCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    pinnedFileCount: {
      displayName: 'PinnedFileCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    pinnedSourceCount: {
      displayName: 'PinnedSourceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    releaseId: {
      displayName: 'ReleaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runtimeProfile: {
      displayName: 'RuntimeProfile';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sdkSha256: {
      displayName: 'SdkSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sdkTreeSha256: {
      displayName: 'SdkTreeSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shellScriptCount: {
      displayName: 'ShellScriptCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceCommit: {
      displayName: 'SourceCommit';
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
   * Record a headless local-node24 or awai-vm-linux verification and static app build receipt with deterministic SDK SHA-256 and zero-.sh/.mjs hygiene.
   */
  export interface Params {
    readonly appId: ActionParam.PrimitiveType<'string'>;

    readonly appVersion: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly executionPlane: ActionParam.PrimitiveType<'string'>;

    readonly hygieneClean: ActionParam.PrimitiveType<'boolean'>;

    readonly mjsFileCount: ActionParam.PrimitiveType<'integer'>;

    readonly pinnedFileCount: ActionParam.PrimitiveType<'integer'>;

    readonly pinnedSourceCount: ActionParam.PrimitiveType<'integer'>;

    readonly releaseId: ActionParam.PrimitiveType<'string'>;

    readonly runtimeProfile: ActionParam.PrimitiveType<'string'>;

    readonly sdkSha256: ActionParam.PrimitiveType<'string'>;

    readonly sdkTreeSha256: ActionParam.PrimitiveType<'string'>;

    readonly shellScriptCount: ActionParam.PrimitiveType<'integer'>;

    readonly sourceCommit: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly unitId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a headless local-node24 or awai-vm-linux verification and static app build receipt with deterministic SDK SHA-256 and zero-.sh/.mjs hygiene.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAppReleaseBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAppReleaseBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a headless local-node24 or awai-vm-linux verification and static app build receipt with deterministic SDK SHA-256 and zero-.sh/.mjs hygiene.
 * @param {ActionParam.PrimitiveType<"string">} appId
 * @param {ActionParam.PrimitiveType<"string">} appVersion
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} executionPlane
 * @param {ActionParam.PrimitiveType<"boolean">} hygieneClean
 * @param {ActionParam.PrimitiveType<"integer">} mjsFileCount
 * @param {ActionParam.PrimitiveType<"integer">} pinnedFileCount
 * @param {ActionParam.PrimitiveType<"integer">} pinnedSourceCount
 * @param {ActionParam.PrimitiveType<"string">} releaseId
 * @param {ActionParam.PrimitiveType<"string">} runtimeProfile
 * @param {ActionParam.PrimitiveType<"string">} sdkSha256
 * @param {ActionParam.PrimitiveType<"string">} sdkTreeSha256
 * @param {ActionParam.PrimitiveType<"integer">} shellScriptCount
 * @param {ActionParam.PrimitiveType<"string">} sourceCommit
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"string">} unitId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface recordAppReleaseBuild extends ActionDefinition<recordAppReleaseBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAppReleaseBuild';
    description: 'Record a headless local-node24 or awai-vm-linux verification and static app build receipt with deterministic SDK SHA-256 and zero-.sh/.mjs hygiene.';
    displayName: 'Record App Release Build';
    modifiedEntities: {
      AppReleaseBuild: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAppReleaseBuild.ParamsDefinition;
    rid: 'ri.action.record-app-release-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-app-release-build';

    signatures: recordAppReleaseBuild.Signatures;
  };
  apiName: 'recordAppReleaseBuild';
  type: 'action';
  unsanitizedApiName: 'record-app-release-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAppReleaseBuild: recordAppReleaseBuild = {
  apiName: 'recordAppReleaseBuild',
  type: 'action',
  unsanitizedApiName: 'record-app-release-build',
  osdkMetadata: $osdkMetadata,
};

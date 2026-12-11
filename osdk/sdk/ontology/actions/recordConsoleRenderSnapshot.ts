import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordConsoleRenderSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consoleTitle: {
      displayName: 'ConsoleTitle';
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
    noRawHtmlVerified: {
      displayName: 'NoRawHtmlVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sampleSha256: {
      displayName: 'SampleSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectionCount: {
      displayName: 'SectionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    snapshotId: {
      displayName: 'SnapshotId';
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
    tableCount: {
      displayName: 'TableCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Verify and register an operator-console sample extraction snapshot with plain-text DOM safety.
   */
  export interface Params {
    readonly consoleTitle: ActionParam.PrimitiveType<'string'>;

    readonly dryRunVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly noRawHtmlVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly sampleSha256: ActionParam.PrimitiveType<'string'>;

    readonly sectionCount: ActionParam.PrimitiveType<'integer'>;

    readonly snapshotId: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly tableCount: ActionParam.PrimitiveType<'integer'>;

    readonly unitId: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify and register an operator-console sample extraction snapshot with plain-text DOM safety.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordConsoleRenderSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordConsoleRenderSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify and register an operator-console sample extraction snapshot with plain-text DOM safety.
 * @param {ActionParam.PrimitiveType<"string">} consoleTitle
 * @param {ActionParam.PrimitiveType<"boolean">} dryRunVerified
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} noRawHtmlVerified
 * @param {ActionParam.PrimitiveType<"string">} sampleSha256
 * @param {ActionParam.PrimitiveType<"integer">} sectionCount
 * @param {ActionParam.PrimitiveType<"string">} snapshotId
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"integer">} tableCount
 * @param {ActionParam.PrimitiveType<"string">} unitId
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedAt
 */
export interface recordConsoleRenderSnapshot extends ActionDefinition<recordConsoleRenderSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordConsoleRenderSnapshot';
    description: 'Verify and register an operator-console sample extraction snapshot with plain-text DOM safety.';
    displayName: 'Record Console Render Snapshot';
    modifiedEntities: {
      ConsoleRenderSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: recordConsoleRenderSnapshot.ParamsDefinition;
    rid: 'ri.action.record-console-render-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-console-render-snapshot';

    signatures: recordConsoleRenderSnapshot.Signatures;
  };
  apiName: 'recordConsoleRenderSnapshot';
  type: 'action';
  unsanitizedApiName: 'record-console-render-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordConsoleRenderSnapshot: recordConsoleRenderSnapshot = {
  apiName: 'recordConsoleRenderSnapshot',
  type: 'action',
  unsanitizedApiName: 'record-console-render-snapshot',
  osdkMetadata: $osdkMetadata,
};

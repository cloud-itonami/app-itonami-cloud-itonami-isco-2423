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

export namespace ConsoleRenderSnapshot {
  export type PropertyKeys =
    | 'consoleTitle'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'noRawHtmlVerified'
    | 'sampleSha256'
    | 'sectionCount'
    | 'snapshotId'
    | 'status'
    | 'tableCount'
    | 'unitId'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly occupationUnit: $SingleLinkAccessor<OccupationUnit>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConsoleTitle'
     */
    readonly consoleTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DryRunVerified'
     */
    readonly dryRunVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NoRawHtmlVerified'
     */
    readonly noRawHtmlVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleSha256'
     */
    readonly sampleSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionCount'
     */
    readonly sectionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SnapshotId'
     */
    readonly snapshotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TableCount'
     */
    readonly tableCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitId'
     */
    readonly unitId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ConsoleRenderSnapshot, ConsoleRenderSnapshot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsoleRenderSnapshot.Props = keyof ConsoleRenderSnapshot.Props,
  > = $Osdk.Instance<ConsoleRenderSnapshot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ConsoleRenderSnapshot.Props = keyof ConsoleRenderSnapshot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ConsoleRenderSnapshot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ConsoleRenderSnapshot';
  primaryKeyApiName: 'snapshotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ConsoleRenderSnapshot.ObjectSet;
    props: ConsoleRenderSnapshot.Props;
    linksType: ConsoleRenderSnapshot.Links;
    strictProps: ConsoleRenderSnapshot.StrictProps;
    requiredProps: 'snapshotId';
    apiName: 'ConsoleRenderSnapshot';
    description: 'Plain-text structured snapshot extracted from docs/samples/operator-console.html with zero raw HTML passthrough.';
    displayName: 'Console Render Snapshot';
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
    primaryKeyApiName: 'snapshotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConsoleTitle'
       */
      consoleTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DryRunVerified'
       */
      dryRunVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NoRawHtmlVerified'
       */
      noRawHtmlVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleSha256'
       */
      sampleSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionCount'
       */
      sectionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SnapshotId'
       */
      snapshotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TableCount'
       */
      tableCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitId'
       */
      unitId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.ConsoleRenderSnapshot';
    status: 'ACTIVE';
    titleProperty: 'consoleTitle';
    type: 'object';
    visibility: undefined;
  };
}

export const ConsoleRenderSnapshot = {
  type: 'object',
  apiName: 'ConsoleRenderSnapshot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'snapshotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ConsoleRenderSnapshot',
  },
} satisfies ConsoleRenderSnapshot & { internalDoNotUseMetadata: { rid: string } } as ConsoleRenderSnapshot;

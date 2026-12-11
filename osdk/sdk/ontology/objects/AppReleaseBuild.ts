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

export namespace AppReleaseBuild {
  export type PropertyKeys =
    | 'appId'
    | 'appVersion'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'executionPlane'
    | 'hygieneClean'
    | 'mjsFileCount'
    | 'pinnedFileCount'
    | 'pinnedSourceCount'
    | 'releaseId'
    | 'runtimeProfile'
    | 'sdkSha256'
    | 'sdkTreeSha256'
    | 'shellScriptCount'
    | 'sourceCommit'
    | 'status'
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
     *   display name: 'AppId'
     */
    readonly appId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AppVersion'
     */
    readonly appVersion: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionPlane'
     */
    readonly executionPlane: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HygieneClean'
     */
    readonly hygieneClean: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MjsFileCount'
     */
    readonly mjsFileCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PinnedFileCount'
     */
    readonly pinnedFileCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PinnedSourceCount'
     */
    readonly pinnedSourceCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReleaseId'
     */
    readonly releaseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RuntimeProfile'
     */
    readonly runtimeProfile: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SdkSha256'
     */
    readonly sdkSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SdkTreeSha256'
     */
    readonly sdkTreeSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShellScriptCount'
     */
    readonly shellScriptCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCommit'
     */
    readonly sourceCommit: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AppReleaseBuild, AppReleaseBuild.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppReleaseBuild.Props = keyof AppReleaseBuild.Props,
  > = $Osdk.Instance<AppReleaseBuild, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppReleaseBuild.Props = keyof AppReleaseBuild.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AppReleaseBuild extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AppReleaseBuild';
  primaryKeyApiName: 'releaseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AppReleaseBuild.ObjectSet;
    props: AppReleaseBuild.Props;
    linksType: AppReleaseBuild.Links;
    strictProps: AppReleaseBuild.StrictProps;
    requiredProps: 'releaseId';
    apiName: 'AppReleaseBuild';
    description: 'Headless verification and static release receipt across local-node24 (21mbp) and awai-vm-linux recording deterministic SDK SHA-256, zero-.sh/.mjs hygiene, and app/dist/release.json pin counts.';
    displayName: 'App Release Build';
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
    primaryKeyApiName: 'releaseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppId'
       */
      appId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AppVersion'
       */
      appVersion: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionPlane'
       */
      executionPlane: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HygieneClean'
       */
      hygieneClean: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MjsFileCount'
       */
      mjsFileCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PinnedFileCount'
       */
      pinnedFileCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PinnedSourceCount'
       */
      pinnedSourceCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReleaseId'
       */
      releaseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuntimeProfile'
       */
      runtimeProfile: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SdkSha256'
       */
      sdkSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SdkTreeSha256'
       */
      sdkTreeSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShellScriptCount'
       */
      shellScriptCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCommit'
       */
      sourceCommit: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AppReleaseBuild';
    status: 'ACTIVE';
    titleProperty: 'appId';
    type: 'object';
    visibility: undefined;
  };
}

export const AppReleaseBuild = {
  type: 'object',
  apiName: 'AppReleaseBuild',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'releaseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AppReleaseBuild',
  },
} satisfies AppReleaseBuild & { internalDoNotUseMetadata: { rid: string } } as AppReleaseBuild;

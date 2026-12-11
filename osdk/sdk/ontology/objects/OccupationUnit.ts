import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CareerAdvisoryCase } from './CareerAdvisoryCase.js';
import type { PhysicsSpecGate } from './PhysicsSpecGate.js';
import type { ConsoleRenderSnapshot } from './ConsoleRenderSnapshot.js';
import type { AppReleaseBuild } from './AppReleaseBuild.js';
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

export namespace OccupationUnit {
  export type PropertyKeys =
    | 'blueprintSha256'
    | 'classificationLabel'
    | 'domain'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'governorName'
    | 'iscoCode'
    | 'license'
    | 'occupationTitle'
    | 'roboticsEnabled'
    | 'sourceName'
    | 'status'
    | 'unitId'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly advisoryCases: CareerAdvisoryCase.ObjectSet;
    readonly consoleSnapshots: ConsoleRenderSnapshot.ObjectSet;
    readonly physicsSpecGates: PhysicsSpecGate.ObjectSet;
    readonly releaseBuilds: AppReleaseBuild.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlueprintSha256'
     */
    readonly blueprintSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClassificationLabel'
     */
    readonly classificationLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Domain'
     */
    readonly domain: $PropType['string'] | undefined;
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
     *   display name: 'GovernorName'
     */
    readonly governorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IscoCode'
     */
    readonly iscoCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'License'
     */
    readonly license: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccupationTitle'
     */
    readonly occupationTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoboticsEnabled'
     */
    readonly roboticsEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceName'
     */
    readonly sourceName: $PropType['string'] | undefined;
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
    readonly unitId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<OccupationUnit, OccupationUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OccupationUnit.Props = keyof OccupationUnit.Props,
  > = $Osdk.Instance<OccupationUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OccupationUnit.Props = keyof OccupationUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OccupationUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OccupationUnit';
  primaryKeyApiName: 'unitId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OccupationUnit.ObjectSet;
    props: OccupationUnit.Props;
    linksType: OccupationUnit.Links;
    strictProps: OccupationUnit.StrictProps;
    requiredProps: 'unitId';
    apiName: 'OccupationUnit';
    description: 'Verified ISCO-08 2423 occupation blueprint identity derived from blueprint.edn and checked against repository source naming.';
    displayName: 'Occupation Unit';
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
      advisoryCases: $ObjectMetadata.Link<CareerAdvisoryCase, true>;
      consoleSnapshots: $ObjectMetadata.Link<ConsoleRenderSnapshot, true>;
      physicsSpecGates: $ObjectMetadata.Link<PhysicsSpecGate, true>;
      releaseBuilds: $ObjectMetadata.Link<AppReleaseBuild, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'unitId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlueprintSha256'
       */
      blueprintSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClassificationLabel'
       */
      classificationLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Domain'
       */
      domain: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernorName'
       */
      governorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IscoCode'
       */
      iscoCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'License'
       */
      license: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccupationTitle'
       */
      occupationTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoboticsEnabled'
       */
      roboticsEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceName'
       */
      sourceName: $PropertyDef<'string', 'nullable', 'single'>;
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
      unitId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.OccupationUnit';
    status: 'ACTIVE';
    titleProperty: 'occupationTitle';
    type: 'object';
    visibility: undefined;
  };
}

export const OccupationUnit = {
  type: 'object',
  apiName: 'OccupationUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'unitId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OccupationUnit',
  },
} satisfies OccupationUnit & { internalDoNotUseMetadata: { rid: string } } as OccupationUnit;

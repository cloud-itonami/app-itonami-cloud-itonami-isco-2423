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

export namespace PhysicsSpecGate {
  export type PropertyKeys =
    | 'boundaryValid'
    | 'caseKey'
    | 'dryRunVerified'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateId'
    | 'kind'
    | 'limitMaxBasis'
    | 'physicsSha256'
    | 'quantity'
    | 'schemaVersion'
    | 'status'
    | 'sweepCount'
    | 'sweepParam'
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
     *   display name: 'BoundaryValid'
     */
    readonly boundaryValid: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CaseKey'
     */
    readonly caseKey: $PropType['string'] | undefined;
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
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Kind'
     */
    readonly kind: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LimitMaxBasis'
     */
    readonly limitMaxBasis: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhysicsSha256'
     */
    readonly physicsSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Quantity'
     */
    readonly quantity: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaVersion'
     */
    readonly schemaVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SweepCount'
     */
    readonly sweepCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SweepParam'
     */
    readonly sweepParam: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PhysicsSpecGate, PhysicsSpecGate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhysicsSpecGate.Props = keyof PhysicsSpecGate.Props,
  > = $Osdk.Instance<PhysicsSpecGate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PhysicsSpecGate.Props = keyof PhysicsSpecGate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PhysicsSpecGate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PhysicsSpecGate';
  primaryKeyApiName: 'gateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PhysicsSpecGate.ObjectSet;
    props: PhysicsSpecGate.Props;
    linksType: PhysicsSpecGate.Links;
    strictProps: PhysicsSpecGate.StrictProps;
    requiredProps: 'gateId';
    apiName: 'PhysicsSpecGate';
    description: 'Physical-AI specification case declared in physics.edn (manipulator torque or AMR onboarding-kit delivery cycle-time boundary).';
    displayName: 'Physics Spec Gate';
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
    primaryKeyApiName: 'gateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BoundaryValid'
       */
      boundaryValid: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CaseKey'
       */
      caseKey: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Kind'
       */
      kind: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LimitMaxBasis'
       */
      limitMaxBasis: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhysicsSha256'
       */
      physicsSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Quantity'
       */
      quantity: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaVersion'
       */
      schemaVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SweepCount'
       */
      sweepCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SweepParam'
       */
      sweepParam: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PhysicsSpecGate';
    status: 'ACTIVE';
    titleProperty: 'caseKey';
    type: 'object';
    visibility: undefined;
  };
}

export const PhysicsSpecGate = {
  type: 'object',
  apiName: 'PhysicsSpecGate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'gateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PhysicsSpecGate',
  },
} satisfies PhysicsSpecGate & { internalDoNotUseMetadata: { rid: string } } as PhysicsSpecGate;

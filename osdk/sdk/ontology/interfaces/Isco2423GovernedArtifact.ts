import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

import type {
  InterfaceDefinition as $InterfaceDefinition,
  InterfaceMetadata as $InterfaceMetadata,
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export type OsdkObjectLinks$Isco2423GovernedArtifact = {};

export namespace Isco2423GovernedArtifact {
  export type PropertyKeys = 'egressPermitted' | 'executionMode' | 'status' | 'validationDigest';

  export interface Props {
    /**
     *   display name: 'Egress Permitted',
     *
     *   description: Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   display name: 'Execution Mode',
     *
     *   description: Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   display name: 'Governance Status',
     *
     *   description: Fail-closed OSDK governance status.
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   display name: 'Validation Digest',
     *
     *   description: Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Isco2423GovernedArtifact, Isco2423GovernedArtifact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Isco2423GovernedArtifact.Props = keyof Isco2423GovernedArtifact.Props,
  > = $Osdk.Instance<Isco2423GovernedArtifact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Isco2423GovernedArtifact.Props = keyof Isco2423GovernedArtifact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Isco2423GovernedArtifact extends $InterfaceDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'interface';
  apiName: 'Isco2423GovernedArtifact';
  __DefinitionMetadata?: {
    objectSet: Isco2423GovernedArtifact.ObjectSet;
    props: Isco2423GovernedArtifact.Props;
    linksType: OsdkObjectLinks$Isco2423GovernedArtifact;
    strictProps: Isco2423GovernedArtifact.StrictProps;
    apiName: 'Isco2423GovernedArtifact';
    description: 'Common interface for ISCO-08 2423 Community Careers Practice entities governed under Green-Cross (ADR-2608130100), Credential Cards (ADR-0093), CareersGovernor hard invariants, and deterministic SDK parity.';
    displayName: 'ISCO-2423 Governed Artifact';
    implementedBy: [];
    implements: [];
    links: {};
    properties: {
      /**
       *   display name: 'Egress Permitted',
       *
       *   description: Green-Cross ADR-2608130100 egress flag; defaults to false (fail-closed).
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   display name: 'Execution Mode',
       *
       *   description: Palantir OSDK governed execution mode (VALIDATE_ONLY or VALIDATE_AND_EXECUTE).
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Governance Status',
       *
       *   description: Fail-closed OSDK governance status.
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   display name: 'Validation Digest',
       *
       *   description: Canonical SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.interface.Isco2423GovernedArtifact';
    type: 'interface';
  };
}

export const Isco2423GovernedArtifact = {
  type: 'interface',
  apiName: 'Isco2423GovernedArtifact',
  osdkMetadata: $osdkMetadata,
  internalDoNotUseMetadata: {
    rid: 'ri.interface.Isco2423GovernedArtifact',
  },
} satisfies Isco2423GovernedArtifact & { internalDoNotUseMetadata: { rid: string } } as Isco2423GovernedArtifact;

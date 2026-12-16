import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TopicCluster } from './TopicCluster.js';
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

export namespace KouhouBriefing {
  export type PropertyKeys =
    | 'briefingId'
    | 'briefingText'
    | 'canonicalTargetId'
    | 'clusterId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ingestedAt'
    | 'isIngested'
    | 'issuingAgency'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cluster: $SingleLinkAccessor<TopicCluster>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BriefingId'
     */
    readonly briefingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'BriefingText'
     */
    readonly briefingText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClusterId'
     */
    readonly clusterId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IngestedAt'
     */
    readonly ingestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsIngested'
     */
    readonly isIngested: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAgency'
     */
    readonly issuingAgency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KouhouBriefing, KouhouBriefing.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KouhouBriefing.Props = keyof KouhouBriefing.Props,
  > = $Osdk.Instance<KouhouBriefing, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KouhouBriefing.Props = keyof KouhouBriefing.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KouhouBriefing extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KouhouBriefing';
  primaryKeyApiName: 'briefingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KouhouBriefing.ObjectSet;
    props: KouhouBriefing.Props;
    linksType: KouhouBriefing.Links;
    strictProps: KouhouBriefing.StrictProps;
    requiredProps: 'briefingId';
    apiName: 'KouhouBriefing';
    description: 'An official government briefing ingested as a comparison source for narrative-framing observation.';
    displayName: 'Kouhou Briefing';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      cluster: $ObjectMetadata.Link<TopicCluster, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'briefingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BriefingId'
       */
      briefingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BriefingText'
       */
      briefingText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClusterId'
       */
      clusterId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IngestedAt'
       */
      ingestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsIngested'
       */
      isIngested: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAgency'
       */
      issuingAgency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KouhouBriefing';
    status: 'ACTIVE';
    titleProperty: 'briefingId';
    type: 'object';
    visibility: undefined;
  };
}

export const KouhouBriefing = {
  type: 'object',
  apiName: 'KouhouBriefing',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'briefingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KouhouBriefing',
  },
} satisfies KouhouBriefing & { internalDoNotUseMetadata: { rid: string } } as KouhouBriefing;

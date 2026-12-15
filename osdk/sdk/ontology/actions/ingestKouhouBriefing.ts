import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestKouhouBriefing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    announcementRef: {
      displayName: 'AnnouncementRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    briefingTimestamp: {
      displayName: 'BriefingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    framingTechniqueCount: {
      displayName: 'FramingTechniqueCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuingActorDid: {
      displayName: 'IssuingActorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    topicClusterId: {
      displayName: 'TopicClusterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Ingests a new kouhou briefing from a public-information actor, linking it to an existing topic cluster by announcement reference.
   */
  export interface Params {
    readonly announcementRef: ActionParam.PrimitiveType<'string'>;

    readonly briefingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly framingTechniqueCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuingActorDid: ActionParam.PrimitiveType<'string'>;

    readonly topicClusterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new kouhou briefing from a public-information actor, linking it to an existing topic cluster by announcement reference.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestKouhouBriefing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestKouhouBriefing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new kouhou briefing from a public-information actor, linking it to an existing topic cluster by announcement reference.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} announcementRef
 * @param {ActionParam.PrimitiveType<"timestamp">} briefingTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [framingTechniqueCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} issuingActorDid
 * @param {ActionParam.PrimitiveType<"string">} [topicClusterId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestKouhouBriefing extends ActionDefinition<ingestKouhouBriefing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestKouhouBriefing';
    description: 'Ingests a new kouhou briefing from a public-information actor, linking it to an existing topic cluster by announcement reference.';
    displayName: 'Ingest Kouhou Briefing';
    modifiedEntities: {
      KouhouBriefing: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestKouhouBriefing.ParamsDefinition;
    rid: 'ri.action.ingest-kouhou-briefing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-kouhou-briefing';

    signatures: ingestKouhouBriefing.Signatures;
  };
  apiName: 'ingestKouhouBriefing';
  type: 'action';
  unsanitizedApiName: 'ingest-kouhou-briefing';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestKouhouBriefing: ingestKouhouBriefing = {
  apiName: 'ingestKouhouBriefing',
  type: 'action',
  unsanitizedApiName: 'ingest-kouhou-briefing',
  osdkMetadata: $osdkMetadata,
};

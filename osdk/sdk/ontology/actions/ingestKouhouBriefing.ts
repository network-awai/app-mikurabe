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
    briefingId: {
      displayName: 'BriefingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    briefingText: {
      displayName: 'BriefingText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    clusterId: {
      displayName: 'ClusterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isIngested: {
      displayName: 'IsIngested';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    issuingAgency: {
      displayName: 'IssuingAgency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
   * Ingests an official government briefing as a comparison source into the ontology.
   */
  export interface Params {
    readonly briefingId: ActionParam.PrimitiveType<'string'>;

    readonly briefingText: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly clusterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isIngested: ActionParam.PrimitiveType<'boolean'>;

    readonly issuingAgency: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests an official government briefing as a comparison source into the ontology.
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
 * Ingests an official government briefing as a comparison source into the ontology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} briefingId
 * @param {ActionParam.PrimitiveType<"string">} briefingText
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [clusterId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} isIngested
 * @param {ActionParam.PrimitiveType<"string">} issuingAgency
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestKouhouBriefing extends ActionDefinition<ingestKouhouBriefing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestKouhouBriefing';
    description: 'Ingests an official government briefing as a comparison source into the ontology.';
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

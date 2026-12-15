import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFrameObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationAnchor: {
      displayName: 'CitationAnchor';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublishedToAozora: {
      displayName: 'IsPublishedToAozora';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observationTimestamp: {
      displayName: 'ObservationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    observedTechnique: {
      displayName: 'ObservedTechnique';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    topicClusterId: {
      displayName: 'TopicClusterId';
      multiplicity: false;
      nullable: false;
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
   * Records a citation-grounded narrative framing technique observation for a topic cluster, computing a confidence score.
   */
  export interface Params {
    readonly citationAnchor: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublishedToAozora?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly observedTechnique: ActionParam.PrimitiveType<'string'>;

    readonly topicClusterId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a citation-grounded narrative framing technique observation for a topic cluster, computing a confidence score.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFrameObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFrameObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a citation-grounded narrative framing technique observation for a topic cluster, computing a confidence score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} citationAnchor
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublishedToAozora]
 * @param {ActionParam.PrimitiveType<"timestamp">} [observationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} observedTechnique
 * @param {ActionParam.PrimitiveType<"string">} topicClusterId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFrameObservation extends ActionDefinition<recordFrameObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFrameObservation';
    description: 'Records a citation-grounded narrative framing technique observation for a topic cluster, computing a confidence score.';
    displayName: 'Record Frame Observation';
    modifiedEntities: {
      FrameObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFrameObservation.ParamsDefinition;
    rid: 'ri.action.record-frame-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-frame-observation';

    signatures: recordFrameObservation.Signatures;
  };
  apiName: 'recordFrameObservation';
  type: 'action';
  unsanitizedApiName: 'record-frame-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFrameObservation: recordFrameObservation = {
  apiName: 'recordFrameObservation',
  type: 'action',
  unsanitizedApiName: 'record-frame-observation',
  osdkMetadata: $osdkMetadata,
};

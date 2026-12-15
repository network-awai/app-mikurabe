import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishObservationToAozora {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorDid: {
      displayName: 'ActorDid';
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
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishStatus: {
      displayName: 'PublishStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishTimestamp: {
      displayName: 'PublishTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetCollection: {
      displayName: 'TargetCollection';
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
   * Publishes a completed frame observation to the app-aozora collection com.etzhayyim.apps.mikurabe.frameObservation.
   */
  export interface Params {
    readonly actorDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly publishStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetCollection: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a completed frame observation to the app-aozora collection com.etzhayyim.apps.mikurabe.frameObservation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishObservationToAozora.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishObservationToAozora.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a completed frame observation to the app-aozora collection com.etzhayyim.apps.mikurabe.frameObservation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorDid]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"string">} [publishStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} publishTimestamp
 * @param {ActionParam.PrimitiveType<"string">} targetCollection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishObservationToAozora extends ActionDefinition<publishObservationToAozora.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishObservationToAozora';
    description: 'Publishes a completed frame observation to the app-aozora collection com.etzhayyim.apps.mikurabe.frameObservation.';
    displayName: 'Publish Observation to Aozora';
    modifiedEntities: {
      PublisherRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: publishObservationToAozora.ParamsDefinition;
    rid: 'ri.action.publish-observation-to-aozora';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-observation-to-aozora';

    signatures: publishObservationToAozora.Signatures;
  };
  apiName: 'publishObservationToAozora';
  type: 'action';
  unsanitizedApiName: 'publish-observation-to-aozora';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishObservationToAozora: publishObservationToAozora = {
  apiName: 'publishObservationToAozora',
  type: 'action',
  unsanitizedApiName: 'publish-observation-to-aozora',
  osdkMetadata: $osdkMetadata,
};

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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    observationId: {
      displayName: 'ObservationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publicationId: {
      displayName: 'PublicationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationStatus: {
      displayName: 'PublicationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Executes publication of a validated frame observation to the app-aozora collection.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publicationId: ActionParam.PrimitiveType<'string'>;

    readonly publicationStatus: ActionParam.PrimitiveType<'string'>;

    readonly publishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetCollection: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes publication of a validated frame observation to the app-aozora collection.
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
 * Executes publication of a validated frame observation to the app-aozora collection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [observationId]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} publicationId
 * @param {ActionParam.PrimitiveType<"string">} publicationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} publishedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} targetCollection
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishObservationToAozora extends ActionDefinition<publishObservationToAozora.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishObservationToAozora';
    description: 'Executes publication of a validated frame observation to the app-aozora collection.';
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

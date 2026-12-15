import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMirrorSource {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isPubliclyAccessible: {
      displayName: 'IsPubliclyAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publicationTimestamp: {
      displayName: 'PublicationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sectionRoute: {
      displayName: 'SectionRoute';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceAccountDid: {
      displayName: 'SourceAccountDid';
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
   * Registers a new publicly accessible kawaraban mirror article into the observation pipeline, validating its DID and public accessibility.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publicationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sectionRoute?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceAccountDid: ActionParam.PrimitiveType<'string'>;

    readonly topicClusterId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new publicly accessible kawaraban mirror article into the observation pipeline, validating its DID and public accessibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMirrorSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMirrorSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new publicly accessible kawaraban mirror article into the observation pipeline, validating its DID and public accessibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPubliclyAccessible]
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [sectionRoute]
 * @param {ActionParam.PrimitiveType<"string">} sourceAccountDid
 * @param {ActionParam.PrimitiveType<"string">} topicClusterId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMirrorSource extends ActionDefinition<registerMirrorSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMirrorSource';
    description: 'Registers a new publicly accessible kawaraban mirror article into the observation pipeline, validating its DID and public accessibility.';
    displayName: 'Register Mirror Source';
    modifiedEntities: {
      KawarabanMirror: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMirrorSource.ParamsDefinition;
    rid: 'ri.action.register-mirror-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-mirror-source';

    signatures: registerMirrorSource.Signatures;
  };
  apiName: 'registerMirrorSource';
  type: 'action';
  unsanitizedApiName: 'register-mirror-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMirrorSource: registerMirrorSource = {
  apiName: 'registerMirrorSource',
  type: 'action',
  unsanitizedApiName: 'register-mirror-source',
  osdkMetadata: $osdkMetadata,
};

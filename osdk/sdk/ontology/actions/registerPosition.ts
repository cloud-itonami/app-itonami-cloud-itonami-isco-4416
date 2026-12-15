import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPosition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backgroundCheckRequired: {
      displayName: 'BackgroundCheckRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdTs: {
      displayName: 'CreatedTs';
      multiplicity: false;
      nullable: true;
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
    requiredFields: {
      displayName: 'RequiredFields';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shokubiCode: {
      displayName: 'ShokubiCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shokumei: {
      displayName: 'Shokumei';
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
   * Registers a new position with required fields and background-check policy.
   */
  export interface Params {
    readonly backgroundCheckRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdTs?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiredFields: ActionParam.PrimitiveType<'string'>;

    readonly shokubiCode: ActionParam.PrimitiveType<'string'>;

    readonly shokumei: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new position with required fields and background-check policy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPosition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPosition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new position with required fields and background-check policy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [backgroundCheckRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [createdTs]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} requiredFields
 * @param {ActionParam.PrimitiveType<"string">} shokubiCode
 * @param {ActionParam.PrimitiveType<"string">} shokumei
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPosition extends ActionDefinition<registerPosition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPosition';
    description: 'Registers a new position with required fields and background-check policy.';
    displayName: 'Register Position';
    modifiedEntities: {
      PositionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPosition.ParamsDefinition;
    rid: 'ri.action.register-position';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-position';

    signatures: registerPosition.Signatures;
  };
  apiName: 'registerPosition';
  type: 'action';
  unsanitizedApiName: 'register-position';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPosition: registerPosition = {
  apiName: 'registerPosition',
  type: 'action',
  unsanitizedApiName: 'register-position',
  osdkMetadata: $osdkMetadata,
};

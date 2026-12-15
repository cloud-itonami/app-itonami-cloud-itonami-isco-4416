import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveBackgroundCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkTs: {
      displayName: 'CheckTs';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    clearedFlag: {
      displayName: 'ClearedFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewerShimei: {
      displayName: 'ReviewerShimei';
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
   * Marks a background check as cleared after review.
   */
  export interface Params {
    readonly checkTs: ActionParam.PrimitiveType<'timestamp'>;

    readonly clearedFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewerShimei: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a background check as cleared after review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveBackgroundCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveBackgroundCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a background check as cleared after review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTs
 * @param {ActionParam.PrimitiveType<"boolean">} clearedFlag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} reviewerShimei
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveBackgroundCheck extends ActionDefinition<approveBackgroundCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveBackgroundCheck';
    description: 'Marks a background check as cleared after review.';
    displayName: 'Approve Background Check';
    modifiedEntities: {
      BackgroundCheckRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveBackgroundCheck.ParamsDefinition;
    rid: 'ri.action.approve-background-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-background-check';

    signatures: approveBackgroundCheck.Signatures;
  };
  apiName: 'approveBackgroundCheck';
  type: 'action';
  unsanitizedApiName: 'approve-background-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveBackgroundCheck: approveBackgroundCheck = {
  apiName: 'approveBackgroundCheck',
  type: 'action',
  unsanitizedApiName: 'approve-background-check',
  osdkMetadata: $osdkMetadata,
};

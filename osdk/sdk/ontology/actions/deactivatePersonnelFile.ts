import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivatePersonnelFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeFlag: {
      displayName: 'ActiveFlag';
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
    kyushaBi: {
      displayName: 'KyushaBi';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nyushaBi: {
      displayName: 'NyushaBi';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shainId: {
      displayName: 'ShainId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shimei: {
      displayName: 'Shimei';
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
   * Sets the active flag to false and records the resignation date.
   */
  export interface Params {
    readonly activeFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly kyushaBi?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nyushaBi: ActionParam.PrimitiveType<'timestamp'>;

    readonly shainId: ActionParam.PrimitiveType<'string'>;

    readonly shimei: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the active flag to false and records the resignation date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivatePersonnelFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivatePersonnelFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the active flag to false and records the resignation date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [activeFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [kyushaBi]
 * @param {ActionParam.PrimitiveType<"timestamp">} nyushaBi
 * @param {ActionParam.PrimitiveType<"string">} shainId
 * @param {ActionParam.PrimitiveType<"string">} shimei
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivatePersonnelFile extends ActionDefinition<deactivatePersonnelFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivatePersonnelFile';
    description: 'Sets the active flag to false and records the resignation date.';
    displayName: 'Deactivate Personnel File';
    modifiedEntities: {
      PersonnelFile: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivatePersonnelFile.ParamsDefinition;
    rid: 'ri.action.deactivate-personnel-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-personnel-file';

    signatures: deactivatePersonnelFile.Signatures;
  };
  apiName: 'deactivatePersonnelFile';
  type: 'action';
  unsanitizedApiName: 'deactivate-personnel-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivatePersonnelFile: deactivatePersonnelFile = {
  apiName: 'deactivatePersonnelFile',
  type: 'action',
  unsanitizedApiName: 'deactivate-personnel-file',
  osdkMetadata: $osdkMetadata,
};

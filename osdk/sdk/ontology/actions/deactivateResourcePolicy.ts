import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateResourcePolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    autoApprovalThreshold: {
      displayName: 'AutoApprovalThreshold';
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
    effectiveFrom: {
      displayName: 'EffectiveFrom';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxCpuCoresPerRequest: {
      displayName: 'MaxCpuCoresPerRequest';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    maxMemoryGiBperRequest: {
      displayName: 'MaxMemoryGiBperRequest';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    policyName: {
      displayName: 'PolicyName';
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
   * Deactivates an active resource policy, halting automated approval and quota enforcement.
   */
  export interface Params {
    readonly autoApprovalThreshold?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxCpuCoresPerRequest: ActionParam.PrimitiveType<'integer'>;

    readonly maxMemoryGiBperRequest: ActionParam.PrimitiveType<'double'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivates an active resource policy, halting automated approval and quota enforcement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateResourcePolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateResourcePolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivates an active resource policy, halting automated approval and quota enforcement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [autoApprovalThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} maxCpuCoresPerRequest
 * @param {ActionParam.PrimitiveType<"double">} maxMemoryGiBperRequest
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateResourcePolicy extends ActionDefinition<deactivateResourcePolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateResourcePolicy';
    description: 'Deactivates an active resource policy, halting automated approval and quota enforcement.';
    displayName: 'Deactivate Resource Policy';
    modifiedEntities: {
      ResourcePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateResourcePolicy.ParamsDefinition;
    rid: 'ri.action.deactivate-resource-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-resource-policy';

    signatures: deactivateResourcePolicy.Signatures;
  };
  apiName: 'deactivateResourcePolicy';
  type: 'action';
  unsanitizedApiName: 'deactivate-resource-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateResourcePolicy: deactivateResourcePolicy = {
  apiName: 'deactivateResourcePolicy',
  type: 'action',
  unsanitizedApiName: 'deactivate-resource-policy',
  osdkMetadata: $osdkMetadata,
};

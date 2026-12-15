import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagOverbudgetCost {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedCostUsd: {
      displayName: 'AllocatedCostUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    billingPeriod: {
      displayName: 'BillingPeriod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    costCenterCode: {
      displayName: 'CostCenterCode';
      multiplicity: false;
      nullable: false;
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
    isOverBudget: {
      displayName: 'IsOverBudget';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks a cost allocation record as overbudget when it exceeds the configured threshold.
   */
  export interface Params {
    readonly allocatedCostUsd: ActionParam.PrimitiveType<'double'>;

    readonly billingPeriod: ActionParam.PrimitiveType<'string'>;

    readonly costCenterCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverBudget?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a cost allocation record as overbudget when it exceeds the configured threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagOverbudgetCost.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagOverbudgetCost.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a cost allocation record as overbudget when it exceeds the configured threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allocatedCostUsd
 * @param {ActionParam.PrimitiveType<"string">} billingPeriod
 * @param {ActionParam.PrimitiveType<"string">} costCenterCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOverBudget]
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagOverbudgetCost extends ActionDefinition<flagOverbudgetCost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagOverbudgetCost';
    description: 'Marks a cost allocation record as overbudget when it exceeds the configured threshold.';
    displayName: 'Flag Overbudget Cost';
    modifiedEntities: {
      CostAllocationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagOverbudgetCost.ParamsDefinition;
    rid: 'ri.action.flag-overbudget-cost';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-overbudget-cost';

    signatures: flagOverbudgetCost.Signatures;
  };
  apiName: 'flagOverbudgetCost';
  type: 'action';
  unsanitizedApiName: 'flag-overbudget-cost';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagOverbudgetCost: flagOverbudgetCost = {
  apiName: 'flagOverbudgetCost',
  type: 'action',
  unsanitizedApiName: 'flag-overbudget-cost',
  osdkMetadata: $osdkMetadata,
};

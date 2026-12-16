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
    actualCostUsd: {
      displayName: 'ActualCostUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    allocationTimestamp: {
      displayName: 'AllocationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    budgetedCostUsd: {
      displayName: 'BudgetedCostUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    isOverbudget: {
      displayName: 'IsOverbudget';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    varianceUsd: {
      displayName: 'VarianceUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Flags a cost allocation record as overbudget when actual cost exceeds the budgeted amount.
   */
  export interface Params {
    readonly actualCostUsd: ActionParam.PrimitiveType<'double'>;

    readonly allocationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly budgetedCostUsd: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOverbudget: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly varianceUsd?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a cost allocation record as overbudget when actual cost exceeds the budgeted amount.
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
 * Flags a cost allocation record as overbudget when actual cost exceeds the budgeted amount.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} actualCostUsd
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocationTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} budgetedCostUsd
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOverbudget
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [varianceUsd]
 */
export interface flagOverbudgetCost extends ActionDefinition<flagOverbudgetCost.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagOverbudgetCost';
    description: 'Flags a cost allocation record as overbudget when actual cost exceeds the budgeted amount.';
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

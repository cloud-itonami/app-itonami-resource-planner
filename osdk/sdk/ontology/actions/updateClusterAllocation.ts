import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateClusterAllocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedCpuCores: {
      displayName: 'AllocatedCpuCores';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    allocatedMemoryGiB: {
      displayName: 'AllocatedMemoryGiB';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    clusterName: {
      displayName: 'ClusterName';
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
    regionCode: {
      displayName: 'RegionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCpuCores: {
      displayName: 'TotalCpuCores';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalMemoryGiB: {
      displayName: 'TotalMemoryGiB';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Updates the allocated CPU and memory figures on a compute cluster after a provisioning event.
   */
  export interface Params {
    readonly allocatedCpuCores?: ActionParam.PrimitiveType<'integer'> | null;

    readonly allocatedMemoryGiB?: ActionParam.PrimitiveType<'double'> | null;

    readonly clusterName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly totalCpuCores: ActionParam.PrimitiveType<'integer'>;

    readonly totalMemoryGiB?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the allocated CPU and memory figures on a compute cluster after a provisioning event.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateClusterAllocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateClusterAllocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the allocated CPU and memory figures on a compute cluster after a provisioning event.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [allocatedCpuCores]
 * @param {ActionParam.PrimitiveType<"double">} [allocatedMemoryGiB]
 * @param {ActionParam.PrimitiveType<"string">} clusterName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"integer">} totalCpuCores
 * @param {ActionParam.PrimitiveType<"double">} [totalMemoryGiB]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateClusterAllocation extends ActionDefinition<updateClusterAllocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateClusterAllocation';
    description: 'Updates the allocated CPU and memory figures on a compute cluster after a provisioning event.';
    displayName: 'Update Cluster Allocation';
    modifiedEntities: {
      ComputeCluster: {
        created: true;
        modified: false;
      };
    };
    parameters: updateClusterAllocation.ParamsDefinition;
    rid: 'ri.action.update-cluster-allocation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-cluster-allocation';

    signatures: updateClusterAllocation.Signatures;
  };
  apiName: 'updateClusterAllocation';
  type: 'action';
  unsanitizedApiName: 'update-cluster-allocation';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateClusterAllocation: updateClusterAllocation = {
  apiName: 'updateClusterAllocation',
  type: 'action',
  unsanitizedApiName: 'update-cluster-allocation',
  osdkMetadata: $osdkMetadata,
};

import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveWorkloadRequest {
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
    priorityTier: {
      displayName: 'PriorityTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedCpuCores: {
      displayName: 'RequestedCpuCores';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestedMemoryGiB: {
      displayName: 'RequestedMemoryGiB';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requestedStorageGiB: {
      displayName: 'RequestedStorageGiB';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    requestTitle: {
      displayName: 'RequestTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
   * Approves a pending workload request, setting isApproved to true and triggering downstream provisioning.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly priorityTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedCpuCores: ActionParam.PrimitiveType<'integer'>;

    readonly requestedMemoryGiB: ActionParam.PrimitiveType<'double'>;

    readonly requestedStorageGiB?: ActionParam.PrimitiveType<'double'> | null;

    readonly requestTitle: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a pending workload request, setting isApproved to true and triggering downstream provisioning.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveWorkloadRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveWorkloadRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a pending workload request, setting isApproved to true and triggering downstream provisioning.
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
 * @param {ActionParam.PrimitiveType<"string">} [priorityTier]
 * @param {ActionParam.PrimitiveType<"integer">} requestedCpuCores
 * @param {ActionParam.PrimitiveType<"double">} requestedMemoryGiB
 * @param {ActionParam.PrimitiveType<"double">} [requestedStorageGiB]
 * @param {ActionParam.PrimitiveType<"string">} requestTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveWorkloadRequest extends ActionDefinition<approveWorkloadRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveWorkloadRequest';
    description: 'Approves a pending workload request, setting isApproved to true and triggering downstream provisioning.';
    displayName: 'Approve Workload Request';
    modifiedEntities: {
      WorkloadRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: approveWorkloadRequest.ParamsDefinition;
    rid: 'ri.action.approve-workload-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-workload-request';

    signatures: approveWorkloadRequest.Signatures;
  };
  apiName: 'approveWorkloadRequest';
  type: 'action';
  unsanitizedApiName: 'approve-workload-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveWorkloadRequest: approveWorkloadRequest = {
  apiName: 'approveWorkloadRequest',
  type: 'action',
  unsanitizedApiName: 'approve-workload-request',
  osdkMetadata: $osdkMetadata,
};

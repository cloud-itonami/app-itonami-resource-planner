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
    estimatedCostUsd: {
      displayName: 'EstimatedCostUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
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
    requestedNodeCount: {
      displayName: 'RequestedNodeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requesterTeam: {
      displayName: 'RequesterTeam';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedTimestamp: {
      displayName: 'SubmittedTimestamp';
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
   * Approves a pending workload request, setting isApproved to true and transitioning it to the provisioning phase.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCostUsd: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedNodeCount: ActionParam.PrimitiveType<'integer'>;

    readonly requesterTeam: ActionParam.PrimitiveType<'string'>;

    readonly submittedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a pending workload request, setting isApproved to true and transitioning it to the provisioning phase.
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
 * Approves a pending workload request, setting isApproved to true and transitioning it to the provisioning phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedCostUsd
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} requestedNodeCount
 * @param {ActionParam.PrimitiveType<"string">} requesterTeam
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveWorkloadRequest extends ActionDefinition<approveWorkloadRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveWorkloadRequest';
    description: 'Approves a pending workload request, setting isApproved to true and transitioning it to the provisioning phase.';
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

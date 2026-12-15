import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ComputeCluster } from './ComputeCluster.js';
import type { CostAllocationRecord } from './CostAllocationRecord.js';
import type { ResourcePolicy } from './ResourcePolicy.js';
import type { ProvisioningRun } from './ProvisioningRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WorkloadRequest {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'priorityTier'
    | 'requestedCpuCores'
    | 'requestedMemoryGiB'
    | 'requestedStorageGiB'
    | 'requestTitle'
    | 'submittedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assignedWorkloads: ComputeCluster.ObjectSet;
    readonly governingPolicy: $SingleLinkAccessor<ResourcePolicy>;
    readonly sourceRequest: $SingleLinkAccessor<ProvisioningRun>;
    readonly workload: $SingleLinkAccessor<CostAllocationRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PriorityTier'
     */
    readonly priorityTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedCpuCores'
     */
    readonly requestedCpuCores: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedMemoryGiB'
     */
    readonly requestedMemoryGiB: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedStorageGiB'
     */
    readonly requestedStorageGiB: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestTitle'
     */
    readonly requestTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkloadRequest, WorkloadRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkloadRequest.Props = keyof WorkloadRequest.Props,
  > = $Osdk.Instance<WorkloadRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkloadRequest.Props = keyof WorkloadRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkloadRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkloadRequest';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkloadRequest.ObjectSet;
    props: WorkloadRequest.Props;
    linksType: WorkloadRequest.Links;
    strictProps: WorkloadRequest.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WorkloadRequest';
    description: 'A request for compute resources submitted by a product team or automated pipeline for a specific Itonami workload.';
    displayName: 'Workload Request';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedWorkloads: $ObjectMetadata.Link<ComputeCluster, true>;
      governingPolicy: $ObjectMetadata.Link<ResourcePolicy, false>;
      sourceRequest: $ObjectMetadata.Link<ProvisioningRun, false>;
      workload: $ObjectMetadata.Link<CostAllocationRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PriorityTier'
       */
      priorityTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedCpuCores'
       */
      requestedCpuCores: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedMemoryGiB'
       */
      requestedMemoryGiB: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedStorageGiB'
       */
      requestedStorageGiB: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestTitle'
       */
      requestTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WorkloadRequest';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkloadRequest = {
  type: 'object',
  apiName: 'WorkloadRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkloadRequest',
  },
} satisfies WorkloadRequest & { internalDoNotUseMetadata: { rid: string } } as WorkloadRequest;

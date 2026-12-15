import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WorkloadRequest } from './WorkloadRequest.js';
import type { CapacityForecast } from './CapacityForecast.js';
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

export namespace ComputeCluster {
  export type PropertyKeys =
    | 'allocatedCpuCores'
    | 'allocatedMemoryGiB'
    | 'clusterName'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'regionCode'
    | 'totalCpuCores'
    | 'totalMemoryGiB'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly forecastRecord: $SingleLinkAccessor<CapacityForecast>;
    readonly targetCluster: $SingleLinkAccessor<WorkloadRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocatedCpuCores'
     */
    readonly allocatedCpuCores: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AllocatedMemoryGiB'
     */
    readonly allocatedMemoryGiB: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClusterName'
     */
    readonly clusterName: $PropType['string'] | undefined;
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
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalCpuCores'
     */
    readonly totalCpuCores: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalMemoryGiB'
     */
    readonly totalMemoryGiB: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComputeCluster, ComputeCluster.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComputeCluster.Props = keyof ComputeCluster.Props,
  > = $Osdk.Instance<ComputeCluster, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComputeCluster.Props = keyof ComputeCluster.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComputeCluster extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComputeCluster';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComputeCluster.ObjectSet;
    props: ComputeCluster.Props;
    linksType: ComputeCluster.Links;
    strictProps: ComputeCluster.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ComputeCluster';
    description: 'A physical or virtual compute cluster within the Itonami cloud infrastructure capable of hosting workloads.';
    displayName: 'Compute Cluster';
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
      forecastRecord: $ObjectMetadata.Link<CapacityForecast, false>;
      targetCluster: $ObjectMetadata.Link<WorkloadRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocatedCpuCores'
       */
      allocatedCpuCores: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AllocatedMemoryGiB'
       */
      allocatedMemoryGiB: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClusterName'
       */
      clusterName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalCpuCores'
       */
      totalCpuCores: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalMemoryGiB'
       */
      totalMemoryGiB: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.ComputeCluster';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComputeCluster = {
  type: 'object',
  apiName: 'ComputeCluster',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComputeCluster',
  },
} satisfies ComputeCluster & { internalDoNotUseMetadata: { rid: string } } as ComputeCluster;

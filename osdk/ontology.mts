import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-resource-planner under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objWorkloadRequest = defineObject({
  apiName: "WorkloadRequest",
  displayName: "Workload Request",
  pluralDisplayName: "Workload Requests",
  description: "A request for compute resources submitted by a product team or automated pipeline for a specific Itonami workload.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestTitle: str(),
    requestedCpuCores: int(),
    requestedMemoryGiB: dbl(),
    requestedStorageGiB: dbl(),
    priorityTier: str(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComputeCluster = defineObject({
  apiName: "ComputeCluster",
  displayName: "Compute Cluster",
  pluralDisplayName: "Compute Clusters",
  description: "A physical or virtual compute cluster within the Itonami cloud infrastructure capable of hosting workloads.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clusterName: str(),
    regionCode: str(),
    totalCpuCores: int(),
    totalMemoryGiB: dbl(),
    allocatedCpuCores: int(),
    allocatedMemoryGiB: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapacityForecast = defineObject({
  apiName: "CapacityForecast",
  displayName: "Capacity Forecast",
  pluralDisplayName: "Capacity Forecasts",
  description: "A time-series forecast of future resource demand and supply balance for a given cluster or region.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    forecastHorizon: str(),
    predictedDemandCpuCores: int(),
    predictedDemandMemoryGiB: dbl(),
    supplyGapRatio: dbl(),
    confidenceScore: dbl(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCostAllocationRecord = defineObject({
  apiName: "CostAllocationRecord",
  displayName: "Cost Allocation Record",
  pluralDisplayName: "Cost Allocation Records",
  description: "A record tracking the cloud resource cost attributed to a specific workload or product line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    costCenterCode: str(),
    allocatedCostUsd: dbl(),
    billingPeriod: str(),
    isOverBudget: bool(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourcePolicy = defineObject({
  apiName: "ResourcePolicy",
  displayName: "Resource Policy",
  pluralDisplayName: "Resource Policys",
  description: "A governance policy defining allocation rules, quotas, and constraints for resource provisioning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    maxCpuCoresPerRequest: int(),
    maxMemoryGiBperRequest: dbl(),
    autoApprovalThreshold: dbl(),
    isActive: bool(),
    effectiveFrom: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisioningRun = defineObject({
  apiName: "ProvisioningRun",
  displayName: "Provisioning Run",
  pluralDisplayName: "Provisioning Runs",
  description: "An execution record of a resource provisioning operation that allocates compute resources to a workload request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    durationSeconds: int(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkloadAssignedToCluster = defineLink({
  apiName: "workloadAssignedToCluster",
  one: {
    object: objWorkloadRequest,
    metadata: {
      apiName: "assignedWorkloads",
      displayName: "assignedWorkloads",
      pluralDisplayName: "assignedWorkloads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeCluster,
    metadata: {
      apiName: "targetCluster",
      displayName: "targetCluster",
      pluralDisplayName: "targetCluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkForecastCoversCluster = defineLink({
  apiName: "forecastCoversCluster",
  one: {
    object: objCapacityForecast,
    metadata: {
      apiName: "coveredClusters",
      displayName: "coveredClusters",
      pluralDisplayName: "coveredClusters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeCluster,
    metadata: {
      apiName: "forecastRecord",
      displayName: "forecastRecord",
      pluralDisplayName: "forecastRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCostRecordForWorkload = defineLink({
  apiName: "costRecordForWorkload",
  one: {
    object: objCostAllocationRecord,
    metadata: {
      apiName: "costRecords",
      displayName: "costRecords",
      pluralDisplayName: "costRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkloadRequest,
    metadata: {
      apiName: "workload",
      displayName: "workload",
      pluralDisplayName: "workload",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsWorkload = defineLink({
  apiName: "policyGovernsWorkload",
  one: {
    object: objResourcePolicy,
    metadata: {
      apiName: "governedWorkloads",
      displayName: "governedWorkloads",
      pluralDisplayName: "governedWorkloads",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkloadRequest,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvisioningRunForRequest = defineLink({
  apiName: "provisioningRunForRequest",
  one: {
    object: objProvisioningRun,
    metadata: {
      apiName: "provisioningRuns",
      displayName: "provisioningRuns",
      pluralDisplayName: "provisioningRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkloadRequest,
    metadata: {
      apiName: "sourceRequest",
      displayName: "sourceRequest",
      pluralDisplayName: "sourceRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveWorkloadRequest = defineCreateObjectAction({
  objectType: objWorkloadRequest,
  apiName: "approve-workload-request",
  displayName: "Approve Workload Request",
  description: "Approves a pending workload request, setting isApproved to true and triggering downstream provisioning.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestTitle: reqStr(),
    requestedCpuCores: reqInt(),
    requestedMemoryGiB: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRejectWorkloadRequest = defineCreateObjectAction({
  objectType: objWorkloadRequest,
  apiName: "reject-workload-request",
  displayName: "Reject Workload Request",
  description: "Rejects a pending workload request with an optional reason, preventing resource allocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestTitle: reqStr(),
    requestedCpuCores: reqInt(),
    requestedMemoryGiB: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCapacityForecast = defineCreateObjectAction({
  objectType: objCapacityForecast,
  apiName: "generate-capacity-forecast",
  displayName: "Generate Capacity Forecast",
  description: "Creates a new capacity forecast record based on historical demand patterns and current cluster utilization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    forecastHorizon: reqStr(),
    predictedDemandCpuCores: reqInt(),
    predictedDemandMemoryGiB: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateClusterAllocation = defineCreateObjectAction({
  objectType: objComputeCluster,
  apiName: "update-cluster-allocation",
  displayName: "Update Cluster Allocation",
  description: "Updates the allocated CPU and memory figures on a compute cluster after a provisioning event.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clusterName: reqStr(),
    regionCode: reqStr(),
    totalCpuCores: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagOverbudgetCost = defineCreateObjectAction({
  objectType: objCostAllocationRecord,
  apiName: "flag-overbudget-cost",
  displayName: "Flag Overbudget Cost",
  description: "Marks a cost allocation record as overbudget when it exceeds the configured threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    costCenterCode: reqStr(),
    allocatedCostUsd: reqDbl(),
    billingPeriod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateResourcePolicy = defineCreateObjectAction({
  objectType: objResourcePolicy,
  apiName: "deactivate-resource-policy",
  displayName: "Deactivate Resource Policy",
  description: "Deactivates an active resource policy, halting automated approval and quota enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    maxCpuCoresPerRequest: reqInt(),
    maxMemoryGiBperRequest: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

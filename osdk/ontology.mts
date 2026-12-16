import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objComputeCluster = defineObject({
  apiName: "ComputeCluster",
  displayName: "Compute Cluster",
  pluralDisplayName: "Compute Clusters",
  description: "A physical or virtual compute cluster managed by the Itonami resource planner, representing a pool of allocatable nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clusterName: str(),
    regionCode: str(),
    totalCapacityNodes: int(),
    allocatedNodes: int(),
    lastProvisioningTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkloadRequest = defineObject({
  apiName: "WorkloadRequest",
  displayName: "Workload Request",
  pluralDisplayName: "Workload Requests",
  description: "A request to provision compute resources for a specific workload, subject to policy and budget governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterTeam: str(),
    requestedNodeCount: int(),
    estimatedCostUsd: dbl(),
    submittedTimestamp: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProvisioningRun = defineObject({
  apiName: "ProvisioningRun",
  displayName: "Provisioning Run",
  pluralDisplayName: "Provisioning Runs",
  description: "An execution record of a provisioning operation that allocates cluster resources to fulfill a workload request.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    startedTimestamp: ts(),
    completedTimestamp: ts(),
    nodesProvisioned: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourcePolicy = defineObject({
  apiName: "ResourcePolicy",
  displayName: "Resource Policy",
  pluralDisplayName: "Resource Policys",
  description: "A governance policy that constrains resource allocation, budget thresholds, and egress permissions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    maxNodesPerRequest: int(),
    budgetCeilingUsd: dbl(),
    isActive: bool(),
    effectiveTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapacityForecast = defineObject({
  apiName: "CapacityForecast",
  displayName: "Capacity Forecast",
  pluralDisplayName: "Capacity Forecasts",
  description: "A generated forecast of future cluster capacity needs based on historical workload patterns and growth trends.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    forecastHorizonDays: int(),
    predictedPeakNodes: int(),
    predictedAverageUtilization: dbl(),
    generatedTimestamp: ts(),
    confidenceScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCostAllocationRecord = defineObject({
  apiName: "CostAllocationRecord",
  displayName: "Cost Allocation Record",
  pluralDisplayName: "Cost Allocation Records",
  description: "A record tracking cost allocation against a workload request, including actual spend and overbudget flags.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actualCostUsd: dbl(),
    budgetedCostUsd: dbl(),
    isOverbudget: bool(),
    allocationTimestamp: ts(),
    varianceUsd: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClusterHostsWorkloadRequest = defineLink({
  apiName: "clusterHostsWorkloadRequest",
  one: {
    object: objComputeCluster,
    metadata: {
      apiName: "workloadRequests",
      displayName: "workloadRequests",
      pluralDisplayName: "workloadRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkloadRequest,
    metadata: {
      apiName: "hostingCluster",
      displayName: "hostingCluster",
      pluralDisplayName: "hostingCluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkloadRequestTriggersProvisioningRun = defineLink({
  apiName: "workloadRequestTriggersProvisioningRun",
  one: {
    object: objWorkloadRequest,
    metadata: {
      apiName: "provisioningRuns",
      displayName: "provisioningRuns",
      pluralDisplayName: "provisioningRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProvisioningRun,
    metadata: {
      apiName: "triggeringWorkloadRequest",
      displayName: "triggeringWorkloadRequest",
      pluralDisplayName: "triggeringWorkloadRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResourcePolicyGovernsWorkloadRequest = defineLink({
  apiName: "resourcePolicyGovernsWorkloadRequest",
  one: {
    object: objResourcePolicy,
    metadata: {
      apiName: "governedWorkloadRequests",
      displayName: "governedWorkloadRequests",
      pluralDisplayName: "governedWorkloadRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkloadRequest,
    metadata: {
      apiName: "governingResourcePolicy",
      displayName: "governingResourcePolicy",
      pluralDisplayName: "governingResourcePolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProvisioningRunProducesCostAllocation = defineLink({
  apiName: "provisioningRunProducesCostAllocation",
  one: {
    object: objProvisioningRun,
    metadata: {
      apiName: "costAllocationRecords",
      displayName: "costAllocationRecords",
      pluralDisplayName: "costAllocationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCostAllocationRecord,
    metadata: {
      apiName: "producingProvisioningRun",
      displayName: "producingProvisioningRun",
      pluralDisplayName: "producingProvisioningRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComputeClusterInformsCapacityForecast = defineLink({
  apiName: "computeClusterInformsCapacityForecast",
  one: {
    object: objComputeCluster,
    metadata: {
      apiName: "capacityForecasts",
      displayName: "capacityForecasts",
      pluralDisplayName: "capacityForecasts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCapacityForecast,
    metadata: {
      apiName: "sourceCluster",
      displayName: "sourceCluster",
      pluralDisplayName: "sourceCluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiResourcePlannerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiResourcePlannerGovernedRecords",
      displayName: "itonamiResourcePlannerGovernedRecords",
      pluralDisplayName: "itonamiResourcePlannerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeCluster,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiResourcePlannerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiResourcePlannerDomainItems",
      displayName: "itonamiResourcePlannerDomainItems",
      pluralDisplayName: "itonamiResourcePlannerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComputeCluster,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveWorkloadRequest = defineCreateObjectAction({
  objectType: objWorkloadRequest,
  apiName: "approve-workload-request",
  displayName: "Approve Workload Request",
  description: "Approves a pending workload request, setting isApproved to true and transitioning it to the provisioning phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterTeam: reqStr(),
    requestedNodeCount: reqInt(),
    estimatedCostUsd: reqDbl(),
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
  description: "Rejects a pending workload request, preventing further provisioning and recording the rejection rationale.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterTeam: reqStr(),
    requestedNodeCount: reqInt(),
    estimatedCostUsd: reqDbl(),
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
  description: "Deactivates an active resource policy, setting isActive to false and halting governance enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    maxNodesPerRequest: reqInt(),
    budgetCeilingUsd: reqDbl(),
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
  description: "Flags a cost allocation record as overbudget when actual cost exceeds the budgeted amount.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actualCostUsd: reqDbl(),
    budgetedCostUsd: reqDbl(),
    isOverbudget: reqBool(),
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
  description: "Generates a new capacity forecast for a compute cluster based on historical workload data and growth trends.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    forecastHorizonDays: reqInt(),
    predictedPeakNodes: reqInt(),
    predictedAverageUtilization: reqDbl(),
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
  description: "Updates the allocated node count on a compute cluster to reflect current provisioning state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    clusterName: reqStr(),
    regionCode: reqStr(),
    totalCapacityNodes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

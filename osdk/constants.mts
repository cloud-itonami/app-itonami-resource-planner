export const REPO_FULL_NAME = "cloud-itonami/app-itonami-resource-planner" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-resource-planner-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiresourceplanner" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiResourcePlanner" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Resource Planner" as const;
export const ONTOLOGY_SUMMARY = "Ontology for planning, allocating, and tracking cloud compute resources across Itonami product workloads with capacity forecasting and cost governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-resource-planner-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkloadRequest": "entityId",
  "ComputeCluster": "entityId",
  "CapacityForecast": "entityId",
  "CostAllocationRecord": "entityId",
  "ResourcePolicy": "entityId",
  "ProvisioningRun": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-workload-request": {
    "objectType": "WorkloadRequest",
    "primaryKey": "entityId"
  },
  "reject-workload-request": {
    "objectType": "WorkloadRequest",
    "primaryKey": "entityId"
  },
  "generate-capacity-forecast": {
    "objectType": "CapacityForecast",
    "primaryKey": "entityId"
  },
  "update-cluster-allocation": {
    "objectType": "ComputeCluster",
    "primaryKey": "entityId"
  },
  "flag-overbudget-cost": {
    "objectType": "CostAllocationRecord",
    "primaryKey": "entityId"
  },
  "deactivate-resource-policy": {
    "objectType": "ResourcePolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

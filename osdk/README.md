<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-resource-planner — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-resource-planner-v1`
- **Display Name**: Itonami Resource Planner
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiResourcePlannerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiResourcePlannerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ComputeCluster` (PK: `entityId`) — A physical or virtual compute cluster managed by the Itonami resource planner, representing a pool of allocatable nodes.
- `WorkloadRequest` (PK: `entityId`) — A request to provision compute resources for a specific workload, subject to policy and budget governance.
- `ProvisioningRun` (PK: `entityId`) — An execution record of a provisioning operation that allocates cluster resources to fulfill a workload request.
- `ResourcePolicy` (PK: `entityId`) — A governance policy that constrains resource allocation, budget thresholds, and egress permissions.
- `CapacityForecast` (PK: `entityId`) — A generated forecast of future cluster capacity needs based on historical workload patterns and growth trends.
- `CostAllocationRecord` (PK: `entityId`) — A record tracking cost allocation against a workload request, including actual spend and overbudget flags.

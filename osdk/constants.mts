export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0322" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-032-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.freshwateraquacultureoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0322" as const;
export const ONTOLOGY_DISPLAY_NAME = "Freshwater Aquaculture Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 0322 freshwater aquaculture farm coordination covering pond records, water quality, health concerns, operation scheduling, and supply ordering." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/freshwater-aquaculture-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PondRecord": "entityId",
  "WaterQualityReading": "entityId",
  "HealthConcernFlag": "entityId",
  "OperationSchedule": "entityId",
  "SupplyOrderProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-pond-stock-update": {
    "objectType": "PondRecord",
    "primaryKey": "entityId"
  },
  "record-water-quality-reading": {
    "objectType": "WaterQualityReading",
    "primaryKey": "entityId"
  },
  "flag-health-concern": {
    "objectType": "HealthConcernFlag",
    "primaryKey": "entityId"
  },
  "propose-operation-schedule": {
    "objectType": "OperationSchedule",
    "primaryKey": "entityId"
  },
  "submit-supply-order-proposal": {
    "objectType": "SupplyOrderProposal",
    "primaryKey": "entityId"
  },
  "escalate-health-concern-to-human": {
    "objectType": "HealthConcernFlag",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

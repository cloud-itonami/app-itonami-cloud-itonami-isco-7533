export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7533" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-753-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sewingembroideryworkshopscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7533" as const;
export const ONTOLOGY_DISPLAY_NAME = "Sewing & Embroidery Workshop Scheduling Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 7533 sewing/embroidery workshop scheduling, crew management, and supply-chain logistics coordination under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sewing-embroidery-workshop-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrew": "entityId",
  "SewingTask": "entityId",
  "SupplyOrder": "entityId",
  "HazardReport": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "SewingTask",
    "primaryKey": "entityId"
  },
  "fulfill-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "resolve-hazard-report": {
    "objectType": "HazardReport",
    "primaryKey": "entityId"
  },
  "activate-governor-policy": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

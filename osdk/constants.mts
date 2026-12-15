export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4416" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-441-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.personnelclerkrecords" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4416" as const;
export const ONTOLOGY_DISPLAY_NAME = "Personnel Clerk Records Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 4416 Personnel Clerks covering personnel files, onboarding, background checks, and governance decisions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/personnel-clerk-records-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PersonnelFile": "entityId",
  "PositionRecord": "entityId",
  "OnboardingRequest": "entityId",
  "BackgroundCheckRecord": "entityId",
  "GovernanceDecision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-onboarding-request": {
    "objectType": "OnboardingRequest",
    "primaryKey": "entityId"
  },
  "approve-background-check": {
    "objectType": "BackgroundCheckRecord",
    "primaryKey": "entityId"
  },
  "run-governance-pipeline": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "register-position": {
    "objectType": "PositionRecord",
    "primaryKey": "entityId"
  },
  "deactivate-personnel-file": {
    "objectType": "PersonnelFile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

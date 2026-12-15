export const REPO_FULL_NAME = "network-awai/app-mikurabe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-mikurabe-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.mikurabenarrativeframing" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMikurabe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mikurabe Comparative Narrative-Framing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for observing how public narrative topics are framed differently across source accounts, producing citation-grounded technique observations without standing opinions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mikurabe-narrative-framing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KawarabanMirror": "entityId",
  "KouhouBriefing": "entityId",
  "TopicCluster": "entityId",
  "FrameObservation": "entityId",
  "GovernorPhase": "entityId",
  "PublisherRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-mirror-source": {
    "objectType": "KawarabanMirror",
    "primaryKey": "entityId"
  },
  "ingest-kouhou-briefing": {
    "objectType": "KouhouBriefing",
    "primaryKey": "entityId"
  },
  "record-frame-observation": {
    "objectType": "FrameObservation",
    "primaryKey": "entityId"
  },
  "advance-governor-phase": {
    "objectType": "GovernorPhase",
    "primaryKey": "entityId"
  },
  "publish-observation-to-aozora": {
    "objectType": "PublisherRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

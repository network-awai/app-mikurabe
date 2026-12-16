export const REPO_FULL_NAME = "network-awai/app-mikurabe" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-mikurabe-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.mikurabenarrativeframing" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppMikurabe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mikurabe Comparative Narrative-Framing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for observing how public information sources frame the same topic differently, producing citation-grounded technique observations without standing opinions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "mikurabeNarrativeFramingToRepositoryAnchor",
    "fromObject": "FrameObservation",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "mikurabeNarrativeFramingToCanonicalParent",
    "fromObject": "FrameObservation",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/mikurabe-narrative-framing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FrameObservation": "observationId",
  "TopicCluster": "clusterId",
  "KawarabanMirror": "mirrorId",
  "KouhouBriefing": "briefingId",
  "GovernorPhase": "phaseId",
  "PublisherRecord": "publicationId"
} as const;
export const ACTION_BINDINGS = {
  "record-frame-observation": {
    "objectType": "FrameObservation",
    "primaryKey": "observationId"
  },
  "ingest-kouhou-briefing": {
    "objectType": "KouhouBriefing",
    "primaryKey": "briefingId"
  },
  "register-mirror-source": {
    "objectType": "KawarabanMirror",
    "primaryKey": "mirrorId"
  },
  "advance-governor-phase": {
    "objectType": "GovernorPhase",
    "primaryKey": "phaseId"
  },
  "publish-observation-to-aozora": {
    "objectType": "PublisherRecord",
    "primaryKey": "publicationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

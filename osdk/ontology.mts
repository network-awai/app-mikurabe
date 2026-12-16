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

export const objFrameObservation = defineObject({
  apiName: "FrameObservation",
  displayName: "Frame Observation",
  pluralDisplayName: "Frame Observations",
  description: "A citation-grounded observation about how a topic was framed across compared sources, never asserting what happened or expressing opinion.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    framingTechnique: str(),
    confidenceScore: dbl(),
    isPublished: bool(),
    observedAt: ts(),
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

export const objTopicCluster = defineObject({
  apiName: "TopicCluster",
  displayName: "Topic Cluster",
  pluralDisplayName: "Topic Clusters",
  description: "A group of N already-public kawaraban mirror articles or kouhou briefings on the same official announcement, grouped by mention-edge or section-route graph.",
  primaryKeyPropertyApiName: "clusterId",
  titlePropertyApiName: "clusterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    clusterId: str(),
    clusterLabel: str(),
    sourceCount: int(),
    isActive: bool(),
    observationId: str(),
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

export const objKawarabanMirror = defineObject({
  apiName: "KawarabanMirror",
  displayName: "Kawaraban Mirror",
  pluralDisplayName: "Kawaraban Mirrors",
  description: "A passive mirror of a public kawaraban article ingested from etzhayyim/com-etzhayyim-kawaraban as a comparison source.",
  primaryKeyPropertyApiName: "mirrorId",
  titlePropertyApiName: "mirrorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    mirrorId: str(),
    sourceDid: str(),
    mirrorUrl: str(),
    isVerified: bool(),
    mirroredAt: ts(),
    clusterId: str(),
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

export const objKouhouBriefing = defineObject({
  apiName: "KouhouBriefing",
  displayName: "Kouhou Briefing",
  pluralDisplayName: "Kouhou Briefings",
  description: "An official government briefing ingested as a comparison source for narrative-framing observation.",
  primaryKeyPropertyApiName: "briefingId",
  titlePropertyApiName: "briefingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    briefingId: str(),
    issuingAgency: str(),
    briefingText: str(),
    isIngested: bool(),
    ingestedAt: ts(),
    clusterId: str(),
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

export const objGovernorPhase = defineObject({
  apiName: "GovernorPhase",
  displayName: "Governor Phase",
  pluralDisplayName: "Governor Phases",
  description: "A phase in the mikurabe governor lifecycle governing the transition from observation to publication.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    isCurrent: bool(),
    enteredAt: ts(),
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

export const objPublisherRecord = defineObject({
  apiName: "PublisherRecord",
  displayName: "Publisher Record",
  pluralDisplayName: "Publisher Records",
  description: "A record of a publication event to app-aozora collection com.etzhayyim.apps.mikurabe.frameObservation.",
  primaryKeyPropertyApiName: "publicationId",
  titlePropertyApiName: "publicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    publicationId: str(),
    targetCollection: str(),
    publishedAt: ts(),
    publicationStatus: str(),
    observationId: str(),
    phaseId: str(),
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

export const linkClusterContainsMirror = defineLink({
  apiName: "clusterContainsMirror",
  one: {
    object: objTopicCluster,
    metadata: {
      apiName: "mirrors",
      displayName: "mirrors",
      pluralDisplayName: "mirrors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKawarabanMirror,
    metadata: {
      apiName: "cluster",
      displayName: "cluster",
      pluralDisplayName: "cluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "clusterId",
});

export const linkClusterContainsBriefing = defineLink({
  apiName: "clusterContainsBriefing",
  one: {
    object: objTopicCluster,
    metadata: {
      apiName: "briefings",
      displayName: "briefings",
      pluralDisplayName: "briefings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouhouBriefing,
    metadata: {
      apiName: "cluster",
      displayName: "cluster",
      pluralDisplayName: "cluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "clusterId",
});

export const linkObservationDerivedFromCluster = defineLink({
  apiName: "observationDerivedFromCluster",
  one: {
    object: objFrameObservation,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTopicCluster,
    metadata: {
      apiName: "sourceCluster",
      displayName: "sourceCluster",
      pluralDisplayName: "sourceCluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkObservationPublishedVia = defineLink({
  apiName: "observationPublishedVia",
  one: {
    object: objFrameObservation,
    metadata: {
      apiName: "publicationRecords",
      displayName: "publicationRecords",
      pluralDisplayName: "publicationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublisherRecord,
    metadata: {
      apiName: "sourceObservation",
      displayName: "sourceObservation",
      pluralDisplayName: "sourceObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkGovernorPhaseGatesPublication = defineLink({
  apiName: "governorPhaseGatesPublication",
  one: {
    object: objGovernorPhase,
    metadata: {
      apiName: "gatedPublications",
      displayName: "gatedPublications",
      pluralDisplayName: "gatedPublications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublisherRecord,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "mikurabeNarrativeFramingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "mikurabeNarrativeFramingGovernedRecords",
      displayName: "mikurabeNarrativeFramingGovernedRecords",
      pluralDisplayName: "mikurabeNarrativeFramingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrameObservation,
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
  apiName: "mikurabeNarrativeFramingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "mikurabeNarrativeFramingDomainItems",
      displayName: "mikurabeNarrativeFramingDomainItems",
      pluralDisplayName: "mikurabeNarrativeFramingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFrameObservation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordFrameObservation = defineCreateObjectAction({
  objectType: objFrameObservation,
  apiName: "record-frame-observation",
  displayName: "Record Frame Observation",
  description: "Records a new citation-grounded narrative-framing observation from a topic cluster comparison.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    framingTechnique: reqStr(),
    confidenceScore: reqDbl(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestKouhouBriefing = defineCreateObjectAction({
  objectType: objKouhouBriefing,
  apiName: "ingest-kouhou-briefing",
  displayName: "Ingest Kouhou Briefing",
  description: "Ingests an official government briefing as a comparison source into the ontology.",
  status: "active",
  parameterConfiguration: {
    briefingId: reqStr(),
    issuingAgency: reqStr(),
    briefingText: reqStr(),
    isIngested: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMirrorSource = defineCreateObjectAction({
  objectType: objKawarabanMirror,
  apiName: "register-mirror-source",
  displayName: "Register Mirror Source",
  description: "Registers a new kawaraban mirror article as a passive comparison source.",
  status: "active",
  parameterConfiguration: {
    mirrorId: reqStr(),
    sourceDid: reqStr(),
    mirrorUrl: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceGovernorPhase = defineCreateObjectAction({
  objectType: objGovernorPhase,
  apiName: "advance-governor-phase",
  displayName: "Advance Governor Phase",
  description: "Advances the governor lifecycle to the next phase (OBSERVE → VALIDATE_ONLY → VALIDATE_AND_EXECUTE).",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    isCurrent: reqBool(),
    enteredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishObservationToAozora = defineCreateObjectAction({
  objectType: objPublisherRecord,
  apiName: "publish-observation-to-aozora",
  displayName: "Publish Observation to Aozora",
  description: "Executes publication of a validated frame observation to the app-aozora collection.",
  status: "active",
  parameterConfiguration: {
    publicationId: reqStr(),
    targetCollection: reqStr(),
    publishedAt: reqTs(),
    publicationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

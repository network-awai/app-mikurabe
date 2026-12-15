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
  description: "Common governed interface for network-awai/app-mikurabe under ADR-2608130100 and ADR-0093.",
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

export const objKawarabanMirror = defineObject({
  apiName: "KawarabanMirror",
  displayName: "Kawaraban Mirror Article",
  pluralDisplayName: "Kawaraban Mirror Articles",
  description: "A publicly published mirror article from a kawaraban source account, grouped by mention-edge or section-route graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceAccountDid: str(),
    publicationTimestamp: ts(),
    topicClusterId: str(),
    sectionRoute: str(),
    isPubliclyAccessible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKouhouBriefing = defineObject({
  apiName: "KouhouBriefing",
  displayName: "Kouhou Briefing",
  pluralDisplayName: "Kouhou Briefings",
  description: "A briefing document issued by a public-information actor regarding an official announcement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    issuingActorDid: str(),
    announcementRef: str(),
    briefingTimestamp: ts(),
    topicClusterId: str(),
    framingTechniqueCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTopicCluster = defineObject({
  apiName: "TopicCluster",
  displayName: "Topic Cluster",
  pluralDisplayName: "Topic Clusters",
  description: "A grouping of related kawaraban mirrors or kouhou briefings on the same public topic or official announcement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    clusterLabel: str(),
    sourceCount: int(),
    firstObservationTimestamp: ts(),
    lastObservationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFrameObservation = defineObject({
  apiName: "FrameObservation",
  displayName: "Frame Observation",
  pluralDisplayName: "Frame Observations",
  description: "A citation-grounded observation about how a topic was framed across compared sources, published to app-aozora.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    topicClusterId: str(),
    observedTechnique: str(),
    citationAnchor: str(),
    observationTimestamp: ts(),
    confidenceScore: dbl(),
    isPublishedToAozora: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPhase = defineObject({
  apiName: "GovernorPhase",
  displayName: "Governor Phase",
  pluralDisplayName: "Governor Phases",
  description: "A lifecycle phase in the mikurabe governor pipeline, tracking the state of observation processing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseEnteredTimestamp: ts(),
    phaseCompletedTimestamp: ts(),
    isPoisoned: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublisherRecord = defineObject({
  apiName: "PublisherRecord",
  displayName: "Publisher Record",
  pluralDisplayName: "Publisher Records",
  description: "A record of a published frame observation sent to the app-aozora collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationId: str(),
    targetCollection: str(),
    publishTimestamp: ts(),
    publishStatus: str(),
    actorDid: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkClusteredMirrors = defineLink({
  apiName: "clusteredMirrors",
  one: {
    object: objTopicCluster,
    metadata: {
      apiName: "clusteredMirrors",
      displayName: "clusteredMirrors",
      pluralDisplayName: "clusteredMirrors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKawarabanMirror,
    metadata: {
      apiName: "parentCluster",
      displayName: "parentCluster",
      pluralDisplayName: "parentCluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClusteredBriefings = defineLink({
  apiName: "clusteredBriefings",
  one: {
    object: objTopicCluster,
    metadata: {
      apiName: "clusteredBriefings",
      displayName: "clusteredBriefings",
      pluralDisplayName: "clusteredBriefings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouhouBriefing,
    metadata: {
      apiName: "parentCluster",
      displayName: "parentCluster",
      pluralDisplayName: "parentCluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObservedInCluster = defineLink({
  apiName: "observedInCluster",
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
      apiName: "parentCluster",
      displayName: "parentCluster",
      pluralDisplayName: "parentCluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublishedAsRecord = defineLink({
  apiName: "publishedAsRecord",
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
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedPhase = defineLink({
  apiName: "governedPhase",
  one: {
    object: objTopicCluster,
    metadata: {
      apiName: "governedPhases",
      displayName: "governedPhases",
      pluralDisplayName: "governedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorPhase,
    metadata: {
      apiName: "parentCluster",
      displayName: "parentCluster",
      pluralDisplayName: "parentCluster",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMirrorSource = defineCreateObjectAction({
  objectType: objKawarabanMirror,
  apiName: "register-mirror-source",
  displayName: "Register Mirror Source",
  description: "Registers a new publicly accessible kawaraban mirror article into the observation pipeline, validating its DID and public accessibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceAccountDid: reqStr(),
    publicationTimestamp: reqTs(),
    topicClusterId: reqStr(),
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
  description: "Ingests a new kouhou briefing from a public-information actor, linking it to an existing topic cluster by announcement reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    issuingActorDid: reqStr(),
    announcementRef: reqStr(),
    briefingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFrameObservation = defineCreateObjectAction({
  objectType: objFrameObservation,
  apiName: "record-frame-observation",
  displayName: "Record Frame Observation",
  description: "Records a citation-grounded narrative framing technique observation for a topic cluster, computing a confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    topicClusterId: reqStr(),
    observedTechnique: reqStr(),
    citationAnchor: reqStr(),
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
  description: "Transitions the governor pipeline to the next phase for a topic cluster, detecting and flagging poisoned states.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseEnteredTimestamp: reqTs(),
    phaseCompletedTimestamp: reqTs(),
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
  description: "Publishes a completed frame observation to the app-aozora collection com.etzhayyim.apps.mikurabe.frameObservation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationId: reqStr(),
    targetCollection: reqStr(),
    publishTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

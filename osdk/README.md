<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-mikurabe — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-mikurabe-v1`
- **Display Name**: Mikurabe Comparative Narrative-Framing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `mikurabeNarrativeFramingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `mikurabeNarrativeFramingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FrameObservation` (PK: `observationId`) — A citation-grounded observation about how a topic was framed across compared sources, never asserting what happened or expressing opinion.
- `TopicCluster` (PK: `clusterId`) — A group of N already-public kawaraban mirror articles or kouhou briefings on the same official announcement, grouped by mention-edge or section-route graph.
- `KawarabanMirror` (PK: `mirrorId`) — A passive mirror of a public kawaraban article ingested from etzhayyim/com-etzhayyim-kawaraban as a comparison source.
- `KouhouBriefing` (PK: `briefingId`) — An official government briefing ingested as a comparison source for narrative-framing observation.
- `GovernorPhase` (PK: `phaseId`) — A phase in the mikurabe governor lifecycle governing the transition from observation to publication.
- `PublisherRecord` (PK: `publicationId`) — A record of a publication event to app-aozora collection com.etzhayyim.apps.mikurabe.frameObservation.

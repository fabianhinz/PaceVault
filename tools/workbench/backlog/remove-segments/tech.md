# Remove segments: tech

Paths marked "deleted" exist today and are removed by this item. Exact line ranges per file: `research/inventory.md`. `packages/ui` keeps all its code (Q4); only the `best` colour is renamed to `highlight` (Q9), the database version stays 5 (Q2).

## Data flow

What is cut (dashed) and what stays.

```mermaid
flowchart LR
  records[("IndexedDB session-records")] --> sessionPage["session page · charts · laps"]
  records -.-> matcher["segments.worker<br/>segmentMatching · engine/segments.ts"]
  kvSegments[("kv · store-segments")] -.-> segmentsStore["store/segments.ts"]
  segmentsStore -.-> matcher
  matcher -.-> passes[("IndexedDB segment-passes")]
  passes -.-> segmentUi["Segments tab · segment page<br/>segments row on the session page"]
  segmentsStore -.-> segmentUi
  segmentUi -.-> map["map: segment layers · scenes · camera fit"]
  sessionPage --> mapStays["map: session · lap · trip · studio layers"]
  leftover["stays on disk, unread (Q2)"] -.- passes
  leftover -.- kvSegments
```

## Modules

```mermaid
flowchart TB
  subgraph UI["UI · components, pages"]
    dashboard["dashboard/index.tsx"]:::mod
    sessionParts["sessions/session · sessions/charts"]:::mod
    mapBackground["mapBackground/*"]:::mod
    segmentsFeature["components/segments/ · SegmentDetailPage"]:::gone
  end
  subgraph ROUTING["routing"]
    registry["pageRegistry.ts · AppRoutes.tsx · urlQuery.ts"]:::mod
    dashboardTab["dashboardTab.ts"]:::gone
  end
  subgraph STORE["store"]
    mapFocus["mapFocus.ts"]:::mod
    segmentStores["segments.ts · segmentFocus.ts"]:::gone
  end
  subgraph LIB["lib · queries · mutations"]
    db["storage/db.ts · storageBreakdown.ts"]:::mod
    analysis["analysis/movingTime.ts · laps.ts"]:::mod
    segmentLib["segmentMatching · segmentPrefilter · workers/segments* · queries/segments · mutations/segments"]:::gone
  end
  subgraph ENG["engine · testing · i18n"]
    engineSegments["engine/src/segments.ts · testing/src/segments.ts"]:::gone
    messages["i18n messages · testing/src/series.ts"]:::mod
  end
  subgraph KIT["packages/ui · nothing deleted (Q4)"]
    kit["theme.css · tokens.ts · pvPlotStrip/: best → highlight (Q9)"]:::mod
  end
  dashboard --> registry
  sessionParts --> db
  mapBackground --> mapFocus
  classDef mod stroke:#8b8f9a,stroke-width:2px
  classDef gone stroke:#f87171,stroke-dasharray:4 3
```

## Components

```mermaid
flowchart TB
  Dashboard["Dashboard"]:::uimod -.-> SegmentsTab["SegmentsTab"]:::gone
  Routes["AppRoutes"]:::uimod -.-> SegmentDetailPage["SegmentDetailPage"]:::gone
  SessionSummaryCard["SessionSummaryCard"]:::uimod -.-> SegmentsRow["SegmentsRow"]:::gone
  SessionChartsExplorer["SessionChartsExplorer"]:::uimod -.-> SaveSegmentPill["SaveSegmentPill"]:::gone
  SessionActionsMenu["SessionActionsMenu"]:::uimod -.-> CreateSegmentDialog["CreateSegmentDialog"]:::gone
  DeleteSessionDialog["DeleteSessionDialog"]:::uimod -.-> SegmentCompactItem["SegmentCompactItem"]:::gone
  DeckGLOverlay["DeckGLOverlay"]:::uimod -.-> SegmentLayers["useSegmentLayers"]:::gone
  classDef uimod stroke:#8b8f9a,stroke-width:2px
  classDef gone stroke:#f87171,stroke-dasharray:4 3
```

## Files

### New

None.

### Changed

Deleted, feature:

- `apps/web/src/components/segments/`: deleted (47 files)
- `apps/web/src/components/mapBackground/hooks/useSegmentLayers.ts`: deleted
- `apps/web/src/components/mapBackground/hooks/useSegmentMapTracks.ts`: deleted
- `apps/web/src/components/sessions/session/SegmentRideRail.tsx`: deleted
- `apps/web/src/components/sessions/session/SegmentsRow.tsx`: deleted
- `apps/web/src/components/sessions/session/SessionSegmentItem.tsx`: deleted
- `apps/web/src/components/sessions/session/SessionSegmentList.tsx`: deleted
- `apps/web/src/lib/analysis/segmentMatching.ts`: deleted
- `apps/web/src/lib/analysis/segmentPrefilter.ts`: deleted
- `apps/web/src/lib/debug/segmentMetrics.ts`: deleted
- `apps/web/src/lib/workers/segments.worker.ts`: deleted
- `apps/web/src/lib/workers/segmentsContract.ts`: deleted
- `apps/web/src/microcopy/segments.ts`: deleted
- `apps/web/src/mutations/segments/`: deleted
- `apps/web/src/queries/segments/`: deleted
- `apps/web/src/pages/SegmentDetailPage.tsx`: deleted
- `apps/web/src/store/segments.ts`: deleted
- `apps/web/src/store/segmentFocus.ts`: deleted
- `packages/engine/src/segments.ts`: deleted
- `packages/testing/src/segments.ts`: deleted

Deleted, orphans:

- `apps/web/src/queries/sessions/useSessionRecordSlices.ts`: deleted, no importer left
- `apps/web/src/routing/dashboardTab.ts`: deleted

Deleted, tests:

- `apps/web/e2e/segments.spec.ts`: deleted
- `apps/web/tests/factories/segments.ts`: deleted
- `apps/web/tests/components/segments/`: deleted (15 specs)
- `apps/web/tests/components/sessions/session/SegmentsRow.spec.tsx`: deleted
- `apps/web/tests/components/sessions/session/SessionActionsMenu.spec.tsx`: deleted, every case tests a segment menu entry
- `apps/web/tests/lib/analysis/segmentMatching.integration.spec.ts`: deleted
- `apps/web/tests/lib/analysis/segmentMatching.spec.ts`: deleted
- `apps/web/tests/lib/analysis/segmentPrefilter.spec.ts`: deleted
- `apps/web/tests/lib/storage/db.segments.integration.spec.ts`: deleted
- `apps/web/tests/lib/workers/segmentsContract.spec.ts`: deleted
- `apps/web/tests/store/segments.spec.ts`: deleted
- `apps/web/tests/routing/dashboardTab.spec.ts`: deleted
- `packages/engine/tests/segments.spec.ts`: deleted
- `packages/engine/tests/segments.perf.spec.ts`: deleted

Edited, entry points and routing:

- `apps/web/src/components/dashboard/index.tsx`: tab shell and Segments tab out
- `apps/web/src/components/dashboard/DashboardZoomReset.tsx`: `pinning` out
- `apps/web/src/routing/AppRoutes.tsx`: segment route out
- `apps/web/src/routing/pageRegistry.ts`: `segmentDetail` out, `withQuery` folded back into `withTab`; `dashboard` takes no params
- `apps/web/src/routing/urlQuery.ts`: `from` key out
- `apps/web/src/components/layout/DockTabs.tsx`: `segmentDetail` row out
- `apps/web/src/main.tsx`: segments store rehydrate out

Edited, session page:

- `apps/web/src/components/sessions/session/SessionSummaryCard.tsx`: segments row out
- `apps/web/src/components/sessions/session/SessionActionsMenu.tsx`: reference entry and create dialog out
- `apps/web/src/components/sessions/session/DeleteSessionDialog.tsx`: segment list out
- `apps/web/src/mutations/sessions/useDeleteSessionMutation.ts`: takes `{ sessionId }` again (Q8)
- `apps/web/src/components/sessions/charts/SessionChartsExplorer.tsx`: Save-segment pill out
- `apps/web/src/components/sessions/charts/railRange.ts`: `recordSpanOfMinutes` out
- `apps/web/src/components/charts/SeriesRail.tsx`: `notePlacement` pass-through out

Edited, map:

- `apps/web/src/components/mapBackground/DeckGLOverlay.tsx`: segment layers out
- `apps/web/src/components/mapBackground/mapScene.ts`: `segmentTab`, `segmentPage`, `sceneSegmentId`, `sceneHoveredSpan` out
- `apps/web/src/components/mapBackground/mapCamera.ts`: `segment` target and fit out
- `apps/web/src/components/mapBackground/trackColors.ts`: `segmentTrackMetres`, `bestMarker` out
- `apps/web/src/components/mapBackground/hooks/useMapScene.ts`: segment route inputs out
- `apps/web/src/components/mapBackground/hooks/useMapCameraTarget.ts`: segment cases out
- `apps/web/src/components/mapBackground/hooks/useMapCameraInputs.ts`: `segmentBounds` out
- `apps/web/src/components/mapBackground/hooks/useMapCameraEffect.ts`: `segment` fit out
- `apps/web/src/components/mapBackground/hooks/useMapTracks.ts`: segment scene rows out
- `apps/web/src/components/mapBackground/hooks/useTrackLayers.ts`: segment scene rows and hover dimming out
- `apps/web/src/components/mapBackground/hooks/useLapLayers.ts`: span hover out
- `apps/web/src/components/mapBackground/hooks/useTerrainLapStateEffect.ts`: span hover out
- `apps/web/src/store/mapFocus.ts`: hover kinds `segment`, `segmentSpan` out

Edited, storage, lib, debug:

- `apps/web/src/lib/storage/db.ts`: `segment-passes` schema entry and accessors and upgrade step 5 out, version stays 5
- `apps/web/src/lib/storage/storageBreakdown.ts`: `segment-passes` row out
- `apps/web/src/components/settings/deleteAllData.ts`: segment cleanup out
- `apps/web/src/types.ts`: `QueryResults.segmentPasses` out
- `apps/web/src/lib/debug/pvDebug.ts`: `segmentMetrics` command out
- `apps/web/src/lib/analysis/movingTime.ts`: `movingClock`, `movingSecondsAt` out
- `apps/web/src/lib/analysis/laps.ts`: `recordSpanBetween` out; `RecordSpan` stays
- `apps/web/src/lib/format/formatters.ts`: `formatSignedRaceTime`, date modes `'day-month'` and `'year'` out
- `apps/web/e2e/helpers/seed.ts`: no `segment-passes` store

Edited, packages:

- `packages/i18n/messages/en.json`: 32 keys out
- `packages/i18n/messages/de.json`: 32 keys out
- `packages/testing/src/series.ts`: `gpsPathRecordSeries` and its helpers out

Edited, kit rename (Q9):

- `packages/ui/src/theme.css`: `--color-best` → `--color-highlight`
- `packages/ui/src/lib/tokens.ts`: `best` → `highlight`
- `packages/ui/src/components/pvPlotStrip/types.ts`: tone `'highlight'`
- `packages/ui/src/components/pvPlotStrip/PvPlotStripTile.tsx`: state `highlightPressed`, highlight classes
- `packages/ui/src/components/pvPlotStrip/PvPlotStripMarker.tsx`: `text-highlight`
- `packages/ui/tests/components/pvPlotStrip/PvPlotStripTile.spec.ts`: tone `'highlight'`

Edited, specs:

- `apps/web/tests/components/mapBackground/hooks/useMapHover.integration.spec.ts`: hovers a session instead of a segment
- `apps/web/tests/components/mapBackground/hooks/useMapTracks.integration.spec.ts`: segment-page case out
- `apps/web/tests/components/mapBackground/mapScene.integration.spec.tsx`: segment scenarios out
- `apps/web/tests/components/sessions/session/DeleteSessionDialog.spec.tsx`: segment cases replaced by one delete case
- `apps/web/tests/lib/storage/db.integration.spec.ts`: store list
- `apps/web/tests/routing/pageRegistry.spec.ts`: segment URLs out
- `apps/web/tests/routing/useRouteMatch.spec.ts`: rewritten against a session URL
- `apps/web/tests/store/mapFocus.spec.ts`: hovers a session instead of a segment
- `apps/web/tests/lib/analysis/movingTime.spec.ts`: `movingClock` cases out
- `apps/web/tests/lib/format/formatters.spec.ts`: `formatSignedRaceTime` cases out

Edited, docs and backlog:

- `apps/web/CLAUDE.md`: `segment-passes` out of the storage row
- `packages/engine/SOURCES.md`: `segments.ts` row out
- `packages/testing/CLAUDE.md`: `gpsPathRecordSeries` sentence out
- `tools/workbench/backlog/durability/plan.md`: segment references out
- `tools/workbench/backlog/durability/research/fatigue-resistance.md`: trimmed to the science summary, retitled
- `tools/workbench/backlog/chart-touch-zoom/plan.md`: segment clause out
- `tools/workbench/backlog/e2e-speed/plan.md`: segment references out, re-measure note
- `tools/workbench/backlog/coach-rationale-raw-keys/plan.md`: provenance notes out
- `tools/workbench/backlog/wireframe-first-explore/plan.md`: dangling mockup path out

## Interfaces

```ts
// apps/web/src/mutations/sessions/useDeleteSessionMutation.ts
export const useDeleteSessionMutation: () => UseMutationResult<void, Error, { sessionId: string }>;

// apps/web/src/routing/pageRegistry.ts
type NoParams = Record<string, never>;
dashboard: (_params: NoParams) => '/';

// apps/web/src/routing/urlQuery.ts
SUPPORTED_QUERY = { id: 'id', tab: 'tab' };

// apps/web/src/components/mapBackground/mapCamera.ts, apps/web/src/lib/format/formatters.ts
// MapCameraTarget and MapCameraFit lose 'segment'; DateFormatMode loses 'day-month' and 'year'

// apps/web/src/store/mapFocus.ts
export type MapHoverTarget = { kind: 'session'; id: string } | { kind: 'studioRoute'; id: string };

// apps/web/src/components/mapBackground/mapScene.ts
export type MapScene =
  | { kind: 'overview'; key: string }
  | { kind: 'trip'; key: string; sessionIds: string[] }
  | { kind: 'session'; key: string; sessionId: string }
  | { kind: 'studioTab'; key: string }
  | { kind: 'studioRoute'; key: string; routeId: string };
```

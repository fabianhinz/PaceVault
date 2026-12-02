# Removal inventory: segments feature (#74, 156f101)

Verified against the working tree on `main` (HEAD 35fbd26) on 2026-12-02. Every path is repo-relative; every line number was read from the current file. Method: an import graph over `apps/`, `packages/`, `tools/` (regex-resolved `@/`, `@pacevault/*`, `@tests`, `@testUtils`, relative, `new URL(...)`, `vi.mock`), seeded with the segment-only files, closed over "every non-test importer is deleted", then checked symbol by symbol with `git grep` and `git show 156f101 -- <file>`.

Counts: section 1 = 92 files to delete (64 app source, 2 packages, 26 tests/factories/e2e). Section 2 = 41 files to edit (31 source/e2e, 8 specs, 2 message files) plus 3 doc files in section 6. Section 3 = 13 more files to delete (10 source, 3 specs; 2 more with D2), 17 symbol-level cuts in 14 further source files and 5 specs, 16 candidates checked and kept. Section 5 = 32 message keys.

## 1. Delete whole

### App source (64)

- `apps/web/src/components/segments/` — the whole folder, 47 files: `BestCrown.tsx`, `BestHighlight.tsx`, `CreateSegmentDialog.tsx`, `DeleteSegmentDialog.tsx`, `PassItem.tsx`, `PassStrip.tsx`, `PassStripSkeleton.tsx`, `PassTile.tsx`, `SaveSegmentPill.tsx`, `SegmentActionsMenu.tsx`, `SegmentCompactItem.tsx`, `SegmentDetail.tsx`, `SegmentHeader.tsx`, `SegmentItem.tsx`, `SegmentItemSkeleton.tsx`, `SegmentNameDialog.tsx`, `SegmentPassesNote.tsx`, `SegmentPeek.tsx`, `SegmentsEmpty.tsx`, `SegmentsTab.tsx`, `index.tsx`, `segmentCreation.ts`, `segmentFacts.ts`, `segmentFilter.ts`, `segmentPasses.ts`, `segmentsSnackbars.ts`, `types.ts`, `charts/SegmentChannelChart.tsx`, `charts/SegmentChannelRail.tsx`, `charts/SegmentChartsExplorer.tsx`, `charts/SegmentExplorerFrame.tsx`, `charts/segmentChannels.ts`, `charts/segmentChartRows.ts`, `charts/segmentExplorerHover.ts`, `charts/hooks/useSegmentChartRows.ts`, `hooks/useClearExplorerMarkersEffect.ts`, `hooks/useFilteredSegments.ts`, `hooks/useListExpansion.ts`, `hooks/useReferenceSegmentMenuEntry.ts`, `hooks/useSaveSegment.ts`, `hooks/useSegmentDetail.ts`, `hooks/useSegmentPassSelection.ts`, `hooks/useSegmentTitle.ts`, `hooks/useSegments.ts`, `hooks/useSessionReferenceSegment.ts`, `hooks/useSessionSegments.ts`, `hooks/useSimilarSegment.ts`.
  - `hooks/useListExpansion.ts` is generic by name, but its only importer outside the folder is `apps/web/src/components/sessions/session/SessionSegmentList.tsx:8` (deleted below) → goes with the folder.
- `apps/web/src/components/mapBackground/hooks/useSegmentLayers.ts`
- `apps/web/src/components/mapBackground/hooks/useSegmentMapTracks.ts`
- `apps/web/src/components/sessions/session/SegmentRideRail.tsx`
- `apps/web/src/components/sessions/session/SegmentsRow.tsx`
- `apps/web/src/components/sessions/session/SessionSegmentItem.tsx`
- `apps/web/src/components/sessions/session/SessionSegmentList.tsx`
- `apps/web/src/lib/analysis/segmentMatching.ts`
- `apps/web/src/lib/analysis/segmentPrefilter.ts`
- `apps/web/src/lib/debug/segmentMetrics.ts`
- `apps/web/src/lib/workers/segments.worker.ts` (only spawned at `apps/web/src/queries/segments/useSegmentPasses.ts:45`)
- `apps/web/src/lib/workers/segmentsContract.ts`
- `apps/web/src/microcopy/segments.ts`
- `apps/web/src/mutations/segments/useDeleteSegmentMutation.ts` (folder `mutations/segments/` goes)
- `apps/web/src/pages/SegmentDetailPage.tsx`
- `apps/web/src/queries/segments/useSegmentPasses.ts` (folder `queries/segments/` goes)
- `apps/web/src/store/segments.ts`
- `apps/web/src/store/segmentFocus.ts`

### Packages (2)

- `packages/engine/src/segments.ts` — imports only `./geodesy.ts` (`degreesToRadians`) and `./types.ts`; nothing in the engine imports it. No engine export becomes unused (see section 3).
- `packages/testing/src/segments.ts`

### Tests, factories, e2e (26)

- `apps/web/e2e/segments.spec.ts`
- `apps/web/tests/factories/segments.ts`
- `apps/web/tests/components/segments/` — whole folder, 15 specs: `SegmentActionsMenu.spec.tsx`, `SegmentDetail.spec.tsx`, `SegmentItem.spec.tsx`, `SegmentNameDialog.spec.tsx`, `segmentCreation.spec.ts`, `segmentFilter.spec.ts`, `segmentPasses.spec.ts`, `charts/segmentChartRows.spec.ts`, `charts/segmentExplorerHover.spec.ts`, `charts/hooks/useSegmentChartRows.spec.ts`, `hooks/useSaveSegment.spec.ts`, `hooks/useSegmentDetail.spec.ts`, `hooks/useSegmentPassSelection.spec.ts`, `hooks/useSegmentTitle.spec.ts`, `hooks/useSessionSegments.spec.ts`.
- `apps/web/tests/components/sessions/session/SegmentsRow.spec.tsx`
- `apps/web/tests/components/sessions/session/SessionActionsMenu.spec.tsx` — new in #74; all three cases (`:42`, `:49`, `:65`) assert the "Use as reference segment" / "Open segment" entries; nothing else is covered. Delete whole (or the plan asks for a replacement spec — none existed before #74).
- `apps/web/tests/lib/analysis/segmentMatching.integration.spec.ts`
- `apps/web/tests/lib/analysis/segmentMatching.spec.ts`
- `apps/web/tests/lib/analysis/segmentPrefilter.spec.ts`
- `apps/web/tests/lib/storage/db.segments.integration.spec.ts` — also holds the v4 → v5 upgrade test (`:37`); it is the pattern for a v5 → v6 test if D1 picks a version bump.
- `apps/web/tests/lib/workers/segmentsContract.spec.ts`
- `apps/web/tests/store/segments.spec.ts`
- `packages/engine/tests/segments.spec.ts`
- `packages/engine/tests/segments.perf.spec.ts`

## 2. Edit

Line ranges are what goes; "→" is what remains where it is not obvious.

### Entry points and routing

- `apps/web/src/components/dashboard/index.tsx:15`, `:29`, `:43-45` — import, tab trigger, tab content. With one tab left the `PvTabs` shell (`:2`, `:8-11`, `:16-18`, `:21-22`, `:25`, `:27-32`, `:41`, `:46`) has no purpose → D2. Pre-#74 body: `<PvPageGrid><DashboardPeek /><FormStatusCard /><PvChartsCard zoomReset={<DashboardZoomReset />}>…</PvChartsCard></PvPageGrid>`.
- `apps/web/src/components/dashboard/DashboardZoomReset.tsx:13` — `pinning="belowFloatingTabs"` only makes sense under a sticky tab list; drop it if D2 removes the tabs (the prop itself stays, `apps/web/src/components/studio/charts/RouteChartsExplorer.tsx:138` uses it).
- `apps/web/src/routing/AppRoutes.tsx:8`, `:21` — import and route.
- `apps/web/src/routing/pageRegistry.ts:9`, `:25`, `:56-60` — `segmentDetail` in `SUPPORTED_PAGES`, `PATTERN_BY_PAGE`, `URL_BY_PAGE`. `:31-48`: `withQuery` then has one caller (`withTab`, `:47-48`) → fold back into `withTab` (pre-#74: `if (tab === undefined) return path; return \`${path}?${new URLSearchParams({ tab }).toString()}\``). `:2`, `:51`: `dashboard: (params: { tab?: DashboardTab })` → D2 (pre-#74: `type NoParams = Record<string, never>; dashboard: (_params: NoParams) => '/'`).
- `apps/web/src/routing/urlQuery.ts:1` — `from: 'from'` → `{ id: 'id', tab: 'tab' }`; the only readers are `apps/web/src/components/segments/hooks/useSegmentDetail.ts:25` and `apps/web/src/components/segments/hooks/useSegmentPassSelection.ts:9`.
- `apps/web/src/routing/dashboardTab.ts` — if D2 removes the tabs: no importer left (importers today: `apps/web/src/components/dashboard/index.tsx:18`, `apps/web/src/components/mapBackground/hooks/useMapScene.ts:5`, `apps/web/src/routing/pageRegistry.ts:2`) → delete with `apps/web/tests/routing/dashboardTab.spec.ts`. If the tabs stay: `:1` → `['dashboard'] as const`.
- `apps/web/src/routing/useRouteMatch.ts` — no edit. `decodedParam` (`:8-16`, `:22`) came with #74 for segment ids but is a general fix; keep (D5).
- `apps/web/src/components/layout/DockTabs.tsx:31` — `segmentDetail: 'dashboard'` (the `satisfies Record<SupportedPage, …>` at `:35` forces it).
- `apps/web/src/main.tsx:18`, `:34` — import and `useSegmentsStore.persist.rehydrate()`.

### Session page

- `apps/web/src/components/sessions/session/SessionSummaryCard.tsx:7`, `:25` — import and `<SegmentsRow …/>`.
- `apps/web/src/components/sessions/session/SessionActionsMenu.tsx:12-13`, `:25`, `:45`, `:79-83` — imports, hook, menu push, `<CreateSegmentDialog>`. `:6`/`:27` (`items: ActionsMenuItem[]`) can stay.
- `apps/web/src/components/sessions/session/DeleteSessionDialog.tsx:7-10` (`useShallow`, `useSegmentsStore`, `sessionSegmentsDeleteLabel`, `SegmentCompactItem`), `:20` (`PvActionItemList`), `:21` (`formatDistance` only), `:35-39`, `:44`, `:68-78`; `:49` → `mutateAsync` without `segmentIds`. Stays from #74: `PvDialog` + `closeLabel` shape (`:53-59`), `m.ui_session_delete_desc({ name, date })` with `formatSessionName` (`:22`, `:63-66`) → D4.
- `apps/web/src/mutations/sessions/useDeleteSessionMutation.ts:8`, `:14`, `:22`, `:29` — `deleteSegmentPassesEntries` and `segmentIds`. Signature: pre-#74 it was `(options: { sessionId: string })` and `UseMutationResult<void, Error, { sessionId: string }>` with `sessionGpsQueryKey(variables)`. A bare `sessionId: string` matches `CLAUDE.md:28` ("one input stays a bare positional parameter") and needs `:12-15` → `(sessionId: string)`, `:26-30` → `UseMutationResult<void, Error, string>`, `:36` → `sessionGpsQueryKey({ sessionId: variables })`, and `DeleteSessionDialog.tsx:49` → `mutateAsync(props.session.id)`.
- `apps/web/src/components/sessions/charts/SessionChartsExplorer.tsx:33`, `:355-361` — import and pill; `:351-355` → self-closing `<PvZoomResetPill label=… zoomed=… onReset=… />` as before #74.

### Map

- `apps/web/src/components/mapBackground/DeckGLOverlay.tsx:15`, `:50`, `:63`.
- `apps/web/src/components/mapBackground/mapScene.ts:8-9` (union members `segmentTab`, `segmentPage`), `:19`, `:21` (`MapSceneRoute.segmentId`, `.segmentTab`), `:39-45`, `:61-62`, `:78-81` (`sceneSegmentId`, only importer `useSegmentMapTracks.ts:6`), `:107-117` (`sceneHoveredSpan`, see `useLapLayers.ts` below), then `:1` (`RecordSpan` import). → `MapScene` = `overview | trip | session | studioTab | studioRoute`; `sceneHoveredId` (`:93-105`) stays, called with `'session'` (`useDetailLayers.ts:35`, `useTrackLayers.ts:46`) and `'studioRoute'` (`useStudioRouteLayer.ts:20`).
- `apps/web/src/store/mapFocus.ts:8-9` — hover kinds `segment` and `segmentSpan`; then `:3` (`RecordSpan` import). → `MapHoverTarget = { kind: 'session'; id } | { kind: 'studioRoute'; id }`; `MapHoverKind`, `setMapHover`, `clearMapHover` unchanged.
- `apps/web/src/components/mapBackground/mapCamera.ts:6` (target `segment`), `:19` (fit `'segment'`), `:60`, `:91-92`.
- `apps/web/src/components/mapBackground/hooks/useMapScene.ts:5`, `:14`, `:17-18`, `:28`, `:30`, and `segmentId`, `segmentTab` in the deps at `:33`.
- `apps/web/src/components/mapBackground/hooks/useMapCameraTarget.ts:20-21`, `:32` (`case 'segmentTab':` falls through to overview; `case 'overview':` at `:31` stays).
- `apps/web/src/components/mapBackground/hooks/useMapCameraInputs.ts:14`, `:21`, `:41`, `:57`.
- `apps/web/src/components/mapBackground/hooks/useMapCameraEffect.ts:51` (`FitSources.segmentBounds`), `:95-96`, `:216`, `:282`, `:385`, `:403`; `:119` → `if (fit === 'lap' || fit === 'lapClose')`. The `sessionControls` plumbing from #74 (`:112`, `:115`, `:121`, `:127`, `:158`) is not segment code and stays.
- `apps/web/src/components/mapBackground/hooks/useMapTracks.ts:17-18` — two rows of `TRACKS_LISTED_BY_SCENE_KIND`.
- `apps/web/src/components/mapBackground/hooks/useTrackLayers.ts:24-25` (rows of `TRACKS_SHOWN_BY_SCENE_KIND`), `:48-50` (`segmentHovered`), `:97` and `:107` (trigger and dep); `:80` → `if (hoveredSessionId !== null && hoveredSessionId !== d.sessionId)`.
- `apps/web/src/components/mapBackground/hooks/useLapLayers.ts:6-7`, `:15`, `:62-66`, `:68-70`; `:67-72` → `useMemo(() => lapPathFor({ detailPath, spans: lapSpans, lapIndex: previewLapIndex }), [previewLapIndex, detailPath, lapSpans])` (the pre-#74 form). `hoveredSegmentSpan` is only fed by the `segmentSpan` hover that `SessionSegmentItem.tsx:34` sets; the lap hover itself runs on `useMapControlsStore.hoveredLapIndex` (`:48-51`) and needs none of it.
- `apps/web/src/components/mapBackground/hooks/useTerrainLapStateEffect.ts` — same dead input on the 3D path (added by #74): imports `:6-7`, `:16`; `RecordSpan` in `:4`, `:30`; `hoveredSpan` in `:96`, `:101`, `:107-109`, `:124`, `:126`; `sceneKey` in `:117`, `:121`, `:140`, `:146`, `:156`; the second subscription `:149`, `:152`. → `:104` `const preview = previewLapIndex(state)`, `:106` `const bounds = lapBounds({ line, spans, lapIndex: preview })`, `syncLaps` takes `state` again and the effect is one `useMapControlsStore.subscribe((state) => syncLaps({ line, shown, state }))` (pre-#74 form).
- `apps/web/src/components/mapBackground/trackColors.ts:72` (`segmentTrackMetres`), `:56`, `:93-95`, `:110`, `:121` (`bestMarker` / `BEST_MARKER_COLOR`) — see section 3.

### Storage, stores, debug

- `apps/web/src/lib/storage/db.ts:7-10` (contract import), `:38-41` (schema entry), `:107` (`db.clear('segment-passes')`), `:133-152` (`getSegmentPassesEntry`, `saveSegmentPassesEntry`, `deleteSegmentPassesEntries`); `:49` and `:75-77` per D1 (section 4).
- `apps/web/src/lib/storage/storageBreakdown.ts:14` — `['segment-passes', 'appData']` (typed by `IdbStoreName`, so it must go with the schema entry).
- `apps/web/src/components/settings/deleteAllData.ts:5`, `:14`, `:25`, `:29`.
- `apps/web/src/types.ts:16`, `:146` — `SegmentPassesEntry` import and `QueryResults.segmentPasses`.
- `apps/web/src/lib/debug/pvDebug.ts:5`, `:10`, `:20-21` — the `segmentMetrics` command and its help line (`DOC_BY_COMMAND` is `Record<keyof typeof commands, string>`, so both go together).

### e2e and scripts

- `apps/web/e2e/helpers/seed.ts:65-66` — creates `segment-passes` in its own `onupgradeneeded`; `:6`, `:11` read `DB_VERSION`, so a bump (D1) flows through.
- `apps/web/e2e/sessions.spec.ts` — no edit: the only hits (`:282-298`) are a local `segment` for an HR-zone bar. No e2e besides `segments.spec.ts` clicks the Segments tab (`apps/web/e2e/segments.spec.ts:47` is the only `getByRole('tab', { name: 'Segments' })`).
- `apps/web/scripts/generateDemoRoutes.ts` — no edit: `:321-329` is a local `segment` length in a resampling loop; #74 did not touch the file.

### Specs that stay

- `apps/web/tests/components/mapBackground/hooks/useMapHover.integration.spec.ts:15-16`, `:23-24`, `:55-56`, `:69-70` — three of four cases hover a `segment` on `/?tab=segments`; rewrite to `{ kind: 'session', id }` on `/` (`sceneKey: 'overview /'`, as `:42-45` already does).
- `apps/web/tests/components/mapBackground/hooks/useMapTracks.integration.spec.ts:106-116` — "from a segment page to a session" starts at `/segments/seg-1`; delete the case or start it from a studio route.
- `apps/web/tests/components/mapBackground/mapScene.integration.spec.tsx` — delete S1 (`:100-116`) and S4 (`:136-155`) with their helpers (`:10`, `:12-13`, `:21-29`, `:36`, `:42-48`, `:58-60` and `spanHovered` at `:61`, `:65-69`, `:77-81`, `:97`, `sceneHoveredSpan` in `:8`); S2 (`:118-134`, session pick popup) stays.
- `apps/web/tests/components/sessions/session/DeleteSessionDialog.spec.tsx:7`, `:11`, `:30`, `:44`, `:74-78`, `:80-110`; `:23-27` follows the mutation signature. The two naming cases (`:47-72`) stay; a plain "Delete calls the mutation with the session id" case replaces `:80-110`.
- `apps/web/tests/lib/storage/db.integration.spec.ts:18`; `:9`, `:11` per D1.
- `apps/web/tests/routing/pageRegistry.spec.ts:20-27`; `:15-18` per D2 (`:17` uses `tab: 'segments'`).
- `apps/web/tests/routing/useRouteMatch.spec.ts:6-11` — the only case uses `segmentDetail`; rewrite against `sessionDetail` (`/sessions/lead%3A0-1000`) so `decodedParam` stays covered.
- `apps/web/tests/store/mapFocus.spec.ts:25`, `:28`, `:32` — `segment` hover → `session` / `studioRoute`.
- `packages/i18n/messages/en.json`, `packages/i18n/messages/de.json` — section 5.
- Docs: section 6.

### Confirmed unrelated (no change)

- `apps/web/src/components/layout/DockSegment.tsx`, `dockItemClasses.ts:15` (`segmentClass`), `DockRail.tsx` — dock pill group.
- `packages/ui/src/components/pvSegmentBar/`, `pvSegmentedControl/`, `pvSplitBar/` — progress bar, toggle, split bar (`OnboardingProgress.tsx:2`, `PaceCalculator.tsx:8`, `DataManagementSection.tsx:13`).
- `apps/web/src/components/studio/markers/routeSegments.ts`, `studio/hooks/useStudioTrackPickSegment.ts`, `studio/hooks/useStudioRouteExport.ts:13` (`exportSegment`), `sessions/gpxExport.ts:86` (`buildRouteSegmentGpx`), `lib/analysis/gpsTrack.ts:33` (`encodedSegmentPolylines`), `mapBackground/hooks/useStudioRouteLayer.ts:25` (`studioSegments`) — studio route pieces between splits.
- `packages/gpx/src/{buildGpx,parseGpx,routeCut,routeGeometry,routeProfile}.ts` — GPX `<trkseg>`.
- `apps/web/src/components/sessions/session/PeakBars.tsx:19`, `HrZonesCell.tsx:58`, `PeakPowerCell.tsx:35`, `hooks/useMiniRailHover.ts`, `types.ts:4` (`MiniRailSegmentProps`) — bars of a mini rail.
- `apps/web/src/lib/filtering/filters.ts:535-602` — quoted pieces of a filter query.
- `apps/web/src/components/mapBackground/terrainLine.ts:73-109`, `trackPicking.ts:1`, `:60` with `packages/engine/src/bounds.ts:91` (`isSegmentIntersectingBounds`) — line pieces between two track vertices; `bounds.ts` predates #74 (2de6192).
- `packages/engine/src/effortDetection.ts`, `windExposure.ts` — PELT segments, track legs.
- Message keys `ui_studio_export_segment` (`en.json:163`), `ui_studio_export_segment_too_short` (`:165`), `ui_studio_tools_splits_desc` (`:169`) — studio.

## 3. Orphans

Rule: `CLAUDE.md:29` "**Delete dead code**: Exported but never-imported code should be removed immediately, not left around." "Importers" below are non-test importers after sections 1–2.

### No importer left → delete (files)

- `apps/web/src/queries/sessions/useSessionRecordSlices.ts` — only importer `apps/web/src/components/segments/charts/hooks/useSegmentChartRows.ts`. No spec of its own.
- `packages/ui/src/components/pvPlotStrip/` — 6 files (`PvPlotStrip.tsx`, `PvPlotStripGroup.tsx`, `PvPlotStripMarker.tsx`, `PvPlotStripTile.tsx`, `plotStripScale.ts`, `types.ts`); importers were `segments/PassStrip.tsx`, `segments/PassTile.tsx`, `segments/segmentPasses.ts`. With it: `packages/ui/tests/components/pvPlotStrip/PvPlotStripTile.spec.ts`, `packages/ui/tests/components/pvPlotStrip/plotStripScale.spec.ts`.
- `packages/ui/src/components/pvActionItem/PvActionItem.tsx` and `PvActionItemContent.tsx` — importers were `segments/PassItem.tsx`, `segments/SegmentCompactItem.tsx` (Content only via `PvActionItem.tsx`). No spec.
- `packages/ui/src/hooks/useScrollToEndEffect.ts` — only importer `pvPlotStrip/PvPlotStrip.tsx`. With it: `packages/ui/tests/hooks/useScrollToEndEffect.spec.ts`.
- `apps/web/src/routing/dashboardTab.ts` + `apps/web/tests/routing/dashboardTab.spec.ts` — only if D2 removes the dashboard tabs (section 2).

That is 10 source files + 3 specs unconditionally (13), plus 2 with D2.

### No importer left → delete (symbols in files that stay)

- `apps/web/src/lib/analysis/movingTime.ts:83-132` — `MovingClock`, `movingClock`, `firstIndexAtOrAfter`, `movingSecondsAt`; only importer `lib/analysis/segmentMatching.ts`. Spec: `apps/web/tests/lib/analysis/movingTime.spec.ts:4-5`, `:76-91`. `movingSeconds` and `sessionMovingTime` stay (`laps.ts:10`, `railRange.ts:9`, …).
- `apps/web/src/lib/analysis/laps.ts:128-143` — `recordSpanBetween`; importers `SessionSegmentItem.tsx:5`, `segmentMatching.ts:22`. `firstRecordAtOrAfter` (`:120-126`) stays (`:161`, `:165`).
- `apps/web/src/components/sessions/charts/railRange.ts:129-147` — `recordSpanOfMinutes`, and `RecordSpan` in the import at `:12`; only importer was segment code (`SaveSegmentPill` path) and `tests/components/segments/segmentCreation.spec.ts`.
- `apps/web/src/lib/format/formatters.ts:243-247` — `formatSignedRaceTime`. Spec: `apps/web/tests/lib/format/formatters.spec.ts:10`, `:161-167`.
- `apps/web/src/lib/format/formatters.ts:10-11`, `:27-28` — `DateFormatMode` members `'day-month'` and `'year'`; only callers `segments/PassTile.tsx:20`, `segments/PassStrip.tsx:36`, `:50`. Not to be confused with the same-named `DateRangeFormatMode` members (`:43`, `:46`, `:52`, `:59`), which `lib/filtering/filters.ts:330`, `:364`, `:458` use.
- `apps/web/src/components/mapBackground/mapScene.ts:78-81` (`sceneSegmentId`), `:107-117` (`sceneHoveredSpan`) — listed in section 2.
- `apps/web/src/components/mapBackground/trackColors.ts:72` (`TRACK_WIDTH.segmentTrackMetres`), `:121` (`BEST_MARKER_COLOR`) with `TrackStyle.bestMarker` (`:56`, `:93-95`, `:110`); only reader `useSegmentLayers.ts:6`, `:26`, `:36`, `:52`.
- Theme token `best`: `packages/ui/src/theme.css:125` (`--color-best`), `:344` (light), `packages/ui/src/lib/tokens.ts:30`, `:153`. Readers were `text-best` / `bg-best` / `border-best` classes and `tokens.best` in segment files and `pvPlotStrip`, plus `trackColors.ts:110`. `vp run check` compares `theme.css` and `tokens.ts` (`tools/workbench/scripts/themeTokens.ts:25`), so both sides go together.
- `packages/ui/src/theme.css:436-461` — `@utility scroll-fade-x`; only user `pvPlotStrip/PvPlotStrip.tsx:22`.
- `packages/ui/src/lib/scrollFade.ts:17-31` — `HorizontalScrollMetrics`, `horizontalScrollFadeEdges`. Spec: `packages/ui/tests/lib/scrollFade.spec.ts:2`, `:41-71`.
- `packages/ui/src/hooks/useScrollFadeEffect.ts:4`, `:22-32`, `:34-38`, `:44` — the `axis` option; the three remaining callers pass no options (`apps/web/src/components/filters/index.tsx:29`, `apps/web/src/components/onboarding/CardBody.tsx:6`, `packages/ui/src/components/pvDialog/PvDialogBody.tsx:12`). Spec `packages/ui/tests/hooks/useScrollFadeEffect.spec.ts` (new in #74): the x case `:53-63` goes, `:23-27` loses `axis`, the default case `:65-75` stays.
- `packages/ui/src/components/pvStatRail/PvStatRail.tsx:6`, `:15`, `:56`, `:62-66`, `:75-79` — `notePlacement` (`'top'` only from `segments/charts/SegmentChannelRail.tsx:64`); and the note icon `:22-26` with `packages/ui/src/components/pvStatRail/types.ts:17` (only set at `SegmentChannelRail.tsx:32`). Pass-through in `apps/web/src/components/charts/SeriesRail.tsx:12`, `:36` (and `ComponentProps` in `:1`). Spec `packages/ui/tests/components/pvStatRail/PvStatRail.spec.ts` (new in #74): `:29-31` goes, `:8`, `:17` lose the parameter, `:25-27` stays.
- `packages/ui/src/components/pvChartsCard/PvZoomResetPill.tsx:19`, `:31-32`, `:37` — `children` and the wrapper `div` #74 added for the Save-segment pill; no caller passes children after section 2 (`DashboardZoomReset.tsx:10`, `RouteChartsExplorer.tsx:134`, `SessionChartsExplorer.tsx:351`). `pinning` (`:7-12`, `:18`, `:28`) is later work and stays.
- `packages/ui/src/components/pvActionItem/PvActionItemList.tsx:7-8`, `:15-19`, `:20` — props `size` and `title`: after section 2 no caller passes either (they were `SegmentRideRail.tsx:37`, `DeleteSessionDialog.tsx:69`, `segments/SegmentNameDialog.tsx:66`). `packages/ui/src/components/pvActionItem/types.ts:3-6` (`LIST_GAP_CLASS_BY_ACTION_ITEM_SIZE`) would then be read with the default only. → D3.
- `apps/web/src/routing/urlQuery.ts:1` (`from`), `apps/web/src/routing/pageRegistry.ts:31-45` (`withQuery`) — section 2.
- `packages/testing/src/series.ts:7-20` (`PathWaypoint`, `PathJitter`, `RecordGap`), `:23-24` (`UINT32_RANGE`, `MULBERRY32_INCREMENT`), `:28-29` (`GPS_SERIES_START_ELEVATION_METERS`, `METERS_PER_DEGREE_LATITUDE`), `:316-434` (`pathPosition`, `pathLengthMeters`, `pathRecord`, `seededRandom`, `legDirection`, `displacedPosition`, `insideGap`), `:573-616` (`gpsPathRecordSeries`) — importers were four segment specs only. `:25-27` (`GPS_SERIES_START_LATITUDE_DEGREES`, `…LONGITUDE…`, `GPS_SERIES_BASE_HR_BPM`) stay: `gpsRunningRecordSeries` reads them (`:517-520`). With it: the sentence in `packages/testing/CLAUDE.md:11` (section 6).
- `packages/engine/SOURCES.md:37` — the `segments.ts` row (section 6).

### Still imported → keep

- `apps/web/src/components/layout/VirtualItemList.tsx` — `apps/web/src/components/sessions/SessionList.tsx:4`, `:22`.
- `apps/web/src/components/errors/NotFoundBanner.tsx` — `sessions/session/index.tsx:8`, `studio/index.tsx:5`, `trips/index.tsx:5`.
- `packages/ui/src/components/pvActionItem/PvActionItemList.tsx` — `sessions/SessionsPickPopup.tsx:3`, `studio/markers/StudioRoutesPickPopup.tsx:3`, `trips/TripDetail.tsx:6`, `trips/TripFormDialog.tsx:6`, `trips/TripsTab.tsx:5`.
- `packages/ui/src/components/pvActionItem/types.ts` — `apps/web/src/components/layout/VirtualItemList.tsx:3` (`LIST_ROW_SPACING_CLASS_BY_ACTION_ITEM_SIZE`), `PvActionItemList.tsx:4`.
- `packages/ui/src/components/pvChartsCard/PvZoomResetPill.tsx` — three callers above.
- `packages/ui/src/hooks/useScrollFadeEffect.ts`, `packages/ui/src/lib/scrollFade.ts:1-15` (`scrollFadeEdges`) — three callers above.
- `apps/web/src/components/charts/SeriesRail.tsx`, `packages/ui/src/components/pvStatRail/PvStatRail.tsx` — session and studio chart rails; only the props above are dead.
- `apps/web/src/components/sessions/charts/railRange.ts` (rest), `apps/web/src/lib/analysis/movingTime.ts:1-81` — session charts.
- `apps/web/src/lib/analysis/laps.ts:105-112` — `RecordSpan` / `LapSpan` split from #74: `RecordSpan` is still the parameter type in `apps/web/src/components/mapBackground/lapPath.ts:55`, `:72`, `:97`; not dead, D5 says whether it folds back into `LapSpan`.
- `apps/web/src/components/mapBackground/trackColors.ts:123-132` (`HOVER_MARKER_*`) — `hooks/usePickLayers.ts:6-9`.
- `apps/web/src/components/mapBackground/hooks/useMapHover.ts` — `sessions/SessionItem.tsx:23`, `studio/StudioRouteItem.tsx:15`.
- `apps/web/src/queries/sessions/useSessionRecords.ts:5` (`loadSessionRecords`) — exported before #74, read at `:20`; unchanged.
- `apps/web/src/lib/format/formatters.ts:234-241`, `:249-255` — the rounding fix in `formatRaceTime` / `formatTimeHMS` from #74 is general; spec `formatters.spec.ts:24-30` stays.
- `apps/web/tests/factories/trips.ts` (`createMockTrip`, new in #74) — `apps/web/tests/components/mapBackground/hooks/useMapTracks.integration.spec.ts:11`, `:125`.
- `packages/engine/src/bounds.ts`, `packages/engine/src/geodesy.ts`, `packages/engine/src/time.ts` — every export `segments.ts` and `segmentMatching.ts` used has another importer (`hasBoundsOverlap`: `apps/web/src/components/mapBackground/trackPicking.ts:1`, `:55`; `degreesToRadians`: `geodesy.ts` consumers). No engine export is orphaned.
- The #74 by-catch named in the task (PvDialog rework, map scene refactor, `mapPadding` `sessionControls`, onboarding / trips / studio / settings dialogs, `PvBanner`, `PvResponsivePopover`) has no segment importer and is untouched.

## 4. Persisted data

### Zustand

- `apps/web/src/store/segments.ts:73-78`:
  ```ts
  {
    name: 'store-segments',
    storage: createJSONStorage(() => idbStorage),
    skipHydration: true,
    version: 1,
  },
  ```
  Medium: the `kv` object store of IndexedDB through `idbStorage` (`apps/web/src/lib/storage/db.ts:329-342`), key `store-segments`, value a JSON string `{ state: { segments: Segment[] }, version: 1 }`. No `migrate`, no `partialize`. Rehydrated at `apps/web/src/main.tsx:34`.
- `apps/web/src/store/segmentFocus.ts:21-35` — plain `immer` store, not persisted.
- `apps/web/src/store/mapFocus.ts:42-57` — not persisted; the hover kinds leave nothing on disk.
- No other persisted store holds segment data (sessions, trips, studio, user, coachPlan, layout, filters, intervals, mapPreferences: no hit for `segment`).

### IndexedDB

- `apps/web/src/lib/storage/db.ts:48-49`: `DB_NAME = 'endurance-tracker'`, `DB_VERSION = 5`.
- Upgrade (`apps/web/src/lib/storage/db.ts:55-78`), additive `if (oldVersion < n)` steps, one per version:
  ```ts
  upgrade(db, oldVersion) {
    if (oldVersion < 1) { /* session-records, session-laps, kv, session-gps + index */ }
    if (oldVersion < 2) { db.createObjectStore('fit-files', { keyPath: 'sessionId' }); }
    if (oldVersion < 3) { db.createObjectStore('session-weather', { keyPath: 'sessionId' }); }
    if (oldVersion < 4) { db.createObjectStore('studio-route-points', { keyPath: 'routeId' }); }
    if (oldVersion < 5) { db.createObjectStore('segment-passes', { keyPath: 'segmentId' }); }
  },
  ```
- `segment-passes`: keyPath `segmentId`, value typed `unknown` in the schema (`:38-41`) and validated on read with `segmentPassesEntrySchema` (`:137`); a derived cache of matcher output, rebuildable from `store-segments` + session records.
- A version that drops it: `DB_VERSION = 6`; delete the `oldVersion < 5` step (a fresh install must not create the store) and add `if (oldVersion < 6 && db.objectStoreNames.contains('segment-passes')) db.deleteObjectStore('segment-passes');`. Two details for tech.md: (1) idb types `deleteObjectStore(name: StoreNames<DBTypes>)` (`idb@8.0.3` `build/entry.d.ts:161`) and `objectStoreNames.contains` the same way, so once `'segment-passes'` leaves `EnduranceTrackerDB` the call no longer type-checks — either a legacy-only schema entry stays or the upgrade step narrows the handle; (2) the persisted `store-segments` string in `kv` is not touched by dropping the object store; the upgrade callback's fourth argument is the version-change transaction (`entry.d.ts:13`), so `transaction.objectStore('kv').delete('store-segments')` can run in the same step.
- Without a bump (stay at 5): the store and the `kv` entry stay on every device that ran #74, `measureStoreBytes` (`db.ts:320-327`) still iterates `db.objectStoreNames` and returns a `segment-passes` size, but `storageBreakdown.ts` no longer maps it, so those bytes drop out of `measured` and the other categories scale up slightly (`storageBreakdown.ts:38-41`); the `kv` entry keeps counting as app data (`storageBreakdown.ts:10`).

### Readers and writers

- `segment-passes`: `db.ts:133-140` (read), `:142-145` (write), `:147-152` (delete by ids), `:107` (clear all); callers `lib/analysis/segmentMatching.ts` (get/save), `mutations/segments/useDeleteSegmentMutation.ts`, `mutations/sessions/useDeleteSessionMutation.ts:22`.
- `store-segments`: `store/segments.ts` actions; `components/settings/deleteAllData.ts:25` (`clearAll`), `:29` (`resetSegmentPasses`).
- `apps/web/src/lib/storage/storageBreakdown.ts:14` — category row only.
- `apps/web/e2e/helpers/seed.ts:65-66` — creates the object store when it opens the DB first; seeds no segment data.
- Export / import / backup: none exists in the app (no hit for `backup`, `exportAll`, `importBackup` in `apps/web/src`); "Delete all data" is the only bulk path. GPX export does not carry segments.
- `apps/web/src/types.ts:146` is `QueryResults.segmentPasses: SegmentPassesEntry[]` — a React Query result type (read at `queries/segments/useSegmentPasses.ts:38`, `:92`), not persisted and not part of any file format. `TrainingSession` (`packages/engine/src/types.ts`) and the persisted sessions shape carry no segment field. There is no `AppData` type.

### Rules that apply

- `apps/web/src/store/CLAUDE.md:4`: "All persisted stores must use `createJSONStorage(() => idbStorage)` with `skipHydration: true`, starting at `version: 1`. A change to the persisted shape bumps the version and ships a `migrate` that maps the old shape to the new one; dropping old state and backfilling from the initial state loses user data. Persist key format: `store-<name>` … No store should use localStorage." — written for a store that stays; it has no clause for removing a store, which is why D1 is an owner decision.
- `apps/web/src/store/CLAUDE.md:6`: "Test persist migrations and non-trivial derived state; see `tests/CLAUDE.md`." and `apps/web/tests/CLAUDE.md:5`: "persist `migrate` functions, including legacy and unrecognised shapes (data must survive)" — a v5 → v6 IndexedDB step wants a test like `apps/web/tests/lib/storage/db.segments.integration.spec.ts:37` (existing sessions, laps and `kv` survive).
- `apps/web/CLAUDE.md:23` lists the object stores by name (section 6).

## 5. i18n

32 keys have no usage left after sections 1–3 (all added by #74). `en.json` and `de.json` use the same line for every key.

| Key | `packages/i18n/messages/en.json` | `packages/i18n/messages/de.json` | Last users |
| --- | --- | --- | --- |
| `ui_btn_rename` | `:12` | `:12` | `segments/SegmentActionsMenu.tsx:26` only — generic name, no other user |
| `ui_dashboard_tab_segments` | `:785` | `:785` | `dashboard/index.tsx:29` (edited) |
| `ui_count_segments_one` | `:786` | `:786` | deleted files |
| `ui_count_segments_other` | `:787` | `:787` | deleted files |
| `ui_count_passes_one` | `:788` | `:788` | deleted files |
| `ui_count_passes_other` | `:789` | `:789` | deleted files |
| `ui_segments_empty_title` | `:790` | `:790` | deleted files |
| `ui_segment_not_found` | `:791` | `:791` | deleted files |
| `ui_segment_best` | `:792` | `:792` | deleted files |
| `ui_segment_passes_label` | `:793` | `:793` | deleted files |
| `ui_segment_pass_tile` | `:794` | `:794` | deleted files |
| `ui_segment_pass_tile_best` | `:795` | `:795` | deleted files |
| `ui_segments_show_more_one` | `:796` | `:796` | deleted files |
| `ui_segments_show_more_other` | `:797` | `:797` | deleted files |
| `ui_segments_show_fewer` | `:798` | `:798` | deleted files |
| `ui_segments_how_to` | `:799` | `:799` | deleted files |
| `ui_segment_save_as` | `:800` | `:800` | deleted files |
| `ui_segment_use_as_reference` | `:801` | `:801` | `SessionActionsMenu.tsx:81` (edited) + deleted files |
| `ui_segment_open` | `:802` | `:802` | deleted files |
| `ui_segment_rename_title` | `:803` | `:803` | deleted files |
| `ui_segment_name_label` | `:804` | `:804` | deleted files |
| `ui_segment_name_suggestion` | `:805` | `:805` | deleted files |
| `ui_segment_similar_exists` | `:806` | `:806` | deleted files |
| `ui_segment_delete_title` | `:807` | `:807` | deleted files |
| `ui_segment_delete_desc` | `:808` | `:808` | deleted files |
| `ui_segment_imports_checked` | `:809` | `:809` | deleted files |
| `ui_segment_actions` | `:810` | `:810` | deleted files |
| `ui_session_delete_segments_one` | `:811` | `:811` | `microcopy/segments.ts` (deleted) |
| `ui_session_delete_segments_other` | `:812` | `:812` | `microcopy/segments.ts` (deleted) |
| `toast_segment_no_gps` | `:813` | `:813` | `segments/segmentsSnackbars.ts` (deleted) |
| `ui_segments_ride_start` | `:814` | `:814` | deleted files |
| `ui_segments_ride_end` | `:815` | `:815` | deleted files |

- `:785-815` is the tail of both files: `ui_lap_clear` (`:784`) becomes the last entry and loses its trailing comma.
- Changed by #74 but still used, keep: `ui_session_delete_desc` (`{name}` / `{date}`; `DeleteSessionDialog.tsx:63`).
- Segment-named but unrelated, keep: `ui_studio_export_segment` (`:163`), `ui_studio_export_segment_too_short` (`:165`) — `studio/hooks/useStudioTrackPickSegment.ts:55-56`; `ui_studio_tools_splits_desc` (`:169`, text mentions segments); `ui_track_intensity_faint_desc` / `ui_track_intensity_warm_desc` (`:724-725`, "passes" of the heatmap).
- 16 keys are shared between deleted and surviving files and stay (`ui_btn_cancel`, `ui_btn_save`, `ui_btn_delete`, `ui_sheet_drag_close`, `ui_stat_elevation`, `ui_stat_cadence`, `exp_grade_adjusted_pace_friendly_name`, `ui_laps_col_speed`, `ui_zones_tab_power`, `ui_zones_tab_pace`, `ui_chart_title_hr`, `ui_chart_title_grade`, `ui_rail_avg`, `ui_rail_max`, `ui_rail_best`; the 16th, `ui_segment_use_as_reference`, is in the table). No key in `en.json` is unused today, so nothing else is orphaned.
- After the edit: `vp run -F @pacevault/i18n compile` before a bare `vp check` (`CLAUDE.md` §5).

## 6. Docs and conventions

Searched `segment` (case-insensitive) in every `CLAUDE.md`, `README.md`, `tools/workbench/GUIDE.md`, `.claude/**`, `docs/**`, `packages/engine/SOURCES.md`, `tools/workbench/**` outside `backlog/`.

### Feature mentions (edit)

- `apps/web/CLAUDE.md:23` Storage row ends "…`fit-files`, `studio-route-points`, `segment-passes`" → drop `, segment-passes` (only doc line naming the object store; follows the section 4 decision on the DB version).
- `packages/engine/SOURCES.md:37` row "| `segments.ts` | 10 m resampling and corridor match | `[Veness2019]` | App heuristic; thresholds tuned on real data |" → delete the row. `[Veness2019]` stays in the reference list: still cited by `packages/engine/SOURCES.md:34-36`, `:38` and `packages/engine/src/geodesy.ts:1`, `packages/engine/src/windExposure.ts:1`.
- `packages/testing/CLAUDE.md:11` "`gpsPathRecordSeries` is deterministic: its `jitter` comes from a seeded PRNG, never `Math.random`." → added by #74; `gpsPathRecordSeries` (`packages/testing/src/series.ts`) is imported only by segment specs (`apps/web/tests/components/segments/segmentCreation.spec.ts`, `apps/web/tests/lib/analysis/segmentMatching.integration.spec.ts`, `packages/engine/tests/segments.perf.spec.ts`, `packages/engine/tests/segments.spec.ts`). If section 3 deletes the builder, delete this sentence; the rest of the line predates #74.

### Added by #74 but not about segments (keep)

- `packages/i18n/CLAUDE.md:22` placeholder rule "An internal domain value … never goes into a placeholder" — general rule, keep (backlog `coach-rationale-raw-keys` relies on it).
- `packages/ui/CLAUDE.md` `PvDialog` wording, `.claude/skills/item-review/SKILL.md` capture steps, `docs/conventions/tdr/component-directory-and-file-naming.md` (`PvDialogHeader` examples) — dialog rework and workflow, no segment mention.

### No feature mention (verified, nothing to do)

- `apps/web/src/components/CLAUDE.md`, `apps/web/src/store/CLAUDE.md`, `apps/web/tests/CLAUDE.md`, `packages/engine/CLAUDE.md`, `packages/gpx/CLAUDE.md`, `tools/workbench/CLAUDE.md`, `tools/docs/CLAUDE.md`, `docs/conventions/CLAUDE.md` (generated), `tools/workbench/README.md`, `tools/workbench/GUIDE.md`: zero hits.
- `.claude/skills/**`: zero hits for `segment`, `session-segments`, `segment-report`, `segment-suggestions`.
- `tools/workbench/.dependency-cruiser.cjs`: zero hits.
- No TDR, skill or CLAUDE.md names an orphan candidate (`PvPlotStrip`, `PvActionItem`, `VirtualItemList`, `useListExpansion`, `movingTime`, `useSessionRecordSlices`, `useScrollToEndEffect`, `NotFoundBanner`, `railRange`, `SeriesRail`, `PvZoomResetPill`, `mapScene`, `DeleteSessionDialog`, `useDeleteSessionMutation`).

### Unrelated uses of the word (keep)

- `README.md:17` "export single segments" — route studio GPX segments.
- `packages/gpx/README.md:3` "cut a route into segments (`routeCut`)" — GPX.
- `packages/ui/CLAUDE.md:21` "segmented controls" — `PvSegmentedControl`.
- `packages/i18n/CLAUDE.md:15` "never a camelCase segment" — part of a message key.
- `packages/engine/SOURCES.md:87` (`effortDetection.ts`, PELT segments), `:88` (`routeGeometry.ts`, GPX segment) — unrelated.
- `docs/conventions/tdr/engine-holds-domain-logic-only.md:29` `encodedSegmentPolylines` in `apps/web/src/lib/analysis/gpsTrack.ts` — GPS track polylines, predates #74 (present at 2de6192, #72).
- `docs/conventions/tdr/helpers-group-by-topic.md:33` `groupBySegment`, `segmentGradients` — GPX route geometry.
- `docs/conventions/tdr/formatting-through-intl-namespace.md:48` `Intl.Segmenter`.
- `docs/conventions/tdr/user-facing-strings-in-copy-modules.md:30`, `:106` — key "segment" (part of a key name).
- `docs/conventions/tdr/component-declaration-shape.md:41`, `docs/conventions/tdr/navigation-through-router-hooks.md:125`, `docs/conventions/tdr/mirrored-spec-layout.md:47`, `:51`, `:65`, `:105` — path / file-name segment.
- `docs/conventions/tdr/ui-primitives-from-react-ui.md:113` "segmented switch" — `SegmentedControl`.
- No TDR cites a segments-feature file as reference implementation or in a path list: no replacement reference needed. `docs/conventions/tdr/navigation-through-router-hooks.md:23` ("moving a segment becomes a grep-and-pray refactor") is a URL path segment and names no segment page.
- `tools/workbench/site/src/app/TechPane.tsx:5`, `:60` and `tools/workbench/site/src/scripts/tech.ts:4`, `:429-564`, `:682` — `PvSegmentedControl` and its local `SideSegment`/`segmentRoots` helpers: unrelated.
- `tools/workbench/scripts/statusGuard.ts:34`, `:243-385`, `tools/workbench/scripts/workerGitGuard.ts:23`, `tools/workbench/tests/scripts/statusGuard.spec.ts:262`, `tools/workbench/tests/scripts/workerGitGuard.spec.ts:12` — shell command segments: unrelated.
- `tools/workbench/shared/mockup-shell.css:73` "segmented track" — unrelated.

## 7. Backlog references

Working tree: `segment-report/` and `segment-suggestions/` are already deleted (unstaged); `session-segments/` no longer exists. `flaky.md`: zero hits. Other backlog folders (`conventions-follow-ups`, `e2e-gpu-rendering`, `satellite-basemap`, `session-detail-load-perf`, `session-replay`, `studio-3d-map`, `terrain-exaggeration`, `weather-hour-highlight`): zero hits. `item-history/tech.md`: zero hits.

### durability

- `tools/workbench/backlog/durability/plan.md:14` "Fatigue resistance (\"durability\") as its own feature across all sessions, not per segment: … It came out of the segment report, where most segments are ridden at a similar point of every session and give no spread (owner: \"maybe the fatigue chart isn't something for our segments after all, but a separete feature?\", …). Starting points: `research/fatigue-resistance.md` (written for segments), the owner's segment choices (x = kJ before, y = efficiency), and per-session aerobic decoupling in `packages/engine/src/decoupling.ts:139`."
  → Proposal: "Fatigue resistance (\"durability\") as its own feature across all sessions: e.g. efficiency or best power fresh vs after N kJ of prior work, tracked over time. Starting points: the science summary in `research/fatigue-resistance.md` §1, x = kJ before / y = efficiency, and per-session aerobic decoupling in `packages/engine/src/decoupling.ts:139`." (owner quotes about segments dropped).
- `tools/workbench/backlog/durability/research/fatigue-resistance.md` (102 lines): the whole note is written for the segment Report tab; 15 lines mention segments: `:1` title "# Fatigue resistance on the segment Report tab", `:3` question, `:12`, `:14` heading "## 2. Mapping to a segment with many passes", `:31`, `:32`, `:39`, `:40`, `:41`, `:44`, `:55`, `:61`, `:63`, `:72`, `:83`. `:39-44` cite code that does not exist on main already (`apps/web/src/lib/analysis/segmentPassAverages.ts:28`, `apps/web/src/lib/workers/segmentPassAveragesContract.ts:18`, `apps/web/src/components/segments/report/trendChart.ts:59`) and `packages/engine/src/segments.ts:611` (file has 602 lines in #74; deleted by this item).
  → Proposal: keep only §1 (the literature on performance after prior work, `:5-12` minus the last sentence of `:12`), retitle "# Fatigue resistance: what the science measures", delete §2 onward (segment mapping, implementation notes, FQ1–FQ3). Alternative: delete the file and the pointer in `plan.md:14`. Owner decision → D6.

### chart-touch-zoom

- `tools/workbench/backlog/chart-touch-zoom/plan.md:14` "…so phone users cannot zoom, and cannot \"Save as segment\" from a range (session-segments Q99, deferred)."
  → Proposal: "…so phone users cannot zoom." (drop the clause). Also re-verify `SessionChartsExplorer.tsx:351` in that line after section 2 removes the pill (the line number will shift).

### e2e-speed

- `tools/workbench/backlog/e2e-speed/plan.md:7` "next: 'Owner decides: plan directly (measure per-spec durations on main vs feat/segments first)'" → "next: 'Owner decides: plan directly (measure per-spec durations first)'" (frontmatter `next:`, not `status:`; note the removal itself changes the baseline).
- `:14` "…the run on `feat/segments` on 2026-11-06 took 2.1 min for 90 tests (…). Compare per-spec durations against `main`, find what grew (segment matching, demo data, map waits) and bring it back down. … `e2e/map.spec.ts:42` failing under parallel load in rounds 8 and 9 of `session-segments` may share the cause." → "…a run on 2026-11-06 took 2.1 min for 90 tests (…). Measure per-spec durations, find what is slow (demo data, map waits) and bring it down. … `e2e/map.spec.ts:42` failing under parallel load may share the cause. Re-measure after `remove-segments`: `e2e/segments.spec.ts` is gone."
- `:16` "Flaky under parallel load, collected from `session-segments` review rounds 8–10 (…)" → "Flaky under parallel load, seen in three full runs in 2026-11 (…)".
- `:20` "- Round 10: the full suite reached 91 tests; `e2e/segments.spec.ts` alone needs `test.setTimeout(180_000)` for its matching waits (`MATCHING_TIMEOUT_MS`), the likeliest share of the slowdown together with the map specs." → delete the bullet (spec is deleted).
- `:21` "- Round 10: a reload right after a session delete raced the delete's IndexedDB write in the parallel run and brought the session back (the new delete e2e now navigates through the Segments tab instead of `page.goto`); …" → keep the finding, drop the parenthesis; re-check against what `e2e/sessions.spec.ts` does after section 2 (the Segments tab detour disappears).

### item-history

- `tools/workbench/backlog/item-history/plan.md:26` "…Example (`session-segments`): 6 days, 109/109 questions, R1–R99 (92 fixed, 7 declined), 216 decisions (164 superseded, 50 confirmed), 409 shots (71 MB), code +10,235 / −993 against +20,522 backlog lines." → keep the numbers, they are history of a finished item; optional: "Example (the removed `session-segments` item): …". Not a dangling path.
- `:73` Q2 option (a) example row "`| session-segments | 2026-11-02 → 2026-11-07 | 6 d | 109 Q | …|`" → same: keep as example or rename the row to `<item>`. Q2 is an open owner question; only the example text would change.

### coach-rationale-raw-keys

- `tools/workbench/backlog/coach-rationale-raw-keys/plan.md:14` "…against the placeholder rule added in `packages/i18n/CLAUDE.md` (session-segments R98). … Found by the R98 worker in `session-segments`. Owner: \"capture it in the backlog\"" → "…against the placeholder rule in `packages/i18n/CLAUDE.md:22`. … Owner: \"capture it in the backlog\"" (drop both provenance notes; the rule itself stays, section 6).

### wireframe-first-explore

- `tools/workbench/backlog/wireframe-first-explore/plan.md:14` "…(greyscale sketch boxes, fake data, variant and scenario switches, like `tools/workbench/backlog/session-segments/mockup/pass-compare/index.html`)…" → dangling path today (folder gone); "…(greyscale sketch boxes, fake data, variant and scenario switches)…".

### map-debug-snapshot (dropped entirely)

- Files: `tools/workbench/backlog/map-debug-snapshot/plan.md` (69 lines, `status: planned`, `size: small`, 9 segment lines), `tools/workbench/backlog/map-debug-snapshot/review/decisions.md` (one open agent decision, `:3`, "(scope) The index and `'all'` cover segments only…"). No `tech.md`, no mockup, no research.
- Code: none exists. `apps/web/src/lib/debug/` holds `CrashTrigger.tsx`, `DebugCrashTrigger.tsx`, `crashCommands.ts`, `crashReport.ts`, `crashSignal.ts`, `debug.ts`, `migrationCommands.ts`, `outdatedSessions.ts`, `pvDebug.ts`, `segmentMetrics.ts`; no `mapSnapshot*`, and `pvDebug.ts` has no snapshot command (grep `snapshot|mapSnapshot|map-debug` in `apps/web/src`, `apps/web/tests`, `apps/web/e2e`: no feature hit).
- No other file in the repo references `map-debug-snapshot` outside its own folder and `remove-segments/plan.md`.
- The item is `planned`, not `done`: `vp run workbench:cleanup` (item-done) only deletes done folders, so the plan must say how the folder goes (plain `rm -r` by the worker as a file the task names, or owner sets `done` first).

## 8. Open decisions

**D1 · Segment data already on devices.** Every device that ran #74 has the `segment-passes` object store and, once a segment was saved, the `store-segments` entry in `kv`. Neither `apps/web/src/store/CLAUDE.md:4` nor the upgrade code has a rule for removing a store.
- (a) Recommended: bump to version 6 and remove both.
  ```ts
  // before (apps/web/src/lib/storage/db.ts:49, :75-77)
  export const DB_VERSION = 5;
  if (oldVersion < 5) {
    db.createObjectStore('segment-passes', { keyPath: 'segmentId' });
  }
  // after
  export const DB_VERSION = 6;
  if (oldVersion < 6) {
    if (db.objectStoreNames.contains('segment-passes')) db.deleteObjectStore('segment-passes');
    void transaction.objectStore('kv').delete('store-segments');
  }
  ```
  Costs one upgrade test and the idb typing detail in section 4. Segments are gone for good on the device.
- (b) Bump to 6 and drop only the object store (the derived cache); leave `store-segments` in `kv`, so the saved segment definitions would still be there if the feature ever returns.
- (c) No bump: delete the code, leave both on disk. Fresh installs still must not create the store, so `if (oldVersion < 5)` goes and a v5 device keeps an object store the schema no longer names.

**D2 · Dashboard with one tab left.**
- (a) Recommended: back to the page without tabs; `apps/web/src/routing/dashboardTab.ts` and its spec go, `URL_BY_PAGE.dashboard` takes no params again, `DashboardZoomReset.tsx:13` loses `pinning`.
  ```tsx
  // before (apps/web/src/components/dashboard/index.tsx:25-46)
  <PvTabs value={tab} onValueChange={…}>
    <DashboardPeek />
    <PvTabsList>
      <PvTabsTrigger value="dashboard">{m.ui_nav_dashboard()}</PvTabsTrigger>
      <PvTabsTrigger value="segments">{m.ui_dashboard_tab_segments()}</PvTabsTrigger>
    </PvTabsList>
    <PvTabsContent value="dashboard"><PvPageGrid>…</PvPageGrid></PvTabsContent>
    <PvTabsContent value="segments"><SegmentsTab /></PvTabsContent>
  </PvTabs>
  // after
  <PvPageGrid>
    <DashboardPeek />
    <FormStatusCard />
    <PvChartsCard zoomReset={<DashboardZoomReset />}>…</PvChartsCard>
  </PvPageGrid>
  ```
- (b) Keep the tab shell with the single "Dashboard" tab (a floating tab list with one entry stays on screen); only `:15`, `:29`, `:43-45` and `'segments'` in `dashboardTab.ts:1` go.

**D3 · Kit pieces that only segments used.** `CLAUDE.md:29` says delete; the open point is whether the kit counts as a library whose unused parts may stay.
- (a) Recommended: delete everything in section 3 — `pvPlotStrip/*`, `PvActionItem.tsx` + `PvActionItemContent.tsx`, `useScrollToEndEffect.ts`, `scroll-fade-x` + the `axis` option + `horizontalScrollFadeEdges`, the `best` token, `PvStatRail` `notePlacement` + note icon, `PvZoomResetPill` `children`, `PvActionItemList` `size` / `title`.
  ```tsx
  // before (packages/ui/src/components/pvChartsCard/PvZoomResetPill.tsx:31-37)
  <div className="mt-3 mr-3 flex items-center gap-2">
    {props.children}
    <PvFloatingPill data-testid="zoom-reset-chip" onClick={props.onReset}>…</PvFloatingPill>
  </div>
  // after (as before #74)
  <PvFloatingPill data-testid="zoom-reset-chip" className="mt-3 mr-3" onClick={props.onReset}>…</PvFloatingPill>
  ```
- (b) Delete whole components nobody imports (`pvPlotStrip/*`, `PvActionItem*`, `useScrollToEndEffect`, `scroll-fade-x`, `best`), keep the small optional props on components that stay (`notePlacement`, note icon, `children`, `size`, `title`, `axis`).
- (c) Keep all kit code; delete only app code.

**D4 · Session delete dialog.**
- (a) Recommended: keep what #74 changed besides segments (the `PvDialog` shape, the description that names the session by its list title) and drop only the segment list.
  ```tsx
  // before (apps/web/src/components/sessions/session/DeleteSessionDialog.tsx:61-79)
  <PvDialogBody>
    <PvDialogDescription>{m.ui_session_delete_desc({ name, date })}</PvDialogDescription>
    {segments.length > 0 && (
      <PvActionItemList size="sm" title={sessionSegmentsDeleteLabel(segments.length)}>…</PvActionItemList>
    )}
  </PvDialogBody>
  // after
  <PvDialogBody>
    <PvDialogDescription>{m.ui_session_delete_desc({ name, date })}</PvDialogDescription>
  </PvDialogBody>
  ```
- (b) Also go back to the pre-#74 wording ("Are you sure you want to delete the {sport} session from {date}? …"): not recommended, it prints the raw sport key that `packages/i18n/CLAUDE.md:22` forbids.

**D5 · By-catch of #74 that is not dead.** Three small things came in for segments and now serve the rest of the app.
- (a) Recommended: keep `decodedParam` in `apps/web/src/routing/useRouteMatch.ts:8-16` (spec rewritten against a session URL), keep the rounding fix in `formatRaceTime` / `formatTimeHMS` (`apps/web/src/lib/format/formatters.ts:235-238`, `:250-253`), keep the `RecordSpan` / `LapSpan` split (`apps/web/src/lib/analysis/laps.ts:105-112`).
- (b) Revert them to the pre-#74 state:
  ```ts
  // before (apps/web/src/lib/analysis/laps.ts:105-112)
  export interface RecordSpan { startRecord: number; endRecord: number }
  export interface LapSpan extends RecordSpan { lapIndex: number }
  // after
  export interface LapSpan { lapIndex: number; startRecord: number; endRecord: number }
  ```
  (then `lapPath.ts:55`, `:72`, `:97` take `LapSpan` again and `apps/web/tests/components/mapBackground/lapPath.spec.ts` needs `lapIndex` back in every span literal; `useRouteMatch.ts:22` returns `match.params.id` and its spec goes).

**D6 · `tools/workbench/backlog/durability/research/fatigue-resistance.md`.** 102 lines written for the segment Report tab; cites files that no longer exist.
- (a) Recommended: trim to §1 (the science, `:5-12`), retitle, and reword `durability/plan.md:14`.
  ```md
  <!-- before (:1) -->
  # Fatigue resistance on the segment Report tab
  <!-- after -->
  # Fatigue resistance: what the science measures
  ```
- (b) Delete the file and its pointer in `durability/plan.md:14`.
- (c) Leave it as history; only `durability/plan.md:14` is reworded.

Not decisions, but the plan must say them: `map-debug-snapshot/` is at `status: planned`, and `vp run workbench:cleanup` removes only `done` folders, so the plan names the folder for a plain `rm -r`; `item-history/plan.md:26`, `:73` use `session-segments` numbers as a worked example of a finished item (history, proposed to keep); `e2e-speed` loses its likeliest cause with `e2e/segments.spec.ts` and should be re-measured before it is planned.

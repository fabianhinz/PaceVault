---
title: Remove segments
status: done
created: 2026-12-02
type: chore
areas: [app, engine, ui, i18n, testing]
next: 'Owner reviews round 1'
---

# Remove the segments feature again

## Context

The segments feature (#74) is taken out of the app. Owner: "the segment feature is not working out. Only i played around with it and its too manual. Lets remove that again." No plain revert: #74 also carried work that stays (dialog rework, map scene refactor, `VirtualItemList`, `NotFoundBanner`), and #75 and #76 changed the same files since. The verified removal list with every line range is `research/inventory.md`; this plan names the blocks.

## Decisions (settled)

- **Dependent backlog items (Q1):** `map-debug-snapshot` is dropped; the other items only lose their segment references.
- **Dead code goes** (root `CLAUDE.md` §2): app code that only segments imported is deleted with the feature.
- **Kit code stays (Q4):** nothing in `packages/ui` changes; the plot strip, `PvActionItem`, `useScrollToEndEffect`, `scroll-fade-x`, the `best` token and the optional props remain. Owner: "ui kit code is never dead code. Its a package that is used for everything ui related"
- **Kit names lose their segment flavour (Q9):** the amber `best` colour becomes `highlight`; `scroll-fade-x` and `horizontalScrollFadeEdges` keep their names (horizontal siblings of `scroll-fade` and `scrollFadeEdges`).
- **Stored data stays on disk (Q2):** no database version bump; the app stops creating, reading and clearing `segment-passes` and `store-segments`.
- **Dashboard without tabs (Q3)** and **delete-session dialog keeps its #74 shape, minus the segment list (Q5).**
- **`useDeleteSessionMutation` takes `{ sessionId }`** as before #74, matching the reference code in `docs/conventions/tdr/one-server-call-per-hook-module.md:206-217` (Q8).
- **No replacement for `SessionActionsMenu.spec.tsx`:** all three cases test segment menu entries and no spec existed before #74.

## Approach

### 1. Feature code

Delete `apps/web/src/components/segments/` (47 files), `apps/web/src/pages/SegmentDetailPage.tsx`, both stores (`apps/web/src/store/segments.ts`, `apps/web/src/store/segmentFocus.ts`), the matcher and worker (`apps/web/src/lib/analysis/segmentMatching.ts`, `segmentPrefilter.ts`, `apps/web/src/lib/workers/segments.worker.ts`, `segmentsContract.ts`), `apps/web/src/queries/segments/`, `apps/web/src/mutations/segments/`, `apps/web/src/microcopy/segments.ts`, `apps/web/src/lib/debug/segmentMetrics.ts`, `packages/engine/src/segments.ts`, `packages/testing/src/segments.ts`, and their specs, the factory and `apps/web/e2e/segments.spec.ts`.

### 2. Entry points and routing

- `apps/web/src/components/dashboard/index.tsx:15`, `:29`, `:43-45`: the `PvTabs` shell and the Segments tab out; the page is `PvPageGrid` with `DashboardPeek`, `FormStatusCard` and the charts card again (Q3). `apps/web/src/components/dashboard/DashboardZoomReset.tsx:13` loses `pinning`; `apps/web/src/routing/dashboardTab.ts` and its spec are deleted; `dashboard` in `pageRegistry.ts:51` takes no params again with a re-declared `type NoParams = Record<string, never>` (`docs/conventions/tdr/navigation-through-router-hooks.md:150`); the `DashboardTab` import at `pageRegistry.ts:2` goes.
- `apps/web/src/routing/AppRoutes.tsx:8`, `:21` and `apps/web/src/routing/pageRegistry.ts:9`, `:25`, `:56-60`: the `segmentDetail` page out; `withQuery` (`:31-45`) folds back into `withTab`.
- `apps/web/src/routing/urlQuery.ts:1`: the `from` key out. `apps/web/src/components/layout/DockTabs.tsx:31`: the `segmentDetail` row out. `apps/web/src/main.tsx:18`, `:34`: the store rehydrate out.

### 3. Session page

- `apps/web/src/components/sessions/session/SessionSummaryCard.tsx:7`, `:25`: the segments row out, with `SegmentsRow.tsx`, `SegmentRideRail.tsx`, `SessionSegmentList.tsx`, `SessionSegmentItem.tsx`.
- `apps/web/src/components/sessions/session/SessionActionsMenu.tsx:12-13`, `:25`, `:45`, `:79-83`: the "Use as reference" entry and its dialog out.
- `apps/web/src/components/sessions/charts/SessionChartsExplorer.tsx:33`, `:355-361`: the Save-segment pill out; the zoom reset pill is self-closing again.
- `apps/web/src/components/sessions/session/DeleteSessionDialog.tsx:35-39`, `:44`, `:68-78`: the segment list out, dialog shape and description stay (Q5); `apps/web/src/mutations/sessions/useDeleteSessionMutation.ts:8`, `:14`, `:22`, `:29`: no segment cleanup, back to `{ sessionId }` with `UseMutationResult<void, Error, { sessionId: string }>` (Q8).

### 4. Map

- Delete `useSegmentLayers.ts` and `useSegmentMapTracks.ts` in `apps/web/src/components/mapBackground/hooks/`; `apps/web/src/components/mapBackground/DeckGLOverlay.tsx:15`, `:50`, `:63` loses the layers.
- `apps/web/src/components/mapBackground/mapScene.ts:8-9`, `:78-81`, `:107-117`: the scenes `segmentTab` and `segmentPage`, `sceneSegmentId` and `sceneHoveredSpan` out. `apps/web/src/store/mapFocus.ts:8-9`: the hover kinds `segment` and `segmentSpan` out.
- `apps/web/src/components/mapBackground/mapCamera.ts:6`, `:19`, `:60`, `:91-92` and the camera hooks (`useMapScene.ts`, `useMapCameraTarget.ts`, `useMapCameraInputs.ts`, `useMapCameraEffect.ts`): the segment target and fit out.
- `useTrackLayers.ts:48-50`: session tracks no longer dim for a segment hover. `useLapLayers.ts:7`, `:62-66`, `:68-70`, `:72` and `useTerrainLapStateEffect.ts`: the span hover out; the lap hover itself runs on `hoveredLapIndex` and is unchanged.

### 5. Stored data

- `apps/web/src/lib/storage/db.ts:38-41`, `:107`, `:133-152`: the `segment-passes` schema entry and its three accessors out; `apps/web/src/lib/storage/storageBreakdown.ts:14`, `apps/web/src/components/settings/deleteAllData.ts:25`, `:29` and `apps/web/e2e/helpers/seed.ts:65-66` follow.
- `DB_VERSION` stays 5 (`db.ts:49`). The `oldVersion < 5` step (`:75-77`) goes, so a fresh install never creates the store; a device that has it keeps it, and its `store-segments` entry in `kv`, unread (Q2).

### 6. Orphans

- App: `apps/web/src/queries/sessions/useSessionRecordSlices.ts` (file), `movingClock` / `movingSecondsAt` (`apps/web/src/lib/analysis/movingTime.ts:83-132`), `recordSpanBetween` (`apps/web/src/lib/analysis/laps.ts:128-143`), `recordSpanOfMinutes` (`apps/web/src/components/sessions/charts/railRange.ts:129-147`), `formatSignedRaceTime` and the date modes `'day-month'` and `'year'` (`apps/web/src/lib/format/formatters.ts:243-247`, `:10-11`, `:27-28`), `segmentTrackMetres` and `bestMarker` (`apps/web/src/components/mapBackground/trackColors.ts:56`, `:72`, `:93-95`, `:110`, `:121`).
- Test data: `gpsPathRecordSeries` and its helpers (`packages/testing/src/series.ts:7-20`, `:23-24`, `:28-29`, `:316-434`, `:573-616`).
- The `notePlacement` pass-through in `apps/web/src/components/charts/SeriesRail.tsx:12`, `:36`, and then the `ComponentProps` import at `:1`: no caller sets it any more.
- Kit: nothing deleted (Q4); the rename in §9 is the only kit change.
- Kept, still imported: `VirtualItemList`, `NotFoundBanner`, `PvActionItemList`, `useMapHover`, `createMockTrip`. Also kept (Q6): `decodedParam` in `apps/web/src/routing/useRouteMatch.ts:8-16`, the rounding fix in `formatRaceTime` / `formatTimeHMS`, the `RecordSpan` / `LapSpan` split.

### 7. Messages and docs

- `packages/i18n/messages/en.json:12`, `:785-815` and the same lines in `de.json`: 32 keys out; `ui_lap_clear` (`:784`) becomes the last entry. `ui_studio_export_segment*` stay (route studio).
- `apps/web/CLAUDE.md:23` (storage row), `packages/engine/SOURCES.md:37` (row), `packages/testing/CLAUDE.md:11` (sentence).

### 8. Backlog

- `tools/workbench/backlog/map-debug-snapshot/`: dropped; the owner already deleted the folder.
- Segment references out of `durability/plan.md:14`, `chart-touch-zoom/plan.md:14` (its `SessionChartsExplorer.tsx:351` becomes `:350`), `e2e-speed/plan.md:7`, `:14`, `:16`, `:20`, `:21`, `coach-rationale-raw-keys/plan.md:14`, `wireframe-first-explore/plan.md:14` (wording proposals in `research/inventory.md` §7). `e2e-speed` gets a note to re-measure: its likeliest cause, `e2e/segments.spec.ts`, is gone.
- `item-history/plan.md:26`, `:73` keep their `session-segments` numbers: they are the worked example of a finished item, not a path.
- `durability/research/fatigue-resistance.md`: trimmed to the science summary (`:5-10`; `:12` is about segments) and retitled "Fatigue resistance: what the science measures" (Q7).

### 9. Kit rename (Q9)

- `packages/ui/src/theme.css:125`, `:344`: `--color-best` → `--color-highlight` (dark and light).
- `packages/ui/src/lib/tokens.ts:30`, `:153`: `best` → `highlight`.
- `packages/ui/src/components/pvPlotStrip/types.ts:1`: `PlotStripTone` = `'neutral' | 'highlight'`.
- `packages/ui/src/components/pvPlotStrip/PvPlotStripTile.tsx:8`, `:13`, `:19`, `:30`: state `bestPressed` → `highlightPressed`, classes `border-highlight/20 bg-highlight/10`, `text-highlight`.
- `packages/ui/src/components/pvPlotStrip/PvPlotStripMarker.tsx:25`: `text-best` → `text-highlight`.

## Files

The full list is in `tech.md` (`### Changed`), the line ranges in `research/inventory.md`: 93 files deleted for the feature, 3 orphaned files deleted (`useSessionRecordSlices.ts`, `dashboardTab.ts` and its spec), 49 code and spec files edited, 3 doc lines, 9 backlog lines. The inventory's kit entries (§3) do not apply (Q4).

## Tests

- Deleted with their subject: 27 specs, factories and e2e (`research/inventory.md` §1), plus `apps/web/tests/routing/dashboardTab.spec.ts`. The kit specs stay (Q4).
- Rewritten to a session instead of a segment: `apps/web/tests/components/mapBackground/hooks/useMapHover.integration.spec.ts:15-16`, `:23-24`, `:55-56`, `:69-70`, `apps/web/tests/store/mapFocus.spec.ts:25`, `:28`, `:32` (the "other kind, same id" probe at `:29` becomes `studioRoute`), `apps/web/tests/routing/useRouteMatch.spec.ts:6-11`.
- Segment cases out: `apps/web/tests/components/mapBackground/mapScene.integration.spec.tsx:100-116`, `:136-155` with their helpers (`:8`, `:10`, `:12-13`, `:22-29`, `:36`, `:42-48`, `:58-61`, `:65-69`, `:77-81`, `:97`), `apps/web/tests/components/mapBackground/hooks/useMapTracks.integration.spec.ts:106-116`, `apps/web/tests/routing/pageRegistry.spec.ts:20-27`; `:15-18` follows the dashboard URL without a tab. `apps/web/tests/lib/storage/db.integration.spec.ts:18`: `segment-passes` out of the store list. `movingClock` and `formatSignedRaceTime` cases out of `apps/web/tests/lib/analysis/movingTime.spec.ts:76-91` and `apps/web/tests/lib/format/formatters.spec.ts:161-167`.
- `apps/web/tests/components/sessions/session/DeleteSessionDialog.spec.tsx:7`, `:11`, `:30`, `:44` (segment store and factory), `:74-78` ("no segment note" case) out, `:23-27` follows the mutation signature, `:80-110` replaced by one case, "Delete calls the mutation with the session id".
- `packages/ui/tests/components/pvPlotStrip/PvPlotStripTile.spec.ts:58`: `tone: 'highlight'`.
- No new spec: no migration is added (Q2).

## Verification

1. `vp run check`, `vp run test`, `vp run e2e`, `vp run build` from the root.
2. `git grep -i segment -- apps packages` shows only the unrelated uses listed in `research/inventory.md` §2 "Confirmed unrelated".
3. Manual: dashboard, a session page (summary card, charts zoom, actions menu, delete), the map on the dashboard and on a session with lap hover in 2D and 3D, `/segments/x` redirects to `/` (`apps/web/src/routing/AppRoutes.tsx:27-30`).

## Real-data checks

- [ ] A device that used segments opens the app after the update without an error, and the storage breakdown in Settings still adds up to 100 % (the leftover `segment-passes` bytes are no longer mapped to a category).

## Delivery and acceptance

Review doc in `tools/workbench/backlog/remove-segments/review/index.html` with before/after screenshots (desktop and 390 px) of the dashboard, the session summary card, the zoomed session charts, the session actions menu and the delete-session dialog. The folder is cleaned up only via `item-done` after the owner's acceptance.

## Open questions

- **Q1** · answered 2026-12-02 · What happens to the backlog items that lean on segments? (a) `map-debug-snapshot` is dropped, the others (`durability`, `chart-touch-zoom`, `e2e-speed`, `item-history`, `coach-rationale-raw-keys`, `wireframe-first-explore`) only get their segment references cleaned up as part of this item; (b) `map-debug-snapshot` is re-scoped to session and lap hovers, the others as in (a); (c) this item leaves every other item alone. → (a). Owner: "a, then plan it"
- **Q2** · answered 2026-12-02 · What happens to segment data already stored on a device (the `segment-passes` object store and the `store-segments` entry in `kv`)? (a) database version 6 deletes both; (b) version 6 deletes only `segment-passes` (the rebuildable cache) and leaves the saved segment definitions in `kv`; (c) no version bump, both stay on disk unused. → (c). Owner: "No version bump"
- **Q3** · answered 2026-12-02 · The dashboard has one tab left. (a) back to the page without tabs: `dashboardTab.ts` and its spec go, `?tab=` is no longer read, `DashboardZoomReset.tsx:13` loses `pinning`; (b) keep the tab shell with the single "Dashboard" tab. → (a). Owner: "No tabs (Recommended)"
- **Q4** · answered 2026-12-02 · Kit code in `packages/ui` that only segments used. (a) delete all of it: `pvPlotStrip/`, `PvActionItem`, `PvActionItemContent`, `useScrollToEndEffect`, `scroll-fade-x`, the `best` token, and the props `notePlacement` and note icon (`PvStatRail`), `children` (`PvZoomResetPill`), `size` and `title` (`PvActionItemList`), `axis` (`useScrollFadeEffect`); (b) delete the unused components, hook, utility and token, keep the optional props; (c) keep all kit code. → (c). Owner: "Keep all kit code"
- **Q5** · answered 2026-12-02 · The delete-session dialog. (a) keep what #74 changed besides segments (dialog shape, the description naming the session by title and date) and drop only the segment list; (b) also restore the wording from before #74 ("…delete the {sport} session from {date}?"). → (a). Owner: "Drop only the list (Recommended)"
- **Q6** · answered 2026-12-02 · Three general fixes that came in with #74 and still serve the app: `decodedParam` in `apps/web/src/routing/useRouteMatch.ts:8-16`, the rounding fix in `formatRaceTime` / `formatTimeHMS` (`apps/web/src/lib/format/formatters.ts:235-238`, `:250-253`), the `RecordSpan` / `LapSpan` split (`apps/web/src/lib/analysis/laps.ts:105-112`). (a) keep all three; (b) revert them to the state before #74. → (a). Owner: "Keep all three (Recommended)"
- **Q7** · answered 2026-12-02 · `tools/workbench/backlog/durability/research/fatigue-resistance.md` is written for the segment Report tab. (a) trim it to the science summary and retitle it; (b) delete the file and its pointer in `durability/plan.md:14`; (c) leave the file, reword only `durability/plan.md:14`. → (a). Owner: "Trim to the science (Recommended)"

- **Q8** · answered 2026-12-02 · `docs/conventions/tdr/one-server-call-per-hook-module.md:206-217` shows `useDeleteSessionMutation` as reference code with `(options: { sessionId: string })`, while this plan settles a bare `sessionId`. (a) keep the bare `sessionId` and update the TDR snippet in this item; (b) restore `{ sessionId }` as before #74, matching the snippet but not the one-input rule; (c) keep the bare `sessionId` and leave the snippet stale. → (b). Owner: "the tdr is in lead here"
- **Q9** · answered 2026-12-02 · Kit names that only fit segments: the amber `best` colour (tone `'best'`, state `'bestPressed'` in `PvPlotStrip`); `scroll-fade-x` and `horizontalScrollFadeEdges` are already generic. (a) `highlight`; (b) `emphasis`; (c) keep `best`; (d) also rename the scroll names. → (a). Owner: "mhm given i want to preserve kit leftovers: lets find names that fit the general use cases more", then "highlight (Recommended)"

## Risks

- #75 and #76 changed files after #74, so every edit is made against the current file, not by reverse-applying the #74 diff.
- Leftover data (Q2): a device that used segments keeps `store-segments` until "Delete all data" clears `kv` (`apps/web/src/lib/storage/db.ts:108`), and `segment-passes` for good, since the schema no longer names it. A future database version must guard any step with `objectStoreNames.contains('segment-passes')`.

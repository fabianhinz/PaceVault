---
title: E2E speed
status: idea
created: 2026-11-06
type: chore
areas: [app]
next: 'Owner decides: plan directly (measure per-spec durations first)'
---

# The e2e suite got slower: find and fix the regression

## Idea

`vp run e2e` got noticeably slower (owner: "regression >> e2e tests got slow"); a run on 2026-11-06 took 2.1 min for 90 tests (`apps/web/playwright.config.ts:13-19`, `fullyParallel`, default workers locally). Measure per-spec durations, find what is slow (demo data, map waits) and bring it down. Related: `e2e-gpu-rendering` (GPU instead of SwiftShader for the map specs); `e2e/map.spec.ts:42` failing under parallel load may share the cause. Owner: "no, leave as is: we need to add a chore ticket for our e2 test though (regression >> e2e tests got slow)" Re-measure after `remove-segments`: `e2e/segments.spec.ts` is gone.

Flaky under parallel load, seen in three full runs in 2026-11 (none is in `tools/workbench/backlog/flaky.md`; every one passed on the serial re-run `vp -C apps/web exec playwright test --last-failed --workers 1`):

- `[chromium] e2e/map.spec.ts:42` "map hover › track click opens the picker popover at the click point": failed in the first full run of rounds 8, 9 and 10.
- `[mobile] e2e/mobile/map.spec.ts:249` "mobile dock › filter input stays in place while typing": failed in round 8.
- Round 10: a reload right after a session delete raced the delete's IndexedDB write in the parallel run and brought the session back; a sign of how much the parallel load stretches IndexedDB writes. Owner on the app side: "this is something that can not happen in real live"

Owner (2026-11-07): "leave, we have a backlog item for the speed of our e2e tests, feel free to update that with more infos"

## Open questions

---
title: Touch chart zoom
status: idea
created: 2026-11-03
type: feature
areas: [app, ui]
next: 'Owner decides: explore the UI or plan directly'
---

# Zoom the charts on touch devices

## Idea

Charts can only be zoomed by a mouse drag today (`apps/web/src/components/sessions/charts/SessionChartsExplorer.tsx:350`), so phone users cannot zoom. Idea: range handles sitting on both ends of each chart's x axis that touch users drag to narrow the range, like `research/range-handles-reference.png`.

## Open questions

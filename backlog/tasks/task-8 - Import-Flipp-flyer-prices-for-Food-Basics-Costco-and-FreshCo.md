---
id: TASK-8
title: Import Flipp flyer prices for Food Basics, Costco and FreshCo
status: To Do
assignee: []
created_date: '2026-11-30T02:29:44Z'
updated_date: '2026-12-29T17:21:36Z'
field_updated_at:
  content: '2026-12-29T17:21:36.142Z'
labels:
  - later
dependencies: []
references:
  - https://github.com/Fullchee/prices/issues/8
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
**Problem:** Project Hammer skips Food Basics, Costco and FreshCo, so their only history is my own scans.

**Outcome:** flyer sale prices for those stores saved as `prices` rows with `source = 'flyer'`.

See the Flipp notes in [docs/research.md](../../docs/research.md). The API is unofficial with unknown terms, so it may break.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Weekly Worker cron searches Flipp for products I've logged, cached per postal code
- [ ] #2 Matches Food Basics by barcode, Costco by item number (`store_item`), FreshCo by name with my confirmation
- [ ] #3 Saves `valid_to` from the flyer
- [ ] #4 Fails quietly and logs when Flipp changes or blocks
<!-- AC:END -->

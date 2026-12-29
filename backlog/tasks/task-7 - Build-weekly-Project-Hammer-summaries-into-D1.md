---
id: TASK-7
title: Build weekly Project Hammer summaries into D1
status: To Do
assignee: []
created_date: '2026-11-30T02:29:40Z'
updated_date: '2026-12-29T17:21:36Z'
field_updated_at:
  content: '2026-12-29T17:21:36.663Z'
labels:
  - ready-for-agent
dependencies: []
references:
  - https://github.com/Fullchee/prices/issues/7
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
**Problem:** the deal check (#5) reads `hammer_summaries`, but nothing builds them. Without them, No Frills and Loblaws have no history on day one.

**Outcome:** a weekly job that refreshes one summary row per store and barcode from the last 6 months of Project Hammer data.

See [docs/project-hammer.md](../../docs/project-hammer.md) and [ADR 0001](../../docs/adr/0001-product-codes-and-hammer-summaries.md).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 DuckDB script downloads `hammer-5-csv.zip`, keeps No Frills and Loblaws rows with a barcode, and drops malformed dates
- [ ] #2 Computes low, high, typical (median weighted by days), latest price and days on sale per store and barcode
- [ ] #3 Replaces `hammer_summaries` in D1 without going over the free plan's daily write limit
- [ ] #4 Runs weekly in a scheduled GitHub Action
- [ ] #5 Kraft Smooth Peanut Butter (`68100084245`) at No Frills shows a 6-month low near $4.97
<!-- AC:END -->

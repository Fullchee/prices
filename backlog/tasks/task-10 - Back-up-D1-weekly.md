---
id: TASK-10
title: Back up D1 weekly
status: To Do
assignee: []
created_date: '2026-11-30T02:29:47Z'
updated_date: '2026-12-29T17:21:35Z'
field_updated_at:
  content: '2026-12-29T17:21:35.374Z'
labels:
  - later
dependencies: []
references:
  - https://github.com/Fullchee/prices/issues/10
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
**Problem:** my price log lives only in D1. Losing it loses months of prices that can't be rebuilt.

**Outcome:** a weekly export I can restore from, at $0.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Scheduled `wrangler d1 export` to a private repo or R2
- [ ] #2 Keep the last 8 exports
- [ ] #3 Restore steps tested once on a scratch database and written in the README
<!-- AC:END -->

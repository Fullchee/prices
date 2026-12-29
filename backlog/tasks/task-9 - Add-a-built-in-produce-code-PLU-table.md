---
id: TASK-9
title: Add a built-in produce code (PLU) table
status: To Do
assignee: []
created_date: '2026-11-30T02:29:46Z'
updated_date: '2026-12-29T17:21:35Z'
field_updated_at:
  content: '2026-12-29T17:21:35.791Z'
labels:
  - later
dependencies: []
references:
  - https://github.com/Fullchee/prices/issues/9
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
**Problem:** produce has PLU stickers, not barcodes, and Open Food Facts doesn't know them. Typing a PLU finds nothing.

**Outcome:** typing a 4- or 5-digit PLU names the produce and saves it as a `plu` product code.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Ship a PLU-to-name table (source: [IFPS](https://www.ifpsglobal.com/))
- [ ] #2 A leading 9 marks organic
- [ ] #3 Prices for produce sold by weight are saved per kg (1000 g)
<!-- AC:END -->

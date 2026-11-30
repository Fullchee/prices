# 1. Product codes table and Hammer summaries

Date: 2026-11-29

## Context

- A scanned barcode is not enough to find every product. Costco tags show item numbers, produce has PLU stickers, and meat and deli barcodes starting with 2 mean different things at each store.
- Stores pad the same barcode differently (`0068100084245`, `068100084245`, `68100084245`).
- Project Hammer adds ~40k No Frills and Loblaws rows a day. D1's free plan caps writes per day.

## Decision

- **Products have no barcode column.** A `product_codes` table maps codes to products. `store_item` codes carry a store; `barcode` and `plu` codes don't.
- **Barcodes are stored with leading zeros stripped**, and lookups strip them too.
- **Project Hammer loads as `hammer_summaries`**: one row per store and barcode, rebuilt weekly off Cloudflare. Raw daily rows never go into D1.

## Consequences

- One product can be found by its barcode in a store and by its Costco item number on a flyer.
- The deal check reads my own `prices` plus one summary row, not months of raw rows.
- A Hammer summary can't show a price chart. Raw history stays in the CSVs.

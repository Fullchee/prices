# Project Hammer

Checked 2026-11-29 for [#3](https://github.com/Fullchee/prices/issues/3).

**Verdict: use it for No Frills and Loblaws, as a weekly summary per barcode. Ask the author about terms first.**

| Question           | Answer                                                                                                                                                                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Terms**          | None stated. No licence, attribution or reuse wording on [projecthammer.org](https://www.projecthammer.org/get-the-data.html) or the [old page](https://jacobfilipp.com/hammer/). Stated purpose: "academic analysis and legal action". |
| **Still updated?** | Yes. Files last changed 2026-11-28. No Frills has rows every day up to 2026-11-28 (~20k products a day).                                                                                                                                |
| **History**        | No Frills from 2024-02-28. A small basket until July 2024, then the full range.                                                                                                                                                         |
| **Barcodes**       | A `upc` column. Products with a barcode priced in the last 30 days: No Frills 10,958, Loblaws 11,415.                                                                                                                                   |
| **Prices**         | Online "in-store pickup" prices for one Toronto neighbourhood, scraped from store websites. Not shelf prices.                                                                                                                           |
| **Sales**          | `old_price` (struck-out price) marks a sale. ~15% of No Frills and Loblaws rows in the last 90 days.                                                                                                                                    |

## Matching a scanned barcode

Strip leading zeros on both sides before comparing. Stores save the same product differently:

| Scanned (EAN-13) | No Frills, Loblaws, Walmart | Metro, Sobeys, Save-On-Foods |
| ---------------- | --------------------------- | ---------------------------- |
| `0068100084245`  | `68100084245`               | `068100084245`               |

The check digit is kept, so `ltrim(upc, '0')` matches all of them. 11 No Frills barcodes map to more than one product; take the most recent.

## Example: Kraft Smooth Peanut Butter 1 kg, last 6 months

| Store     | 6-month low | 6-month high | Price on 2026-11-28 | Days on sale |
| --------- | ----------- | ------------ | ------------------- | ------------ |
| No Frills | $4.97       | $6.50        | $6.50               | 63 of 171    |
| Loblaws   | $5.00       | $7.99        | $7.99               | 49 of 166    |

The deal check works: $6.50 today is the 6-month high, and it goes on sale about 1 day in 3.

## How to import

- **Download:** [`hammer-5-csv.zip`](https://jacobfilipp.com/hammerdata/hammer-5-csv.zip) (554 MB, 4 GB unzipped). Two files: `product` (id, vendor, product_name, units, brand, sku, upc) and `raw` (nowtime, current_price, old_price, price_per_unit, other, product_id). Join on `product.id = raw.product_id`.
- **Don't load raw rows into D1.** No Frills plus Loblaws is ~40k rows a day, millions over 6 months. The D1 free plan caps writes per day.
- **Load a summary instead:** one row per store and barcode (~22k rows) with 6-month low, high, latest price, latest date and share of days on sale. Rebuild it weekly with DuckDB on my laptop or in a scheduled GitHub Action, then upload.
- **Clean dates:** some `nowtime` values are malformed (e.g. `2202`). Keep only `^20\d{6}$`.

## Not covered

- FreshCo, Costco and Food Basics: these come from my own scans only.
- Shelf prices that differ from the online pickup price.

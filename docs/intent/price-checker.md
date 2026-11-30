# Price checker: intent (v1)

Confirmed 2026-11-29.

A free, personal "is this a good price?" checker for groceries and staples.

|                |                                                                                                                                                                                             |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Outcome**    | Scan a barcode and see the product name, then type the price. Then see "last paid $X at store Y; 6-month low $Z" and whether it's a deal.                                                   |
| **User**       | Just me. Stores: No Frills, FreshCo, Costco, plus Food Basics and Loblaws sometimes.                                                                                                        |
| **Success**    | A full grocery trip where I check prices instead of using the shopping notes doc. Logging is a scan plus a few number-pad taps.                                                             |
| **Data**       | My own scans. [Project Hammer](https://jacobfilipp.com/hammer/) adds No Frills and Loblaws history from day one. [Open Food Facts](https://world.openfoodfacts.org) supplies product names. |
| **Constraint** | $0. Installable web app (PWA) covering Android, web and iOS. Cloudflare free plan. No AI calls.                                                                                             |

## Out of scope for v1

- Reading prices from photos (Workers AI vision, Tesseract.js)
- AI deal verdicts: the deal check is plain math against my history and Hammer data
- Big-buy decision records like [robot-vacuum.md](../../robot-vacuum.md)
- Price-drop alerts
- Meta's Muse agent
- Scraping online stores (Keepa already covers Amazon)
- Sharing with other people

## Prior art

Nothing found does the whole idea. Closest pieces:

- [My Price Log](https://zornslemma.github.io/my-price-log-docs): Android price book. No barcode, no web.
- [Open Prices](https://prices.openfoodfacts.org): crowdsourced in-store prices. Only ~700 Canadian prices.
- [Price Grab](https://github.com/jkzilla/Price-Grab): shelf photo to GPT-4o to JSON.
- [Keepa](https://keepa.com): Amazon price history only.

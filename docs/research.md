# Research

Gathered 2026-11-29. Project Hammer details live in [project-hammer.md](project-hammer.md).

## Price sources by store

| Store                  | Source                                                                                     | Match products by                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| **No Frills, Loblaws** | [Project Hammer](https://www.projecthammer.org/get-the-data.html) (daily) and Flipp flyers | Barcode                                                             |
| **Food Basics**        | Flipp flyers                                                                               | Barcode, from the flyer item's "buy now" link (`…/p/068200010144`)  |
| **Costco**             | Flipp flyers, [cocoeast.ca](https://cocoeast.ca/) (Ontario sales blog)                     | Costco item number (`/100749363`), not barcode                      |
| **FreshCo**            | Flipp flyers                                                                               | Name only. Items are often bundled ("Tropicana OJ or Natrel Milk"). |

- **Flipp's unofficial API** works with no key (tested 2026-11-29): `https://backflipp.wishabi.com/flipp/items/search?locale=en-ca&postal_code=<postal>&q=<query>`. Its terms are unknown, so it may break. [ashwnn/flipp-mcp](https://github.com/ashwnn/flipp-mcp) runs it on Cloudflare Workers and caches per postal code.
- **Flyers hold sale prices only**, never regular shelf prices.
- **Reebee** belongs to Flipp since 2022 and shows the same data.
- **StatCan [18-10-0245-01](https://www150.statcan.gc.ca/n1/daily-quotidien/260108/dq260108d-eng.htm)**: ~110 items, provincial averages, ~2 months late. Too coarse for deal verdicts.
- **No open scrapers** for Sobeys/FreshCo or Metro/Food Basics. Only paid Apify actors.
- **foodbasics.ca** blocks plain `curl` (403).

## Prior art

| Project                                                                                                         | Worth copying                                                                                                                                                                                                                                        | Avoid                                                                                                     |
| --------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [rrrrvvvv/grocery-comparator](https://github.com/rrrrvvvv/grocery-comparator) (Flipp → JSON → static PWA)       | Live GOOD/FAIR/HIGH badge as you type a price. Manual target price: good ≤ target, fair ≤ target × 1.15. Shows sample count.                                                                                                                         | Text-search matching pollutes history (bananas at $12.00, $0.35, $3.57). One "best across stores" series. |
| [Ayaan2266/grocery-tracker](https://github.com/Ayaan2266/grocery-tracker) (PC Express API → Postgres → Next.js) | "Typical" = median weighted by days each price lasted. Verdicts: new / lowest / below / typical / above, with "Lowest in N days". Unit price derived from price ÷ size, never copied. Stores declared "was" price apart from inferred regular price. | PC Express API breaks Loblaw's terms.                                                                     |
| [My Price Log](https://zornslemma.github.io/my-price-log-docs) (Android price book)                             | Per-store history, unit prices                                                                                                                                                                                                                       | No barcode, no web                                                                                        |
| [Price Grab](https://github.com/jkzilla/Price-Grab)                                                             | Shelf photo → LLM → JSON                                                                                                                                                                                                                             | Needs a paid LLM                                                                                          |

Neither grocery repo keys products by barcode.

## Deciding a good price

- **Sale cycles** run about 6–12 weeks ([dizzybusyandhungry](https://dizzybusyandhungry.com/grocery-store-sales-cycles/)), from blogs, not research. A 6-month window covers 2–4 sales.
- **Stock-up price**: the lowest price an item reliably hits in its cycle. Buy enough to last until the next one ([southernsavers](https://www.southernsavers.com/getting-started-couponing-one-step-at-a-time-sale-cycles-stocking-up)).
- **Compute unit price yourself.** Ontario shelf unit pricing is voluntary ([CBC](https://www.cbc.ca/lite/story/1.6580728)), and labels mix units ([Option consommateurs](https://option-consommateurs.org/en/laffichage-des-prix-par-unite-de-mesure-pratique-pour-comparer-les-prix/)).
- **Costco tag endings** (blogs only): .97 = markdown, asterisk = discontinued, .99 = regular ([costcoguides](https://costcoguides.com/costco-price-tags/)).

## Barcode gotchas

- **Leading zeros**: stores save the same barcode with and without them. Strip them before comparing.
- **Shrinkflation**: a new net content needs a new barcode ([GS1](https://gs1.org/1/gtinrules/en/rule/266/declared-net-content)), so a smaller pack starts a fresh history.
- **Produce (PLU)**: 4 digits, or 5 with a leading 9 for organic ([IFPS](https://www.ifpsglobal.com/s/PLU-Site-FAQs-January-2023-FINAL-9s56.pdf)). Not in Open Food Facts.
- **Meat and deli barcodes starting with 2**: the store sets the layout ([GS1](https://www.gs1.org/docs/barcodes/SummaryOfGS1MOPrefixes20-29.pdf)). Treat them as store-specific and price per kg.
- **Costco** shelf tags show item numbers.
- **UPCitemdb** returned a wrong product (Clinique cream for Kirkland water). Don't trust it.

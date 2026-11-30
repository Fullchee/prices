# Glossary

| Term               | Meaning                                                                                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Product**        | One thing I buy, in one package size. A smaller pack is a new product (it gets a new barcode).                                                                                                     |
| **Product code**   | A way to find a product: a `barcode` (leading zeros stripped), a produce `plu`, or a `store_item` code one store assigns (Costco item number, meat and deli barcodes starting with 2).             |
| **Price**          | One price I saw for a product at a store on a day. Its `source` is `shelf` (in the aisle) or `flyer`.                                                                                              |
| **Was price**      | The struck-out regular price printed on a sale tag. Never inferred.                                                                                                                                |
| **Unit price**     | Price ÷ size, in cents per g, ml or each. Always computed, never copied from a shelf tag.                                                                                                          |
| **Hammer summary** | One row per store and barcode, built from the last 6 months of Project Hammer data.                                                                                                                |
| **Typical price**  | Median price weighted by how many days each price lasted.                                                                                                                                          |
| **Target price**   | My own "good price" for a product. Good at or below it, fair up to 15% above.                                                                                                                      |
| **Deal verdict**   | The answer to "is this a good price?", in order: `new` (fewer than 2 prices), `lowest` (at or below the 6-month low), `below` typical, `typical`, `above` typical. A target price, when set, wins. |

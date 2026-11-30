-- Money is integer cents. Sizes fold to g, ml or each and never convert between them.

CREATE TABLE stores (
  id   TEXT PRIMARY KEY,
  name TEXT NOT NULL
);

INSERT INTO stores (id, name) VALUES
  ('nofrills', 'No Frills'),
  ('freshco', 'FreshCo'),
  ('costco', 'Costco'),
  ('foodbasics', 'Food Basics'),
  ('loblaws', 'Loblaws');

CREATE TABLE products (
  id                 INTEGER PRIMARY KEY,
  name               TEXT NOT NULL,
  brand              TEXT,
  size_value         REAL,
  size_unit          TEXT CHECK (size_unit IN ('g', 'ml', 'each')),
  -- My own "good price" for one package; the only benchmark for stores Project Hammer skips.
  target_price_cents INTEGER,
  created_at         TEXT NOT NULL DEFAULT (datetime('now'))
);

-- A product can carry several codes: a barcode, a produce PLU, a Costco item number.
CREATE TABLE product_codes (
  kind       TEXT NOT NULL CHECK (kind IN ('barcode', 'plu', 'store_item')),
  -- Barcodes are stored with leading zeros stripped; stores disagree on padding.
  code       TEXT NOT NULL,
  -- Set only for store_item codes, which one store assigns: Costco item numbers,
  -- and meat and deli barcodes starting with 2.
  store_id   TEXT REFERENCES stores(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  CHECK ((kind = 'store_item') = (store_id IS NOT NULL))
);

CREATE UNIQUE INDEX product_codes_lookup ON product_codes (kind, code, ifnull(store_id, ''));

CREATE TABLE prices (
  id              INTEGER PRIMARY KEY,
  product_id      INTEGER NOT NULL REFERENCES products(id),
  store_id        TEXT NOT NULL REFERENCES stores(id),
  price_cents     INTEGER NOT NULL CHECK (price_cents > 0),
  -- The struck-out regular price printed on a sale tag.
  was_price_cents INTEGER CHECK (was_price_cents > price_cents),
  -- The quantity price_cents buys. A per-kg tag is 1000 g.
  size_value      REAL,
  size_unit       TEXT CHECK (size_unit IN ('g', 'ml', 'each')),
  source          TEXT NOT NULL CHECK (source IN ('shelf', 'flyer')),
  seen_on         TEXT NOT NULL,
  -- Last day of a flyer price.
  valid_to        TEXT,
  note            TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX prices_by_product ON prices (product_id, seen_on);

-- One row per store and barcode, rebuilt weekly from the last 6 months of Project Hammer data.
CREATE TABLE hammer_summaries (
  barcode       TEXT NOT NULL,
  store_id      TEXT NOT NULL REFERENCES stores(id),
  name          TEXT NOT NULL,
  size_value    REAL,
  size_unit     TEXT CHECK (size_unit IN ('g', 'ml', 'each')),
  low_cents     INTEGER NOT NULL,
  high_cents    INTEGER NOT NULL,
  -- Median weighted by the days each price lasted, so a one-day blip counts less.
  typical_cents INTEGER NOT NULL,
  latest_cents  INTEGER NOT NULL,
  latest_on     TEXT NOT NULL,
  days_seen     INTEGER NOT NULL,
  days_on_sale  INTEGER NOT NULL,
  window_start  TEXT NOT NULL,
  PRIMARY KEY (barcode, store_id)
);

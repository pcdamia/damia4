-- Weekly catalog export for the static marketplace.
--
-- Run against the n8n Postgres database, e.g.:
--   psql "$DATABASE_URL" -At -f scripts/catalog/export-catalog.sql > data/catalog-export.json
--
-- Prices are deliberately NOT selected: reseller_price is wholesale cost and the
-- export ends up in a public site. The site shows "Request a quote" instead.
SELECT COALESCE(json_agg(row_to_json(p)), '[]'::json)
FROM (
  SELECT
    product_code  AS "partNumber",
    sku           AS "synnexSku",
    upc,
    title,
    description,
    category      AS "assignedCategory",
    manufacturer,
    image_url     AS "imageUrl"
  FROM unified_products
  WHERE title IS NOT NULL AND product_code IS NOT NULL
  ORDER BY id
) p;

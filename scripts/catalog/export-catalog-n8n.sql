-- Same export as export-catalog.sql, for an n8n Postgres "Execute a SQL query" debug node.
-- n8n turns each row into an item; a Convert to File node then makes one JSON array.
-- No price columns on purpose: this file ends up on the public site.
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
ORDER BY id;

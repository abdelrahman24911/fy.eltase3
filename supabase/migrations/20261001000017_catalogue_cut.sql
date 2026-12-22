-- ============================================================================
-- Catalogue cut: keep only the 16 products that have real local photography
-- ----------------------------------------------------------------------------
-- The storefront ships photos from `src/lib/local-product-images.ts` (the
-- product_images table is empty). 25 demo products have no photo, so they are
-- removed from the catalogue instead of being hidden.
--
-- Relations (product_categories, product_tag_relations, product_options,
-- inventory_movements, product_images) cascade. Existing order_items keep
-- their name/price snapshots and have product_id set to null (on delete set
-- null). `winter` and `frozen` lose every product; the storefront hides
-- zero-count categories/tags via `product_count > 0`.
-- ============================================================================

begin;

delete from public.products
where slug in (
  'memory-box',
  'self-care-sunday',
  'just-because-mini',
  'anniversary-keepsake',
  'coffee-lovers-set',
  'desk-goals-bundle',
  'sweet-tooth-basket',
  'perfume-pamper-box',
  'exam-stress-kit',
  'movie-night-kit',
  'stitch-teddy',
  'winter-warmth-box',
  'winter-cozy-scarf-mug-set',
  'winter-hot-chocolate-night-kit',
  'winter-thermal-flask',
  'disney-mickey-night-light',
  'disney-stitch-plush-backpack',
  'zootopia-kids-water-bottle',
  'frozen-story-box',
  'frozen-snow-queen-plush',
  'frozen-kids-thermal-flask',
  'thermal-mug-midnight',
  'thermal-mug-rose-gold',
  'thermal-mug-ramadan-crescent',
  'thermal-mug-custom-name'
);

commit;

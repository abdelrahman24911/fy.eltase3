export const LOCAL_PRODUCT_IMAGE_DIR = "/images/products";

export const LOCAL_PRODUCT_IMAGES: Record<string, string> = {
  "birthday-bliss-box": `${LOCAL_PRODUCT_IMAGE_DIR}/birthday-bliss-box.jpg`,
  "couples-box": `${LOCAL_PRODUCT_IMAGE_DIR}/couples-box.jpg`,
  "cute-little-things": `${LOCAL_PRODUCT_IMAGE_DIR}/cute-little-things.jpg`,
  "disney-princess-charm-set": `${LOCAL_PRODUCT_IMAGE_DIR}/disney-princess-charm-set.jpg`,
  "funny-gift-box": `${LOCAL_PRODUCT_IMAGE_DIR}/funny-gift-box.jpg`,
  "graduation-starter": `${LOCAL_PRODUCT_IMAGE_DIR}/graduation-starter.jpg`,
  "just-because-mini": `${LOCAL_PRODUCT_IMAGE_DIR}/just-because-mini.jpg`,
  "newborn-welcome-hamper": `${LOCAL_PRODUCT_IMAGE_DIR}/newborn-welcome-hamper.jpg`,
  "personalized-name-mug": `${LOCAL_PRODUCT_IMAGE_DIR}/personalized-name-mug.jpg`,
  "ramadan-2027-dates-sweets-tray": `${LOCAL_PRODUCT_IMAGE_DIR}/ramadan-2027-dates-sweets-tray.jpg`,
  "ramadan-2027-iftar-hostess-hamper": `${LOCAL_PRODUCT_IMAGE_DIR}/ramadan-2027-iftar-hostess-hamper.jpg`,
  "ramadan-2027-kids-lantern-gift": `${LOCAL_PRODUCT_IMAGE_DIR}/ramadan-2027-kids-lantern-gift.jpg`,
  "ramadan-2027-lantern-box": `${LOCAL_PRODUCT_IMAGE_DIR}/ramadan-2027-lantern-box.jpg`,
  "she-said-yes-box": `${LOCAL_PRODUCT_IMAGE_DIR}/she-said-yes-box.jpg`,
  "winter-warmth-box": `${LOCAL_PRODUCT_IMAGE_DIR}/winter-warmth-box.jpg`,
  "zootopia-judy-plush": `${LOCAL_PRODUCT_IMAGE_DIR}/zootopia-judy-plush.jpg`,
  "zootopia-nick-judy-figure-set": `${LOCAL_PRODUCT_IMAGE_DIR}/zootopia-nick-judy-figure-set.jpg`,
};

export function localProductImage(slug: string | null | undefined): string | null {
  if (!slug) return null;
  return LOCAL_PRODUCT_IMAGES[slug] ?? null;
}

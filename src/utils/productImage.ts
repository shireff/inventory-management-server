/**
 * Product photos are part of the product record. Older documents were saved
 * before the field existed, so the API fills a stable, deterministic photo
 * from the product name instead of leaving the card with nothing to render.
 */
const slugify = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "product";

export const imageFor = (name: string): string =>
  `https://picsum.photos/seed/${slugify(name)}/400/300`;

/**
 * A product photo is only ever the one stored on the record. Nothing is
 * invented here: a made-up photo that does not match the product reads as a
 * broken placeholder, so a product without an image is served without one and
 * the card shows its neutral placeholder instead.
 */
export const withProductImage = <T extends { name: string; image?: string }>(
  product: T
): T & { image?: string } => ({
  ...product,
  image: product.image || undefined,
});

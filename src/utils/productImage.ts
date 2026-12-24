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

export const withProductImage = <T extends { name: string; image?: string }>(
  product: T
): T & { image: string } => ({
  ...product,
  image: product.image || imageFor(product.name),
});

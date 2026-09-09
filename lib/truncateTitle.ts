/**
 * Truncate a product title for SEO display (meta tags, og:title, product cards).
 * Keep the FULL title only in product page h1 and JSON-LD schema.
 */
export function truncateTitle(title: string, max = 60): string {
  if (!title) return '';
  const cleaned = title.trim();
  if (cleaned.length <= max) return cleaned;
  return cleaned.substring(0, max - 1).trimEnd() + '...';
}

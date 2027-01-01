import { services } from '../lib/services';
export const dynamic = 'force-static';
// Set NEXT_PUBLIC_SITE_URL before building to list full addresses.
export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  if (!base) return [];
  return ['/', ...services.map((s) => `/services/${s.slug}/`)].map((p) => ({ url: new URL(p, base).href }));
}

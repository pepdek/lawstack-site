/**
 * Privacy-friendly analytics and Search Console placeholders.
 *
 * Leave a value empty and the site loads nothing for that service.
 * Do not put secrets here. These values are public site IDs.
 *
 * After you fill GA4 or Cloudflare Web Analytics, also widen the
 * Content-Security-Policy in public/_headers. The README lists the exact hosts.
 */
export const analytics = {
  /** Google Analytics 4 measurement ID, for example G-XXXXXXXX. Empty = off. */
  ga4MeasurementId: '',
  /** Cloudflare Web Analytics token. Empty = off. */
  cloudflareWebAnalyticsToken: '',
  /** Content value from the Google Search Console HTML tag. Empty = no meta tag. */
  googleSiteVerification: '',
} as const;

export function analyticsEnabled(): boolean {
  return Boolean(analytics.ga4MeasurementId || analytics.cloudflareWebAnalyticsToken);
}

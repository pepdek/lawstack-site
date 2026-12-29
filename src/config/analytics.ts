/**
 * Analytics and verification IDs.
 *
 * Empty strings disable each integration so no third-party script or meta tag
 * is emitted until you add a real ID.
 */
export const analytics = {
  /** Google Analytics 4 measurement ID (LawStack.co). */
  ga4MeasurementId: 'G-7684XHBVTX',
  /** Cloudflare Web Analytics beacon token (lawstack.co). */
  cloudflareWebAnalyticsToken: 'e9424b62cb994279947294017506ea63',
  /** Google Search Console HTML meta tag content (domain property uses DNS TXT). */
  googleSiteVerification: '',
} as const;

export function analyticsEnabled(): boolean {
  return Boolean(analytics.ga4MeasurementId || analytics.cloudflareWebAnalyticsToken);
}

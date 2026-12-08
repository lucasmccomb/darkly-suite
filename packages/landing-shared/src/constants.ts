/** Public GitHub repository for Darkly Suite (GNU GPL v3.0). */
export const REPO_URL = 'https://github.com/lucasmccomb/darkly-suite'

/**
 * Stripe Donation Payment Link ("Support the Developer").
 * Create a "Customer chooses what to pay" Payment Link in Stripe Dashboard
 * and replace this URL with your live `https://donate.stripe.com/...` link.
 */
export const STRIPE_DONATE_URL = 'https://donate.stripe.com/REPLACE_WITH_YOUR_STRIPE_DONATE_LINK'

/** Helper to detect whether a Chrome Web Store URL still uses a placeholder ID. */
export function isLiveStoreUrl(url?: string): boolean {
  return Boolean(url && !url.includes('PLACEHOLDER_'))
}

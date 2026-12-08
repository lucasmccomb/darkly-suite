/** Public GitHub repository for Darkly Suite (GNU GPL v3.0). */
export const REPO_URL = 'https://github.com/lucasmccomb/darkly-suite'

/**
 * Stripe Donation Payment Link ("Support the developer"). Live on the Eluketronic LLC
 * account (plink_1UkVItJ1nxcsVJaFXsweAlU1): customer chooses the amount, $1-$500, preset $5.
 */
export const STRIPE_DONATE_URL = 'https://donate.stripe.com/6oUbJ23jb8xd2vw8f58AE03'

/** Helper to detect whether a Chrome Web Store URL still uses a placeholder ID. */
export function isLiveStoreUrl(url?: string): boolean {
  return Boolean(url && !url.includes('PLACEHOLDER_'))
}

import type { ComparisonFeature } from '@darkly/landing-shared'
import { REPO_URL } from '@darkly/landing-shared'

/**
 * Chrome Web Store listing URLs.
 * Replace placeholder IDs with real extension IDs after publishing.
 */
export const STORE_URLS: Record<string, string> = {
  gmail: 'https://chromewebstore.google.com/detail/darkly-for-gmail/kfgkinaheobhehhcaobkehpgghipeife',
  sheets: 'https://chromewebstore.google.com/detail/darkly-for-sheets/PLACEHOLDER_SHEETS_ID',
  docs: 'https://chromewebstore.google.com/detail/darkly-for-docs/PLACEHOLDER_DOCS_ID',
  suite: 'https://chromewebstore.google.com/detail/darkly-suite/PLACEHOLDER_SUITE_ID',
}

export const SITE_NAME = 'Darkly Suite'

export const NAV_LINKS = [
  { to: '/gmail', label: 'Gmail' },
  { to: '/sheets', label: 'Sheets' },
  { to: '/docs', label: 'Docs' },
  { to: '/suite', label: 'Suite' },
  { to: '/setup', label: 'Setup' },
  { to: '/#support', label: 'Donate' },
  { to: '/privacy', label: 'Privacy' },
  { to: REPO_URL, label: 'GitHub', external: true },
]

export const NAV_CTA = { to: '/#support', label: 'Get Free' }

export const FOOTER_LINKS = [
  { to: '/gmail', label: 'Gmail' },
  { to: '/sheets', label: 'Sheets' },
  { to: '/docs', label: 'Docs' },
  { to: '/suite', label: 'Suite' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/support', label: 'Support' },
  { to: REPO_URL, label: 'GitHub', external: true },
]

export const COMPARISON_FEATURES: ComparisonFeature[] = [
  { name: 'Gmail dark mode', gmail: true, sheets: false, docs: false, suite: true },
  { name: 'Sheets dark mode', gmail: false, sheets: true, docs: false, suite: true },
  { name: 'Docs dark mode', gmail: false, sheets: false, docs: true, suite: true },
  { name: 'Drive dark mode', gmail: false, sheets: false, docs: false, suite: true },
  { name: 'OS theme sync', gmail: true, sheets: true, docs: true, suite: true },
  { name: 'Time-based scheduling', gmail: true, sheets: true, docs: true, suite: true },
  { name: 'Sunrise/sunset scheduling', gmail: true, sheets: true, docs: true, suite: true },
  { name: 'Syncs across computers', gmail: true, sheets: true, docs: true, suite: true },
  { name: 'Preserve Grid Colors', gmail: false, sheets: true, docs: false, suite: true },
  { name: 'Preserve Page Colors', gmail: false, sheets: false, docs: true, suite: true },
  { name: 'In-app settings panel', gmail: true, sheets: true, docs: true, suite: true },
  { name: 'Free & open source (GPL-3.0)', gmail: true, sheets: true, docs: true, suite: true },
]

export const DEFAULT_FEATURES = [
  'Dark mode for Gmail, Sheets, Docs, and Drive',
  'OS dark mode detection',
  'Instant manual toggle & keyboard shortcuts',
  'Time-based scheduling',
  'Sunrise/sunset scheduling',
  'Preserve Grid Colors (Sheets) & Preserve Page Colors (Docs)',
  'Syncs preferences across Chrome browsers',
  '100% free & open source (GPL-3.0) — zero tracking',
]

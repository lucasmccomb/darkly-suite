import { REPO_URL } from '@darkly/landing-shared'

export const STORE_URL = 'https://chromewebstore.google.com/detail/browse-darkly/PLACEHOLDER_BROWSE_ID'

export const SITE_NAME = 'Browse Darkly'

export const NAV_LINKS = [
  { to: '/#features', label: 'Features' },
  { to: '/#support', label: 'Donate' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/support', label: 'Support' },
  { to: REPO_URL, label: 'GitHub', external: true },
]

export const NAV_CTA = { to: '/#support', label: 'Get Free' }

export const FOOTER_LINKS = [
  { to: REPO_URL, label: 'GitHub', external: true },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: 'mailto:admin@darklysuite.com', label: 'Contact', external: true },
]

export const BROWSE_FEATURES = [
  'Dark mode for every website',
  'Beautiful curated presets (Nord, Solarized, Monokai, and more)',
  'Per-site theme memory',
  'Smart dark mode detection — skips already-dark sites',
  'OS dark mode sync',
  'Time-based & sunrise/sunset scheduling',
  'Chrome Side Panel settings',
  '100% free & open source (GPL-3.0) — zero telemetry',
]

export const BROWSE_FAQ = [
  {
    question: 'Is Browse Darkly free and open source?',
    answer: 'Yes! Browse Darkly is 100% free and open source under the GNU GPL v3.0 license on GitHub.',
  },
  {
    question: 'What data does Browse Darkly collect?',
    answer: "None. Browse Darkly stores all settings locally using Chrome's storage API. We have no analytics, no tracking, and no user accounts.",
  },
  {
    question: 'Does it work on every website?',
    answer: 'Browse Darkly works on the vast majority of websites. It intelligently detects sites that already have dark mode and skips them to avoid double-darkening.',
  },
  {
    question: 'Can I customize the colors?',
    answer: 'Yes! Browse Darkly ships with curated presets like Nord, Solarized, Monokai, Catppuccin, and Rose Pine.',
  },
]

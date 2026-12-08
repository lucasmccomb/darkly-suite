import { REPO_URL } from '@darkly/landing-shared'

export const STORE_URL = 'https://chromewebstore.google.com/detail/darkly-for-docs/PLACEHOLDER_DOCS_ID'

export const SITE_NAME = 'Darkly for Docs'

export const NAV_LINKS = [
  { to: '/#features', label: 'Features' },
  { to: '/#support', label: 'Donate' },
  { to: '/#faq', label: 'FAQ' },
  { to: '/privacy', label: 'Privacy' },
  { to: REPO_URL, label: 'GitHub', external: true },
]

export const NAV_CTA = { to: '/#support', label: 'Get Free' }

export const FOOTER_LINKS = [
  { to: REPO_URL, label: 'GitHub', external: true },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: 'mailto:admin@darklysuite.com', label: 'Contact', external: true },
]

export const DOCS_FEATURES = [
  'Dark mode for Google Docs',
  'Preserve Page Colors toggle',
  'Kix canvas & pageless mode support',
  'Collaboration cursor & comment preservation',
  'OS dark mode detection',
  'Time-based & sunrise/sunset scheduling',
  'In-Docs settings modal & mini panel',
  '100% free & open source (GPL-3.0)',
]

export const DOCS_FAQ = [
  {
    question: 'Is Darkly for Docs free and open source?',
    answer: 'Yes! Darkly for Docs is 100% free and open source under the GNU GPL v3.0 license on GitHub.',
  },
  {
    question: 'What data does Darkly collect?',
    answer: "None. Darkly stores all settings locally using Chrome's storage API. We have no analytics, no tracking, and no user accounts.",
  },
  {
    question: 'What does Preserve Page Colors do?',
    answer: 'Preserve Page Colors keeps document pages in their original light appearance while darkening the toolbar, ruler, outline sidebar, and surrounding UI.',
  },
  {
    question: 'How does sunrise/sunset scheduling work?',
    answer: 'When you opt into sunset scheduling, Darkly requests your approximate location (rounded to ~11 km) to fetch daylight times from the public sunrise-sunset.org API.',
  },
]

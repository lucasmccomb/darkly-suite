import { REPO_URL } from '@darkly/landing-shared'

export const STORE_URL = 'https://chromewebstore.google.com/detail/darkly-for-gmail/kfgkinaheobhehhcaobkehpgghipeife'

export const SITE_NAME = 'Darkly for Gmail'

export const NAV_LINKS = [
  { to: '/#features', label: 'Features' },
  { to: '/#support', label: 'Donate' },
  { to: '/#faq', label: 'FAQ' },
  { to: '/privacy', label: 'Privacy' },
  { to: REPO_URL, label: 'GitHub', external: true },
]

export const NAV_CTA = { to: STORE_URL, label: 'Add to Chrome — Free', external: true }

export const FOOTER_LINKS = [
  { to: STORE_URL, label: 'Chrome Web Store', external: true },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: REPO_URL, label: 'GitHub', external: true },
  { to: 'mailto:admin@darklysuite.com', label: 'Contact', external: true },
]

export const CWS_BADGE = {
  url: STORE_URL,
  label: 'Available in the Chrome Web Store',
}

export const GMAIL_FEATURES = [
  'Dark mode for Gmail',
  'OS dark mode detection',
  'Instant manual toggle & g Shift+T shortcut',
  'Time-based scheduling',
  'Sunrise/sunset scheduling',
  'Syncs across Chrome browsers',
  'Settings panel inside Gmail',
  '100% free & open source (GPL-3.0)',
]

export const GMAIL_FAQ = [
  {
    question: 'Is Darkly for Gmail really free and open source?',
    answer: 'Yes! Darkly for Gmail is 100% free with every feature unlocked — licensed under GNU GPL v3.0 on GitHub.',
  },
  {
    question: 'What data does Darkly collect?',
    answer: "None. Darkly stores all settings locally using Chrome's storage API (chrome.storage.sync). Your preferences sync across your Chrome browsers, never through our servers. We have no analytics, no tracking, and no user accounts.",
  },
  {
    question: 'Does it work with Google Workspace?',
    answer: 'Yes. Darkly works with personal Gmail accounts, Google Workspace, and Google Workspace for Education.',
  },
  {
    question: 'How does sunrise/sunset scheduling work?',
    answer: 'When you opt into sunset scheduling, Darkly requests your approximate location (with your permission), rounds coordinates to ~11 km, and fetches daylight times from the public sunrise-sunset.org API.',
  },
  {
    question: 'Does it work on multiple computers?',
    answer: "Yes. Darkly works anywhere Chrome Desktop is installed and syncs settings automatically via Chrome's built-in sync.",
  },
]

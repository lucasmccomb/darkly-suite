import { Nav, Hero, Features, OpenSourceSupport, FAQ, Footer } from '@darkly/landing-shared'
import type { ScreenshotImage } from '@darkly/landing-shared'
import { NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME, STORE_URLS } from '../config.ts'

const gmailFeatures = [
  'Dark mode for Gmail',
  'OS dark mode detection',
  'Instant manual toggle & g Shift+T shortcut',
  'Time-based scheduling',
  'Sunrise/sunset scheduling',
  'Syncs across Chrome browsers',
  'In-Gmail settings panel via InboxSDK',
  '100% free & open source (GPL-3.0)',
]

const heroScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/gmail-dark-panel.jpg', alt: 'Gmail in dark mode with Darkly settings sidebar open' },
  { src: '/images/screenshots/suite-split-hero.jpg', alt: 'Gmail light and dark split view' },
]

const featureScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/drive-and-modes.jpg', alt: 'All Darkly theme modes — Dark, System, Default, Schedule, and Sunrise/Sunset' },
]

export function GmailPage() {
  return (
    <>
      <Nav brandLabel="Suite" links={NAV_LINKS} cta={NAV_CTA} />
      <Hero
        title="Free, open-source dark mode<br />for Gmail"
        subtitle="Automatically switch Gmail to an optimized dark mode based on your OS preference, sunset/sunrise, or a custom schedule."
        ctaText="Get Darkly for Gmail — Free"
        ctaLink="#support"
        screenshots={heroScreenshots}
      />
      <Features
        sectionTitle="Built for Gmail, designed for comfort"
        sectionSubtitle="Darkly transforms every part of Gmail with carefully crafted dark styling."
        screenshots={featureScreenshots}
      />
      <OpenSourceSupport
        productName="Darkly for Gmail"
        storeUrl={STORE_URLS.gmail}
        features={gmailFeatures}
      />
      <FAQ />
      <Footer brandLabel="Suite" links={FOOTER_LINKS} copyrightName={SITE_NAME} />
    </>
  )
}

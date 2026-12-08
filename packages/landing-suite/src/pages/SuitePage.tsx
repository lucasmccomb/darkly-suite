import { Nav, Hero, Features, OpenSourceSupport, FAQ, Footer } from '@darkly/landing-shared'
import type { ScreenshotImage } from '@darkly/landing-shared'
import { NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME, STORE_URLS, DEFAULT_FEATURES } from '../config.ts'

const heroScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/suite-split-hero.jpg', alt: 'Darkly Suite split light and dark view across Google Workspace' },
  { src: '/images/screenshots/sheets-dark-panel.jpg', alt: 'Google Sheets in dark mode with Darkly settings modal open' },
]

const featureScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/drive-and-modes.jpg', alt: 'Google Drive dark mode and all five Darkly scheduling modes' },
]

export function SuitePage() {
  return (
    <>
      <Nav brandLabel="Suite" links={NAV_LINKS} cta={NAV_CTA} />
      <Hero
        title="The complete dark mode<br />suite for Google"
        subtitle="One free, open-source extension for Gmail, Sheets, Docs, and Drive with automatic scheduling, OS sync, and per-app controls."
        ctaText="Get Darkly Suite — Free"
        ctaLink="#support"
        screenshots={heroScreenshots}
      />
      <Features
        sectionTitle="Everything in one package"
        sectionSubtitle="Darkly Suite brings carefully engineered dark mode to four Google Workspace apps with zero tracking."
        screenshots={featureScreenshots}
      />
      <OpenSourceSupport
        productName="Darkly Suite"
        storeUrl={STORE_URLS.suite}
        features={DEFAULT_FEATURES}
      />
      <FAQ />
      <Footer brandLabel="Suite" links={FOOTER_LINKS} copyrightName={SITE_NAME} />
    </>
  )
}

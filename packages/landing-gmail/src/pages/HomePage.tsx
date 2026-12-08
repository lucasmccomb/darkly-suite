import { Mail } from 'lucide-react'
import { Nav, Hero, Features, OpenSourceSupport, FAQ, Footer } from '@darkly/landing-shared'
import type { ScreenshotImage } from '@darkly/landing-shared'
import {
  NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME, STORE_URL,
  GMAIL_FEATURES, GMAIL_FAQ, CWS_BADGE,
} from '../config.ts'

const heroScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/split-view.jpg', alt: 'Gmail with Darkly dark mode — split view showing light and dark halves' },
  { src: '/images/screenshots/panel-open-dark.jpg', alt: 'Gmail in dark mode with Darkly settings panel open' },
]

const featureScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/panel-views.jpg', alt: 'All Darkly theme modes — Schedule, Default, Sunrise/Sunset, and System' },
]

export function HomePage() {
  return (
    <>
      <Nav brandLabel="for Gmail" links={NAV_LINKS} cta={NAV_CTA} />
      <Hero
        title="Free, open-source dark mode<br />for Gmail"
        subtitle="Automatically switch Gmail to an optimized dark mode based on your OS, sunset/sunrise, or a custom schedule. 100% free under GPL-3.0."
        ctaText="Add to Chrome — Free"
        ctaLink={STORE_URL}
        ctaExternal
        icon={<Mail size={48} color="#ea4335" strokeWidth={1.5} />}
        screenshots={heroScreenshots}
      />
      <Features
        sectionTitle="Built for Gmail, designed for comfort"
        sectionSubtitle="Darkly transforms every part of Gmail with carefully crafted dark styling."
        screenshots={featureScreenshots}
      />
      <OpenSourceSupport
        productName="Darkly for Gmail"
        storeUrl={STORE_URL}
        features={GMAIL_FEATURES}
      />
      <FAQ items={GMAIL_FAQ} />
      <Footer
        brandLabel="for Gmail"
        links={FOOTER_LINKS}
        copyrightName={SITE_NAME}
        trademarkText="Gmail is a trademark of Google LLC. Darkly is not affiliated with or endorsed by Google."
        cwsBadge={CWS_BADGE}
      />
    </>
  )
}

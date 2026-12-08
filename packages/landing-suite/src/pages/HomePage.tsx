import { Nav, Hero, Features, OpenSourceSupport, ProductCard, FAQ, Footer, SuiteIcon } from '@darkly/landing-shared'
import type { ScreenshotImage } from '@darkly/landing-shared'
import { Mail, Table2, FileText } from 'lucide-react'
import { NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME, STORE_URLS, COMPARISON_FEATURES, DEFAULT_FEATURES } from '../config.ts'

const heroScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/suite-split-hero.jpg', alt: 'Darkly Suite — split light and dark mode across Gmail, Sheets, Docs, and Drive' },
  { src: '/images/screenshots/gmail-dark-panel.jpg', alt: 'Gmail in dark mode with Darkly settings sidebar open' },
]

const featureScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/sheets-dark-panel.jpg', alt: 'Google Sheets in dark mode with Preserve Grid Colors settings modal' },
  { src: '/images/screenshots/docs-dark-panel.jpg', alt: 'Google Docs in dark mode with Preserve Page Colors settings modal' },
  { src: '/images/screenshots/drive-and-modes.jpg', alt: 'Google Drive in dark mode and all five Darkly scheduling modes' },
]

export function HomePage() {
  return (
    <>
      <Nav brandLabel="Suite" links={NAV_LINKS} cta={NAV_CTA} />
      <Hero
        title="Free, open-source dark mode<br />for Google Workspace"
        subtitle="Automatic dark mode scheduling, OS theme sync, and intelligent styling for Gmail, Sheets, Docs, and Drive. 100% free under GNU GPL v3.0."
        ctaText="Get Darkly Suite — Free"
        ctaLink="#support"
        screenshots={heroScreenshots}
      />
      <section className="products section">
        <div className="container">
          <div className="products-header">
            <span className="section-label">Products</span>
            <h2 className="section-title">One extension, four apps</h2>
            <p className="section-subtitle">
              Install Darkly Suite for all four Google Workspace apps, or pick an individual extension — all 100% free and open source.
            </p>
          </div>
          <div className="products-grid">
            <ProductCard
              name="Darkly for Gmail"
              description="Dark mode for Gmail with intelligent scheduling, InboxSDK sidebar, and OS theme sync."
              icon={<Mail size={28} color="#ea4335" strokeWidth={1.8} />}
              link="/gmail"
              badge="Free & Open Source"
            />
            <ProductCard
              name="Darkly for Sheets"
              description="Dark mode for Google Sheets with Preserve Grid Colors, chart preservation, and formula bar styling."
              icon={<Table2 size={28} color="#81c995" strokeWidth={1.8} />}
              link="/sheets"
              badge="Free & Open Source"
            />
            <ProductCard
              name="Darkly for Docs"
              description="Dark mode for Google Docs with Preserve Page Colors, Kix canvas handling, and cursor preservation."
              icon={<FileText size={28} color="#4285f4" strokeWidth={1.8} />}
              link="/docs"
              badge="Free & Open Source"
            />
            <ProductCard
              name="Darkly Suite"
              description="Gmail, Sheets, Docs, and Drive in one extension with per-app settings and zero tracking."
              icon={<SuiteIcon size={28} />}
              link="/suite"
              badge="All 4 Apps · Free"
            />
          </div>
        </div>
      </section>
      <Features screenshots={featureScreenshots} />
      <OpenSourceSupport
        productName="Darkly Suite"
        storeUrl={STORE_URLS.suite}
        features={DEFAULT_FEATURES}
        comparisonFeatures={COMPARISON_FEATURES}
      />
      <FAQ />
      <Footer brandLabel="Suite" links={FOOTER_LINKS} copyrightName={SITE_NAME} />
    </>
  )
}

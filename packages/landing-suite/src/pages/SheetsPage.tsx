import { Nav, Hero, Features, OpenSourceSupport, FAQ, Footer } from '@darkly/landing-shared'
import type { ScreenshotImage } from '@darkly/landing-shared'
import { Table2, Sunset, Clock, Settings } from 'lucide-react'
import { NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME, STORE_URLS } from '../config.ts'

const sheetsFeatureItems = [
  {
    icon: <Table2 size={28} color="#81c995" strokeWidth={1.8} />,
    iconClass: 'feature-icon--settings',
    title: 'Preserve Grid Colors',
    description: 'Keep spreadsheet cell colors, conditional formatting, and charts accurate while surrounding chrome goes dark.',
  },
  {
    icon: <Sunset size={28} color="#f28b82" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sunset',
    title: 'Sunset Scheduling',
    description: 'Dark mode activates at sunset, light mode returns at sunrise using your approximate local daylight hours.',
  },
  {
    icon: <Clock size={28} color="#6c5ce7" strokeWidth={1.8} />,
    iconClass: 'feature-icon--schedule',
    title: 'Schedule Mode',
    description: 'Set a daily dark mode schedule with automatic midnight wrapping.',
  },
  {
    icon: <Settings size={28} color="#8ab4f8" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sync',
    title: 'In-Sheets Settings',
    description: 'Configure everything without leaving Google Sheets right from the toolbar or companion sidebar.',
  },
]

const sheetsFeatures = [
  'Dark mode for Google Sheets',
  'Preserve Grid Colors toggle',
  'Color picker swatch & chart preservation',
  'OS dark mode detection',
  'Time-based & sunrise/sunset scheduling',
  'In-Sheets settings modal & mini panel',
  '100% free & open source (GPL-3.0)',
]

const heroScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/sheets-dark-panel.jpg', alt: 'Google Sheets in dark mode with Darkly Settings modal open' },
]

export function SheetsPage() {
  return (
    <>
      <Nav brandLabel="Suite" links={NAV_LINKS} cta={NAV_CTA} />
      <Hero
        title="Comfortable dark mode<br />for Google Sheets"
        subtitle="Grid-aware dark mode that styles cells, headers, and the formula bar — with Preserve Grid Colors for true-color spreadsheets."
        ctaText="Get Darkly Suite — Free"
        ctaLink="#support"
        screenshots={heroScreenshots}
      />
      <Features
        items={sheetsFeatureItems}
        sectionTitle="Designed for spreadsheets"
        sectionSubtitle="Darkly understands the Sheets layout and keeps charts, color swatches, and cells crystal clear."
      />
      <OpenSourceSupport
        productName="Darkly Suite"
        storeUrl={STORE_URLS.suite}
        features={sheetsFeatures}
      />
      <FAQ />
      <Footer brandLabel="Suite" links={FOOTER_LINKS} copyrightName={SITE_NAME} />
    </>
  )
}

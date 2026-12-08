import { FileText, Sunset, Clock, Settings } from 'lucide-react'
import { Nav, Hero, Features, OpenSourceSupport, FAQ, Footer } from '@darkly/landing-shared'
import type { ScreenshotImage } from '@darkly/landing-shared'
import {
  NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME, STORE_URL,
  DOCS_FEATURES, DOCS_FAQ,
} from '../config.ts'

const heroScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/split-view.jpg', alt: 'Google Docs with Darkly dark mode — split view showing light and dark halves' },
  { src: '/images/screenshots/panel-open-dark.jpg', alt: 'Google Docs in dark mode with Darkly settings panel open' },
]

const featureScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/panel-views.jpg', alt: 'All Darkly theme modes — Schedule, Default, Sunrise/Sunset, and System' },
]

const docsFeatureItems = [
  {
    icon: <FileText size={28} color="#4285f4" strokeWidth={1.8} />,
    iconClass: 'feature-icon--settings',
    title: 'Preserve Page Colors',
    description: 'Dark mode for the entire Docs interface, or keep document pages in their original light appearance with one toggle.',
  },
  {
    icon: <Sunset size={28} color="#f28b82" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sunset',
    title: 'Sunset Scheduling',
    description: 'Dark mode activates at sunset and returns at sunrise using your approximate local daylight hours.',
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
    title: 'In-Docs Settings',
    description: 'Configure everything without leaving Google Docs right from the toolbar.',
  },
]

export function HomePage() {
  return (
    <>
      <Nav brandLabel="for Docs" links={NAV_LINKS} cta={NAV_CTA} />
      <Hero
        title="Free, open-source dark mode<br />for Google Docs"
        subtitle="Intelligent dark mode for the toolbar, ruler, and Kix canvas with Preserve Page Colors and collaborator cursor preservation."
        ctaText="Get Darkly for Docs — Free"
        ctaLink="#support"
        icon={<FileText size={48} color="#4285f4" strokeWidth={1.5} />}
        screenshots={heroScreenshots}
      />
      <Features
        items={docsFeatureItems}
        sectionTitle="Designed for document editing"
        sectionSubtitle="Darkly understands the Docs layout and styles every element for comfortable writing and collaboration."
        screenshots={featureScreenshots}
      />
      <OpenSourceSupport
        productName="Darkly for Docs"
        storeUrl={STORE_URL}
        features={DOCS_FEATURES}
      />
      <FAQ items={DOCS_FAQ} />
      <Footer
        brandLabel="for Docs"
        links={FOOTER_LINKS}
        copyrightName={SITE_NAME}
        trademarkText="Google Docs is a trademark of Google LLC. Darkly is not affiliated with or endorsed by Google."
      />
    </>
  )
}

import { Nav, Hero, Features, OpenSourceSupport, FAQ, Footer } from '@darkly/landing-shared'
import type { ScreenshotImage } from '@darkly/landing-shared'
import { FileText, Sunset, Clock, Settings } from 'lucide-react'
import { NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME, STORE_URLS } from '../config.ts'

const docsFeatureItems = [
  {
    icon: <FileText size={28} color="#4285f4" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sunset',
    title: 'Preserve Page Colors',
    description: 'Darken the entire Docs interface or keep document pages in their original light appearance with one toggle.',
  },
  {
    icon: <Sunset size={28} color="#8ab4f8" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sync',
    title: 'Sunset Scheduling',
    description: 'Dark mode activates at sunset and returns to light at sunrise using your approximate local daylight hours.',
  },
  {
    icon: <Clock size={28} color="#6c5ce7" strokeWidth={1.8} />,
    iconClass: 'feature-icon--schedule',
    title: 'Schedule Mode',
    description: 'Set a daily dark mode schedule with automatic midnight wrapping.',
  },
  {
    icon: <Settings size={28} color="#81c995" strokeWidth={1.8} />,
    iconClass: 'feature-icon--settings',
    title: 'In-Docs Settings',
    description: 'Configure everything without leaving Google Docs right from the toolbar or companion sidebar.',
  },
]

const docsFeatures = [
  'Dark mode for Google Docs',
  'Preserve Page Colors toggle',
  'Kix canvas & pageless mode support',
  'Collaboration cursor & comment preservation',
  'OS dark mode, schedule, and sunrise/sunset modes',
  '100% free & open source (GPL-3.0)',
]

const heroScreenshots: ScreenshotImage[] = [
  { src: '/images/screenshots/docs-dark-panel.jpg', alt: 'Google Docs in dark mode with Darkly Settings modal open' },
]

export function DocsPage() {
  return (
    <>
      <Nav brandLabel="Suite" links={NAV_LINKS} cta={NAV_CTA} />
      <Hero
        title="Refined dark mode<br />for Google Docs"
        subtitle="Canvas-aware dark mode that styles the editor, comments, ruler, and toolbars — with Preserve Page Colors built in."
        ctaText="Get Darkly Suite — Free"
        ctaLink="#support"
        screenshots={heroScreenshots}
      />
      <Features
        items={docsFeatureItems}
        sectionTitle="Built for documents"
        sectionSubtitle="Darkly understands the Docs editor and preserves images, color pickers, and collaborator cursors."
      />
      <OpenSourceSupport
        productName="Darkly Suite"
        storeUrl={STORE_URLS.suite}
        features={docsFeatures}
      />
      <FAQ />
      <Footer brandLabel="Suite" links={FOOTER_LINKS} copyrightName={SITE_NAME} />
    </>
  )
}

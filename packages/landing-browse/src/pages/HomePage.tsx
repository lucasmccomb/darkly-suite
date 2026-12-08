import { Globe, Palette, Brain, PanelRight, Monitor, Sunset, Clock, Settings } from 'lucide-react'
import { Nav, Hero, Features, OpenSourceSupport, FAQ, Footer } from '@darkly/landing-shared'
import {
  NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME, STORE_URL,
  BROWSE_FEATURES, BROWSE_FAQ,
} from '../config.ts'

const browseFeatureItems = [
  {
    icon: <Palette size={28} color="#8ab4f8" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sync',
    title: 'Curated Presets',
    description: 'Choose from beautiful presets like Nord, Solarized, Monokai, and more. Each preset is carefully tuned for readability across every type of website.',
  },
  {
    icon: <Brain size={28} color="#f28b82" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sunset',
    title: 'Smart Detection',
    description: 'Automatically detects sites that already have dark mode and skips them. No more double-darkened pages or broken layouts.',
  },
  {
    icon: <Globe size={28} color="#6c5ce7" strokeWidth={1.8} />,
    iconClass: 'feature-icon--schedule',
    title: 'Per-Site Memory',
    description: 'Remembers your preferred theme for each website.',
  },
  {
    icon: <PanelRight size={28} color="#81c995" strokeWidth={1.8} />,
    iconClass: 'feature-icon--settings',
    title: 'Side Panel Settings',
    description: "Configure everything from Chrome's built-in Side Panel without leaving the page.",
  },
]

const schedulingFeatureItems = [
  {
    icon: <Monitor size={28} color="#8ab4f8" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sync',
    title: 'OS Theme Sync',
    description: "Automatically follows your device's dark mode setting.",
  },
  {
    icon: <Sunset size={28} color="#f28b82" strokeWidth={1.8} />,
    iconClass: 'feature-icon--sunset',
    title: 'Sunset Scheduling',
    description: 'Dark mode activates at sunset and returns to light at sunrise.',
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
    title: 'Zero Telemetry',
    description: "All settings stay on your device using Chrome's built-in storage. No analytics, no tracking, no accounts.",
  },
]

export function HomePage() {
  return (
    <>
      <Nav links={NAV_LINKS} cta={NAV_CTA} />
      <Hero
        title="Dark mode that<br />looks good"
        subtitle="Free, open-source dark mode for every website. Curated presets, per-site memory, smart detection, and automatic scheduling."
        ctaText="Get Browse Darkly — Free"
        ctaLink="#support"
        icon={<Globe size={48} color="#8ab4f8" strokeWidth={1.5} />}
      />
      <Features
        items={browseFeatureItems}
        sectionTitle="Dark mode done right"
        sectionSubtitle="Browse Darkly transforms any website with carefully crafted dark themes that preserve readability and visual hierarchy."
      />
      <Features
        items={schedulingFeatureItems}
        sectionTitle="Adapts to your rhythm"
        sectionSubtitle="Set it once and forget it. Browse Darkly follows your schedule, your OS, or the sun."
      />
      <OpenSourceSupport
        productName="Browse Darkly"
        storeUrl={STORE_URL}
        features={BROWSE_FEATURES}
      />
      <FAQ items={BROWSE_FAQ} />
      <Footer
        links={FOOTER_LINKS}
        copyrightName={SITE_NAME}
        trademarkText="Browse Darkly is not affiliated with or endorsed by Google."
      />
    </>
  )
}

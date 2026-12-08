import { Check, ExternalLink, Github, Heart, Mail, Table2, FileText } from 'lucide-react'
import { SuiteIcon } from './SuiteIcon.tsx'
import { REPO_URL, STRIPE_DONATE_URL, isLiveStoreUrl } from '../constants.ts'

export interface ComparisonFeature {
  name: string
  gmail: boolean
  sheets: boolean
  docs: boolean
  suite: boolean
}

interface OpenSourceSupportProps {
  productName: string
  storeUrl?: string
  features?: string[]
  comparisonFeatures?: ComparisonFeature[]
  donateUrl?: string
  repoUrl?: string
}

const defaultFeatures = [
  'Dark mode for Gmail, Sheets, Docs, and Drive',
  'OS dark mode sync (follows system preference)',
  'Instant manual toggle & keyboard shortcuts',
  'Time-based daily scheduling',
  'Automatic sunrise/sunset scheduling',
  'Preserve Grid Colors (Sheets) & Preserve Page Colors (Docs)',
  'Syncs preferences across Chrome browsers',
  '100% free & open source (GPL-3.0) — zero tracking',
]

export function OpenSourceSupport({
  productName,
  storeUrl,
  features = defaultFeatures,
  comparisonFeatures,
  donateUrl = STRIPE_DONATE_URL,
  repoUrl = REPO_URL,
}: OpenSourceSupportProps) {
  const hasStoreLink = isLiveStoreUrl(storeUrl)
  const hasDonateLink = !donateUrl.includes('REPLACE_WITH_')

  return (
    <section id="support" className="oss-section section">
      <div className="container">
        <div className="oss-header">
          <span className="section-label">Free &amp; Open Source</span>
          <h2 className="section-title">Free forever. Open source.</h2>
          <p className="section-subtitle">
            {productName} is 100% free with no paywalls, no accounts, and no tracking — licensed under GNU GPL v3.0.
          </p>
        </div>

        <div className="oss-grid">
          <div className="oss-card oss-card--install">
            <div className="oss-card-badge">GNU GPL v3.0</div>
            <h3 className="oss-card-title">Install {productName}</h3>
            <p className="oss-card-desc">
              Every feature is unlocked out of the box. Install from the Chrome Web Store or inspect and build the source directly on GitHub.
            </p>
            <div className="oss-card-actions">
              {hasStoreLink ? (
                <a
                  href={storeUrl}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="btn-label">Add to Chrome — Free</span>
                  <ExternalLink size={16} />
                </a>
              ) : (
                <a
                  href={repoUrl}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} />
                  <span className="btn-label">Get on GitHub (CWS Coming Soon)</span>
                </a>
              )}
              <a
                href={repoUrl}
                className="btn btn-secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} />
                <span>View Source on GitHub</span>
              </a>
            </div>
          </div>

          <div className="oss-card oss-card--donate">
            <div className="oss-card-badge oss-card-badge--gold">Optional Tip</div>
            <h3 className="oss-card-title">Support the developer</h3>
            <p className="oss-card-desc">
              Darkly Suite is built and maintained independently. If it saves your eyes every day, you can leave an optional one-time or recurring tip via Stripe.
            </p>
            <div className="oss-card-actions">
              <a
                href={hasDonateLink ? donateUrl : repoUrl}
                className="btn btn-donate"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Heart size={16} />
                <span>{hasDonateLink ? 'Donate via Stripe' : 'Support via Stripe (Link Pending)'}</span>
              </a>
            </div>
            <p className="oss-card-note">
              100% voluntary &middot; Every feature is always free for everyone.
            </p>
          </div>
        </div>

        <div className="pricing-features-section">
          <h3 className="pricing-features-title">Everything included — free</h3>
          <ul className="pricing-features-list">
            {features.map((feature) => (
              <li key={feature}>
                <Check size={18} className="check" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {comparisonFeatures && (
          <div className="pricing-comparison">
            <h3 className="pricing-comparison-title">Compare extensions</h3>
            <div className="pricing-comparison-wrap">
              <table>
                <thead>
                  <tr>
                    <th></th>
                    <th>
                      <Mail size={18} color="#ea4335" strokeWidth={1.8} />
                      <span>Darkly for Gmail</span>
                    </th>
                    <th>
                      <Table2 size={18} color="#81c995" strokeWidth={1.8} />
                      <span>Darkly for Sheets</span>
                    </th>
                    <th>
                      <FileText size={18} color="#4285f4" strokeWidth={1.8} />
                      <span>Darkly for Docs</span>
                    </th>
                    <th className="pricing-comparison-suite-col">
                      <SuiteIcon size={48} variant="fan" />
                      <span>Darkly Suite</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((f) => (
                    <tr key={f.name}>
                      <td>{f.name}</td>
                      <td>{f.gmail ? <Check size={16} className="check" /> : <span className="pricing-comparison-dash">&mdash;</span>}</td>
                      <td>{f.sheets ? <Check size={16} className="check" /> : <span className="pricing-comparison-dash">&mdash;</span>}</td>
                      <td>{f.docs ? <Check size={16} className="check" /> : <span className="pricing-comparison-dash">&mdash;</span>}</td>
                      <td className="pricing-comparison-suite-col">{f.suite ? <Check size={16} className="check" /> : <span className="pricing-comparison-dash">&mdash;</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

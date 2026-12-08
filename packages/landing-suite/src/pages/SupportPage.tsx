import { Link } from 'react-router-dom'
import { ChevronLeft, Mail, Github, Shield } from 'lucide-react'
import { Nav, Footer, REPO_URL } from '@darkly/landing-shared'
import { NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME } from '../config.ts'

export function SupportPage() {
  return (
    <>
      <Nav brandLabel="Suite" links={NAV_LINKS} cta={NAV_CTA} />
      <section className="support">
        <div className="container">
          <Link to="/" className="support-back">
            <ChevronLeft size={16} />
            Back to home
          </Link>
          <h1 className="support-title">Support</h1>
          <p className="support-subtitle">
            Darkly Suite is free and open source. Find quick answers below, open an issue on GitHub, or email directly.
          </p>

          <div className="support-cards">
            <div className="support-card">
              <Github size={24} className="support-card-icon" />
              <h3>GitHub Issues</h3>
              <p>Report a bug, request a feature, or submit a CSS fix pull request.</p>
              <a href={`${REPO_URL}/issues`} target="_blank" rel="noopener noreferrer" className="support-card-link">
                github.com/lucasmccomb/darkly-suite
              </a>
            </div>
            <div className="support-card">
              <Mail size={24} className="support-card-icon" />
              <h3>Email</h3>
              <p>Prefer email or reporting a security issue privately? Reach out anytime.</p>
              <a href="mailto:admin@darklysuite.com" className="support-card-link">
                admin@darklysuite.com
              </a>
            </div>
          </div>

          <div className="support-content">
            <h2>Frequently Asked Questions</h2>

            <h3>How do I activate dark mode after installing?</h3>
            <p>
              Open Gmail, Google Sheets, Google Docs, or Google Drive and refresh the tab. Darkly follows your OS theme
              automatically by default, and you can click the Darkly icon in the toolbar or sidebar at any time to switch
              modes. Visit the <Link to="/setup">setup guide</Link> for details.
            </p>

            <h3>Is Darkly Suite really free?</h3>
            <p>
              Yes — 100% free and open source under the GNU GPL v3.0 license. Every feature is unlocked out of the box
              with no account, paywall, or subscription required.
            </p>

            <h3>Does Darkly work with Google Workspace accounts?</h3>
            <p>
              Yes. Darkly works with personal Google accounts, Google Workspace, and Google Workspace for Education.
            </p>

            <h3>Does Darkly collect my data?</h3>
            <p>
              No. Darkly stores all settings locally using Chrome&apos;s storage API and makes zero calls to Darkly
              servers. See our <Link to="/privacy">privacy policy</Link> for full details.
            </p>

            <h3>How can I support development?</h3>
            <p>
              Starring the <a href={REPO_URL} target="_blank" rel="noopener noreferrer">GitHub repository</a>, leaving a
              Chrome Web Store review, or sending an optional tip from the <Link to="/#support">Support section</Link> all
              help keep the project going!
            </p>
          </div>

          <div className="support-footer-section">
            <Shield size={20} className="support-footer-icon" />
            <p>
              Your privacy matters. Darkly never accesses your email content, documents, spreadsheet data, or Drive files.{' '}
              <Link to="/privacy">Read our privacy policy</Link>.
            </p>
          </div>
        </div>
      </section>
      <Footer brandLabel="Suite" links={FOOTER_LINKS} copyrightName={SITE_NAME} />
    </>
  )
}

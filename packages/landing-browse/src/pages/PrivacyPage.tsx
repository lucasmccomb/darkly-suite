import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Nav, Footer, REPO_URL } from '@darkly/landing-shared'
import { NAV_LINKS, NAV_CTA, FOOTER_LINKS, SITE_NAME } from '../config.ts'

export function PrivacyPage() {
  return (
    <>
      <Nav links={NAV_LINKS} cta={NAV_CTA} />
      <section className="privacy">
        <div className="container">
          <Link to="/" className="privacy-back">
            <ChevronLeft size={16} />
            Back to home
          </Link>
          <h1 className="privacy-title">Privacy Policy</h1>
          <p className="privacy-updated">Last updated: December 8, 2026</p>

          <div className="privacy-content">
            <h2>Overview</h2>
            <p>
              Browse Darkly (&ldquo;Browse Darkly&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) is a free, open-source Chrome extension
              (licensed under GNU GPL v3.0) that applies a dark mode theme to websites. You can inspect the
              complete source code at{' '}
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer">github.com/lucasmccomb/darkly-suite</a>.
            </p>
            <p>
              <strong>The short version:</strong> Browse Darkly collects <strong>zero personal data</strong>.
              Your settings are stored locally in Chrome&apos;s built-in storage. The extension makes no
              calls to Browse Darkly servers and requires no account or sign-in.
            </p>

            <h2>Data We Collect</h2>
            <p>
              Browse Darkly does not collect personally identifiable information, analytics, tracking
              pixels, cookies, or telemetry of any kind:
            </p>
            <ul>
              <li>No page content is read, accessed, or stored</li>
              <li>No email address, name, or account identifier is collected</li>
              <li>No browsing history or usage analytics are collected</li>
              <li>No cookies are set by the extension or marketing site</li>
              <li>No data is sold or shared with third parties</li>
            </ul>

            <h2>Data Stored Locally</h2>
            <p>
              Browse Darkly stores your theme preferences using <code>chrome.storage.sync</code> and{' '}
              <code>chrome.storage.local</code>, which are Chrome&apos;s built-in storage mechanisms. This data includes:
            </p>
            <ul>
              <li>Your selected theme preset and mode (dark, light, system, schedule, or sunrise/sunset)</li>
              <li>Schedule hours</li>
              <li>Per-site theme preferences</li>
              <li>Enabled/disabled state</li>
            </ul>
            <p>
              When you are signed into Chrome, Chrome syncs these preferences across your desktop browsers
              using Google&apos;s own sync infrastructure. Browse Darkly has no servers that receive this data.
            </p>

            <h2>Geolocation (Optional)</h2>
            <p>
              If you explicitly opt in to sunrise/sunset scheduling, Browse Darkly requests your approximate
              location through the browser&apos;s geolocation API. This location is:
            </p>
            <ul>
              <li>Used solely to calculate local sunrise and sunset times via the public <code>sunrise-sunset.org</code> API</li>
              <li>Rounded to 1 decimal place (~11 km) before transmission</li>
              <li>Never sent to Browse Darkly</li>
              <li>Cached locally in Chrome&apos;s storage for up to 24 hours</li>
              <li>Requested only after your explicit consent via the browser&apos;s permission dialog</li>
            </ul>

            <h2>Chrome Extension Permissions</h2>
            <p>Browse Darkly requests the following Chrome permissions:</p>
            <ul>
              <li><strong>storage</strong> — to save your theme preferences locally</li>
              <li><strong>alarms</strong> — to schedule dark mode transitions at specific times</li>
              <li><strong>activeTab</strong> and <strong>tabs</strong> — to apply your theme to the current tab and keep the side panel in sync with it</li>
              <li><strong>sidePanel</strong> — to provide settings through Chrome&apos;s Side Panel</li>
              <li><strong>Host access (all websites)</strong> — to inject the dark mode styles into the sites you visit; page content is never read or sent anywhere</li>
            </ul>

            <h2>Third-Party Services</h2>
            <ul>
              <li>
                <strong>sunrise-sunset.org</strong> — contacted only if you opt in to sunrise/sunset scheduling.
                Receives only rounded approximate latitude/longitude coordinates and returns daylight times.
              </li>
              <li>
                <strong>Stripe (Optional Donations)</strong> — if you voluntarily click a &ldquo;Support the developer&rdquo;
                donation link, you are taken to a Stripe-hosted donation page. Browse Darkly never sees or stores
                payment details. Stripe&apos;s{' '}
                <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>{' '}
                applies to any voluntary donation you choose to make.
              </li>
            </ul>

            <h2>Children&apos;s Privacy</h2>
            <p>
              Browse Darkly does not knowingly collect any information from children under 13.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. Changes will be reflected on this
              page with an updated &ldquo;Last updated&rdquo; date.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this privacy policy? Contact{' '}
              <a href="mailto:support@browsedarkly.com">support@browsedarkly.com</a> or open an issue on{' '}
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer">GitHub</a>.
            </p>
          </div>
        </div>
      </section>
      <Footer
        links={FOOTER_LINKS}
        copyrightName={SITE_NAME}
        trademarkText="Browse Darkly is not affiliated with or endorsed by Google."
      />
    </>
  )
}

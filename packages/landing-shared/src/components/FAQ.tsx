import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

interface FAQProps {
  items?: FAQItem[]
}

const defaultFaqs: FAQItem[] = [
  {
    question: 'Is Darkly Suite really free and open source?',
    answer: 'Yes! Darkly Suite is 100% free with every feature unlocked — no paywalls, no accounts, and no subscriptions. The full source code is public on GitHub under the GNU GPL v3.0 license.',
  },
  {
    question: 'What data does Darkly collect?',
    answer: 'None. Darkly stores all settings locally using Chrome\'s built-in chrome.storage.sync API. Your preferences sync across your Chrome browsers through Google\'s own sync, never through any Darkly server. We have no analytics, no tracking, and no user accounts.',
  },
  {
    question: 'Which Google apps does Darkly Suite cover?',
    answer: 'Darkly Suite covers Gmail, Google Sheets, Google Docs, and Google Drive in a single Chrome extension, with independent per-app settings (including Preserve Grid Colors in Sheets and Preserve Page Colors in Docs).',
  },
  {
    question: 'How does sunrise/sunset scheduling work?',
    answer: 'When you opt into sunrise/sunset mode, Darkly requests your approximate location via the browser permission prompt, rounds coordinates to 1 decimal place (~11 km), and fetches daylight times from the public sunrise-sunset.org API. Your location is cached locally and never sent to Darkly.',
  },
  {
    question: 'Does it work on multiple computers?',
    answer: 'Yes. Darkly works anywhere Chrome Desktop is installed. Your preferences automatically sync across every Chrome browser signed into the same Chrome profile.',
  },
  {
    question: 'How can I support the project?',
    answer: 'You can star the repository on GitHub, leave a review on the Chrome Web Store, contribute bug fixes or CSS overrides via pull request, or leave an optional tip via our Stripe donation link.',
  },
]

export function FAQ({ items = defaultFaqs }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="faq-header">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">Common questions</h2>
          <p className="section-subtitle">
            Everything you need to know about Darkly.
          </p>
        </div>
        <div className="faq-list">
          {items.map((faq, index) => (
            <div
              key={faq.question}
              className={`faq-item ${openIndex === index ? 'faq-item--open' : ''}`}
            >
              <button className="faq-question" onClick={() => toggle(index)}>
                <span>{faq.question}</span>
                <ChevronDown size={20} className="faq-chevron" />
              </button>
              <div className="faq-answer">
                <div className="faq-answer-inner">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

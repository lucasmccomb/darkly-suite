import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ScrollToHash } from '@darkly/landing-shared'
import { HomePage } from './pages/HomePage.tsx'
import { GmailPage } from './pages/GmailPage.tsx'
import { SheetsPage } from './pages/SheetsPage.tsx'
import { DocsPage } from './pages/DocsPage.tsx'
import { SuitePage } from './pages/SuitePage.tsx'
import { PrivacyPage } from './pages/PrivacyPage.tsx'
import { SetupPage } from './pages/SetupPage.tsx'
import { SupportPage } from './pages/SupportPage.tsx'

export function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/gmail" element={<GmailPage />} />
        <Route path="/sheets" element={<SheetsPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/suite" element={<SuitePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/setup" element={<SetupPage />} />
        <Route path="/support" element={<SupportPage />} />
      </Routes>
    </BrowserRouter>
  )
}

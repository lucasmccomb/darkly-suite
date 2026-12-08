import React, { useCallback, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { DONATE_URL, REPO_URL } from '@darkly/core';
import { CollapsibleSection } from './components/CollapsibleSection';
import { GeneralSection } from './components/GeneralSection';
import { ThemesSection } from './components/ThemesSection';
import { AdvancedSection } from './components/AdvancedSection';

function domainFromUrl(url: string | undefined): string {
  if (!url) return '';
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

const styles = {
  container: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    background: '#1a1a2e',
    color: '#e0e0e0',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  header: {
    padding: '16px 16px 12px',
    borderBottom: '1px solid #44446a',
  },
  title: {
    fontSize: 18,
    fontWeight: 700 as const,
    margin: '0 0 8px',
    color: '#e0e0e0',
  },
  headerRow: {
    display: 'flex',
    alignItems: 'center' as const,
    gap: 8,
  },
  domain: {
    fontSize: 12,
    color: '#888',
    fontFamily: 'monospace',
  },
  sectionsContainer: {
    flex: 1,
    overflowY: 'auto' as const,
  },
  footer: {
    padding: '12px 16px',
    borderTop: '1px solid #44446a',
    display: 'flex',
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: 8,
    flexShrink: 0,
  },
  supportLink: {
    color: '#f5c842',
    fontSize: 12,
    textDecoration: 'none' as const,
    cursor: 'pointer',
  },
  metaLink: {
    color: '#888',
    fontSize: 12,
    textDecoration: 'none' as const,
    cursor: 'pointer',
  },
};

function SidePanel() {
  const [currentDomain, setCurrentDomain] = useState('');
  const [darkEnabled, setDarkEnabled] = useState(false);

  const queryDarkStatus = useCallback(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (!tab?.id) return;
      chrome.tabs.sendMessage(tab.id, { type: 'bd:getStatus' }, (response) => {
        if (chrome.runtime.lastError) return;
        if (response) setDarkEnabled(response.enabled);
      });
    });
  }, []);

  const updateDomain = useCallback(() => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      setCurrentDomain(domainFromUrl(tabs[0]?.url));
    });
  }, []);

  useEffect(() => {
    updateDomain();
    queryDarkStatus();

    const onActivated = () => {
      updateDomain();
      queryDarkStatus();
    };
    const onUpdated = (_tabId: number, info: chrome.tabs.TabChangeInfo) => {
      if (info.url) {
        updateDomain();
        queryDarkStatus();
      }
    };

    chrome.tabs.onActivated.addListener(onActivated);
    chrome.tabs.onUpdated.addListener(onUpdated);
    return () => {
      chrome.tabs.onActivated.removeListener(onActivated);
      chrome.tabs.onUpdated.removeListener(onUpdated);
    };
  }, [updateDomain, queryDarkStatus]);

  const openUrl = (url: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    chrome.runtime.sendMessage({ type: 'openTab', url });
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Browse Darkly</h1>
        <div style={styles.headerRow}>
          {currentDomain && <span style={styles.domain}>{currentDomain}</span>}
        </div>
      </div>

      <div style={styles.sectionsContainer}>
        <CollapsibleSection title="General" defaultOpen>
          <GeneralSection
            currentDomain={currentDomain}
            darkEnabled={darkEnabled}
            onDarkEnabledChange={setDarkEnabled}
          />
        </CollapsibleSection>

        <CollapsibleSection title="Themes">
          <ThemesSection currentDomain={currentDomain} />
        </CollapsibleSection>

        <CollapsibleSection title="Advanced">
          <AdvancedSection key={currentDomain} currentDomain={currentDomain} />
        </CollapsibleSection>
      </div>

      <div style={styles.footer}>
        <a href={DONATE_URL} style={styles.supportLink} onClick={openUrl(DONATE_URL)}>
          ♥ Support the developer
        </a>
        <a href={REPO_URL} style={styles.metaLink} onClick={openUrl(REPO_URL)}>
          Open Source
        </a>
      </div>
    </div>
  );
}

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(<SidePanel />);
}

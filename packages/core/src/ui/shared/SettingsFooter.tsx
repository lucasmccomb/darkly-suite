import React from 'react';
import { Heart } from 'lucide-react';
import { DONATE_URL, REPO_URL } from '../../config';
import { usePrefix } from '../../context';

/**
 * Shared footer for SettingsPanel and GmailSettingsPanel.
 * Displays a subtle optional "Support the developer" donation pill
 * alongside Open Source and Help links.
 */
export function SettingsFooter(): React.ReactElement {
  const p = usePrefix();

  return (
    <div className={`${p}-settings-footer`}>
      <a
        href={DONATE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${p}-support-dev-btn`}
      >
        <Heart size={12} className={`${p}-support-dev-icon`} />
        <span>Support the developer</span>
      </a>
      <span className={`${p}-settings-footer-links`}>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`${p}-settings-footer-link`}
        >
          Open Source
        </a>
        {' · '}
        <a
          href="https://darklysuite.com/support"
          target="_blank"
          rel="noopener noreferrer"
          className={`${p}-settings-footer-link`}
        >
          Help
        </a>
      </span>
    </div>
  );
}

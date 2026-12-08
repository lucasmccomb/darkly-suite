// Foundational types for the Darkly Suite monorepo.
// Every module is parameterized by ProductConfig — this is the key to code sharing.

import type React from 'react';

export type SiteId = 'gmail' | 'sheets' | 'docs' | 'drive';
export type ProductId = 'gmail' | 'sheets' | 'docs' | 'suite' | 'browse';
export type PageContext = 'editor' | 'dashboard';

/** Public open-source repository (GNU GPL v3.0). */
export const REPO_URL = 'https://github.com/lucasmccomb/darkly-suite';

/**
 * Optional "Support the Developer" donation page URL.
 * Points to darklysuite.com/#support (which hosts the Stripe Donation Payment Link)
 * so the link can be updated anytime without resubmitting extensions to CWS.
 */
export const DONATE_URL = 'https://darklysuite.com/#support';

export interface ProductConfig {
  productId: ProductId;
  productName: string;
  prefix: string;
  storageKey: string;
  siteBase: string;
  alarmName: string;
  tabUrlPattern: string;
  sites?: SiteId[];
  /** When true, force `color-scheme: light` regardless of theme.
   * Required for Docs and Drive to prevent Google's native dark mode from activating. */
  forceColorSchemeLight?: boolean;
}

export interface ToolbarButtonOpts {
  onAllSettings: () => void;
}

export interface SidebarIconOpts {
  onClick: () => void;
}

export interface KeyboardShortcutHandlers {
  toggleDarkMode: () => void;
  openSettings: () => void;
}

export interface SitePlugin {
  siteId: SiteId;
  tabUrlPattern: string;
  contentScriptMatches: string[];
  injectToolbarButton(opts: ToolbarButtonOpts): Promise<HTMLElement | null>;
  injectSidebarIcon?(opts: SidebarIconOpts): Promise<HTMLElement | null>;
  startDomObserver(onReinject: () => Promise<void>): void;
  registerKeyboardShortcuts?(handlers: KeyboardShortcutHandlers): (() => void) | void;
  renderProductSection?(
    prefs: unknown,
    update: (p: unknown) => void
  ): React.ReactNode;
  getDefaultPreferences?(): Record<string, unknown>;
  overrideStyles: string;
  init?(engine: ThemeEngine, config: ProductConfig): Promise<void>;
  getPageContext?(): PageContext;
}

// Forward reference for ThemeEngine (avoids circular import)
export type ThemeEngine = import('./theme/engine').ThemeEngine;

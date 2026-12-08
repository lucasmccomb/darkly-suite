# CLAUDE.md — Darkly Suite Monorepo

## Project Overview

Unified pnpm workspace monorepo that builds **5 Chrome extensions** (Darkly for Gmail, Darkly for Sheets, Darkly for Docs, Darkly Suite bundle, Browse Darkly) from shared code, with marketing sites led by **darklysuite.com**.

The project is **100% free and open source (GPL-3.0-or-later)**. There is no paywall, licensing, database, OAuth, or account/admin portal.

## CRITICAL: CWS Launch Status Table (Session Start)

**At the start of every session**, check the "Chrome Web Store Launch Status" table in `README.md` and update it if anything has changed. This table is consumed by lem.work to display project status on the Darkly Suite project page.

### What to check:

1. **CWS submission status** - Has an extension been submitted, approved, or published since the last update?
2. **Version numbers** - Have any manifest versions been bumped? Check `packages/{extension}/static/manifest.json`
3. **Agent logs** - Did another agent submit or publish an extension?

### How to update:

The table lives at the top of `README.md` under "Chrome Web Store Launch Status". Each extension progresses left-to-right through stages:

| Stage | Meaning |
|-------|---------|
| In Development | Code is being actively built |
| CWS In-Review | Submitted to Chrome Web Store, awaiting Google's review |
| CWS Approved | Google approved the extension but it hasn't been published yet |
| Published | Live on the Chrome Web Store |

Add `:white_check_mark:` to each completed stage. The rightmost checkmark shows current status. Update the Version column to match the manifest version.

### If status changed:

Commit the README update as part of the current branch or as a standalone commit on main. Do not leave an outdated table.

## Quick Start

```bash
pnpm install                    # Install all dependencies
pnpm -r build                   # Build everything
pnpm dev:gmail                  # Dev mode for Gmail extension
pnpm dev:sheets                 # Dev mode for Sheets extension
pnpm dev:docs                   # Dev mode for Docs extension
pnpm dev:suite                  # Dev mode for Darkly Suite bundle
pnpm dev:browse                 # Dev mode for Browse Darkly
pnpm dev:landing                # Dev mode for darklysuite.com
pnpm dev:landing-gmail          # Dev mode for gmaildarkly.com
```

## Pre-Push Verification

```bash
pnpm -r lint && pnpm -r type-check && pnpm -r test && pnpm -r build
```

All checks must pass before pushing. CI runs the same checks.

## Commands

| Command | Purpose |
|---------|---------|
| `pnpm -r lint` | Lint all packages |
| `pnpm -r type-check` | TypeScript check all packages |
| `pnpm -r test` | Run all tests |
| `pnpm -r build` | Build all packages |
| `pnpm dev:{product}` | Dev mode for specific extension |
| `pnpm clean` | Remove all dist/ directories |

## Package Structure

```
packages/
  core/                  @darkly/core — shared theme engine, storage, UI
  site-gmail/            @darkly/site-gmail — Gmail-specific (InboxSDK, overrides)
  site-sheets/           @darkly/site-sheets — Sheets-specific (Waffle grid, overrides)
  site-docs/             @darkly/site-docs — Docs-specific (Kix canvas, overrides)
  site-drive/            @darkly/site-drive — Drive-specific (overrides)
  site-generic/          @darkly/site-generic — generic any-website engine for Browse Darkly
  gmail-darkly/          Individual Gmail extension
  sheets-darkly/         Individual Sheets extension
  docs-darkly/           Individual Docs extension
  darkly-suite/          Darkly Suite bundle extension
  browse-darkly/         Browse Darkly extension (dark mode for every website)
  landing-shared/        @darkly/landing-shared — shared landing components & constants
  landing-suite/         darklysuite.com (Vite + React + Cloudflare Pages)
  landing-gmail/         gmaildarkly.com (Vite + React)
  landing-sheets/        sheetsdarkly.com (Vite + React)
  landing-docs/          docsdarkly.com (Vite + React)
  landing-browse/        browsedarkly.com (Vite + React)
  screenshot-harness/    Store screenshot generation pipeline
```

## Architecture: How Code Sharing Works

### The Prefix System

Each extension has a unique CSS prefix to prevent conflicts:

| Extension | Prefix | Example CSS class | Storage key |
|-----------|--------|-------------------|-------------|
| Darkly for Gmail | `gd` | `.gd-settings-toggle` | `gd_preferences` |
| Darkly for Sheets | `sd` | `.sd-settings-toggle` | `sd_preferences` |
| Darkly for Docs | `dd` | `.dd-settings-toggle` | `dd_preferences` |
| Darkly Suite | `ds` | `.ds-settings-toggle` | `ds_gmail_preferences` |
| Browse Darkly | `bd` | `.bd-settings-toggle` | `bd_preferences` |

### Three prefix resolution strategies:

1. **CSS files** → Build-time webpack loader transforms `darkly-*` → `{prefix}-*`
2. **React JSX** → Runtime `DarklyProvider` context + `usePrefix()` hook
3. **Non-React TS** → `ProductConfig` injection at construction

### Package dependencies:

```
gmail-darkly  ← @darkly/core + @darkly/site-gmail
sheets-darkly ← @darkly/core + @darkly/site-sheets
docs-darkly   ← @darkly/core + @darkly/site-docs
darkly-suite  ← @darkly/core + all three @darkly/site-* packages
browse-darkly ← @darkly/core + @darkly/site-generic
```

### Bundle CSS strategy:

The bundle uses **per-site prefixes for theme CSS** (so override CSS works unchanged) and `ds-` only for UI components and storage keys.

## Building Extensions for Chrome Testing

Use `pnpm dev:{product}` to test in Chrome. It runs webpack in watch mode and rebuilds on save.

```bash
pnpm dev:gmail                  # Darkly for Gmail
pnpm dev:sheets                 # Darkly for Sheets
pnpm dev:docs                   # Darkly for Docs
pnpm dev:suite                  # Darkly Suite bundle
pnpm dev:browse                 # Browse Darkly
```

`__DEV_MODE__` only enables console logging. It gates nothing, so a production build (`pnpm -r build`) is functionally the same, just quieter. Dev builds are still the right default: they rebuild on save and log.

### After building

Give the **full dist path starting from `~`**:

```
~/code/darkly-suite-repos/{clone}/packages/{extension}/dist/
```

For example: `~/code/darkly-suite-repos/darkly-suite-0/packages/gmail-darkly/dist/`

Then tell the user to load or refresh the extension in `chrome://extensions` (or Cmd+R on that page).

## Auto-Build After Code Changes

After code changes, rebuild with dev mode so the user can test in Chrome. Do not wait to be asked.

1. **Find the affected extensions** from the changed files:

| Changed package | Affected extensions | Dev command |
|-----------------|--------------------:|-------------|
| `core/` | ALL extensions | `pnpm dev:gmail` (or whichever the user is testing) |
| `site-gmail/` | `gmail-darkly`, `darkly-suite` | `pnpm dev:gmail` |
| `site-sheets/` | `sheets-darkly`, `darkly-suite` | `pnpm dev:sheets` |
| `site-docs/` | `docs-darkly`, `darkly-suite` | `pnpm dev:docs` |
| `site-drive/` | `darkly-suite` | `pnpm dev:suite` |
| `site-generic/` | `browse-darkly` | `pnpm dev:browse` |
| `gmail-darkly/` | `gmail-darkly` | `pnpm dev:gmail` |
| `sheets-darkly/` | `sheets-darkly` | `pnpm dev:sheets` |
| `docs-darkly/` | `docs-darkly` | `pnpm dev:docs` |
| `darkly-suite/` | `darkly-suite` | `pnpm dev:suite` |
| `browse-darkly/` | `browse-darkly` | `pnpm dev:browse` |
| `landing-*` | Landing pages only | `pnpm dev:landing` (or `dev:landing-gmail`, `-docs`, `-browse`) |

2. **Dev server already running**: watch mode rebuilds. Tell the user to refresh the extension.
3. **No dev server running**: start `pnpm dev:{product}`.
4. **After the build**: give the dist path and the refresh instruction above.

## CRITICAL: Do NOT Use Chrome Browser Automation for Debugging

**Never use `mcp__claude-in-chrome__*` tools to debug extension issues.** The Chrome automation extension cannot interact with or inspect other Chrome extensions. It will not work for:
- Reading console output from content scripts
- Inspecting extension DOM elements
- Checking extension state

Instead, debug extension issues by:
1. **Reading the source code** to trace the execution flow
2. **Checking the build output** (dist/ directory) for missing files
3. **Asking the user** to check the browser console and report errors
4. **Analyzing conflict detection** — if standalone + bundle extensions are both installed, `claimPage()` blocks the second one

## CRITICAL: Verify Before Committing

During active development (dev server running), use the lightweight check:
```bash
pnpm -r lint && pnpm -r type-check && pnpm -r test
```

Before committing or pushing, run the full suite:
```bash
pnpm -r lint && pnpm -r type-check && pnpm -r test && pnpm -r build
```

Fix errors immediately. Never commit code that fails a check. A production build overwrites `dist/`; restart `pnpm dev:{product}` afterward if the user is testing.

## ThemeEngine Save Rules

- `engine.apply()` — visual only, NEVER saves to preferences
- `engine.applyPreset()` — visual only, NEVER saves to preferences
- `engine.toggle()` — saves mode to preferences (explicit user action)

## Chrome Extension Context Rules

- **Content scripts**: Have `chrome.runtime.sendMessage` but NOT `chrome.tabs`, `chrome.alarms`
- **Background service worker**: Has full Chrome API access
- To open a tab from content script: send `{ type: 'openTab', url }` to background

## Key Types

```typescript
type SiteId = 'gmail' | 'sheets' | 'docs' | 'drive';
type ProductId = 'gmail' | 'sheets' | 'docs' | 'suite' | 'browse';

interface ProductConfig {
  productId: ProductId;
  productName: string;
  prefix: string;           // 'gd' | 'sd' | 'dd' | 'ds' | 'bd'
  storageKey: string;        // 'gd_preferences' | 'ds_gmail_preferences'
  siteBase: string;
  alarmName: string;
  tabUrlPattern: string;
  // ... see @darkly/core/src/config.ts for full interface
}
```

## Landing Pages

```bash
cd packages/landing-suite
pnpm dev                                    # Local development
```

The sites are static Vite + React apps on Cloudflare Pages. The only server code is the status stub below.

## Licensing & Donations

- License: **GPL-3.0-or-later** (`LICENSE` at the root; every `package.json` declares it). New dependencies must be GPL-compatible.
- Donations use a hosted Stripe Payment Link only. There is no payment backend.
- `DONATE_URL` in `packages/core/src/config.ts` points to `https://darklysuite.com/#support`. Extensions link there, so the Stripe link can change without a Chrome Web Store resubmission.
- `STRIPE_DONATE_URL` in `packages/landing-shared/src/constants.ts` is the single place for the Stripe URL. It holds the live link (Payment Link `plink_1UkVItJ1nxcsVJaFXsweAlU1`, customer chooses the amount). To change it, create a new Payment Link on the Eluketronic LLC account and replace the constant.
- `packages/landing-suite/functions/api/status/[token].ts` is a static stub that returns `paid: true`. **Keep it.** Legacy Darkly for Gmail v1.0.2 installs call it to unlock before Chrome updates them to the free release.
- Never reintroduce paywalls, license tokens, D1, OAuth, or Stripe server code.

## Conflict Detection

When both a standalone extension and the bundle are installed:
- `data-darkly-active` attribute on `<html>` prevents double-injection
- First extension to load claims the page
- Second extension logs a warning and exits

## Environment Variables

None required. `packages/landing-suite/wrangler.toml` sets only `ENVIRONMENT` and `SITE_URL`.

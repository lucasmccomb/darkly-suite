# Darkly Suite — LinkedIn Launch Kit

Visual assets live in this folder (`docs/marketing/linkedin/`):
- **Carousel PDF (Best for reach):** `darkly-suite-linkedin-carousel.pdf` (6 slides, 1080×1350 — upload directly via LinkedIn's **"Add a document"** button!)
- **Individual Carousel PNGs:** `slide-01-cover.png` through `slide-06-cta.png`
- **Single-Image Hero (Alternative):** `linkedin-hero-1200x627.png`

---

## Draft 1 — Engineering & Open-Source Pivot Story *(Recommended with the 6-slide PDF Carousel)*

I spent the past few months building a full Chrome extension monorepo that brings dark mode to Gmail, Google Sheets, Google Docs, and Google Drive.

I originally built it as a paid micro-SaaS — Stripe subscriptions, Cloudflare Pages Functions, D1 database, OAuth account portal, the whole stack.

This week, I ripped all of the paywall and billing code out and open-sourced the entire thing for free under GNU GPL v3.0.

Why? Because Darkly Suite is way more valuable in people's browsers (and as a public engineering showcase) than sitting behind a $1.99/mo paywall.

A few fun engineering problems we had to solve along the way:

→ **Breaking free from Google's obfuscated CSS:** Early versions had 1,000+ fragile overrides targeting rotating `.gb_*` classes. Switching to GPU-accelerated CSS filter inversion (`invert(1) hue-rotate(180deg)`) with surgical re-inversion for images, avatars, charts, color pickers, Drive file icons, and Docs collaborator cursors cut CSS maintenance by ~90%.

→ **Preserve Grid Colors & Preserve Page Colors:** Sometimes you want a dark UI around a spreadsheet or document without inverting your cell colors or print layout. Both Sheets (Waffle grid) and Docs (Kix canvas) have dedicated toggles to keep the content surface true-to-color while all surrounding chrome stays dark.

→ **3-Strategy Prefix Isolation in a pnpm Monorepo:** One shared `@darkly/core` compiles into both the 4-app Darkly Suite bundle and standalone single-app extensions using a custom Webpack CSS loader, runtime React context, and injected TypeScript configs — plus a DOM mutex so extensions never double-invert if installed together.

→ **Zero Telemetry & Minimum Permissions:** No accounts, no analytics, no Darkly backend servers. Preferences sync natively via Chrome's `chrome.storage.sync`.

Swipe through the deck to see all 4 apps + the in-app widgets — and drop a comment if you want to try it or poke around the repo!

Links to the Chrome Web Store, interactive demo, and GitHub repo are in the first comment 👇

#OpenSource #ChromeExtension #TypeScript #React #WebDevelopment #GoogleWorkspace #SoftwareEngineering

---

## Draft 2 — Short, Punchy Product Launch *(Great for Single-Image `linkedin-hero-1200x627.png` or Quick Follow-Up)*

Google Workspace still doesn't have a real dark mode across Gmail, Sheets, Docs, and Drive — so I built one and just open-sourced the entire suite for free (GNU GPL v3.0).

Meet **Darkly Suite**:
- 1 Chrome extension covering Gmail, Google Sheets, Google Docs & Google Drive
- OS theme sync, daily schedules, and automatic sunrise/sunset mode
- **Preserve Grid Colors** in Sheets + **Preserve Page Colors** in Docs
- True-color images, charts, Drive file icons, and collaborator cursors
- 100% free, zero accounts, zero tracking

Try the interactive demo or install it from the Chrome Web Store — links in the comments below 👇

#OpenSource #Productivity #GoogleWorkspace #ChromeExtension #BuildInPublic

---

## First Comment Template *(Post immediately after publishing so LinkedIn doesn't throttle reach)*

Here are all the links:

🌐 Chrome Web Store (Free): [INSERT LIVE CWS LINK]
🎮 Interactive Demo (try all 4 apps + split slider in browser): https://lem.work/projects/darkly-suite
💻 Open-Source Monorepo (GNU GPL v3.0): https://github.com/lucasmccomb/darkly-suite
📄 Website: https://darklysuite.com

PRs, bug reports, and GitHub stars are always welcome!

# Darkly Suite — `lem.work` Portfolio Kit

Ready-to-paste copy, technical highlights, and embed instructions for **lem.work/projects/darkly-suite**.

---

## Hero Summary (Short)

**Darkly Suite** is a free, open-source (GNU GPL v3.0) Chrome MV3 extension that brings carefully engineered dark mode to **Gmail, Google Sheets, Google Docs, and Google Drive** from a single install — with OS theme sync, custom scheduling, local sunrise/sunset automation, **Preserve Grid Colors**, and **Preserve Page Colors**.

- **Live Site:** [darklysuite.com](https://darklysuite.com)
- **Source Code:** [github.com/lucasmccomb/darkly-suite](https://github.com/lucasmccomb/darkly-suite)
- **Chrome Web Store:** *(insert live Darkly Suite CWS URL after approval)*
- **Interactive System Map:** `docs/system-map/darkly-suite-map.html`
- **Interactive Product Demo:** `docs/demo/darkly-suite-demo.html`

---

## Project Story (Portfolio Case Study)

### The Problem
Google Workspace still lacks a cohesive, native dark mode across Gmail, Sheets, Docs, and Drive. Most existing extensions cover only a single app, break whenever Google rotates obfuscated CSS class names, invert charts and spreadsheet colors into unreadable neon, or lock basic features behind subscriptions and telemetry.

### The Architecture
Darkly Suite is built as a **pnpm workspace monorepo** where a single shared core (`@darkly/core`) and four lightweight site plugins (`@darkly/site-gmail`, `@darkly/site-sheets`, `@darkly/site-docs`, `@darkly/site-drive`) compile into both the unified **Darkly Suite** bundle and standalone single-app extensions:

- **GPU-Accelerated Filter Inversion + Targeted Re-Inversion:** Early iterations fought 1,000+ brittle overrides against Google's obfuscated `.gb_*` classes. Switching to a page-level `filter: invert(1) hue-rotate(180deg)` with surgical re-inversion for images, avatars, charts, color picker swatches, Drive file icons, and collaborator cursors eliminated ~90% of CSS fragility while keeping rendering smooth even on 10,000-row spreadsheets.
- **3-Strategy Prefix Isolation System:** To prevent CSS class, variable, and storage collisions when standalone and bundle extensions coexist, canonical `darkly-*` tokens are resolved at three boundaries: build-time custom Webpack loader for CSS (`darkly-prefix-loader`), runtime React context (`DarklyProvider` / `usePrefix()`), and injected `ProductConfig` objects for service workers and content scripts.
- **App-Specific Preservations:**
  - **Gmail:** Native toolbar & sidebar panel via InboxSDK (`pageWorld.js` + `chrome.scripting`).
  - **Sheets:** Waffle grid observer + **Preserve Grid Colors** toggle so conditional formatting and cell fills stay accurate while chrome goes dark, plus true-color embedded charts.
  - **Docs:** Kix canvas observer + `forceColorSchemeLight` conflict prevention + **Preserve Page Colors** toggle + collaborator cursor & comment preservation.
  - **Drive:** Dashboard header FAB injection + file-type icon, folder, and thumbnail preservation.
- **Zero-Telemetry Privacy:** Preferences sync via Chrome's built-in `chrome.storage.sync`. Zero accounts, zero analytics, zero backend servers — the only optional outbound request is rounded (~11 km) coordinates to `api.sunrise-sunset.org` when users explicitly opt into sunrise/sunset scheduling.
- **DOM-Mutex Conflict Detection:** A `data-darkly-active` HTML attribute ensures first-wins coordination if a user has both a standalone Darkly extension and Darkly Suite installed.

### Why Open Source (GNU GPL v3.0)?
After building the entire multi-extension architecture, CI/CD pipeline, and marketing sites, I decided to strip out all paywalls and release the entire monorepo under **GNU GPL v3.0** — free forever for everyone, inspectable on GitHub, and protected against closed-source paid clones.

---

## Visual Assets Included in `docs/marketing/portfolio/`

| File | Dimensions | Best Placement on `lem.work` |
|---|---|---|
| `hero-1920x1080.png` | 1920×1080 (16:9) | Project page hero banner / card thumbnail |
| `widget-showcase.jpg` | 1600×900 (16:9) | "In-App Controls & Widgets" section |
| `before-after-gmail.jpg` | 1280×800 | Gmail light/dark split comparison |
| `before-after-sheets.jpg` | 1280×800 | Sheets light/dark split comparison |
| `before-after-docs.jpg` | 1280×800 | Docs light/dark split comparison |
| `before-after-drive.jpg` | 1280×800 | Drive light/dark split comparison |
| `../../demo/darkly-suite-demo.html` | Responsive | Live interactive embed (Gmail/Sheets/Docs/Drive + split slider + working widgets!) |
| `../../system-map/darkly-suite-map.html` | Responsive | Interactive LikeC4 architecture diagram |

---

## Embedding the Interactive Demo on `lem.work`

Copy `docs/demo/darkly-suite-demo.html` into your `lem.work` public static folder (e.g., `/demos/darkly-suite-demo.html`) — it is 100% self-contained with zero external assets — and embed it via an iframe:

```html
<iframe
  src="/demos/darkly-suite-demo.html"
  title="Darkly Suite — Interactive Demo"
  style="width: 100%; height: 760px; border: 1px solid rgba(255,255,255,0.12); border-radius: 14px; background: #080814;"
  loading="lazy"
></iframe>
```

You can also link directly to a specific starting state via query params, e.g.:
- `?app=sheets&view=dark&panel=settings&preserve=1`
- `?app=gmail&view=split`
- `?app=docs&view=dark&panel=settings`

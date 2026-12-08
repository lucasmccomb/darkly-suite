# Contributing to Darkly Suite

Darkly Suite is **100% free and open source** under the [GNU General Public License v3.0](LICENSE). Contributions, bug reports, CSS override fixes, and pull requests are warmly welcome!

For security vulnerabilities, please follow [SECURITY.md](SECURITY.md) rather than opening a public issue.

## Setup

```bash
pnpm install
pnpm -r build
```

Then load any extension's `dist/` directory in Chrome via `chrome://extensions` (Developer mode → Load unpacked).

## Development

Each extension has a watch-mode dev script that rebuilds on file save:

```bash
pnpm dev:suite    # Darkly Suite bundle (Gmail, Sheets, Docs, Drive)
pnpm dev:gmail    # Darkly for Gmail
pnpm dev:sheets   # Darkly for Sheets
pnpm dev:docs     # Darkly for Docs
pnpm dev:browse   # Browse Darkly
pnpm dev:landing  # darklysuite.com
```

## Tests

```bash
pnpm -r test
```

Tests live in `packages/core/src/**/__tests__/`.

## Pull request guidelines

- Keep PRs focused on a single concern
- Include a brief summary and test notes in the description
- Verify all checks pass before opening a PR:
  ```bash
  pnpm -r lint && pnpm -r type-check && pnpm -r test && pnpm -r build
  ```

## Code style

The repo uses ESLint and TypeScript strict mode. Lint and type-check must be clean.

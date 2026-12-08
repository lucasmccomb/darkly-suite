# Chrome Web Store Submission Process

Steps to submit a Darkly extension to the Chrome Web Store. All extensions are free and open source (GPL-3.0-or-later). There is no paywall, license check, or in-app purchase.
Derived from the Gmail Darkly submission (2026-02-19), updated for the free release.

---

## Prerequisites

- [ ] **Landing page deployed** — `https://darklysuite.com/privacy` returns the privacy page
- [ ] **Tests pass** — `pnpm -r lint && pnpm -r type-check && pnpm -r test && pnpm -r build`
- [ ] **Manual smoke test** — load `packages/{extension}/dist/` in `chrome://extensions` and follow `packages/{extension}/store-assets/e2e-test-plan.md`
- [ ] **Store assets ready** — see Step 1

---

## Step 1: Prepare Store Assets

`packages/{extension}/store-assets/` is the source of truth for every form field. Copy from these files; do not restate their contents elsewhere.

| File | Purpose |
|------|---------|
| `listing.md` | Name, short description, category |
| `description.txt` | Plain-text description to paste |
| `permission-justifications.md` | Justification per manifest permission |
| `privacy-declarations.md` | Data usage, single purpose, remote code |
| `privacy-form.txt` | Privacy tab fields to paste |
| `distribution.md` | Visibility, regions, pricing |
| `test-instructions.txt` | Reviewer instructions (max 500 characters) |
| `e2e-test-plan.md` | Manual test plan |
| `screenshots/`, `promo-tile-440x280.png`, `marquee-promo-1400x560.png` | Images (Suite) |

Write each permission justification specifically. Vague justifications get rejected. Test instructions need no account, promo code, or card: the extension is free. Describe the real UI flow, and you can edit the instructions after submission without resubmitting.

---

## Step 3: Review Unreleased Changes

Before building, check what has changed since the last CWS submission:

```bash
./scripts/release-check.sh {extension}
```

This compares HEAD against the latest `{extension}-v*` git tag and lists all commits that touch the extension's code or its shared dependencies (`core`, `site-*`). Review the list to confirm everything is ready to ship.

If the script reports "No release tag found", see [Post-Submission Tagging](#post-submission-tagging) to establish the baseline.

---

## Step 4: Bump Version

Bump the version in `manifest.json` before building. Keep `package.json` at the same version:

```bash
./scripts/release-bump.sh {extension} patch   # 1.0.1 → 1.0.2
./scripts/release-bump.sh {extension} minor   # 1.0.1 → 1.1.0
./scripts/release-bump.sh {extension} major   # 1.0.1 → 2.0.0
```

Commit the version bump before building.

---

## Step 5: Package the Zip

```bash
./scripts/package-extension.sh {extension}
```

This runs a production build, strips source maps, and writes `dist-zips/{extension}-v{version}.zip`. Production builds are safe to ship: there is no paywall.

Verify the zip contains `manifest.json`, JS bundles, CSS, and icons. Then run `pnpm dev:{product}` again if you will keep testing in Chrome, because the build overwrites `dist/`.

---

## Step 6: Upload to Chrome Web Store

1. Go to https://chrome.google.com/webstore/devconsole
2. New extension: click **New Item** and upload the zip.
3. Existing extension (for example Gmail, `kfgkinaheobhehhcaobkehpgghipeife`): open the item, go to **Package**, and upload the new zip.

---

## Step 7: Store Listing Tab

| Field | Value |
|-------|-------|
| Title | *(auto-populated from manifest)* |
| Summary | *(auto-populated from manifest)* |
| Description | Paste from `description.txt` |
| Category | **Productivity** |
| Language | **English** |
| Homepage URL | Product landing page URL |
| Support URL | Product landing page URL |
| Mature content | Off |
| Store icon | 128x128 PNG |
| Screenshots | Up to 5, 1280x800 or 640x400 |
| Small promo tile | 440x280 (optional but recommended) |

---

## Step 8: Privacy Tab

| Field | Source |
|-------|--------|
| Single purpose description | From `privacy-form.txt` |
| Permission justifications | From `privacy-form.txt` (one per permission) |
| Remote code | **No** |
| Data usage | Check only **Location** (for sunrise/sunset). Personally identifiable information is **unchecked**. All others unchecked. |
| Certifications | Check all three boxes |
| Privacy policy URL | `https://darklysuite.com/privacy` |

**Note:** Host permissions trigger an in-depth review which may delay publishing.

---

## Step 9: Distribution Tab

| Field | Value |
|-------|-------|
| Payments | **Free**. Do not check "Contains in-app purchases". |
| Visibility | **Public** |
| Regions | **All regions** |

---

## Step 10: Test Instructions

Paste content from `test-instructions.txt` into the **Test instructions** page under Access.

Test instructions can be edited after submission without resubmitting — the review continues with updated instructions.

---

## Step 11: Submit

1. Click **Save draft**
2. Click **Submit for review**
3. Leave auto-publish on, or stage it for manual publish if you want to time the release

---

## Post-Submission Tagging

After submitting, tag the commit so `release-check.sh` knows what was included:

```bash
# Read the version from the manifest
VERSION=$(grep '"version"' packages/{extension}/static/manifest.json | sed 's/.*: *"\(.*\)".*/\1/')

# Tag and push
git tag {extension}-v${VERSION}
git push origin {extension}-v${VERSION}
```

Future runs of `./scripts/release-check.sh {extension}` will compare against this tag, showing only commits that landed after the submission.

---

## Post-Approval

Google sends an email when the review is complete (approved or rejected). Status also visible in the Developer Dashboard under the Status tab.

Once approved:

1. If you staged the release, click **Publish** in the developer dashboard
2. Record the Extension ID in the Submissions Log and set the store URL in `packages/landing-suite/src/config.ts` (`STORE_URLS`)
3. Update the Chrome Web Store Launch Status table in `README.md`
4. Staged versions expire after **30 days** if not published — don't wait too long

If rejected, the email includes the reason. Fix and resubmit.

---

## Product-Specific Notes

| Product | Extension Package | Landing Site | siteBase |
|---------|------------------|--------------|----------|
| Gmail | `gmail-darkly` | gmaildarkly.com | `https://gmaildarkly.com` |
| Sheets | `sheets-darkly` | sheetsdarkly.com | `https://sheetsdarkly.com` |
| Docs | `docs-darkly` | darklysuite.com | `https://darklysuite.com` |
| Suite | `darkly-suite` | darklysuite.com | `https://darklysuite.com` |

---

## Submissions Log

| Product | Submitted | Extension ID | Status |
|---------|-----------|-------------|--------|
| Gmail | 2026-02-19 | kfgkinaheobhehhcaobkehpgghipeife | Published |
| Sheets | — | — | Not submitted |
| Docs | — | — | Not submitted |

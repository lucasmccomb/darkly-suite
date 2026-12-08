# E2E Smoke Test Plan — Darkly Suite (Free & Open Source v1.0.0)

Run this checklist on the built `packages/darkly-suite/dist/` before Chrome Web Store submission.

## 1. Fresh Install
- [ ] Load `packages/darkly-suite/dist/` via `chrome://extensions` (Developer mode → Load unpacked)
- [ ] Verify no intrusive tabs or paywalls open on install
- [ ] Verify manifest permissions are strictly `storage`, `alarms`, `offscreen`, `scripting` and host permissions contain only Gmail, Sheets, Docs, Drive, and `api.sunrise-sunset.org` (no `darklysuite.com`)

## 2. Gmail (`mail.google.com`)
- [ ] Darkly icon appears in Gmail's toolbar & right-rail sidebar via InboxSDK
- [ ] Clicking toolbar icon opens `MiniControlPanel` (On/Off, System, Dark, Sunrise/Sunset, Default, All Settings)
- [ ] Clicking "All Settings" opens the Darkly sidebar panel with all 5 modes + subtle "Support the developer" footer link
- [ ] Press `g` then `Shift+T` toggles dark mode smoothly; photos/avatars/emojis keep true colors

## 3. Google Sheets (`docs.google.com/spreadsheets`)
- [ ] Darkly icon appears in Sheets toolbar & companion sidebar (and dashboard header on `/spreadsheets/u/0/`)
- [ ] Dark mode styles toolbar, formula bar, sheet tabs, and scrollbars cleanly (no white scrollbar corner)
- [ ] Open Settings modal → toggle **Preserve Grid Colors** ON: spreadsheet cells & charts display true colors while chrome stays dark
- [ ] Embedded charts & color picker swatches preserve original colors

## 4. Google Docs (`docs.google.com/document`)
- [ ] Darkly icon appears in Docs toolbar & companion sidebar (and dashboard header on `/document/u/0/`)
- [ ] Dark mode styles toolbar, ruler, document outline, and Kix canvas; radio buttons inside dark Settings modal render in dark mode (not bright white)
- [ ] Open Settings modal → toggle **Preserve Page Colors** ON: document pages stay light while toolbar/menus/ruler stay dark
- [ ] Images, color pickers, and collaborator cursors preserve original colors

## 5. Google Drive (`drive.google.com`)
- [ ] Darkly FAB icon appears in Drive header (`#gb`)
- [ ] Clicking FAB opens Settings modal; dark mode activates immediately with zero network errors
- [ ] File type icons, folder icons, thumbnails, and profile avatars keep original colors
- [ ] `Alt+Shift+D` toggles dark mode; `Alt+Shift+S` opens settings

## 6. Per-App Persistence & Conflict Detection
- [ ] Each app saves preferences independently (`ds_gmail_preferences`, `ds_sheets_preferences`, `ds_docs_preferences`, `ds_drive_preferences`)
- [ ] With standalone `Darkly for Gmail` also installed, only one extension claims `mail.google.com` via `data-darkly-active` (no double-inversion)
- [ ] Zero console errors across all 4 apps and background service worker

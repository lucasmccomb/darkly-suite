# Permission Justifications — Darkly Suite

Copy-paste ready justifications for the Chrome Web Store Privacy Practices tab.

## Permissions

### storage

Stores user preferences (dark mode on/off, theme mode, schedule hours, Preserve Grid Colors, Preserve Page Colors) per Google app using chrome.storage.sync so settings persist across sessions and sync across the user's Chrome browsers (ds_gmail_preferences, ds_sheets_preferences, ds_docs_preferences, ds_drive_preferences, ds_site_sheets, ds_site_docs). Uses chrome.storage.local only to cache sunrise/sunset times for up to 24 hours. No personal data is stored.

### alarms

Runs periodic checks (every minute) when the user enables schedule-based or sunrise/sunset dark mode on any of the four supported Google apps, updating open tabs when dark mode should activate or deactivate.

### offscreen

Creates an offscreen document solely to access the browser's Geolocation API (which is unavailable in Manifest V3 service workers) when the user explicitly opts in to sunrise/sunset scheduling. Requests approximate location via the browser's permission prompt to calculate local daylight hours.

### scripting

Required by the bundled InboxSDK library to inject pageWorld.js and integrate the dark mode toggle button and settings sidebar directly into Gmail's toolbar interface. Used exclusively for Gmail within the suite.

## Host Permissions

### https://mail.google.com/*

Injects dark mode CSS and the in-app settings UI into Gmail pages. Does not read or transmit email content.

### https://docs.google.com/spreadsheets/*

Injects dark mode CSS and the in-app settings UI into Google Sheets pages. Narrowed strictly to /spreadsheets/* rather than all of docs.google.com. Does not read or transmit spreadsheet data.

### https://docs.google.com/document/*

Injects dark mode CSS and the in-app settings UI into Google Docs pages. Narrowed strictly to /document/* rather than all of docs.google.com. Does not read or transmit document content.

### https://drive.google.com/*

Injects dark mode CSS and the header settings button into Google Drive pages. Does not read, modify, or transmit Drive files.

### https://api.sunrise-sunset.org/*

Contacted only when the user opts into sunrise/sunset scheduling. Sends only approximate latitude/longitude coordinates rounded to 1 decimal place (~11 km) to retrieve public sunrise/sunset times. No authentication or personal identifiers are sent.

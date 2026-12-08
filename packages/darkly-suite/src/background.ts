/**
 * Darkly Suite — Unified background service worker
 *
 * Creates a site worker for each site (gmail, sheets, docs, drive) and routes all
 * Chrome events through a single set of listeners.
 *
 * Per-site storage keys:
 *   - ds_gmail_preferences
 *   - ds_sheets_preferences
 *   - ds_docs_preferences
 *   - ds_drive_preferences
 */

// InboxSDK requires its background handler for pageWorld.js injection via
// chrome.scripting.registerContentScripts. Without this import, Gmail's
// InboxSDK integration silently fails with "Couldn't inject pageWorld.js".
import '@inboxsdk/core/background.js';

import { createSiteWorker } from '@darkly/core';
import type { SiteWorkerHandlers, SiteId } from '@darkly/core';
import { config, getSiteConfig, siteConfigs } from './darkly.config';

// Initialize a site worker for each site (no Chrome listeners registered).
const sites = Object.keys(siteConfigs) as SiteId[];
const workers = new Map<SiteId, SiteWorkerHandlers>();
for (const siteId of sites) {
  workers.set(siteId, createSiteWorker(getSiteConfig(siteId)));
}

// Shared worker for geolocation (all sites share the same offscreen document).
const sharedWorker = workers.get('gmail')!;

function isSafeHttpsUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Determine which site a message came from by examining the sender's tab URL.
 * Returns null for messages without a tab (e.g., from offscreen documents).
 */
function getSiteIdFromSender(sender: chrome.runtime.MessageSender): SiteId | null {
  const url = sender.tab?.url ?? sender.url;
  if (!url) return null;
  if (url.startsWith('https://mail.google.com')) return 'gmail';
  if (url.includes('docs.google.com/spreadsheets')) return 'sheets';
  if (url.includes('docs.google.com/document')) return 'docs';
  if (url.startsWith('https://drive.google.com')) return 'drive';
  return null;
}

// --- Single unified message listener ---
chrome.runtime.onMessage.addListener(
  (
    message: { type: string; [key: string]: unknown },
    sender: chrome.runtime.MessageSender,
    sendResponse: (response?: unknown) => void,
  ) => {
    // Site-specific messages — route to the correct site worker
    if (message.type === 'getScheduleStatus') {
      const siteId = getSiteIdFromSender(sender);
      const worker = siteId ? workers.get(siteId) : null;
      if (!worker) {
        sendResponse({ shouldBeDark: false });
        return true;
      }
      worker.getScheduleStatus().then(sendResponse).catch((err) => {
        console.warn('[Darkly Suite] getScheduleStatus failed:', err);
        sendResponse({ shouldBeDark: false });
      });
      return true;
    }

    if (message.type === 'getSunTimes') {
      const { lat, lng } = message;
      if (typeof lat !== 'number' || typeof lng !== 'number' ||
          lat < -90 || lat > 90 || lng < -180 || lng > 180) {
        sendResponse(null);
        return true;
      }
      const siteId = getSiteIdFromSender(sender);
      const worker = (siteId && workers.get(siteId)) ?? sharedWorker;
      worker.getSunTimes(lat as number, lng as number).then((times) => {
        if (times) {
          sendResponse({
            sunrise: times.sunrise.toISOString(),
            sunset: times.sunset.toISOString(),
          });
        } else {
          sendResponse(null);
        }
      }).catch((err) => {
        console.warn('[Darkly Suite] getSunTimes failed:', err);
        sendResponse(null);
      });
      return true;
    }

    if (message.type === 'getLocation') {
      sharedWorker.getLocation().then(sendResponse).catch((err) => {
        console.warn('[Darkly Suite] getLocation failed:', err);
        sendResponse({ error: err instanceof Error ? err.message : 'Failed to get location' });
      });
      return true;
    }

    if (message.type === 'openTab') {
      if (isSafeHttpsUrl(message.url)) {
        chrome.tabs.create({ url: message.url });
      }
      return false;
    }

    if (message.type === 'getProductConfig') {
      sendResponse(config);
      return true;
    }

    return false;
  },
);

// --- Single alarm listener ---
chrome.alarms.onAlarm.addListener(async (alarm) => {
  for (const worker of workers.values()) {
    if (alarm.name === worker.config.alarmName) {
      await worker.handleAlarm();
      return;
    }
  }
});

// --- Single install/update handler ---
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    if (__DEV_MODE__) {
      console.log('[Darkly Suite] Extension installed');
    }
    for (const worker of workers.values()) {
      await worker.setupAlarm();
    }
  } else if (details.reason === 'update') {
    if (__DEV_MODE__) {
      console.log(
        `[Darkly Suite] Extension updated to ${chrome.runtime.getManifest().version}`,
      );
    }
  }
});

if (__DEV_MODE__) {
  console.log(`[Darkly Suite] Background service worker initialized (${sites.length} sites)`);
}

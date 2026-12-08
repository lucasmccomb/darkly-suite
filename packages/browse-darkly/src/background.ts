// Browse Darkly — Background Service Worker
// Handles extension lifecycle, side panel setup, and message routing.

import { config } from './darkly.config';

function isSafeHttpsUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

// Open side panel when toolbar icon is clicked
chrome.sidePanel?.setOptions({ enabled: true });
chrome.sidePanel?.setPanelBehavior({ openPanelOnActionClick: true });

// Handle messages from content scripts and side panel
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'bd:openSidePanel') {
    const windowId = sender.tab?.windowId;
    if (windowId) {
      chrome.sidePanel.open({ windowId });
    } else {
      chrome.windows.getLastFocused().then((win) => {
        if (win.id) chrome.sidePanel.open({ windowId: win.id });
      });
    }
    sendResponse({ ok: true });
    return true;
  }

  if (msg.type === 'bd:openTab' || msg.type === 'openTab') {
    if (isSafeHttpsUrl(msg.url)) {
      chrome.tabs.create({ url: msg.url });
    }
    return false;
  }

  return false;
});

chrome.runtime.onInstalled.addListener((details) => {
  if (__DEV_MODE__) {
    console.log(`[${config.productName}] Extension installed:`, details.reason);
  }
});

if (__DEV_MODE__) {
  console.log(`[${config.productName}] Background service worker initialized`);
}

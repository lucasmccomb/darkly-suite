import type { ProductConfig } from '@darkly/core';

export const config: ProductConfig = {
  productId: 'gmail',
  productName: 'Darkly for Gmail',
  prefix: 'gd',
  storageKey: 'gd_preferences',
  siteBase: 'https://gmaildarkly.com',
  alarmName: 'gd-schedule-check',
  tabUrlPattern: 'https://mail.google.com/*',
};

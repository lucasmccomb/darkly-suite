import type { ProductConfig } from '@darkly/core';

export const config: ProductConfig = {
  productId: 'browse',
  productName: 'Browse Darkly',
  prefix: 'bd',
  storageKey: 'bd_preferences',
  siteBase: 'https://browsedarkly.com',
  alarmName: 'bd-schedule-check',
  tabUrlPattern: 'https://*/*',
};

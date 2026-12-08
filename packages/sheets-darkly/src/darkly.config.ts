import type { ProductConfig } from '@darkly/core';

export const config: ProductConfig = {
  productId: 'sheets',
  productName: 'Darkly for Sheets',
  prefix: 'sd',
  storageKey: 'sd_preferences',
  siteBase: 'https://sheetsdarkly.com',
  alarmName: 'sd-schedule-check',
  tabUrlPattern: 'https://docs.google.com/spreadsheets/*',
};

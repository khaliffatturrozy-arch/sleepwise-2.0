/**
 * Localization Engine types for the SleepWise health intelligence platform.
 * Defines locale configuration, translation files, and localization query structures.
 */

export interface Locale {
  code: string;
  language: string;
  region: string;
  direction: 'ltr' | 'rtl';
  dateFormat: string;
  timeFormat: string;
  numberFormat: string;
}

export interface LocalizationInput {
  locale: string;
  key: string;
  variables?: Record<string, string | number>;
}

export type LocalizationOutput = string;

export interface TranslationFile {
  metadata: Record<string, unknown>;
  translations: Record<string, string>;
  locale: string;
}

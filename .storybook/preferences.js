import { DEFAULT_LOCALE, isLocale } from './locale-catalog.mjs';

export { DEFAULT_LOCALE, isLocale } from './locale-catalog.mjs';

export const THEME_KEY = 'blip-storybook-theme';
export const LOCALE_KEY = 'blip-storybook-locale';

export function readTheme() {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.warn('Unable to read the Storybook theme preference.', error);
    return 'light';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.warn('Unable to save the Storybook theme preference.', error);
  }
}

export function readLocale() {
  try {
    const locale = localStorage.getItem(LOCALE_KEY);
    if (locale === null || isLocale(locale)) return locale || DEFAULT_LOCALE;
    console.warn(`Unknown Storybook locale preference: ${locale}`);
    return DEFAULT_LOCALE;
  } catch (error) {
    console.warn('Unable to read the Storybook locale preference.', error);
    return DEFAULT_LOCALE;
  }
}

export function saveLocale(locale) {
  if (!isLocale(locale)) {
    console.warn(`Unknown Storybook locale: ${locale}`);
    return;
  }
  try {
    localStorage.setItem(LOCALE_KEY, locale);
  } catch (error) {
    console.warn('Unable to save the Storybook locale preference.', error);
  }
}

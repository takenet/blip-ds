export const DEFAULT_LOCALE = 'en';
export const LOCALES = ['en', 'pt-BR', 'es'];

export function isLocale(locale) {
  return LOCALES.includes(locale);
}

export function translate(catalog, key, locale) {
  if (!isLocale(locale)) throw new Error(`Unknown Storybook locale: ${locale}`);
  const translation = catalog[locale]?.[key];
  if (typeof translation !== 'string' || !translation.trim()) {
    throw new Error(`Missing Storybook translation: ${locale}.${key}`);
  }
  return translation;
}

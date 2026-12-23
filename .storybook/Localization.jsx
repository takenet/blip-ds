import React from 'react';
import { DEFAULT_LOCALE } from './locale-catalog.mjs';

export { translate } from './locale-catalog.mjs';

const LocaleContext = React.createContext(DEFAULT_LOCALE);

export const LocaleProvider = LocaleContext.Provider;

export function useStorybookLocale() {
  return React.useContext(LocaleContext);
}

export function Localized({ locale, children }) {
  const currentLocale = useStorybookLocale();
  return currentLocale === locale ? <div lang={locale}>{children}</div> : null;
}

import React from 'react';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { addons } from 'storybook/preview-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { darkTheme, lightTheme } from './YourTheme';
import { LocaleProvider } from './Localization';
import { isLocale, readLocale, readTheme, saveLocale } from './preferences';

let currentTheme = readTheme();
let currentLocale = readLocale();
const listeners = new Set();
const channel = addons.getChannel();

const updateGlobals = ({ globals }) => {
  if (globals?.hasTheme === 'dark' || globals?.hasTheme === 'light') {
    currentTheme = globals.hasTheme;
  }
  if (isLocale(globals?.locale)) {
    currentLocale = globals.locale;
    saveLocale(currentLocale);
  }
  document.documentElement.dataset.storybookTheme = currentTheme;
  document.documentElement.dataset.uaiTheme = currentTheme;
  document.documentElement.dataset.storybookLocale = currentLocale;
  listeners.forEach((listener) => listener());
};

document.documentElement.dataset.storybookTheme = currentTheme;
document.documentElement.dataset.uaiTheme = currentTheme;
document.documentElement.dataset.storybookLocale = currentLocale;
channel.on(SET_GLOBALS, updateGlobals);
channel.on(GLOBALS_UPDATED, updateGlobals);

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export function ThemedDocsContainer(props) {
  const theme = React.useSyncExternalStore(subscribe, () => currentTheme);
  const locale = React.useSyncExternalStore(subscribe, () => currentLocale);
  return (
    <LocaleProvider value={locale}>
      <DocsContainer {...props} theme={theme === 'dark' ? darkTheme : lightTheme} />
    </LocaleProvider>
  );
}

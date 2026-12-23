import React from 'react';
import { addons, useGlobals } from 'storybook/manager-api';
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events';
import { darkTheme, lightTheme } from './YourTheme';
import { isLocale, readLocale, readTheme, saveLocale, saveTheme } from './preferences';
import { sidebarLabel } from './sidebar-labels.mjs';

function SidebarLabel({ item }) {
  const [globals] = useGlobals();
  return sidebarLabel(item, isLocale(globals.locale) ? globals.locale : readLocale());
}

addons.setConfig({
  theme: readTheme() === 'dark' ? darkTheme : lightTheme,
  panelPosition: 'bottom',
  bottomPanelHeight: 600,
  enableShortcuts: true,
  showToolbar: true,
  selectedPanel: 'undefined',
  initialActive: 'sidebar',
  isFullscreen: false,
  showNav: true,
  showPanel: true,
  layoutCustomisations: {
    showSidebar: true, // Force sidebar to be always visible
  },
  sidebar: {
    showRoots: true,
    collapsedRoots: ['deprecated-bds-tokens', 'bds-components', 'bds-snippets', 'bds-templates'],
    renderLabel: (item) => React.createElement(SidebarLabel, { item }),
  },
  toolbar: {
    title: { hidden: false },
    zoom: { hidden: false },
    eject: { hidden: false },
    copy: { hidden: false },
    fullscreen: { hidden: false },
    'storybook/background': { hidden: false },
    'storybook/viewport': { hidden: false },
  },
});

addons.register('blip/theme', (api) => {
  const updateTheme = ({ globals }) => {
    if (isLocale(globals?.locale)) saveLocale(globals.locale);
    const theme = globals?.hasTheme;
    if (theme !== 'dark' && theme !== 'light') return;
    saveTheme(theme);
    api.setOptions({ theme: theme === 'dark' ? darkTheme : lightTheme });
  };

  api.on(SET_GLOBALS, updateTheme);
  api.on(GLOBALS_UPDATED, updateTheme);
});
import { addons } from 'storybook/manager-api';
import YourTheme from './YourTheme';

const sidebarLabels = new Map([
  ['getting-started-releases--releases', 'Visão geral'],
  ['vamos-começar-usar-temas-do-uai-design-system--visão-geral', 'Guia de uso'],
  ['uai-components-theme-provider--visão-geral', 'API do componente'],
  ['deprecated-bds-tokens', '[deprecated] BDS Tokens'],
  ['bds-components', '[deprecated] BDS Components'],
  ['bds-snippets', '[deprecated] BDS Snippets'],
  ['bds-templates', '[deprecated] BDS Templates'],
]);

addons.setConfig({
  theme: YourTheme,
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
    renderLabel: (item) => sidebarLabels.get(item.id) ?? item.name,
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
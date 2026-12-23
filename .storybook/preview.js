import React from 'react';
import { defineCustomElements } from '../loader/index.js';
import { ThemedDocsContainer } from './DocsTheme';
import { LocaleProvider } from './Localization';
import { isLocale, readLocale, readTheme } from './preferences';
// https://github.com/storybookjs/storybook-addon-console/issues/86
//import { withConsole } from '@storybook/addon-console';
import './preview.css';
import 'blip-tokens/build/css/uai.css';
import 'blip-tokens/uai-icons/css';

// Load the custom elements
defineCustomElements();

// The Stencil React wrappers use the tag name as displayName, so "Show code" would print
// <uai-input>. Print the React component name (<UaiInput>) instead; host elements stay as they are.
const isTagName = (name) => /^[a-z][a-z0-9]*(-[a-z0-9]+)+$/.test(name);
const toPascalCase = (name) => name.replace(/(^|-)([a-z0-9])/g, (_match, _dash, char) => char.toUpperCase());
const jsxDisplayName = ({ type }) => {
  if (typeof type === 'string') return type;
  if (typeof type === 'symbol') return type.description || 'Fragment';
  const name = type.displayName || type.render?.displayName || type.type?.displayName || type.name || 'Component';
  return isTagName(name) ? toPascalCase(name) : name;
};

export const initialGlobals = {
  hasTheme: readTheme(),
  locale: readLocale(),
};

export const globalTypes = {
  locale: {
    name: 'Language',
    description: 'Language used by translated Storybook content',
    toolbar: {
      icon: 'globe',
      dynamicTitle: true,
      items: [
        { value: 'en', title: 'English', right: 'EN' },
        { value: 'pt-BR', title: 'Português (BR)', right: 'PT-BR' },
        { value: 'es', title: 'Español', right: 'ES' },
      ],
    },
  },
  hasTheme: {
    name: 'Theme',
    description: 'Theme applied to Storybook and components',
    values: [
      { name: 'light', value: '#ffffff' },
      { name: 'dark', value: '#292929' },
    ],
    toolbar: {
      icon: 'paintbrush',
      items: ['light', 'dark'],
    },
  },
};
export const parameters = {
  //decorators: [(storyFn, context) => withConsole()(storyFn)(context)],
  actions: { argTypesRegex: '^on[A-Z].*' },
  jsx: { displayName: jsxDisplayName },
  docs: { container: ThemedDocsContainer },
  options: {
    storySort: {
      method: 'alphabetical',
      order: [
        'Welcome',
        'Getting Started', [
          'Instalação', 'Configuração de Estilo', 'DS no Angular', 'DS no React',
          'DS no Vue', 'Utilizando o UAI no Figma', '*',
        ],
        'Guidelines', ['Guia de autoria', 'Guia de migração BDS → UAI', 'Modelo de documentação', '*'],
        'Integrations', ['Cypress', 'Jest', 'Lokalise', 'Tags com prefixo (micro frontends)', '*'],
        'Foundations', ['Tokens', 'Colors', 'Theme Provider', 'Typography', 'Layout', 'Motion', 'Elevation', 'Icons', '*'],
        'Components', [
          'Visual Elements', ['Avatar', 'AvatarGroup', 'Chip Tag', 'Emoji', 'Icon', 'Icon Box', 'Illustration', 'Image', 'Logo', 'Typo', '*'],
          'Actions', ['ActionBar', 'Button', 'Button Group', 'Icon Button', 'Upload', '*'],
          'Controls', ['Checkbox', 'Radio', 'Slider', 'Switch', '*'],
          'Inputs', ['Input', 'Input Chips', 'Input Date', 'Input Editable', 'Input Password', 'Input Phone', 'Input Time', '*'],
          'Text Editors', ['Rich Text', 'Text Area', 'Text Chat', '*'],
          'Selection', ['Autocomplete', 'Datepicker', 'Select', 'Select Chips', '*'],
          'Navigation', ['Breadcrumb', 'Nav Bar', 'Nav Tree', 'Pagination', 'Stepper', 'Tab Group', '*'],
          'Layout', ['Accordion', 'Card', 'Divider', 'Grid', 'List', 'Page Header', 'Paper', 'Section Title', 'Table', '*'],
          'Data Visualization', ['Bar Chart', 'Line Chart', 'Sparkline', '*'],
          'Overlays', ['Dialog', 'Dropdown', 'Modal', 'Tooltip', '*'],
          'Feedback', ['Badge', 'Banner', 'Empty State', 'Progress Bar', 'Skeleton', 'Spinner', 'Toast', '*'],
          '*',
        ],
        'Patterns & Snippets', ['Borda de controle', 'Cards e Analytics', 'Filter Bar', '*'],
        'Templates',
        'Releases', ['Visão geral', 'v2.0.0-rc.63', 'v2.0.0-rc.20', '*'],
        '[deprecated] BDS Tokens',
        'BDS Components', [
          '[deprecated] Navbar', '[deprecated] Button', '[deprecated] Button Group', '[deprecated] Breadcrumb',
          '[deprecated] Icon', '[deprecated] Grid', '[deprecated] Paper', '[deprecated] Input',
          '[deprecated] Input Password', '[deprecated] Input Phone Number', '[deprecated] Input Chips',
          '[deprecated] Input Editable', '[deprecated] Upload', '[deprecated] Checkbox', '[deprecated] Radio Button',
          '[deprecated] Switch', '[deprecated] Tabs', '[deprecated] Stepper', '[deprecated] Card',
          '[deprecated] Progress Bar', '[deprecated] Loading Spinner', '[deprecated] Modal', '[deprecated] Dropdown',
          '[deprecated] RichText', '[deprecated] Toast', '[deprecated] Autocomplete', '[deprecated] Datepicker',
          '[deprecated] Nav Tree', '[deprecated] Nav Tree Group', '*',
        ],
        'BDS Snippets',
        'BDS Templates',
      ],
    }
  },
  controls: {
    expanded: false,
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  layout: 'centered',
  backgrounds: {
    disabled: true,
  },
};

export const decorators = [
  (Story, context) => {
    const { hasTheme } = context.globals;

    const themeValue = () => {
      if (hasTheme === 'light' || hasTheme === 'dark') {
        return hasTheme;
      }
      return readTheme();
    };

    // Ensure components are fully loaded before rendering
    React.useEffect(() => {
      // Give components time to register after dependency upgrades
      const timer = setTimeout(() => {
        // Force a rerender to ensure event handlers are properly bound
        window.dispatchEvent(new CustomEvent('storybook-components-ready'));
      }, 100);
      return () => clearTimeout(timer);
    }, []);

    return (
      <LocaleProvider value={isLocale(context.globals.locale) ? context.globals.locale : readLocale()}>
        <bds-grid height="100%" direction="column">
          <bds-theme-provider theme={themeValue()}>
            <bds-grid style={(themeValue() === 'dark' ? {backgroundColor: '#292929', minHeight: '100%', width:'100%'} : {backgroundColor: '#f6f6f6', minHeight: '100%', width:'100%'})} justify-content="center">
              <bds-grid xxs="12" direction="column" padding="2" data-uai-theme={themeValue()} style={{minHeight: '300px', minWidth: '300px'}}>
                <Story {...context} />
              </bds-grid>
            </bds-grid>
          </bds-theme-provider>
        </bds-grid>
      </LocaleProvider>
    );
  },
];
export const tags = ['autodocs'];

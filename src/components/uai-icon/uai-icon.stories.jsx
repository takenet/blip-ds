import React from 'react';
import { UaiIcon, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-icon.mdx';

const COPY = {
  en: {
    warning: 'Warning',
    saved: 'Saved',
    search: 'Search icons',
  },
  'pt-BR': {
    warning: 'Atenção',
    saved: 'Salvo',
    search: 'Buscar ícone',
  },
  es: {
    warning: 'Atención',
    saved: 'Guardado',
    search: 'Buscar íconos',
  },
};

export default {
  id: 'uai-components-icon',
  title: 'Components/Visual Elements/Icon',
  component: UaiIcon,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
};

const SIZES = ['x-small', 'small', 'medium'];
const COLORS = [
  'content-primary',
  'content-secondary',
  'content-disabled',
  'content-inverse',
  'content-link',
  'feedback-info',
  'feedback-success',
  'feedback-warning',
  'feedback-error',
];

// Icon names come from the UAI icon font CSS that Storybook loads (blip-tokens/uai-icons/css).
const outlineIconNames = () => {
  const names = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let rules = [];
    try {
      rules = Array.from(sheet.cssRules);
    } catch {
      continue;
    }
    for (const rule of rules) {
      const match = /\.uai-icon-outline-([a-z0-9-]+)::?before/.exec(rule.selectorText || '');
      if (match) names.push(match[1]);
    }
  }
  return names;
};

const row = { display: 'flex', alignItems: 'flex-end', gap: 'var(--uai-spacing-lg)', flexWrap: 'wrap' };
const cell = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--uai-spacing-xs)' };
const caption = { fontFamily: 'monospace', fontSize: 'var(--uai-caption-font-size)', color: 'var(--uai-content-secondary)' };

/**
 * Test all properties. The name matches the Figma icon name without the theme prefix.
 */
export const Playground = (args) => <UaiIcon {...args} />;

Playground.args = {
  name: 'info',
  theme: 'outline',
  size: 'medium',
};

Playground.argTypes = {
  name: {
    description: 'Icon name, as in Figma without the theme prefix. Examples: `info`, `arrow-right`, `add`.',
    control: 'text',
  },
  theme: {
    table: { defaultValue: { summary: 'outline' } },
    description: 'Icon style.',
    options: ['outline', 'solid'],
    control: { type: 'select' },
  },
  size: {
    table: { defaultValue: { summary: 'medium' } },
    description: 'Size: x-small `sizing/sm`, small `sizing/md`, medium `sizing/lg`.',
    options: SIZES,
    control: { type: 'select' },
  },
  color: {
    description: 'Color as a UAI token. When omitted, the icon inherits the surrounding text color.',
    options: [undefined, ...COLORS],
    control: { type: 'select' },
  },
  ariaLabel: {
    description: 'Accessible name. Use when the icon conveys meaning on its own. Without it, the icon is decorative.',
    control: 'text',
  },
  dataTest: {
    description: 'Value of data-test on the glyph.',
    control: 'text',
  },
};

/**
 * Use medium by default. Small and x-small pair with smaller text and controls such as short and compact UaiButton.
 */
export const Sizes = () => (
  <div style={row}>
    {SIZES.map((size) => (
      <div key={size} style={cell}>
        <UaiIcon name="info" size={size} />
        <span style={caption}>{size}</span>
      </div>
    ))}
  </div>
);

/**
 * Without a color, the icon follows the adjacent text color. Use content-* for UI icons and feedback-* for status. content-inverse is for dark surfaces.
 */
export const Colors = () => (
  <div style={row}>
    {COLORS.map((color) => (
      <div key={color} style={cell}>
        <span
          style={{
            display: 'inline-flex',
            padding: 'var(--uai-spacing-sm)',
            borderRadius: 'var(--uai-radius-lg)',
            background: color === 'content-inverse' ? 'var(--uai-surface-inverse)' : 'transparent',
          }}
        >
          <UaiIcon name="info" color={color} />
        </span>
        <span style={caption}>{color}</span>
      </div>
    ))}
  </div>
);

/**
 * Use outline by default. Use solid to indicate an active or selected state, such as the current item in a navigation bar.
 */
export const Themes = () => (
  <div style={row}>
    {['outline', 'solid'].map((theme) => (
      <div key={theme} style={cell}>
        <UaiIcon name="info" theme={theme} />
        <span style={caption}>{theme}</span>
      </div>
    ))}
  </div>
);

/**
 * An icon that communicates meaning on its own, such as a status without text, needs aria-label. Next to text that already conveys the same message, leave the icon decorative.
 */
export const Accessibility = () => {
  const locale = useStorybookLocale();
  return (
    <div style={row}>
      <UaiIcon name="warning" color="feedback-warning" aria-label={translate(COPY, 'warning', locale)} />
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)', color: 'var(--uai-content-primary)' }}>
        <UaiIcon name="check" size="small" color="feedback-success" />
        {translate(COPY, 'saved', locale)}
      </span>
    </div>
  );
};

/**
 * All outline icons in the UAI icon font. The same name works with theme solid.
 */
export const Catalog = () => {
  const locale = useStorybookLocale();
  const searchLabel = translate(COPY, 'search', locale);
  const [query, setQuery] = React.useState('');
  const all = React.useMemo(outlineIconNames, []);
  const names = all.filter((name) => name.includes(query.trim().toLowerCase()));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)', width: '100%' }}>
      <input
        type="search"
        placeholder={searchLabel}
        aria-label={searchLabel}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        style={{ maxWidth: 'var(--uai-width-panel)', padding: 'var(--uai-spacing-xs) var(--uai-spacing-sm)', font: 'inherit' }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-md)' }}>
        {names.map((name) => (
          <div key={name} style={{ ...cell, color: 'var(--uai-content-primary)' }}>
            <UaiIcon name={name} />
            <span style={caption}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

Catalog.parameters = { layout: 'padded' };

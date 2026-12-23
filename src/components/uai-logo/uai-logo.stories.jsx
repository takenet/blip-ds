import React from 'react';
import { UaiLogo, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import assetConfig from '../../utils/asset-config.json';
import DocumentationTemplate from './uai-logo.mdx';

const COPY = {
  en: {
    searchLogo: 'Search logo',
    placeholder: 'e.g. whatsapp',
    logos: 'logos',
  },
  'pt-BR': {
    searchLogo: 'Buscar logo',
    placeholder: 'Ex.: whatsapp',
    logos: 'logos',
  },
  es: {
    searchLogo: 'Buscar logo',
    placeholder: 'Ej.: whatsapp',
    logos: 'logos',
  },
};

export default {
  id: 'uai-components-logo',
  title: 'Components/Visual Elements/Logo',
  component: UaiLogo,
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

const LOGO_PREFIX = 'asset-logo-';
const LOCAL_LOGO_PREVIEWS = ['google-ads', 'google-rcs', 'meta'];
const logoNames = () =>
  [
    ...new Set([
      ...Object.keys(assetConfig.assets || {})
        .filter((key) => key.startsWith(LOGO_PREFIX))
        .map((key) => key.slice(LOGO_PREFIX.length)),
      ...LOCAL_LOGO_PREVIEWS,
    ]),
  ].sort();

const row = { display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-lg)', flexWrap: 'wrap' };
const cell = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--uai-spacing-xs)' };
const caption = {
  fontFamily: 'monospace',
  fontSize: 'var(--uai-caption-font-size)',
  color: 'var(--uai-content-secondary)',
};

/** Test available properties. Width is controlled by host styles rather than a `size` prop. */
export const Playground = (args) => <UaiLogo {...args} />;

Playground.args = {
  name: 'whatsapp',
};

Playground.argTypes = {
  name: {
    description: 'Logo name in the `blip-tokens` manifest, without the `asset-logo-` prefix.',
    control: 'text',
  },
  ariaLabel: {
    description: 'Accessible name for the logo. Without it, the logo is decorative and hidden from assistive technologies.',
    control: 'text',
  },
  dataTest: {
    description: '`data-test` value forwarded to the SVG.',
    control: 'text',
  },
};

/** Width applied to the host resizes the SVG without altering its viewBox aspect ratio. */
export const Dimensions = () => (
  <div style={row}>
    {[
      ['5xl', 'var(--uai-sizing-5xl)'],
      ['2 × 5xl', 'calc(var(--uai-sizing-5xl) + var(--uai-sizing-5xl))'],
    ].map(([label, width]) => (
      <div key={label} style={cell}>
        <uai-logo name="whatsapp" style={{ width }} />
        <span style={caption}>{label}</span>
      </div>
    ))}
  </div>
);

/** Use ariaLabel when the logo communicates a meaningful brand; repeated logos next to the brand name can be decorative. */
export const Accessibility = () => (
  <div style={row}>
    <UaiLogo name="whatsapp" ariaLabel="WhatsApp" />
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}>
      <UaiLogo name="whatsapp" style={{ width: 'var(--uai-sizing-lg)' }} />
      WhatsApp
    </span>
  </div>
);

/** Full catalog derived from the `asset-logo-*` keys in the installed manifest. */
export const Catalog = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [query, setQuery] = React.useState('');
  const all = React.useMemo(logoNames, []);
  const normalizedQuery = query.trim().toLowerCase();
  const names = all.filter((name) => name.includes(normalizedQuery));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)', width: '100%' }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xs)' }}>
        <span>{t('searchLogo')}</span>
        <input
          type="search"
          aria-label={t('searchLogo')}
          placeholder={t('placeholder')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          style={{
            maxWidth: 'var(--uai-width-panel)',
            padding: 'var(--uai-spacing-xs) var(--uai-spacing-sm)',
            font: 'inherit',
          }}
        />
      </label>
      <span style={caption}>{`${names.length} ${t('logos')}`}</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-md)' }}>
        {names.map((name) => (
          <div key={name} style={{ ...cell, color: 'var(--uai-content-primary)' }}>
            {LOCAL_LOGO_PREVIEWS.includes(name) ? (
              <img
                src={`assets/logos/${name}.svg`}
                alt=""
                style={{ width: 'var(--uai-sizing-5xl)', height: 'var(--uai-sizing-5xl)' }}
              />
            ) : (
              <uai-logo name={name} style={{ width: 'var(--uai-sizing-5xl)' }} />
            )}
            <span style={caption}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

Catalog.parameters = { layout: 'padded' };

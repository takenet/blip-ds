import React from 'react';
import { UaiEmoji, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import assetConfig from '../../utils/asset-config.json';
import DocumentationTemplate from './uai-emoji.mdx';

const COPY = {
  en: {
    maskLabel: 'Person wearing a mask',
    allGood: 'All good',
    searchEmoji: 'Search emoji',
    searchPlaceholder: 'e.g. smiling-face',
  },
  'pt-BR': {
    maskLabel: 'Pessoa usando máscara',
    allGood: 'Tudo certo',
    searchEmoji: 'Buscar emoji',
    searchPlaceholder: 'Ex.: smiling-face',
  },
  es: {
    maskLabel: 'Persona usando mascarilla',
    allGood: 'Todo bien',
    searchEmoji: 'Buscar emoji',
    searchPlaceholder: 'Ej.: smiling-face',
  },
};

export default {
  id: 'uai-components-emoji',
  title: 'Components/Visual Elements/Emoji',
  component: UaiEmoji,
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

const EMOJI_PREFIX = 'asset-emoji-';
const emojiNames = () =>
  Object.keys(assetConfig.assets || {})
    .filter((key) => key.startsWith(EMOJI_PREFIX))
    .map((key) => key.slice(EMOJI_PREFIX.length))
    .sort();

const row = { display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-lg)', flexWrap: 'wrap' };
const cell = { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--uai-spacing-xs)' };
const caption = {
  fontFamily: 'monospace',
  fontSize: 'var(--uai-caption-font-size)',
  color: 'var(--uai-content-secondary)',
};

/** Test available properties. Width is controlled by host styling rather than a `size` prop. */
export const Playground = (args) => <UaiEmoji {...args} />;

Playground.args = {
  name: 'smiling-face',
};

Playground.argTypes = {
  name: {
    description: 'Emoji name in the `blip-tokens` manifest, without the `asset-emoji-` prefix.',
    control: 'text',
  },
  ariaLabel: {
    description: 'Accessible label for the emoji. When omitted, the emoji is decorative and hidden from assistive technologies.',
    control: 'text',
  },
  dataTest: {
    description: 'Value of `data-test` forwarded to the SVG.',
    control: 'text',
  },
};

/** Width applied to the host scales the SVG while preserving its viewBox aspect ratio. */
export const Dimensions = () => (
  <div style={row}>
    {[
      ['5xl', 'var(--uai-sizing-5xl)'],
      ['2 × 5xl', 'calc(var(--uai-sizing-5xl) + var(--uai-sizing-5xl))'],
    ].map(([label, width]) => (
      <div key={label} style={cell}>
        <uai-emoji name="smiling-face" style={{ width }} />
        <span style={caption}>{label}</span>
      </div>
    ))}
  </div>
);

/** Use ariaLabel when the expression conveys meaning; decorative emojis can omit a label. */
export const Accessibility = () => {
  const locale = useStorybookLocale();
  return (
    <div style={row}>
      <UaiEmoji name="face-with-mask" ariaLabel={translate(COPY, 'maskLabel', locale)} />
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)' }}>
        <UaiEmoji name="smiling-face" style={{ width: 'var(--uai-sizing-lg)' }} />
        {translate(COPY, 'allGood', locale)}
      </span>
    </div>
  );
};

/** Complete catalog derived from the `asset-emoji-*` keys in the installed manifest. */
export const Catalog = () => {
  const locale = useStorybookLocale();
  const [query, setQuery] = React.useState('');
  const all = React.useMemo(emojiNames, []);
  const normalizedQuery = query.trim().toLowerCase();
  const names = all.filter((name) => name.includes(normalizedQuery));
  const searchLabel = translate(COPY, 'searchEmoji', locale);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)', width: '100%' }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xs)' }}>
        <span>{searchLabel}</span>
        <input
          type="search"
          aria-label={searchLabel}
          placeholder={translate(COPY, 'searchPlaceholder', locale)}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          style={{
            maxWidth: 'var(--uai-width-panel)',
            padding: 'var(--uai-spacing-xs) var(--uai-spacing-sm)',
            font: 'inherit',
          }}
        />
      </label>
      <span style={caption}>{names.length} emojis</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-md)' }}>
        {names.map((name) => (
          <div key={name} style={{ ...cell, color: 'var(--uai-content-primary)' }}>
            <uai-emoji name={name} style={{ width: 'var(--uai-sizing-5xl)' }} />
            <span style={caption}>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

Catalog.parameters = { layout: 'padded' };

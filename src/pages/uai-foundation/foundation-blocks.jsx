import React from 'react';
import light from 'blip-tokens/build/json/uai-light.tokens.json';
import dark from 'blip-tokens/build/json/uai-dark.tokens.json';
import shadows from 'blip-tokens/build/json/uai-shadows.json';
import textStyles from 'blip-tokens/build/json/uai-text-styles.json';
import usage from './uai-token-usage.pt-BR.json';
import colorUsage from './color-usage.locales.json';
import elevationUsage from './elevation-usage.locales.json';
import motionUsage from './motion-usage.locales.json';
import layoutUsage from './layout-usage.locales.json';
import typographyUsage from './typography-usage.locales.json';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import { UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { textStyleProps, uaiTokens } from './uai-tokens.mjs';

const TOKENS = uaiTokens(light, dark, usage.tokens);

const mono = { fontFamily: 'monospace', fontSize: '12px' };
const cell = { padding: '8px 12px', verticalAlign: 'middle', textAlign: 'left' };
const swatch = (color) => ({
  width: '40px',
  height: '40px',
  borderRadius: '8px',
  background: color,
  boxShadow: 'inset 0 0 0 1px rgba(0, 0, 0, 0.12)',
});

const Table = ({ head, children }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
    <thead>
      <tr>
        {head.map((title) => (
          <th key={title} style={cell}>
            {title}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>{children}</tbody>
  </table>
);

const tokensOf = (category, group) =>
  TOKENS.filter((token) => token.category === category && (!group || token.group === group));

export const ColorTokens = ({ group }) => {
  const locale = useStorybookLocale();
  const headings = {
    en: ['Light', 'Dark', 'Token', 'Usage'],
    'pt-BR': ['Claro', 'Escuro', 'Token', 'Uso'],
    es: ['Claro', 'Oscuro', 'Token', 'Uso'],
  };
  return (
    <Table head={headings[locale]}>
      {tokensOf('color', group).map((token) => (
        <tr key={token.name}>
          <td style={cell}>
            <div style={swatch(token.light)} />
            <code style={mono}>{token.light}</code>
          </td>
          <td style={cell}>
            <div style={swatch(token.dark)} />
            <code style={mono}>{token.dark}</code>
          </td>
          <td style={{ ...cell, whiteSpace: 'nowrap' }}>
            <code>{token.cssVar}</code>
          </td>
          <td style={cell}>{locale === 'pt-BR' ? token.description : translate(colorUsage, token.name, locale)}</td>
        </tr>
      ))}
    </Table>
  );
};

const tokenName = (token) => token.cssVar ?? token.scssVar;

const dimensionPreview = (group, value) => {
  const base = { background: 'var(--uai-action-primary-default, #242729)' };
  if (group === 'spacing') return <div style={{ ...base, width: value, height: '16px', borderRadius: '2px' }} />;
  if (group === 'sizing') return <div style={{ ...base, width: value, height: value, borderRadius: '4px' }} />;
  if (group === 'control-height') return <div style={{ ...base, width: '64px', height: value, borderRadius: '8px' }} />;
  if (group === 'width') return <div style={{ ...base, width: value, maxWidth: '100%', height: '16px', borderRadius: '2px' }} />;
  if (group === 'radius')
    return (
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: value,
          border: '2px solid var(--uai-border-default, #ccc)',
        }}
      />
    );
  if (group === 'border-width')
    return (
      <div style={{ width: '48px', height: '24px', border: `${value} solid var(--uai-content-primary, #242729)` }} />
    );
  return null;
};

/**
 * Token, value and usage for one category and group. Groups without a visual preview (opacity, layer,
 * breakpoint, duration, easing) show only the value.
 */
export const TokenTable = ({ category = 'dimension', group }) => {
  const locale = useStorybookLocale();
  const tokens = tokensOf(category, group);
  const preview = tokens.some((token) => dimensionPreview(group, token.light));
  const exampleLabel = { en: 'Example', 'pt-BR': 'Exemplo', es: 'Ejemplo' };
  const baseHeadings = {
    en: ['Token', 'Value', 'Usage'],
    'pt-BR': ['Token', 'Valor', 'Uso'],
    es: ['Token', 'Valor', 'Uso'],
  };
  const descriptions = {
    en: { ...motionUsage.en, ...layoutUsage.en },
    'pt-BR': usage.tokens,
    es: { ...motionUsage.es, ...layoutUsage.es },
  };
  return (
    <Table head={[...(preview ? [exampleLabel[locale]] : []), ...baseHeadings[locale]]}>
      {tokens.map((token) => (
        <tr key={token.name}>
          {preview && <td style={cell}>{dimensionPreview(group, token.light)}</td>}
          <td style={{ ...cell, whiteSpace: 'nowrap' }}>
            <code>{tokenName(token)}</code>
          </td>
          <td style={cell}>
            <code style={mono}>{token.light}</code>
          </td>
          <td style={cell}>{translate(descriptions, token.name, locale)}</td>
        </tr>
      ))}
    </Table>
  );
};

export const DimensionTokens = ({ group }) => <TokenTable category="dimension" group={group} />;

export const FontTokens = () => {
  const locale = useStorybookLocale();
  const headings = {
    en: ['Token', 'Value', 'Usage'],
    'pt-BR': ['Token', 'Valor', 'Uso'],
    es: ['Token', 'Valor', 'Uso'],
  };
  const descriptions = { ...typographyUsage.tokens, 'pt-BR': usage.tokens };
  return (
    <Table head={headings[locale]}>
      {TOKENS.filter((token) => ['font-family', 'font-weight', 'letter-spacing'].includes(token.group)).map((token) => (
        <tr key={token.name}>
          <td style={{ ...cell, whiteSpace: 'nowrap' }}>
            <code>{token.cssVar}</code>
          </td>
          <td style={cell}>
            <code style={mono}>{token.light}</code>
          </td>
          <td style={cell}>{translate(descriptions, token.name, locale)}</td>
        </tr>
      ))}
    </Table>
  );
};

const ORDER = ['display', 'heading-xl', 'heading-lg', 'heading-md', 'title-lg', 'title-md', 'title', 'title-sm', 'body-lg', 'body-base', 'body-sm', 'caption', 'overline'];
const WEIGHTS = ['regular', 'medium', 'semibold', 'bold'];
const rank = (props) =>
  ORDER.indexOf(props.variant) * 100 + WEIGHTS.indexOf(props.bold) * 10 + (props.letterSpacing === 'expanded' ? 1 : 0);

export const TextStyles = () => {
  const locale = useStorybookLocale();
  const headings = {
    en: ['Figma style', 'Example', 'UaiTypo', 'Usage'],
    'pt-BR': ['Estilo no Figma', 'Exemplo', 'UaiTypo', 'Uso'],
    es: ['Estilo en Figma', 'Ejemplo', 'UaiTypo', 'Uso'],
  };
  const descriptions = { ...typographyUsage.textStyles, 'pt-BR': usage.textStyles };
  const styles = Object.values(textStyles)
    .map((style) => ({ ...style, props: textStyleProps(style.name) }))
    .sort((a, b) => rank(a.props) - rank(b.props));
  return (
    <UaiThemeProvider theme="light">
      <Table head={headings[locale]}>
        {styles.map((style) => (
          <tr key={style.name}>
            <td style={cell}>
              <code>{style.name}</code>
            </td>
            <td style={cell}>
              <UaiTypo {...style.props} margin={false} noWrap>
                Aa Bb Cc
              </UaiTypo>
            </td>
            <td style={cell}>
              <code style={mono}>
                variant="{style.props.variant}" bold="{style.props.bold}"
                {style.props.letterSpacing === 'expanded' ? ' letterSpacing="expanded"' : ''}
              </code>
            </td>
            <td style={cell}>{translate(descriptions, style.name, locale)}</td>
          </tr>
        ))}
      </Table>
    </UaiThemeProvider>
  );
};

const ELEVATION_ORDER = ['1', '2', '3', 'dialog', 'floating-control', 'tab-active', 'sidebar-left', 'sidebar-right'];
const elevationRank = ([name]) => {
  const index = ELEVATION_ORDER.indexOf(name.replace('uai-elevation-', ''));
  return index === -1 ? ELEVATION_ORDER.length : index;
};

export const ElevationTokens = () => {
  const locale = useStorybookLocale();
  const descriptions = { ...elevationUsage, 'pt-BR': usage.shadows };
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', padding: '16px 0' }}>
      {Object.entries(shadows)
        .sort((a, b) => elevationRank(a) - elevationRank(b))
        .map(([name, shadow]) => (
          <div key={name} style={{ width: '220px' }}>
            <div
              style={{
                height: '96px',
                borderRadius: '16px',
                background: 'var(--uai-surface-paper)',
                boxShadow: `var(--${name}, ${shadow.value})`,
                marginBottom: '12px',
              }}
            />
            <code>--{name}</code>
            <p style={{ margin: '4px 0 0' }}>{translate(descriptions, name, locale)}</p>
          </div>
        ))}
    </div>
  );
};

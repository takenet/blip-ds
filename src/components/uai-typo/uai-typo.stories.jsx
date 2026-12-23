import React from 'react';
import { UaiTypo, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-typo.mdx';

const COPY = {
  en: {
    sectionTitle: 'Section title',
    semanticsBody: 'variant defines appearance and tag defines semantics. A visual heading should use a heading tag.',
    supportingText: 'Supporting text',
  },
  'pt-BR': {
    sectionTitle: 'Título da seção',
    semanticsBody: 'O variant define a aparência e o tag define a semântica. Um título visual deve usar uma tag de heading.',
    supportingText: 'Texto de apoio',
  },
  es: {
    sectionTitle: 'Título de la sección',
    semanticsBody: 'variant define la apariencia y tag define la semántica. Un título visual debe usar una etiqueta de encabezado.',
    supportingText: 'Texto de apoyo',
  },
};

export default {
  id: 'uai-components-typo',
  title: 'Components/Visual Elements/Typo',
  component: UaiTypo,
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

// Text styles from the UAI Core Figma file; weights follow the published styles.
const STYLES = [
  { variant: 'display', size: '40/48', weights: ['regular', 'semibold', 'bold'] },
  { variant: 'heading-xl', size: '32/40', weights: ['regular', 'semibold', 'bold'] },
  { variant: 'heading-lg', size: '24/32', weights: ['regular', 'semibold', 'bold'] },
  { variant: 'heading-md', size: '20/28', weights: ['regular', 'semibold', 'bold'] },
  { variant: 'title-lg', size: '18/24', weights: ['regular', 'medium', 'semibold', 'bold'] },
  { variant: 'title-md', size: '16/24', weights: ['regular', 'medium', 'semibold', 'bold'] },
  { variant: 'title-sm', size: '14/20', weights: ['regular', 'medium', 'semibold', 'bold'] },
  { variant: 'title', size: '16/24', weights: ['regular', 'medium', 'semibold', 'bold'] },
  { variant: 'body-lg', size: '16/24', weights: ['regular', 'medium', 'semibold', 'bold'] },
  { variant: 'body-base', size: '14/22', weights: ['regular', 'medium', 'semibold', 'bold'] },
  { variant: 'body-sm', size: '12/20', weights: ['regular', 'medium', 'semibold', 'bold'] },
  { variant: 'caption', size: '12/20', weights: ['regular', 'medium', 'semibold', 'bold'] },
  { variant: 'overline', size: '10/16', weights: ['regular', 'medium', 'semibold'] },
];

// code/* text styles (SOLFAC-123): mono font, ligatures off, sizes from caption and body-sm.
const CODE_STYLES = [
  {
    style: 'code/caption/regular',
    variant: 'code-caption',
    bold: 'regular',
    sample: '{"stepId": "consulta-cep", "status": 200}',
  },
  { style: 'code/body-sm/regular', variant: 'code-body-sm', bold: 'regular', sample: 'trace-7f3a9c21 · 0x1f' },
  { style: 'code/body-sm/semibold', variant: 'code-body-sm', bold: 'semibold', sample: 'gerar-boleto' },
];

const VARIANTS = [...STYLES.map((style) => style.variant), 'code-caption', 'code-body-sm'];
const BOLDS = ['regular', 'medium', 'semibold', 'bold'];

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' };
const caption = { fontFamily: 'monospace', fontSize: 'var(--uai-caption-font-size)', color: 'var(--uai-content-secondary)' };

/**
 * Test all properties. The text is passed as children of UaiTypo.
 */
export const Playground = (args) => <UaiTypo {...args} />;

Playground.args = {
  children: 'Typography organizes reading across the interface.',
  variant: 'body-base',
  bold: 'regular',
};

Playground.argTypes = {
  children: {
    description: 'Text content.',
    control: 'text',
  },
  variant: {
    table: { defaultValue: { summary: 'body-base' } },
    description: 'Text role in the UAI typographic scale. Defines font size and line height.',
    options: VARIANTS,
    control: { type: 'select' },
  },
  bold: {
    table: { defaultValue: { summary: 'regular' } },
    description: 'Font weight.',
    options: BOLDS,
    control: { type: 'select' },
  },
  letterSpacing: {
    table: { defaultValue: { summary: 'normal' } },
    description: 'Letter spacing. expanded corresponds to the body/base/regular-space style.',
    options: ['normal', 'expanded'],
    control: { type: 'select' },
  },
  tag: {
    table: { defaultValue: { summary: 'p' } },
    description: 'Rendered HTML element. Use it to give the text the right semantics.',
    options: ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span'],
    control: { type: 'select' },
  },
  italic: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Applies italic styling.',
    control: 'boolean',
  },
  noWrap: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Keeps text on a single line and truncates with an ellipsis.',
    control: 'boolean',
  },
  paragraph: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Adds paragraph bottom margin (`spacing/md`).',
    control: 'boolean',
  },
  margin: {
    table: { defaultValue: { summary: 'true' } },
    description: 'Adds bottom margin (`spacing/lg`) to display and headings.',
    control: 'boolean',
  },
  dataTest: {
    description: 'data-test value for the text element.',
    control: 'text',
  },
};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'max-content repeat(4, max-content)',
  alignItems: 'baseline',
  columnGap: 'var(--uai-spacing-xl)',
  rowGap: 'var(--uai-spacing-md)',
};

/**
 * Each Figma text style is variant + bold. Use the Figma combination for the text role: display and headings for titles, title for card and navigation headers, body for running text, and caption and overline for supporting text.
 */
export const TextStyles = () => (
  <div style={grid}>
    <span></span>
    {BOLDS.map((bold) => (
      <span key={bold} style={caption}>
        {bold}
      </span>
    ))}
    {STYLES.map(({ variant, size, weights }) => (
      <React.Fragment key={variant}>
        <span style={caption}>
          {variant} · {size}
        </span>
        {BOLDS.map((bold) =>
          weights.includes(bold) ? (
            <UaiTypo key={bold} variant={variant} bold={bold} margin={false}>
              Aa
            </UaiTypo>
          ) : (
            <span key={bold}></span>
          ),
        )}
      </React.Fragment>
    ))}
  </div>
);

/**
 * Figma code/* styles: monospace font (Geist Mono) without ligatures, for JSON, IDs, log lines, and code snippets. Do not use for interface copy.
 */
export const Code = () => (
  <div style={{ ...grid, gridTemplateColumns: 'max-content max-content' }}>
    {CODE_STYLES.map(({ style, variant, bold, sample }) => (
      <React.Fragment key={style}>
        <span style={caption}>
          {style} · variant="{variant}" bold="{bold}" · 12/20
        </span>
        <UaiTypo variant={variant} bold={bold} margin={false}>
          {sample}
        </UaiTypo>
      </React.Fragment>
    ))}
  </div>
);

/**
 * Use expanded only where Figma specifies the body/base/regular-space style, such as uppercase labels.
 */
export const LetterSpacing = () => (
  <div style={column}>
    <UaiTypo variant="body-base">body-base · normal</UaiTypo>
    <UaiTypo variant="body-base" letterSpacing="expanded">
      body-base · expanded
    </UaiTypo>
  </div>
);

/**
 * variant defines appearance and tag defines semantics. A visual heading needs a heading tag for screen readers and page structure.
 */
export const Semantics = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={{ maxWidth: 'var(--uai-width-dialog)' }}>
      <UaiTypo variant="heading-lg" bold="semibold" tag="h2">
        {t('sectionTitle')}
      </UaiTypo>
      <UaiTypo variant="body-base" paragraph>
        {t('semanticsBody')}
      </UaiTypo>
      <UaiTypo variant="caption" tag="span" style={{ color: 'var(--uai-content-secondary)' }}>
        {t('supportingText')}
      </UaiTypo>
    </div>
  );
};

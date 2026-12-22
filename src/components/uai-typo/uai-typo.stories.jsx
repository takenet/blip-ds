import React from 'react';
import { UaiTypo, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-typo.mdx';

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
 * Teste todas as propriedades. O texto é o children do UaiTypo.
 */
export const Playground = (args) => <UaiTypo {...args} />;

Playground.args = {
  children: 'A tipografia organiza a leitura da interface.',
  variant: 'body-base',
  bold: 'regular',
};

Playground.argTypes = {
  children: {
    description: 'Texto.',
    control: 'text',
  },
  variant: {
    table: { defaultValue: { summary: 'body-base' } },
    description: 'Papel do texto na escala tipográfica UAI. Define tamanho e altura de linha.',
    options: VARIANTS,
    control: { type: 'select' },
  },
  bold: {
    table: { defaultValue: { summary: 'regular' } },
    description: 'Peso da fonte.',
    options: BOLDS,
    control: { type: 'select' },
  },
  letterSpacing: {
    table: { defaultValue: { summary: 'normal' } },
    description: 'Espaçamento entre letras. expanded corresponde ao estilo body/base/regular-space.',
    options: ['normal', 'expanded'],
    control: { type: 'select' },
  },
  tag: {
    table: { defaultValue: { summary: 'p' } },
    description: 'Elemento HTML renderizado. Use para dar a semântica correta ao texto.',
    options: ['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span'],
    control: { type: 'select' },
  },
  italic: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Aplica itálico.',
    control: 'boolean',
  },
  noWrap: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Mantém o texto em uma linha e corta com reticências.',
    control: 'boolean',
  },
  paragraph: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Adiciona margem inferior de parágrafo (`spacing/md`).',
    control: 'boolean',
  },
  margin: {
    table: { defaultValue: { summary: 'true' } },
    description: 'Adiciona margem inferior (`spacing/lg`) em display e headings.',
    control: 'boolean',
  },
  dataTest: {
    description: 'Valor do data-test do elemento de texto.',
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
 * Cada estilo de texto do Figma é variant + bold. Use a combinação do Figma para o papel do texto: display e headings para títulos, title para títulos de card e navegação, body para texto corrido e caption e overline para apoio.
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
 * Estilos code/* do Figma: fonte mono (Geist Mono) sem ligaduras, para JSON, ids, linhas de log e trechos de código. Não use em texto de interface.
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
 * Use expanded só onde o Figma pede o estilo body/base/regular-space, como rótulos em caixa alta.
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
 * variant define a aparência e tag define a semântica. Um título visual precisa de uma tag de heading, para leitores de tela e para a estrutura da página.
 */
export const Semantics = () => (
  <div style={{ maxWidth: 'var(--uai-width-dialog)' }}>
    <UaiTypo variant="heading-lg" bold="semibold" tag="h2">
      Título da seção
    </UaiTypo>
    <UaiTypo variant="body-base" paragraph>
      O variant define a aparência e o tag define a semântica. Um título visual deve usar uma tag de heading.
    </UaiTypo>
    <UaiTypo variant="caption" tag="span" style={{ color: 'var(--uai-content-secondary)' }}>
      Texto de apoio
    </UaiTypo>
  </div>
);

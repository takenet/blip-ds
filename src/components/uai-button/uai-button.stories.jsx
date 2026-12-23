import React from 'react';
import { UaiButton, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-button.mdx';

const COPY = {
  en: {
    actionLabel: 'Verb + noun',
    textOnly: 'Text only',
    iconLeft: 'Left icon',
    iconRight: 'Right icon',
    arrow: 'Arrow',
    both: 'Both',
    add: 'Add',
    edgeContent: 'Edge-aligned content',
    clickHere: 'Click here',
    openInNewTab: 'Open in new tab',
    linkWithIcon: 'Link with icon',
    disabled: 'Disabled',
    adjustDistribution: 'Adjust distribution',
    dashboard: 'Dashboard',
  },
  'pt-BR': {
    actionLabel: 'Verbo + complemento',
    textOnly: 'Somente texto',
    iconLeft: 'Ícone à esquerda',
    iconRight: 'Ícone à direita',
    arrow: 'Seta',
    both: 'Os dois',
    add: 'Adicionar',
    edgeContent: 'Conteúdo nas pontas',
    clickHere: 'Clique aqui',
    openInNewTab: 'Abrir em outra aba',
    linkWithIcon: 'Link com ícone',
    disabled: 'Desabilitado',
    adjustDistribution: 'Ajustar distribuição',
    dashboard: 'Dashboard',
  },
  es: {
    actionLabel: 'Verbo + complemento',
    textOnly: 'Solo texto',
    iconLeft: 'Ícono a la izquierda',
    iconRight: 'Ícono a la derecha',
    arrow: 'Flecha',
    both: 'Ambos',
    add: 'Agregar',
    edgeContent: 'Contenido en los extremos',
    clickHere: 'Haz clic aquí',
    openInNewTab: 'Abrir en otra pestaña',
    linkWithIcon: 'Enlace con ícono',
    disabled: 'Deshabilitado',
    adjustDistribution: 'Ajustar distribución',
    dashboard: 'Panel',
  },
};

export default {
  id: 'uai-components-button',
  title: 'Components/Actions/Button',
  component: UaiButton,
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

const VARIANTS = ['solid', 'outline', 'text'];
const COLORS = ['primary', 'content', 'positive', 'negative'];
const SIZES = ['compact', 'short', 'medium', 'large'];

const row = { display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)', flexWrap: 'wrap' };
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' };
const caption = { fontFamily: 'monospace', fontSize: 'var(--uai-caption-font-size)', color: 'var(--uai-content-secondary)' };

/**
 * Test all properties. The button label is the children of UaiButton.
 */
export const Playground = (args) => <UaiButton {...args} />;

Playground.args = {
  children: 'Verb + noun',
  variant: 'solid',
  color: 'primary',
  size: 'medium',
  iconLeft: 'info',
};

Playground.argTypes = {
  children: {
    description: 'Button label text.',
    control: 'text',
  },
  variant: {
    table: { defaultValue: { summary: 'solid' } },
    description: 'Visual style of the button.',
    options: VARIANTS,
    control: { type: 'select' },
  },
  color: {
    table: { defaultValue: { summary: 'primary' } },
    description: 'Button color. In outline and text, sets the accent color; content stays neutral.',
    options: COLORS,
    control: { type: 'select' },
  },
  size: {
    table: { defaultValue: { summary: 'medium' } },
    description: 'Button height: compact `control-height/compact`, short `control-height/short`, medium `control-height/medium`, large `control-height/large`.',
    options: SIZES,
    control: { type: 'select' },
  },
  disabled: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Disables the button.',
    control: 'boolean',
  },
  loading: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Shows the spinner in place of the left icon and blocks onUaiClick.',
    control: 'boolean',
  },
  fullWidth: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Makes the button span the full available width.',
    control: 'boolean',
  },
  justifyContent: {
    table: { defaultValue: { summary: 'center' } },
    description: 'Content alignment.',
    options: ['center', 'space-between'],
    control: { type: 'select' },
  },
  iconLeft: {
    description: 'Icon before the label: name of a UAI icon, such as `info`.',
    control: 'text',
  },
  iconRight: {
    description: 'Icon after the label: name of a UAI icon, such as `arrow-right`.',
    control: 'text',
  },
  arrow: {
    table: { defaultValue: { summary: 'false' } },
    description: 'Shows a right arrow after the label.',
    control: 'boolean',
  },
  iconTheme: {
    table: { defaultValue: { summary: 'outline' } },
    description: 'Icon theme.',
    options: ['outline', 'solid'],
    control: { type: 'select' },
  },
  typeIcon: {
    table: { defaultValue: { summary: 'icon' } },
    description: 'Icon type.',
    options: ['icon', 'logo', 'emoji'],
    control: { type: 'select' },
  },
  type: {
    table: { defaultValue: { summary: 'button' } },
    description: 'Button type. submit and reset act on the enclosing form.',
    options: ['button', 'submit', 'reset'],
    control: { type: 'select' },
  },
  dataTest: {
    description: 'Value of data-test on the native button.',
    control: 'text',
  },
};

const grid = {
  display: 'grid',
  gridTemplateColumns: `auto repeat(${COLORS.length}, max-content)`,
  alignItems: 'center',
  gap: 'var(--uai-spacing-md)',
};

/**
 * Choose the variant by action weight: solid for the primary screen action, outline for secondary actions, and text for low-emphasis actions. Color communicates intent: content is neutral, positive confirms, and negative destroys.
 */
export const VariantsAndColors = () => {
  const locale = useStorybookLocale();
  const label = translate(COPY, 'actionLabel', locale);
  return (
    <div style={grid}>
      <span></span>
      {COLORS.map((color) => (
        <span key={color} style={caption}>
          color="{color}"
        </span>
      ))}
      {VARIANTS.map((variant) => (
        <React.Fragment key={variant}>
          <span style={caption}>variant="{variant}"</span>
          {COLORS.map((color) => (
            <UaiButton key={color} variant={variant} color={color}>
              {label}
            </UaiButton>
          ))}
        </React.Fragment>
      ))}
    </div>
  );
};

/**
 * Use medium by default. Large suits prominent actions; short and compact fit dense areas such as tables, toolbars, and cards.
 */
export const Sizes = () => (
  <div style={row}>
    {SIZES.map((size) => (
      <UaiButton key={size} size={size} iconLeft="info">
        {size}
      </UaiButton>
    ))}
  </div>
);

/**
 * Use loading while the action is running to prevent double activation. Use disabled only when the action is not yet available, and explain why near the button.
 */
export const States = () => (
  <div style={column}>
    {['solid', 'outline'].map((variant) => (
      <div key={variant} style={row}>
        <span style={caption}>variant="{variant}"</span>
        <UaiButton variant={variant} iconLeft="info">
          Default
        </UaiButton>
        <UaiButton variant={variant} iconLeft="info" loading>
          Loading
        </UaiButton>
        <UaiButton variant={variant} iconLeft="info" disabled>
          Disabled
        </UaiButton>
      </div>
    ))}
  </div>
);

/**
 * Use an icon when it helps recognize the action. Use arrow for forward navigation actions. Icon-only buttons save space in toolbars and require an aria-label.
 */
export const Icons = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <div style={row}>
        <UaiButton>{translate(COPY, 'textOnly', locale)}</UaiButton>
        <UaiButton iconLeft="info">{translate(COPY, 'iconLeft', locale)}</UaiButton>
        <UaiButton iconRight="external-file">{translate(COPY, 'iconRight', locale)}</UaiButton>
        <UaiButton arrow>{translate(COPY, 'arrow', locale)}</UaiButton>
        <UaiButton iconLeft="info" iconRight="arrow-down">
          {translate(COPY, 'both', locale)}
        </UaiButton>
      </div>
      <div style={row}>
        {SIZES.map((size) => (
          <UaiButton key={size} size={size} icon="add" aria-label={`${translate(COPY, 'add', locale)} (${size})`} />
        ))}
      </div>
      <div style={{ width: 'var(--uai-width-panel)' }}>
        <UaiButton fullWidth justifyContent="space-between" iconLeft="info" arrow>
          {translate(COPY, 'edgeContent', locale)}
        </UaiButton>
      </div>
    </div>
  );
};

/**
 * Handle the action with onUaiClick. It fires on click, Enter, and Space, and does not fire while disabled or loading.
 */
export const Events = () => {
  const locale = useStorybookLocale();
  const [count, setCount] = React.useState(0);

  return (
    <div style={row}>
      <UaiButton onUaiClick={() => setCount((value) => value + 1)}>{translate(COPY, 'clickHere', locale)}</UaiButton>
      <span>onUaiClick: {count}</span>
    </div>
  );
};

/**
 * With href, the button renders as a link with the same appearance: native browser new-tab behaviors (right-click,
 * Ctrl+click, middle-click) work automatically. Use for navigation; for actions, keep it as a button.
 */
export const Link = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <div style={row}>
        <UaiButton href="https://www.blip.ai" target="_blank" variant="outline" color="content" iconRight="external-file">
          {translate(COPY, 'openInNewTab', locale)}
        </UaiButton>
        <UaiButton href="#settings" variant="text" color="content" iconLeft="info">
          {translate(COPY, 'linkWithIcon', locale)}
        </UaiButton>
        <UaiButton href="#settings" variant="text" color="content" disabled>
          {translate(COPY, 'disabled', locale)}
        </UaiButton>
      </div>
      <div style={{ width: 'var(--uai-width-panel)' }}>
        <UaiButton href="#distribution" variant="text" color="content" block justifyContent="space-between">
          {translate(COPY, 'adjustDistribution', locale)}
        </UaiButton>
        <UaiButton href="#dashboard" variant="text" color="content" block justifyContent="space-between">
          {translate(COPY, 'dashboard', locale)}
        </UaiButton>
      </div>
    </div>
  );
};

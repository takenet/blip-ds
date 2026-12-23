import React from 'react';
import { UaiIconButton, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-icon-button.mdx';

const COPY = {
  en: {
    action: 'Action',
    edit: 'Edit',
    defaultState: 'Default',
    loadingState: 'Loading',
    disabledState: 'Disabled',
  },
  'pt-BR': {
    action: 'Ação',
    edit: 'Editar',
    defaultState: 'Padrão',
    loadingState: 'Carregando',
    disabledState: 'Desabilitado',
  },
  es: {
    action: 'Acción',
    edit: 'Editar',
    defaultState: 'Predeterminado',
    loadingState: 'Cargando',
    disabledState: 'Deshabilitado',
  },
};

const VARIANTS = ['solid', 'outline', 'ghost'];
const COLORS = ['primary', 'content', 'positive', 'negative'];
const SIZES = ['compact', 'short', 'medium', 'large'];

export default {
  id: 'uai-components-icon-button',
  title: 'Components/Actions/Icon Button',
  component: UaiIconButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ padding: 'var(--uai-spacing-md)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
  argTypes: {
    icon: { control: 'text', description: 'Glyph name in the UAI icon font.' },
    iconTheme: { options: ['outline', 'solid'], control: 'select', description: 'UAI glyph style.' },
    variant: { options: VARIANTS, control: 'select', description: 'Visual weight of the button.' },
    color: { options: COLORS, control: 'select', description: 'Semantic action color.' },
    size: {
      options: SIZES,
      control: 'select',
      description: 'Square scale defined by `control-height/*` tokens.',
    },
    disabled: { control: 'boolean', description: 'Disables interaction.' },
    loading: { control: 'boolean', description: 'Shows loading indicator and blocks clicks.' },
    type: { options: ['button', 'submit', 'reset'], control: 'select', description: 'Native button type.' },
  },
};

const row = { display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)', flexWrap: 'wrap' };
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' };
const caption = {
  fontFamily: 'var(--uai-font-family-sans)',
  fontSize: 'var(--uai-caption-font-size)',
  color: 'var(--uai-content-secondary)',
};

export const Playground = (args) => <UaiIconButton {...args} />;
Playground.args = {
  icon: 'message-sparkle-ai',
  iconTheme: 'outline',
  variant: 'solid',
  color: 'primary',
  size: 'medium',
  disabled: false,
  loading: false,
  'aria-label': 'Open assistant',
};

export const VariantsAndColors = () => {
  const locale = useStorybookLocale();
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `auto repeat(${COLORS.length}, max-content)`,
        alignItems: 'center',
        gap: 'var(--uai-spacing-md)',
      }}
    >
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
            <UaiIconButton
              key={`${variant}-${color}`}
              icon="message-sparkle-ai"
              variant={variant}
              color={color}
              aria-label={`${translate(COPY, 'action', locale)} ${variant} ${color}`}
            />
          ))}
        </React.Fragment>
      ))}
    </div>
  );
};

export const Sizes = () => {
  const locale = useStorybookLocale();
  return (
    <div style={row}>
      {SIZES.map((size) => (
        <UaiIconButton
          key={size}
          icon="edit"
          size={size}
          variant="outline"
          aria-label={`${translate(COPY, 'edit', locale)} (${size})`}
        />
      ))}
    </div>
  );
};

export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      {VARIANTS.map((variant) => (
        <div key={variant} style={row}>
          <span style={caption}>variant="{variant}"</span>
          <UaiIconButton icon="info" variant={variant} aria-label={`${translate(COPY, 'defaultState', locale)} ${variant}`} />
          <UaiIconButton icon="info" variant={variant} loading aria-label={`${translate(COPY, 'loadingState', locale)} ${variant}`} />
          <UaiIconButton icon="info" variant={variant} disabled aria-label={`${translate(COPY, 'disabledState', locale)} ${variant}`} />
        </div>
      ))}
    </div>
  );
};

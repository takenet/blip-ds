import { useState, useEffect } from 'react';
import { BdsButton } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './button.mdx';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

const COPY = {
  en: {
    defaultHeading: 'Default (dynamic width, centered content)',
    fullWidthHeading: 'Full Width (100% width, centered content)',
    spaceBetweenHeading: 'Space Between (left icon + label on the left, right icon on the right)',
    spaceBetweenGroupHeading: 'Space Between + Group Icon (left icon grouped with label)',
    actionLabel: 'Verb + complement',
  },
  'pt-BR': {
    defaultHeading: 'Padrão (width dinâmico, conteúdo centralizado)',
    fullWidthHeading: 'Full Width (100% largura, conteúdo centralizado)',
    spaceBetweenHeading: 'Space Between (ícone esquerdo + label à esquerda, ícone direito à direita)',
    spaceBetweenGroupHeading: 'Space Between + Group Icon (ícone esquerdo agrupado com label)',
    actionLabel: 'Verbo + complemento',
  },
  es: {
    defaultHeading: 'Predeterminado (ancho dinámico, contenido centrado)',
    fullWidthHeading: 'Full Width (100% de ancho, contenido centrado)',
    spaceBetweenHeading: 'Space Between (ícono izquierdo + etiqueta a la izquierda, ícono derecho a la derecha)',
    spaceBetweenGroupHeading: 'Space Between + Group Icon (ícono izquierdo agrupado con la etiqueta)',
    actionLabel: 'Verbo + complemento',
  },
};

export default {
  title: 'BDS Components/[deprecated] Button',
  // Deprecated: kept out of the Storybook MCP manifest so agents use uai-button.
  tags: ['autodocs', '!manifest'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Properties = (args) => {
  return (
    <bds-button
      id="btn"
      variant={args.variant}
      color={args.color}
      size={args.size}
      disabled={args.disabled}
      full-width={args.fullWidth}
      justify-content={args.justifyContent}
      group-icon={args.groupIcon}
      icon-left={args.iconLeft}
      icon-right={args.iconRight}
      icon-theme={args.iconTheme}
      type={args.type}
      type-icon={args.typeIcon}
      bds-loading={args.loading}
      dataTest={args.dataTest}
    >
      {args.text}
    </bds-button>
  );
};

Properties.argTypes = {
  variant: {
    table: {
      defaultValue: { summary: 'solid' },
    },
    description: 'Choose the button style.',
    options: ['solid', 'outline', 'text'],
    control: { type: 'select' },
  },
  color: {
    table: {
      defaultValue: { summary: 'primary' },
    },
    description: 'Choose the button color.',
    options: ['primary', 'content', 'positive', 'negative'],
    control: { type: 'select' },
  },
  text: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the button label text. (Not a component property)',
    control: 'text',
  },
  disabled: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the button is disabled.',
    control: 'boolean',
  },
  size: {
    table: {
      defaultValue: { summary: 'medium' },
    },
    description: 'Set the button height.',
    options: ['medium', 'large'],
    control: { type: 'select' },
  },
  type: {
    table: {
      defaultValue: { summary: 'button' },
    },
    description: 'Set the button type. (No visual change)',
    options: ['button', 'submit', 'reset'],
    control: { type: 'select' },
  },
  typeIcon: {
    table: {
      defaultValue: { summary: 'icon' },
    },
    description: 'Set the type of visual element beside the text.',
    options: ['icon', 'logo', 'emoji'],
    control: { type: 'select' },
  },
  iconTheme: {
    table: {
      defaultValue: { summary: 'outline' },
    },
    description: 'Set the icon theme.',
    options: ['outline', 'solid'],
    control: { type: 'select' },
  },
  loading: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Enable the button loading state. (Other visual elements are hidden while this prop is active)',
    control: { type: 'boolean' },
  },
  iconLeft: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the left icon used in the button (outline only).',
    control: 'text',
  },
  iconRight: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the right icon used in the button (outline only).',
    control: 'text',
  },
  dataTest: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the id for external testing. (No visual change)',
    control: 'text',
  },
  fullWidth: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'When true, the button spans 100% width with centered content.',
    control: 'boolean',
  },
  justifyContent: {
    table: {
      defaultValue: { summary: 'center' },
    },
    description: 'Controls the horizontal alignment of the button content.',
    options: ['center', 'space-between'],
    control: { type: 'select' },
  },
  groupIcon: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'When true, groups the left icon with the label when justifyContent is "space-between".',
    control: 'boolean',
  },
};

Properties.args = {
  variant: 'solid',
  text: 'Button',
  color: 'primary',
  disabled: 'false',
  size: 'medium',
  typeIcon: 'icon',
  iconLeft: '',
  iconRight: '',
  iconTheme: 'outline',
  type: 'button',
  loading: 'false',
  dataTest: '',
  fullWidth: false,
  justifyContent: 'center',
  groupIcon: false,
};

export const Events = () => {
  const [btnText, setBtnText] = useState('Clique aqui');
  const [valor, setValor] = useState(0);

  const handleCount = () => {
    setBtnText('Você me clicou');
    setValor(valor + 1);
    console.log(`Você clicou no botão ${valor}`);
  };

  return (
    <bds-grid align-items="center" gap="2">
      <bds-button onClick={() => handleCount()}>{btnText}</bds-button>
      <bds-typo>Você clicou no botão {valor} vezes</bds-typo>
    </bds-grid>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsButton variant="primary" icon="file-new" size="standard">
      Button
    </BdsButton>
  );
};

export const FlexibleLayouts = () => {
  const locale = useStorybookLocale();
  const actionLabel = translate(COPY, 'actionLabel', locale);

  return (
    <bds-grid direction="column" gap="3" padding="3">
      <bds-grid direction="column" gap="1">
        <bds-typo variant="fs-16" bold="bold">{translate(COPY, 'defaultHeading', locale)}</bds-typo>
        <bds-button variant="solid" color="primary" icon-left="info" icon-right="arrow-right">
          {actionLabel}
        </bds-button>
      </bds-grid>

      <bds-grid direction="column" gap="1">
        <bds-typo variant="fs-16" bold="bold">{translate(COPY, 'fullWidthHeading', locale)}</bds-typo>
        <bds-button variant="solid" color="primary" icon-left="info" icon-right="arrow-right" full-width>
          {actionLabel}
        </bds-button>
      </bds-grid>

      <bds-grid direction="column" gap="1">
        <bds-typo variant="fs-16" bold="bold">{translate(COPY, 'spaceBetweenHeading', locale)}</bds-typo>
        <bds-button variant="solid" color="primary" icon-left="info" icon-right="arrow-right" full-width justify-content="space-between">
          {actionLabel}
        </bds-button>
      </bds-grid>

      <bds-grid direction="column" gap="1">
        <bds-typo variant="fs-16" bold="bold">{translate(COPY, 'spaceBetweenGroupHeading', locale)}</bds-typo>
        <bds-button variant="solid" color="primary" icon-left="info" icon-right="arrow-right" full-width justify-content="space-between" group-icon>
          {actionLabel}
        </bds-button>
      </bds-grid>
    </bds-grid>
  );
};

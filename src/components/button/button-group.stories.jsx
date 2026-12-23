import { useEffect } from 'react';
import { BdsButton, BdsButtonGroup } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './button-group.mdx';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

const COPY = {
  en: {
    activateSecond: 'Activate second button',
  },
  'pt-BR': {
    activateSecond: 'Ativar o segundo botão',
  },
  es: {
    activateSecond: 'Activar el segundo botón',
  },
};

export default {
  title: 'BDS Components/[deprecated] Button Group',
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Properties = (args) => {
  return (
    <bds-button-group size={args.size} color={args.color} direction={args.direction} multiple={args.multiple}>
      <bds-button icon-left="builder-publish-bot"></bds-button>
      <bds-button icon-left="search"></bds-button>
      <bds-button icon-left="email"></bds-button>
      <bds-button icon-left="bell"></bds-button>
      <bds-button icon-left="settings-general"></bds-button>
    </bds-button-group>
  );
};

Properties.argTypes = {
  size: {
    table: {
      defaultValue: { summary: 'medium' },
    },
    description: 'Set the height of the buttons in the group.',
    options: ['medium', 'large'],
    control: { type: 'select' },
  },
  color: {
    table: {
      defaultValue: { summary: 'primary' },
    },
    description: 'Set the color of the buttons in the group.',
    options: ['primary', 'content', 'positive', 'negative'],
    control: { type: 'select' },
  },
  direction: {
    table: {
      defaultValue: { summary: 'column' },
    },
    description: 'Set the direction in which the buttons are laid out.',
    options: ['row', 'column'],
    control: { type: 'select' },
  },
  multiple: {
    table: {
      defaultValue: { summary: false },
    },
    description: 'Allow selecting multiple buttons at the same time.',
    control: { type: 'boolean' },
  },
};

Properties.args = {
  size: 'medium',
  color: 'primary',
  direction: 'column',
  multiple: false,
};

export const Methods = () => {
  const locale = useStorybookLocale();

  useEffect(() => {
    const buttonGroup = document.getElementById('button-group');
    const activateButton = document.getElementById('activate-button');

    activateButton.addEventListener('click', () => {
      buttonGroup.activateButton(1);
    });

    return () => {
      activateButton.removeEventListener('click', () => {
        buttonGroup.activateButton(1);
      });
    };
  }, []);

  return (
    <bds-grid direction="column" align="center" gap="2">
      <bds-button id="activate-button" variant="primary">{translate(COPY, 'activateSecond', locale)}</bds-button>
      <bds-button-group id="button-group">
        <bds-button icon-left="builder-publish-bot" id="bot-builder-publish"></bds-button>
        <bds-button icon-left="search" id="bot-search"></bds-button>
        <bds-button icon-left="email" id="bot-email"></bds-button>
        <bds-button icon-left="bell" id="bot-bell"></bds-button>
        <bds-button icon-left="settings-general" id="bot-settings"></bds-button>
      </bds-button-group>
    </bds-grid>
  );
};

export const Events = () => {
  useEffect(() => {
    const buttonGroup = document.getElementById('button-group');

    buttonGroup.addEventListener('buttonSelected', (obj) => {
      console.log('Botão clicado:', obj.detail);
    });

    return () => {
      buttonGroup.removeEventListener('buttonSelected', (obj) => {
        console.log('Botão clicado:', obj.detail);
      });
    };
  }, []);

  return (
    <bds-button-group id="button-group">
      <bds-button icon-left="builder-publish-bot" id="bot-builder-publish"></bds-button>
      <bds-button icon-left="search" id="bot-search"></bds-button>
      <bds-button icon-left="email" id="bot-email"></bds-button>
      <bds-button icon-left="bell" id="bot-bell"></bds-button>
      <bds-button icon-left="settings-general" id="bot-settings"></bds-button>
    </bds-button-group>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsButtonGroup id="button-group">
      <BdsButton iconLeft="builder-publish-bot" id="bot-builder-publish"></BdsButton>
      <BdsButton iconLeft="search" id="bot-search"></BdsButton>
      <BdsButton iconLeft="email" id="bot-email"></BdsButton>
      <BdsButton iconLeft="bell" id="bot-bell"></BdsButton>
      <BdsButton iconLeft="settings-general" id="bot-settings"></BdsButton>
    </BdsButtonGroup>
  );
};
import React, { useState } from 'react';
import { translate, useStorybookLocale } from '../../.storybook/Localization';

export default {
  title: 'BDS Snippets/Buttons',
};

const COPY = {
  en: {
    clickMe: 'Click Me',
    publish: 'Publish',
    search: 'Search',
    email: 'Email',
    buttonMedium: 'Button Medium',
    buttonLarge: 'Button Large',
  },
  'pt-BR': {
    clickMe: 'Clique aqui',
    publish: 'Publicar',
    search: 'Pesquisar',
    email: 'E-mail',
    buttonMedium: 'Botão Médio',
    buttonLarge: 'Botão Grande',
  },
  es: {
    clickMe: 'Haz clic',
    publish: 'Publicar',
    search: 'Buscar',
    email: 'Correo electrónico',
    buttonMedium: 'Botón Mediano',
    buttonLarge: 'Botón Grande',
  },
};

export const BasicButton = (args) => {
  const locale = useStorybookLocale();
  return <bds-button>{translate(COPY, 'clickMe', locale)}</bds-button>;
};

export const ButtonWithIcons = (args) => {
  const locale = useStorybookLocale();
  return (
    <bds-grid direction="row" gap="2">
      <bds-button icon-left="builder-publish-bot">{translate(COPY, 'publish', locale)}</bds-button>
      <bds-button icon-right="search">{translate(COPY, 'search', locale)}</bds-button>
      <bds-button icon="email">{translate(COPY, 'email', locale)}</bds-button>
    </bds-grid>
  );
};

export const ButtonVariants = (args) => (
  <bds-grid direction="row" gap="2">
    <bds-button variant="solid">solid</bds-button>
    <bds-button variant="outline">outline</bds-button>
    <bds-button variant="text">text</bds-button>
  </bds-grid>
);

export const ButtonColor = (args) => (
  <bds-grid direction="column" gap="2">
    <bds-grid direction="row" gap="2">
      <bds-button color="primary">primary</bds-button>
      <bds-button color="content">content</bds-button>
      <bds-button color="positive">positive</bds-button>
      <bds-button color="negative">negative</bds-button>
    </bds-grid>
    <bds-grid direction="row" gap="2">
      <bds-button variant="outline" color="primary">
        primary
      </bds-button>
      <bds-button variant="outline" color="content">
        content
      </bds-button>
      <bds-button variant="outline" color="positive">
        positive
      </bds-button>
      <bds-button variant="outline" color="negative">
        negative
      </bds-button>
    </bds-grid>
    <bds-grid direction="row" gap="2">
      <bds-button variant="text" color="primary">
        primary
      </bds-button>
      <bds-button variant="text" color="content">
        content
      </bds-button>
      <bds-button variant="text" color="positive">
        positive
      </bds-button>
      <bds-button variant="text" color="negative">
        negative
      </bds-button>
    </bds-grid>
  </bds-grid>
);

export const ButtonSize = (args) => {
  const locale = useStorybookLocale();
  return (
    <bds-grid direction="column" gap="2">
      <bds-grid direction="row" gap="2">
        <bds-button size="medium">{translate(COPY, 'buttonMedium', locale)}</bds-button>
        <bds-button size="large">{translate(COPY, 'buttonLarge', locale)}</bds-button>
      </bds-grid>
    </bds-grid>
  );
};

export const LoadingButton = (args) => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <bds-grid direction="row" gap="2">
      <bds-button bds-loading color="primary">primary</bds-button>
      <bds-button bds-loading color="content">content</bds-button>
      <bds-button bds-loading color="positive">positive</bds-button>
      <bds-button bds-loading color="negative">negative</bds-button>
    </bds-grid>
  );
};

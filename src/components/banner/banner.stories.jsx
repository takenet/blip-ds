import React, { useEffect } from 'react';
import DocumentationTemplate from './banner.mdx';
import { BdsBanner, BdsBannerLink } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

const COPY = {
  en: {
    instability: 'Platform instability? Do not worry, we are already working on it!',
    followHere: 'Follow here',
    toggleBanner: 'Toggle Banner Visibility',
    insideBanner:
      'This is an inside banner. It can contain multiple lines, though short and objective texts are recommended.',
    learnBlipTitle: 'Learn how to use Blip',
    learnBlipBody: 'Explore our content and learn how to get the most out of the platform',
  },
  'pt-BR': {
    instability: 'Instabilidade na plataforma? Não se preocupe, já estamos resolvendo!',
    followHere: 'Acompanhe aqui',
    toggleBanner: 'Alternar visibilidade do banner',
    insideBanner:
      'Este é um banner do tipo inside. Ele pode conter várias linhas, mas a sugestão é que possua textos curtos e objetivos.',
    learnBlipTitle: 'Aprenda a utilizar o Blip',
    learnBlipBody: 'Conheça nossos conteúdos e aprenda a utilizar o máximo da plataforma',
  },
  es: {
    instability: '¿Inestabilidad en la plataforma? ¡No te preocupes, ya lo estamos resolviendo!',
    followHere: 'Sigue aquí',
    toggleBanner: 'Alternar visibilidad del banner',
    insideBanner:
      'Este es un banner de tipo inside. Puede contener varias líneas, pero se recomienda usar textos cortos y objetivos.',
    learnBlipTitle: 'Aprende a usar Blip',
    learnBlipBody: 'Conoce nuestros contenidos y aprende a aprovechar al máximo la plataforma',
  },
};

export default {
  title: 'BDS Components/[deprecated] Banner',
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

const rightText = {
  marginLeft: '16px',
};

export const Properties = (args) => {
  const locale = useStorybookLocale();

  return (
    <bds-banner variant={args.variant} button-close={args.buttonClose} context={args.context}>
      {translate(COPY, 'instability', locale)}
      <bds-banner-link link={args.buttonLink} target={args.buttonTarget}>
        {translate(COPY, 'followHere', locale)}
      </bds-banner-link>
    </bds-banner>
  );
};

Properties.argTypes = {
  variant: {
    table: {
      defaultValue: { summary: 'system' },
    },
    description: 'Set the banner style.',
    options: ['system', 'error', 'warning', 'info', 'success'],
    control: 'select',
  },
  context: {
    table: {
      defaultValue: { summary: 'outside' },
    },
    description: 'Set the banner context.',
    options: ['outside', 'inside'],
    control: 'select',
  },
  buttonClose: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the close button is displayed.',
    control: 'boolean',
  },
  buttonLink: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the URL to open.',
    control: 'text',
  },
  buttonTarget: {
    table: {
      defaultValue: { summary: 'blank' },
    },
    description: 'Set the link target.',
    options: ['blank', 'self', 'parent', 'top', 'framename'],
    control: 'select',
  },
};

Properties.args = {
  variant: 'system',
  context: 'outside',
  buttonClose: false,
  buttonLink: 'https://www.blip.ai/',
  buttonTarget: 'blank',
};

export const Methods = () => {
  const locale = useStorybookLocale();

  useEffect(() => {
    const banner = document.getElementById('banner-method');
    const toggleButton = document.getElementById('toggle-button');

    toggleButton.addEventListener('click', () => {
      banner.toggle();
    });

    return () => {
      toggleButton.removeEventListener('click', () => {
        banner.toggle();
      });
    };
  }, []);

  return (
    <div>
      <bds-banner id="banner-method" variant="system" button-close={true} context="outside">
        {translate(COPY, 'instability', locale)}
      </bds-banner>
      <bds-button id="toggle-button" variant="primary">{translate(COPY, 'toggleBanner', locale)}</bds-button>
    </div>
  );
};

export const Events = () => {
  useEffect(() => {
    const banner = document.getElementById('bannerEvent');
    banner.addEventListener('bdsBannerClose', () => {
      console.log('Evento para fechar funcionando');
    });
  });

  return (
    <bds-banner id="bannerEvent" variant="system" button-close={true} context="outside">
      Instabilidade na plataforma? Não se preocupe, já estamos resolvendo!
    </bds-banner>
  );
};

export const linkBanner = () => {
  const locale = useStorybookLocale();

  return (
    <bds-banner variant="system" button-close="true">
      {translate(COPY, 'instability', locale)}
      <bds-banner-link>{translate(COPY, 'followHere', locale)}</bds-banner-link>
    </bds-banner>
  );
};

export const contextBanner = () => {
  const locale = useStorybookLocale();

  return (
    <bds-paper width="500px">
      <bds-grid direction="column" padding="2" gap="3">
        <bds-banner variant="warning" context="inside">
          {translate(COPY, 'insideBanner', locale)}
        </bds-banner>
        <bds-grid direction="row" gap="2" align-items="center" justify-content="center">
          <bds-grid align-items="center" justify-content="center">
            <bds-icon size="large" name="builder-publish-bot"></bds-icon>
          </bds-grid>
          <div style={rightText}>
            <bds-typo bold="bold" variant="fs-16">
              {translate(COPY, 'learnBlipTitle', locale)}
            </bds-typo>
            <bds-typo>{translate(COPY, 'learnBlipBody', locale)}</bds-typo>
          </div>
        </bds-grid>
      </bds-grid>
    </bds-paper>
  );
};

export const FrameworkReact = () => (
  <BdsBanner variant="system" button-close="true">
    Instabilidade na plataforma? Não se preocupe, já estamos resolvendo!
    <BdsBannerLink>Acompanhe aqui</BdsBannerLink>
  </BdsBanner>
);

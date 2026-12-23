import React from 'react';
import { UaiBanner, UaiButton, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-banner.mdx';

const COPY = {
  en: {
    shortBody: 'Short copy, preferably 1 line.',
    linkText: 'Link text',
    heading: 'Short, objective heading without a period',
    instability: 'Platform instability? Do not worry, we are already working on it!',
    savedSuccess: 'Changes saved successfully.',
    outsideBanner: 'Full-width banner without rounded corners.',
    insideBanner: 'Banner inside a container with rounded corners.',
    toggleCopy: 'Use toggle() to show or hide the banner.',
    toggleButton: 'Toggle banner',
  },
  'pt-BR': {
    shortBody: 'Texto curto, preferencialmente 1 linha.',
    linkText: 'Texto do link',
    heading: 'Título curto e objetivo, sem ponto final',
    instability: 'Instabilidade na plataforma? Não se preocupe, já estamos resolvendo!',
    savedSuccess: 'Alterações salvas com sucesso.',
    outsideBanner: 'Banner de largura total, sem cantos arredondados.',
    insideBanner: 'Banner dentro de um contêiner, com cantos arredondados.',
    toggleCopy: 'Use toggle() para mostrar ou ocultar o banner.',
    toggleButton: 'Alternar banner',
  },
  es: {
    shortBody: 'Texto corto, preferiblemente de 1 línea.',
    linkText: 'Texto del enlace',
    heading: 'Título corto y objetivo, sin punto final',
    instability: '¿Inestabilidad en la plataforma? No te preocupes, ¡ya lo estamos resolviendo!',
    savedSuccess: 'Cambios guardados con éxito.',
    outsideBanner: 'Banner de ancho completo, sin esquinas redondeadas.',
    insideBanner: 'Banner dentro de un contenedor, con esquinas redondeadas.',
    toggleCopy: 'Usa toggle() para mostrar u ocultar el banner.',
    toggleButton: 'Alternar banner',
  },
};

export default {
  id: 'uai-components-banner',
  title: 'Components/Feedback/Banner',
  component: UaiBanner,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
};

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' };
const VARIANTS = ['system', 'info', 'success', 'warning', 'error'];

export const Playground = (args) => {
  const locale = useStorybookLocale();
  return (
    <UaiBanner {...args}>
      {translate(COPY, 'shortBody', locale)}
      <a slot="link" href="https://www.blip.ai/" target="_blank" rel="noreferrer">
        {translate(COPY, 'linkText', locale)}
      </a>
    </UaiBanner>
  );
};
Playground.args = {
  variant: 'system',
  context: 'inside',
  buttonClose: 'true',
  heading: 'Short, objective heading without a period',
  closeLabel: 'Close',
};
Playground.argTypes = {
  variant: { control: 'select', options: VARIANTS },
  context: { control: 'select', options: ['outside', 'inside'] },
  buttonClose: { control: 'select', options: ['true', 'false'] },
  heading: { control: 'text' },
  closeLabel: { control: 'text' },
};

export const Variants = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      {VARIANTS.map((variant) => (
        <UaiBanner
          key={variant}
          variant={variant}
          context="inside"
          buttonClose="true"
          heading={translate(COPY, 'heading', locale)}
        >
          {translate(COPY, 'shortBody', locale)}
          <a slot="link" href="#variants">
            {translate(COPY, 'linkText', locale)}
          </a>
        </UaiBanner>
      ))}
    </div>
  );
};

export const WithoutHeading = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <UaiBanner variant="warning" context="inside">
        {translate(COPY, 'instability', locale)}
      </UaiBanner>
      <UaiBanner variant="success" context="inside" buttonClose="true">
        {translate(COPY, 'savedSuccess', locale)}
      </UaiBanner>
    </div>
  );
};

export const Contexts = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <UaiBanner variant="info" context="outside">
        {translate(COPY, 'outsideBanner', locale)}
      </UaiBanner>
      <UaiBanner variant="info" context="inside">
        {translate(COPY, 'insideBanner', locale)}
      </UaiBanner>
    </div>
  );
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const ref = React.useRef(null);
  return (
    <div style={column}>
      <UaiBanner ref={ref} variant="info" context="inside">
        {translate(COPY, 'toggleCopy', locale)}
      </UaiBanner>
      <UaiButton onClick={() => ref.current?.toggle()}>{translate(COPY, 'toggleButton', locale)}</UaiButton>
    </div>
  );
};

import React from 'react';
import { UaiImage, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-image.mdx';

const COPY = {
  en: {
    loadedAlt: 'Sample landscape image',
    emptyAlt: 'Empty image fallback',
    errorAlt: 'Broken image fallback',
  },
  'pt-BR': {
    loadedAlt: 'Imagem de exemplo',
    emptyAlt: 'Fallback de imagem vazia',
    errorAlt: 'Fallback de imagem quebrada',
  },
  es: {
    loadedAlt: 'Imagen de ejemplo',
    emptyAlt: 'Respaldo de imagen vacía',
    errorAlt: 'Respaldo de imagen rota',
  },
};

export default {
  id: 'uai-components-image',
  title: 'Components/Visual Elements/Image',
  component: UaiImage,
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

export const Playground = (args) => <UaiImage {...args} />;

Playground.args = {
  src: 'https://cdn.blip.ai/blip-tokens/2.0.0/logos/blip-chat.svg',
  alt: 'Blip Chat',
  width: 'var(--uai-width-panel)',
  height: 'var(--uai-width-menu)',
  objectFit: 'contain',
  brightness: 1,
};

Playground.argTypes = {
  src: {
    description: 'URL of the image to render.',
    control: 'text',
  },
  alt: {
    description: 'Alternative text for assistive technologies.',
    control: 'text',
  },
  width: {
    description: 'Host width as a CSS dimension.',
    control: 'text',
  },
  height: {
    description: 'Host height as a CSS dimension.',
    control: 'text',
  },
  objectFit: {
    table: { defaultValue: { summary: 'cover' } },
    description: 'CSS object-fit mode.',
    options: ['fill', 'contain', 'cover', 'none', 'scale-down'],
    control: { type: 'select' },
  },
  brightness: {
    table: { defaultValue: { summary: '1' } },
    description: 'CSS brightness filter multiplier.',
    control: 'number',
  },
  dataTest: {
    description: 'Value forwarded to the data-test attribute.',
    control: 'text',
  },
};

export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'flex', gap: 'var(--uai-spacing-lg)', flexWrap: 'wrap', alignItems: 'center' }}>
      <UaiImage
        src="https://cdn.blip.ai/blip-tokens/2.0.0/logos/blip-chat.svg"
        alt={translate(COPY, 'loadedAlt', locale)}
        width="var(--uai-width-menu)"
        height="var(--uai-width-menu)"
        objectFit="contain"
      />
      <UaiImage
        alt={translate(COPY, 'emptyAlt', locale)}
        width="var(--uai-width-menu)"
        height="var(--uai-width-menu)"
      />
      <UaiImage
        src="https://invalid.local/broken.png"
        alt={translate(COPY, 'errorAlt', locale)}
        width="var(--uai-width-menu)"
        height="var(--uai-width-menu)"
      />
    </div>
  );
};

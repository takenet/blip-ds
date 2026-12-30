import React, { useState } from 'react';
import { UaiButton, UaiIconButton, UaiTextareaChat, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-textarea-chat.mdx';

const COPY = {
  en: {
    moreOptions: 'More options',
    mode: 'Mode',
  },
  'pt-BR': {
    moreOptions: 'Mais opções',
    mode: 'Modo',
  },
  es: {
    moreOptions: 'Más opciones',
    mode: 'Modo',
  },
};

export default {
  id: 'uai-components-textarea-chat',
  title: 'Components/Text Editors/Text Chat',
  component: UaiTextareaChat,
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

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [value, setValue] = useState(args.value || '');
  return (
    <UaiTextareaChat
      {...args}
      value={value}
      onUaiInput={(e) => setValue(e.detail.value)}
      onUaiSubmit={() => setValue('')}
    >
      <UaiIconButton slot="actions-left" icon="more-options-vertical" size="short" variant="outline" aria-label={t('moreOptions')} />
      <UaiButton slot="actions-left" size="short" variant="outline" icon="guide">
        {t('mode')}
      </UaiButton>
    </UaiTextareaChat>
  );
};

Playground.args = {
  placeholder: 'Chat with Brain',
  helperMessage: 'Private Chat · Your data in this conversation is visible only to you.',
  errorMessage: 'Could not send your message. Please try again.',
  danger: false,
  disabled: false,
  showSend: true,
};

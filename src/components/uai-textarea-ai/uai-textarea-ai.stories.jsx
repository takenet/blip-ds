import React, { useState } from 'react';
import { UaiButton, UaiIconButton, UaiTextareaAi, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-textarea-ai.mdx';

export default {
  id: 'uai-components-textareaai',
  title: 'Components/Text Editors/TextareaAI',
  component: UaiTextareaAi,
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
  const [value, setValue] = useState(args.value || '');
  return (
    <UaiTextareaAi
      {...args}
      value={value}
      onUaiInput={(e) => setValue(e.detail.value)}
      onUaiSubmit={() => setValue('')}
    >
      <UaiIconButton slot="actions-left" icon="more-options-vertical" size="short" variant="outline" aria-label="Mais opções" />
      <UaiButton slot="actions-left" size="short" variant="outline" icon="guide">
        Modo
      </UaiButton>
    </UaiTextareaAi>
  );
};

Playground.args = {
  placeholder: 'Converse com o Brain',
  helperMessage: 'Chat Privado · Seus dados nesta conversa estão visíveis apenas para você.',
  errorMessage: 'Não foi possível enviar sua mensagem. Tente novamente.',
  danger: false,
  disabled: false,
  showSend: true,
};

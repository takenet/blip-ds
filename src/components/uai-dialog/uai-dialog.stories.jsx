import React, { useState } from 'react';
import { UaiButton, UaiDialog, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-dialog.mdx';

export default {
  id: 'uai-components-dialog',
  title: 'Components/Overlays/Dialog',
  component: UaiDialog,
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

const DEFAULT_MESSAGE =
  'Descrição com no máximo 3 linhas, trazendo uma continuação do título, evitando repetições.';

export const Playground = (args) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <UaiButton onClick={() => setOpen(true)}>Abrir dialog</UaiButton>
      <UaiDialog
        open={open}
        variant={args.variant}
        heading={args.heading}
        message={args.message}
        outzoneClose={args.outzoneClose}
        escapeClose={args.escapeClose}
        onUaiDialogChanged={(event) => setOpen(event.detail.dialogStatus === 'opened')}
      >
        <UaiButton slot="actions" variant="outline" onClick={() => setOpen(false)}>
          Voltar
        </UaiButton>
        <UaiButton slot="actions" onClick={() => setOpen(false)}>
          Entendi
        </UaiButton>
      </UaiDialog>
    </>
  );
};
Playground.args = {
  variant: 'system',
  heading: 'Título de 1 linha',
  message: DEFAULT_MESSAGE,
  outzoneClose: true,
  escapeClose: true,
};
Playground.argTypes = {
  variant: {
    control: 'select',
    options: ['system', 'info', 'success', 'warning', 'error'],
    table: { defaultValue: { summary: 'system' } },
  },
  heading: { control: 'text' },
  message: { control: 'text' },
  outzoneClose: { control: 'boolean', table: { defaultValue: { summary: 'true' } } },
  escapeClose: { control: 'boolean', table: { defaultValue: { summary: 'true' } } },
};

const VARIANT_EXAMPLES = [
  { variant: 'system', label: 'System', heading: 'Informação do sistema' },
  { variant: 'info', label: 'Info', heading: 'Informação importante' },
  { variant: 'success', label: 'Success', heading: 'Ação concluída' },
  { variant: 'warning', label: 'Warning', heading: 'Atenção antes de continuar' },
  { variant: 'error', label: 'Error', heading: 'Não foi possível concluir' },
];

export const Variants = () => {
  const [active, setActive] = useState(null);
  const current = VARIANT_EXAMPLES.find((item) => item.variant === active);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-xs)' }}>
      {VARIANT_EXAMPLES.map((item) => (
        <UaiButton key={item.variant} variant="outline" onClick={() => setActive(item.variant)}>
          {item.label}
        </UaiButton>
      ))}
      <UaiDialog
        open={Boolean(current)}
        variant={current?.variant || 'system'}
        heading={current?.heading || ''}
        message={DEFAULT_MESSAGE}
        onUaiDialogChanged={(event) => {
          if (event.detail.dialogStatus === 'closed') setActive(null);
        }}
      >
        <UaiButton slot="actions" variant="outline" onClick={() => setActive(null)}>
          Voltar
        </UaiButton>
        <UaiButton slot="actions" onClick={() => setActive(null)}>
          Entendi
        </UaiButton>
      </UaiDialog>
    </div>
  );
};

export const SingleAction = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <UaiButton variant="outline" onClick={() => setOpen(true)}>
        Abrir aviso com ação única
      </UaiButton>
      <UaiDialog
        open={open}
        variant="info"
        heading="Manutenção programada"
        message="O painel ficará indisponível por até 10 minutos na madrugada de domingo para atualização."
        onUaiDialogChanged={(event) => setOpen(event.detail.dialogStatus === 'opened')}
      >
        <UaiButton slot="actions" onClick={() => setOpen(false)}>
          Entendi
        </UaiButton>
      </UaiDialog>
    </>
  );
};

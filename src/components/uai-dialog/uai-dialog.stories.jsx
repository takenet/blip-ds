import React, { useState } from 'react';
import { UaiButton, UaiDialog, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-dialog.mdx';

const COPY = {
  en: {
    openDialog: 'Open dialog',
    back: 'Back',
    gotIt: 'Got it',
    defaultMessage: 'Description up to 3 lines long, expanding on the heading without repeating it.',
    systemHeading: 'System information',
    infoHeading: 'Important information',
    successHeading: 'Action completed',
    warningHeading: 'Heads up before continuing',
    errorHeading: 'Could not complete action',
    openSingleAction: 'Open single-action notice',
    maintenanceHeading: 'Scheduled maintenance',
    maintenanceMessage: 'The dashboard will be unavailable for up to 10 minutes early Sunday morning for an update.',
  },
  'pt-BR': {
    openDialog: 'Abrir dialog',
    back: 'Voltar',
    gotIt: 'Entendi',
    defaultMessage: 'Descrição com no máximo 3 linhas, trazendo uma continuação do título, evitando repetições.',
    systemHeading: 'Informação do sistema',
    infoHeading: 'Informação importante',
    successHeading: 'Ação concluída',
    warningHeading: 'Atenção antes de continuar',
    errorHeading: 'Não foi possível concluir',
    openSingleAction: 'Abrir aviso com ação única',
    maintenanceHeading: 'Manutenção programada',
    maintenanceMessage: 'O painel ficará indisponível por até 10 minutos na madrugada de domingo para atualização.',
  },
  es: {
    openDialog: 'Abrir diálogo',
    back: 'Volver',
    gotIt: 'Entendido',
    defaultMessage: 'Descripción de hasta 3 líneas que continúa el título evitando repeticiones.',
    systemHeading: 'Información del sistema',
    infoHeading: 'Información importante',
    successHeading: 'Acción completada',
    warningHeading: 'Atención antes de continuar',
    errorHeading: 'No se pudo completar la acción',
    openSingleAction: 'Abrir aviso con una acción',
    maintenanceHeading: 'Mantenimiento programado',
    maintenanceMessage: 'El panel estará no disponible hasta 10 minutos la madrugada del domingo por actualización.',
  },
};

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

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const [open, setOpen] = useState(false);

  return (
    <>
      <UaiButton onClick={() => setOpen(true)}>{translate(COPY, 'openDialog', locale)}</UaiButton>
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
          {translate(COPY, 'back', locale)}
        </UaiButton>
        <UaiButton slot="actions" onClick={() => setOpen(false)}>
          {translate(COPY, 'gotIt', locale)}
        </UaiButton>
      </UaiDialog>
    </>
  );
};
Playground.args = {
  variant: 'system',
  heading: 'One-line heading',
  message: COPY.en.defaultMessage,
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
  { variant: 'system', label: 'System', headingKey: 'systemHeading' },
  { variant: 'info', label: 'Info', headingKey: 'infoHeading' },
  { variant: 'success', label: 'Success', headingKey: 'successHeading' },
  { variant: 'warning', label: 'Warning', headingKey: 'warningHeading' },
  { variant: 'error', label: 'Error', headingKey: 'errorHeading' },
];

export const Variants = () => {
  const locale = useStorybookLocale();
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
        heading={current ? translate(COPY, current.headingKey, locale) : ''}
        message={translate(COPY, 'defaultMessage', locale)}
        onUaiDialogChanged={(event) => {
          if (event.detail.dialogStatus === 'closed') setActive(null);
        }}
      >
        <UaiButton slot="actions" variant="outline" onClick={() => setActive(null)}>
          {translate(COPY, 'back', locale)}
        </UaiButton>
        <UaiButton slot="actions" onClick={() => setActive(null)}>
          {translate(COPY, 'gotIt', locale)}
        </UaiButton>
      </UaiDialog>
    </div>
  );
};

export const SingleAction = () => {
  const locale = useStorybookLocale();
  const [open, setOpen] = useState(false);

  return (
    <>
      <UaiButton variant="outline" onClick={() => setOpen(true)}>
        {translate(COPY, 'openSingleAction', locale)}
      </UaiButton>
      <UaiDialog
        open={open}
        variant="info"
        heading={translate(COPY, 'maintenanceHeading', locale)}
        message={translate(COPY, 'maintenanceMessage', locale)}
        onUaiDialogChanged={(event) => setOpen(event.detail.dialogStatus === 'opened')}
      >
        <UaiButton slot="actions" onClick={() => setOpen(false)}>
          {translate(COPY, 'gotIt', locale)}
        </UaiButton>
      </UaiDialog>
    </>
  );
};

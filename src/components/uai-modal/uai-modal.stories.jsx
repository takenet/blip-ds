import React from 'react';
import { UaiButton, UaiModal, UaiModalAction, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-modal.mdx';

const COPY = {
  en: {
    cancel: 'Cancel',
    save: 'Save',
    editData: 'Edit details',
    editDescription: 'Update the information and save to apply.',
    openModal: 'Open modal',
    title: 'Title',
    openPrefix: 'Open',
    lastEventPrefix: 'Last uaiModalChanged event:',
    none: 'none',
  },
  'pt-BR': {
    cancel: 'Cancelar',
    save: 'Salvar',
    editData: 'Editar dados',
    editDescription: 'Altere as informações e salve para aplicar.',
    openModal: 'Abrir modal',
    title: 'Título',
    openPrefix: 'Abrir',
    lastEventPrefix: 'Último evento uaiModalChanged:',
    none: 'nenhum',
  },
  es: {
    cancel: 'Cancelar',
    save: 'Guardar',
    editData: 'Editar datos',
    editDescription: 'Actualiza la información y guarda para aplicar.',
    openModal: 'Abrir modal',
    title: 'Título',
    openPrefix: 'Abrir',
    lastEventPrefix: 'Último evento uaiModalChanged:',
    none: 'ninguno',
  },
};

export default {
  id: 'uai-components-modal',
  title: 'Components/Overlays/Modal',
  component: UaiModal,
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

const TEXT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

const Content = ({ onClose }) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <>
      <UaiTypo variant="body-base">{TEXT}</UaiTypo>
      <UaiModalAction slot="footer">
        <UaiButton variant="outline" onClick={onClose}>
          {t('cancel')}
        </UaiButton>
        <UaiButton onClick={onClose}>{t('save')}</UaiButton>
      </UaiModalAction>
    </>
  );
};

export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <UaiButton onClick={() => setOpen(true)}>{t('editData')}</UaiButton>
      <UaiModal
        open={open}
        heading={t('editData')}
        onUaiModalChanged={(event) => setOpen(event.detail.modalStatus === 'opened')}
      >
        <UaiTypo variant="body-base">{t('editDescription')}</UaiTypo>
        <UaiModalAction slot="footer">
          <UaiButton variant="outline" onClick={() => setOpen(false)}>
            {t('cancel')}
          </UaiButton>
          <UaiButton onClick={() => setOpen(false)}>{t('save')}</UaiButton>
        </UaiModalAction>
      </UaiModal>
    </>
  );
};

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = React.useRef(null);
  return (
    <>
      <UaiButton onClick={() => ref.current?.toggle()}>{t('openModal')}</UaiButton>
      <UaiModal ref={ref} heading={t('title')} {...args}>
        <Content onClose={() => ref.current?.toggle()} />
      </UaiModal>
    </>
  );
};
Playground.args = {
  open: false,
  closeButton: true,
  outzoneClose: true,
  enterClose: true,
  escapeClose: true,
  size: 'fixed',
};
Playground.argTypes = {
  width: { control: { type: 'number', min: 20, step: 1 }, description: 'Panel width in rem. Default: 41.' },
  size: { options: ['dynamic', 'fixed'], control: 'select', table: { defaultValue: { summary: 'fixed' } } },
  open: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
  closeButton: { control: 'boolean', table: { defaultValue: { summary: 'true' } } },
  outzoneClose: { control: 'boolean', table: { defaultValue: { summary: 'true' } } },
  enterClose: { control: 'boolean', table: { defaultValue: { summary: 'true' } } },
  escapeClose: { control: 'boolean', table: { defaultValue: { summary: 'true' } } },
};

const SizeExample = ({ size }) => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = React.useRef(null);
  return (
    <>
      <UaiButton variant="outline" onClick={() => ref.current?.toggle()}>
        {`${t('openPrefix')} ${size}`}
      </UaiButton>
      <UaiModal ref={ref} size={size} heading={t('title')}>
        <Content onClose={() => ref.current?.toggle()} />
      </UaiModal>
    </>
  );
};

export const Sizes = () => (
  <div style={{ display: 'flex', gap: 'var(--uai-spacing-md)' }}>
    {['fixed', 'dynamic'].map((size) => (
      <SizeExample key={size} size={size} />
    ))}
  </div>
);

// Opened on load, for the visual regression tests. The docs page does not render it, so it never opens over the docs.
export const Opened = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiModal open heading={t('title')}>
      <Content />
    </UaiModal>
  );
};

export const Events = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = React.useRef(null);
  const [status, setStatus] = React.useState(null);
  return (
    <>
      <UaiButton onClick={() => ref.current?.toggle()}>{t('openModal')}</UaiButton>
      <UaiTypo variant="body-base">{`${t('lastEventPrefix')} ${status ?? t('none')}`}</UaiTypo>
      <UaiModal ref={ref} heading={t('title')} onUaiModalChanged={(event) => setStatus(event.detail.modalStatus)}>
        <Content onClose={() => ref.current?.toggle()} />
      </UaiModal>
    </>
  );
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = React.useRef(null);
  return (
    <>
      <UaiButton onClick={() => ref.current?.toggle()}>{t('openModal')}</UaiButton>
      <UaiModal ref={ref} heading={t('title')}>
        <Content onClose={() => ref.current?.toggle()} />
      </UaiModal>
    </>
  );
};

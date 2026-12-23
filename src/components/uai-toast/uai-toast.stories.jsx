import React from 'react';
import {
  UaiButton,
  UaiModal,
  UaiThemeProvider,
  UaiToast,
  UaiToastContainer,
} from '../../../blip-ds-react/dist/components';
import { showToast } from '../../../blip-ds-react/dist/toast';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-toast.mdx';

const COPY = {
  en: {
    heading: 'Short, objective title without a period',
    message: 'Short text, preferably 1 line.',
    close: 'Close',
    changesSaved: 'Changes saved.',
    messageArchived: 'Message archived.',
    undo: 'Undo',
    unstableConnection: 'Unstable connection',
    delayedMessages: 'Some messages may be delayed.',
    viewStatus: 'View status',
    couldNotSave: 'Could not save.',
    notification: 'Notification',
    showToastBottom: 'Show toast (bottom)',
    showToastTop: 'Show toast (top)',
    positionPrefix: 'Position',
    conversationArchived: 'Conversation archived.',
    archiveConversation: 'Archive conversation',
    archivedPrefix: 'Archived:',
    save: 'Save',
    saved: 'Saved',
    contactSaved: 'Contact saved.',
    openModal: 'Open modal',
    editContact: 'Edit contact',
    modalDescription: 'Copy shows the toast while the modal is open; Save shows the toast and closes the modal.',
    linkCopied: 'Link copied.',
    copyLink: 'Copy link',
  },
  'pt-BR': {
    heading: 'Título curto e objetivo, sem ponto final',
    message: 'Texto curto, preferencialmente 1 linha.',
    close: 'Fechar',
    changesSaved: 'Alterações salvas.',
    messageArchived: 'Mensagem arquivada.',
    undo: 'Desfazer',
    unstableConnection: 'Conexão instável',
    delayedMessages: 'Algumas mensagens podem atrasar.',
    viewStatus: 'Ver status',
    couldNotSave: 'Não foi possível salvar.',
    notification: 'Notificação',
    showToastBottom: 'Mostrar toast (embaixo)',
    showToastTop: 'Mostrar toast (em cima)',
    positionPrefix: 'Posição',
    conversationArchived: 'Conversa arquivada.',
    archiveConversation: 'Arquivar conversa',
    archivedPrefix: 'Arquivadas:',
    save: 'Salvar',
    saved: 'Salvo',
    contactSaved: 'Contato salvo.',
    openModal: 'Abrir modal',
    editContact: 'Editar contato',
    modalDescription: 'Copiar mostra o toast com o modal aberto; Salvar mostra o toast e fecha o modal.',
    linkCopied: 'Link copiado.',
    copyLink: 'Copiar link',
  },
  es: {
    heading: 'Título corto y objetivo, sin punto final',
    message: 'Texto corto, preferiblemente de 1 línea.',
    close: 'Cerrar',
    changesSaved: 'Cambios guardados.',
    messageArchived: 'Mensaje archivado.',
    undo: 'Deshacer',
    unstableConnection: 'Conexión inestable',
    delayedMessages: 'Algunos mensajes pueden retrasarse.',
    viewStatus: 'Ver estado',
    couldNotSave: 'No se pudo guardar.',
    notification: 'Notificación',
    showToastBottom: 'Mostrar toast (abajo)',
    showToastTop: 'Mostrar toast (arriba)',
    positionPrefix: 'Posición',
    conversationArchived: 'Conversación archivada.',
    archiveConversation: 'Archivar conversación',
    archivedPrefix: 'Archivadas:',
    save: 'Guardar',
    saved: 'Guardado',
    contactSaved: 'Contacto guardado.',
    openModal: 'Abrir modal',
    editContact: 'Editar contacto',
    modalDescription: 'Copiar muestra el toast con el modal abierto; Guardar muestra el toast y cierra el modal.',
    linkCopied: 'Enlace copiado.',
    copyLink: 'Copiar enlace',
  },
};

export default {
  id: 'uai-components-toast',
  title: 'Components/Feedback/Toast',
  component: UaiToast,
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

const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--uai-spacing-md)',
  maxWidth: 'calc(var(--uai-width-dialog) + var(--uai-spacing-4xl))',
};
const row = { display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-xs)' };
const VARIANTS = ['system', 'info', 'success', 'warning', 'error'];
const POSITIONS = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'];

// The toasts of the static stories are shown in place, in a column, outside a container.
export const Playground = (args) => <UaiToast {...args} />;
Playground.args = {
  variant: 'system',
  heading: 'Short, objective title without a period',
  message: 'Short text, preferably 1 line.',
  open: true,
  closable: true,
  closeLabel: 'Close',
  actionLabel: '',
  duration: 0,
};
Playground.argTypes = {
  variant: { control: 'select', options: VARIANTS },
  heading: { control: 'text' },
  message: { control: 'text' },
  open: { control: 'boolean' },
  closable: { control: 'boolean' },
  closeLabel: { control: 'text' },
  actionLabel: { control: 'text' },
  duration: { control: 'number' },
};

export const Variants = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      {VARIANTS.map((variant) => (
        <UaiToast key={variant} variant={variant} heading={t('heading')} message={t('message')} closeLabel={t('close')} open />
      ))}
    </div>
  );
};

export const Content = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <UaiToast variant="success" message={t('changesSaved')} closeLabel={t('close')} open />
      <UaiToast variant="info" message={t('messageArchived')} actionLabel={t('undo')} closeLabel={t('close')} open />
      <UaiToast variant="warning" heading={t('unstableConnection')} closeLabel={t('close')} open>
        {t('delayedMessages')} <a href="https://status.blip.ai">{t('viewStatus')}</a>
      </UaiToast>
      <UaiToast variant="error" message={t('couldNotSave')} closable={false} open />
    </div>
  );
};

export const ShowToast = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={row}>
      {VARIANTS.map((variant) => (
        <UaiButton
          key={variant}
          variant="outline"
          color="content"
          onClick={() =>
            showToast({ variant, heading: `Toast ${variant}`, message: t('message'), duration: 5000, position: 'bottom-left' })
          }
        >
          {variant}
        </UaiButton>
      ))}
    </div>
  );
};

/**
 * Stack: with multiple toasts, older ones sit behind the newest, peeking out and slightly scaled down. Hover (or focus)
 * to expand the stack; all timers pause while expanded. The bottom bar shows the remaining time.
 */
export const Stack = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const countRef = React.useRef(0);
  const fire = (position) => {
    const variant = VARIANTS[countRef.current % VARIANTS.length];
    countRef.current += 1;
    showToast({ variant, heading: `${t('notification')} ${countRef.current}`, message: t('message'), duration: 8000, position });
  };
  return (
    <div style={row}>
      <UaiButton variant="solid" color="primary" onClick={() => fire('bottom-right')}>
        {t('showToastBottom')}
      </UaiButton>
      <UaiButton variant="outline" color="content" onClick={() => fire('top-right')}>
        {t('showToastTop')}
      </UaiButton>
    </div>
  );
};

export const Positions = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={row}>
      {POSITIONS.map((position) => (
        <UaiButton
          key={position}
          variant="outline"
          color="content"
          onClick={() => showToast({ variant: 'info', message: `${t('positionPrefix')} ${position}`, duration: 4000, position })}
        >
          {position}
        </UaiButton>
      ))}
    </div>
  );
};

export const WithAction = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [archived, setArchived] = React.useState(0);
  const archive = async () => {
    setArchived((count) => count + 1);
    const toast = await showToast({
      variant: 'system',
      message: t('conversationArchived'),
      actionLabel: t('undo'),
      duration: 6000,
    });
    toast.addEventListener('uaiToastAction', () => setArchived((count) => count - 1));
  };
  return (
    <div style={row}>
      <UaiButton onClick={archive}>{t('archiveConversation')}</UaiButton>
      <span>{`${t('archivedPrefix')} ${archived}`}</span>
    </div>
  );
};

export const Declarative = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <UaiButton onClick={() => setOpen(true)}>{t('save')}</UaiButton>
      <UaiToastContainer position="bottom-right">
        <UaiToast
          variant="success"
          heading={t('saved')}
          message={t('changesSaved')}
          closeLabel={t('close')}
          duration={4000}
          open={open}
          onUaiToastClose={() => setOpen(false)}
        />
      </UaiToastContainer>
    </>
  );
};

export const OverAModal = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [open, setOpen] = React.useState(false);
  const save = () => {
    showToast({ variant: 'success', message: t('contactSaved'), duration: 4000 });
    setOpen(false);
  };
  return (
    <>
      <UaiButton onClick={() => setOpen(true)}>{t('openModal')}</UaiButton>
      <UaiModal
        open={open}
        heading={t('editContact')}
        onUaiModalChanged={(event) => event.detail.modalStatus === 'closed' && setOpen(false)}
      >
        <p>{t('modalDescription')}</p>
        <UaiButton
          slot="footer"
          variant="outline"
          color="content"
          onClick={() => showToast({ variant: 'info', message: t('linkCopied'), duration: 4000 })}
        >
          {t('copyLink')}
        </UaiButton>
        <UaiButton slot="footer" onClick={save}>
          {t('save')}
        </UaiButton>
      </UaiModal>
    </>
  );
};

import React, { useState } from 'react';
import { UaiButton, UaiSwitch, UaiTextarea, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-textarea.mdx';

const COPY = {
  en: {
    default: 'Default',
    writeHere: 'Write here',
    helperMessage: 'Helper message',
    filled: 'Filled',
    orderDetails: 'Order details',
    error: 'Error',
    incompleteContent: 'Incomplete content',
    reviewContent: 'Review the entered content.',
    success: 'Success',
    confirmedInfo: 'Confirmed information',
    contentConfirmed: 'Content confirmed.',
    disabled: 'Disabled',
    unavailableContent: 'Unavailable content',
    readonly: 'Read-only',
    referenceContent: 'Reference content',
    sharedSizes: 'Shared sizes',
    short: 'Short',
    medium: 'Medium',
    fluidHeight: 'Fluid height with three initial rows',
    description: 'Description',
    limitedHeight: 'Limited height and internal scrolling',
    observations: 'Observations',
    manualResize: 'Manual resizing',
    longText: 'The customer asked to change the delivery address, confirm the new date, and receive the invoice by email. ',
    resizeSwitch: 'Allow manual resizing',
    notes: 'Notes',
    requiredDescription: 'Enter the description.',
    describeDetails: 'Describe the required details.',
    submit: 'Submit',
    reset: 'Reset',
    submittedPrefix: 'Submitted:',
    nothingSubmitted: 'Nothing submitted yet.',
    message: 'Message',
    writeAndEnter: 'Write and press Enter',
    noEventsYet: 'No events yet.',
    comment: 'Comment',
    commentPlaceholder: 'Tell us what you thought of the service',
    commentHelper: 'Your comment helps us improve the service.',
    requiredComment: 'Write a comment.',
    sendComment: 'Send comment',
    commentSent: 'Comment sent.',
  },
  'pt-BR': {
    default: 'Padrão',
    writeHere: 'Escreva aqui',
    helperMessage: 'Mensagem de ajuda',
    filled: 'Preenchido',
    orderDetails: 'Detalhes do pedido',
    error: 'Erro',
    incompleteContent: 'Conteúdo incompleto',
    reviewContent: 'Revise o conteúdo informado.',
    success: 'Sucesso',
    confirmedInfo: 'Informações confirmadas',
    contentConfirmed: 'Conteúdo confirmado.',
    disabled: 'Desabilitado',
    unavailableContent: 'Conteúdo indisponível',
    readonly: 'Somente leitura',
    referenceContent: 'Conteúdo para consulta',
    sharedSizes: 'Tamanhos compartilhados',
    short: 'Curto',
    medium: 'Médio',
    fluidHeight: 'Altura fluida com três linhas iniciais',
    description: 'Descrição',
    limitedHeight: 'Altura limitada e rolagem interna',
    observations: 'Observações',
    manualResize: 'Redimensionamento manual',
    longText: 'O cliente pediu para trocar o endereço de entrega, confirmar a nova data e receber a nota fiscal por e-mail. ',
    resizeSwitch: 'Permitir redimensionamento manual',
    notes: 'Anotações',
    requiredDescription: 'Informe a descrição.',
    describeDetails: 'Descreva os detalhes necessários.',
    submit: 'Enviar',
    reset: 'Restaurar',
    submittedPrefix: 'Enviado:',
    nothingSubmitted: 'Nada enviado ainda.',
    message: 'Mensagem',
    writeAndEnter: 'Escreva e pressione Enter',
    noEventsYet: 'Nenhum evento ainda.',
    comment: 'Comentário',
    commentPlaceholder: 'Conte o que achou do atendimento',
    commentHelper: 'Seu comentário ajuda a melhorar o atendimento.',
    requiredComment: 'Escreva um comentário.',
    sendComment: 'Enviar comentário',
    commentSent: 'Comentário enviado.',
  },
  es: {
    default: 'Predeterminado',
    writeHere: 'Escribe aquí',
    helperMessage: 'Mensaje de ayuda',
    filled: 'Completado',
    orderDetails: 'Detalles del pedido',
    error: 'Error',
    incompleteContent: 'Contenido incompleto',
    reviewContent: 'Revisa el contenido ingresado.',
    success: 'Éxito',
    confirmedInfo: 'Información confirmada',
    contentConfirmed: 'Contenido confirmado.',
    disabled: 'Deshabilitado',
    unavailableContent: 'Contenido no disponible',
    readonly: 'Solo lectura',
    referenceContent: 'Contenido de consulta',
    sharedSizes: 'Tamaños compartidos',
    short: 'Corto',
    medium: 'Mediano',
    fluidHeight: 'Altura fluida con tres filas iniciales',
    description: 'Descripción',
    limitedHeight: 'Altura limitada y desplazamiento interno',
    observations: 'Observaciones',
    manualResize: 'Redimensionamiento manual',
    longText: 'El cliente pidió cambiar la dirección de entrega, confirmar la nueva fecha y recibir la factura por correo. ',
    resizeSwitch: 'Permitir redimensionamiento manual',
    notes: 'Notas',
    requiredDescription: 'Ingresa la descripción.',
    describeDetails: 'Describe los detalles necesarios.',
    submit: 'Enviar',
    reset: 'Restablecer',
    submittedPrefix: 'Enviado:',
    nothingSubmitted: 'Nada enviado aún.',
    message: 'Mensaje',
    writeAndEnter: 'Escribe y presiona Enter',
    noEventsYet: 'Ningún evento aún.',
    comment: 'Comentario',
    commentPlaceholder: 'Cuéntanos qué te pareció la atención',
    commentHelper: 'Tu comentario ayuda a mejorar la atención.',
    requiredComment: 'Escribe un comentario.',
    sendComment: 'Enviar comentario',
    commentSent: 'Comentario enviado.',
  },
};

export default {
  id: 'uai-components-textarea',
  title: 'Components/Text Editors/Text Area',
  component: UaiTextarea,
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

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(var(--uai-width-panel), 1fr))',
  gap: 'var(--uai-spacing-lg)',
  alignItems: 'start',
};
const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--uai-spacing-md)',
  maxWidth: 'var(--uai-width-dialog)',
};
const caption = {
  fontFamily: 'monospace',
  fontSize: 'var(--uai-caption-font-size)',
  color: 'var(--uai-content-secondary)',
};

export const Playground = (args) => <UaiTextarea {...args} />;

Playground.args = {
  label: 'Description',
  placeholder: 'Write here',
  helperMessage: 'Include the important details.',
  errorMessage: 'Review the entered content.',
  successMessage: 'Content confirmed.',
  size: 'medium',
  autoResize: true,
  resizable: false,
  danger: false,
  success: false,
  disabled: false,
  readonly: false,
  required: false,
  counterLength: false,
  maxlength: 500,
};

Playground.argTypes = {
  label: { description: 'Label above the field.', control: 'text' },
  placeholder: { description: 'Example of expected text. Does not replace the label.', control: 'text' },
  helperMessage: { description: 'Helper message below the field.', control: 'text' },
  errorMessage: { description: 'Message shown when `danger` is active.', control: 'text' },
  successMessage: { description: 'Message shown when `success` is active.', control: 'text' },
  size: {
    description: 'Minimum height of the control; short starts with one row and medium with three.',
    options: ['short', 'medium'],
    control: { type: 'select' },
  },
  rows: { description: 'Initial number of rows; when set, overrides the default for size.', control: 'number' },
  autoResize: { description: 'Grows the height automatically as content increases.', control: 'boolean' },
  resizable: { description: 'Allows manual vertical resizing. Takes precedence over `autoResize`.', control: 'boolean' },
  minHeight: { description: 'Optional minimum height, in pixels.', control: 'number' },
  maxHeight: { description: 'Optional maximum height, in pixels.', control: 'number' },
  danger: { description: 'Error state. Takes priority over `success`.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: { description: 'Disables the field and removes it from form submission.', control: 'boolean' },
  readonly: { description: 'Allows selecting and copying without editing.', control: 'boolean' },
  required: { description: 'Blocks form submission when the field is empty.', control: 'boolean' },
  counterLength: { description: 'Displays character count and `maxlength`.', control: 'boolean' },
  maxlength: { description: 'Maximum number of characters.', control: 'number' },
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={grid}>
      <UaiTextarea label={t('default')} placeholder={t('writeHere')} helperMessage={t('helperMessage')} />
      <UaiTextarea label={t('filled')} value={t('orderDetails')} helperMessage={t('helperMessage')} />
      <UaiTextarea label={t('error')} value={t('incompleteContent')} danger errorMessage={t('reviewContent')} />
      <UaiTextarea label={t('success')} value={t('confirmedInfo')} success successMessage={t('contentConfirmed')} />
      <UaiTextarea label={t('disabled')} value={t('unavailableContent')} disabled helperMessage={t('helperMessage')} />
      <UaiTextarea label={t('readonly')} value={t('referenceContent')} readonly helperMessage={t('helperMessage')} />
    </div>
  );
};

export const Heights = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <div>
        <div style={caption}>{t('sharedSizes')}</div>
        <UaiTextarea label={t('short')} size="short" />
        <UaiTextarea label={t('medium')} size="medium" />
      </div>
      <div>
        <div style={caption}>{t('fluidHeight')}</div>
        <UaiTextarea label={t('description')} rows={3} />
      </div>
      <div>
        <div style={caption}>{t('limitedHeight')}</div>
        <UaiTextarea label={t('observations')} rows={3} maxHeight={160} />
      </div>
      <div>
        <div style={caption}>{t('manualResize')}</div>
        <UaiTextarea label={t('notes')} resizable />
      </div>
    </div>
  );
};

/** Long text with `resizable`: drag the corner to change the height. Turning it off goes back to automatic height. */
export const Resizable = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [resizable, setResizable] = useState(true);
  return (
    <div style={column}>
      <UaiSwitch
        name="resizable"
        label={t('resizeSwitch')}
        checked={resizable}
        onUaiChange={(event) => setResizable(event.detail.checked)}
      />
      <UaiTextarea label={t('notes')} value={t('longText').repeat(10).trim()} rows={4} resizable={resizable} />
    </div>
  );
};

export const Form = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [sent, setSent] = useState(null);
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
      }}
    >
      <UaiTextarea
        label={t('description')}
        name="description"
        rows={3}
        required
        requiredErrorMessage={t('requiredDescription')}
        helperMessage={t('describeDetails')}
      />
      <UaiTextarea label={t('observations')} inputName="notes" rows={2} />
      <div style={{ display: 'flex', gap: 'var(--uai-spacing-xs)' }}>
        <UaiButton type="submit">{t('submit')}</UaiButton>
        <UaiButton type="reset" variant="outline" color="content">
          {t('reset')}
        </UaiButton>
      </div>
      <div style={caption}>{sent ? `${t('submittedPrefix')} ${sent}` : t('nothingSubmitted')}</div>
    </form>
  );
};

export const Events = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [log, setLog] = useState([]);
  const add = (name) => (event) =>
    setLog((items) =>
      [`${name}${event.detail && event.detail.value !== undefined ? `: ${event.detail.value}` : ''}`, ...items].slice(
        0,
        6,
      ),
    );
  return (
    <div style={column}>
      <UaiTextarea
        label={t('message')}
        placeholder={t('writeAndEnter')}
        onUaiChange={add('uaiChange')}
        onUaiFocus={add('uaiFocus')}
        onUaiOnBlur={add('uaiOnBlur')}
        onUaiSubmit={add('uaiSubmit')}
      />
      <div style={caption}>
        {log.length ? log.map((item, index) => <div key={index}>{item}</div>) : t('noEventsYet')}
      </div>
    </div>
  );
};

const usageSource = `import React, { useState } from 'react';
import { UaiButton, UaiTextarea, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function FeedbackForm() {
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <UaiThemeProvider theme="light">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
        <UaiTextarea
          label="Comment"
          name="comment"
          placeholder="Tell us what you thought of the service"
          helperMessage="Your comment helps us improve the service."
          value={comment}
          maxlength={280}
          counterLength
          required
          requiredErrorMessage="Write a comment."
          onUaiChange={(event) => setComment(event.detail.value)}
        />
        <UaiButton type="submit">Send comment</UaiButton>
        {sent && <span>Comment sent.</span>}
      </form>
    </UaiThemeProvider>
  );
}`;

/**
 * Complete React example: controlled text area with counter and native validation inside a form.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [comment, setComment] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form onSubmit={handleSubmit} style={column}>
      <UaiTextarea
        label={t('comment')}
        name="comment"
        placeholder={t('commentPlaceholder')}
        helperMessage={t('commentHelper')}
        value={comment}
        maxlength={280}
        counterLength
        required
        requiredErrorMessage={t('requiredComment')}
        onUaiChange={(event) => setComment(event.detail.value)}
      />
      <UaiButton type="submit">{t('sendComment')}</UaiButton>
      {sent && <span style={caption}>{t('commentSent')}</span>}
    </form>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

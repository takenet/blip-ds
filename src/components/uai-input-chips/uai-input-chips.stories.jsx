import React, { useRef, useState } from 'react';
import { UaiButton, UaiInputChips, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-input-chips.mdx';

const COPY = {
  en: {
    emptyLabel: 'Empty',
    filledLabel: 'Filled',
    errorLabel: 'Error',
    successLabel: 'Success',
    disabledLabel: 'Disabled',
    readonlyLabel: 'Read-only',
    placeholderEnter: 'Type and press Enter',
    helperMessage: 'Helper message',
    reviewTags: 'Review the tags.',
    tagsSaved: 'Tags saved.',
    tagsLabel: 'Tags',
    manyTagsLabel: 'Many tags',
    guestsLabel: 'Guests',
    emailError: 'Review the highlighted emails.',
    emailHelper: 'Separate emails with a comma or semicolon.',
    checkIsValid: 'Check with isValid()',
    nothingChecked: 'Nothing checked yet.',
    upToThree: 'Up to three tags',
    upToThreeHelper: 'Choose up to three tags.',
    limitReached: 'Limit reached.',
    moreTagsFit: 'More tags can still be added.',
    requiredTag: 'Add at least one tag.',
    submit: 'Submit',
    reset: 'Reset',
    nothingSent: 'Nothing submitted yet.',
    noEvents: 'No events yet.',
    invitePeople: 'Invite people',
    emailPlaceholder: 'name@company.com',
    inviteHelper: 'Separate emails with a comma or press Enter.',
    requiredEmail: 'Add at least one email.',
    sendInvites: 'Send invites',
    invitesFor: 'Invites for:',
  },
  'pt-BR': {
    emptyLabel: 'Vazio',
    filledLabel: 'Preenchido',
    errorLabel: 'Erro',
    successLabel: 'Sucesso',
    disabledLabel: 'Desabilitado',
    readonlyLabel: 'Somente leitura',
    placeholderEnter: 'Digite e pressione Enter',
    helperMessage: 'Mensagem de ajuda',
    reviewTags: 'Revise as tags.',
    tagsSaved: 'Tags salvas.',
    tagsLabel: 'Tags',
    manyTagsLabel: 'Muitas tags',
    guestsLabel: 'Convidados',
    emailError: 'Revise os e-mails destacados.',
    emailHelper: 'Separe os e-mails por vírgula ou ponto e vírgula.',
    checkIsValid: 'Verificar com isValid()',
    nothingChecked: 'Nada verificado ainda.',
    upToThree: 'Até três tags',
    upToThreeHelper: 'Escolha até três tags.',
    limitReached: 'Limite atingido.',
    moreTagsFit: 'Ainda cabem tags.',
    requiredTag: 'Adicione pelo menos uma tag.',
    submit: 'Enviar',
    reset: 'Restaurar',
    nothingSent: 'Nada enviado ainda.',
    noEvents: 'Nenhum evento ainda.',
    invitePeople: 'Convidar pessoas',
    emailPlaceholder: 'nome@empresa.com',
    inviteHelper: 'Separe os e-mails por vírgula ou pressione Enter.',
    requiredEmail: 'Adicione pelo menos um e-mail.',
    sendInvites: 'Enviar convites',
    invitesFor: 'Convites para:',
  },
  es: {
    emptyLabel: 'Vacío',
    filledLabel: 'Completado',
    errorLabel: 'Error',
    successLabel: 'Éxito',
    disabledLabel: 'Deshabilitado',
    readonlyLabel: 'Solo lectura',
    placeholderEnter: 'Escribe y presiona Enter',
    helperMessage: 'Mensaje de ayuda',
    reviewTags: 'Revisa las etiquetas.',
    tagsSaved: 'Etiquetas guardadas.',
    tagsLabel: 'Etiquetas',
    manyTagsLabel: 'Muchas etiquetas',
    guestsLabel: 'Invitados',
    emailError: 'Revisa los correos destacados.',
    emailHelper: 'Separa los correos con coma o punto y coma.',
    checkIsValid: 'Verificar con isValid()',
    nothingChecked: 'Nada verificado aún.',
    upToThree: 'Hasta tres etiquetas',
    upToThreeHelper: 'Elige hasta tres etiquetas.',
    limitReached: 'Límite alcanzado.',
    moreTagsFit: 'Aún caben más etiquetas.',
    requiredTag: 'Agrega al menos una etiqueta.',
    submit: 'Enviar',
    reset: 'Restablecer',
    nothingSent: 'Nada enviado aún.',
    noEvents: 'Ningún evento aún.',
    invitePeople: 'Invitar personas',
    emailPlaceholder: 'nombre@empresa.com',
    inviteHelper: 'Separa los correos con coma o presiona Enter.',
    requiredEmail: 'Agrega al menos un correo.',
    sendInvites: 'Enviar invitaciones',
    invitesFor: 'Invitaciones para:',
  },
};

export default {
  id: 'uai-components-input-chips',
  title: 'Components/Inputs/Input Chips',
  component: UaiInputChips,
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
const row = { display: 'flex', gap: 'var(--uai-spacing-xs)' };
const caption = {
  fontFamily: 'monospace',
  fontSize: 'var(--uai-caption-font-size)',
  color: 'var(--uai-content-secondary)',
};

/**
 * Test all properties.
 */
export const Playground = (args) => <UaiInputChips {...args} />;

Playground.args = {
  label: 'Tags',
  'aria-label': '',
  chips: ['design', 'product'],
  value: '',
  type: 'text',
  placeholder: 'Type and press Enter',
  size: 'medium',
  language: 'en_US',
  duplicated: false,
  blurCreation: false,
  helperMessage: 'Separate tags with a comma, semicolon, or Enter.',
  errorMessage: 'Review the tags.',
  successMessage: 'Tags saved.',
  emailErrorMessage: '',
  requiredErrorMessage: 'Add at least one tag.',
  maxlength: undefined,
  maxChipsLength: undefined,
  counterLength: false,
  icon: '',
  danger: false,
  success: false,
  disabled: false,
  readonly: false,
  required: false,
};

Playground.argTypes = {
  label: {
    description: 'Label above the field. There is no default label: without `label`, provide `aria-label`.',
    control: 'text',
  },
  'aria-label': {
    description: 'Accessible name when there is no visible `label` or when context requires more specific wording.',
    control: 'text',
  },
  chips: {
    description: 'Field chips, as an array or JSON array string (`\'["ana", "bia"]\'`).',
    control: 'object',
  },
  value: { description: 'Typed text that has not yet been converted into a chip.', control: 'text' },
  type: {
    table: { defaultValue: { summary: 'text' } },
    description: 'With `email`, non-email chips display error styling and mark the field invalid.',
    options: ['text', 'email'],
    control: { type: 'select' },
  },
  placeholder: { description: 'Placeholder text in the typing input.', control: 'text' },
  size: {
    table: { defaultValue: { summary: 'medium' } },
    description: 'Minimum height of the field. The field grows as chips wrap onto new lines.',
    options: ['short', 'medium'],
    control: { type: 'select' },
  },
  language: {
    table: { defaultValue: { summary: 'pt_BR' } },
    description: 'Language of default texts (remove button label and email/required messages).',
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: { type: 'select' },
  },
  delimiters: {
    table: { defaultValue: { summary: '/,|;/' } },
    description: 'Regular expression that splits typed or pasted text into multiple chips.',
    control: false,
  },
  duplicated: { description: 'Allows duplicate chips (case-insensitive).', control: 'boolean' },
  blurCreation: { description: 'Creates a chip from the typed text on blur.', control: 'boolean' },
  helperMessage: { description: 'Helper message below the field.', control: 'text' },
  errorMessage: { description: 'Message shown with `danger`.', control: 'text' },
  successMessage: { description: 'Message shown with `success`.', control: 'text' },
  emailErrorMessage: {
    description: 'Message when `type="email"` and any chip is invalid. Defaults to the localized message when omitted.',
    control: 'text',
  },
  requiredErrorMessage: {
    description: 'Message when `required` and empty. Defaults to the localized message when omitted.',
    control: 'text',
  },
  maxlength: { description: 'Maximum character count in the typing input.', control: 'number' },
  maxChipsLength: {
    description: 'Maximum number of chips. Once reached, the typing input is hidden.',
    control: 'number',
  },
  counterLength: { description: 'Displays the `chips/max` counter (use with `maxChipsLength`).', control: 'boolean' },
  icon: { description: 'Name of a UaiIcon displayed before the chips.', control: 'text' },
  danger: { description: 'Error state. Takes precedence over `success`.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: { description: 'Disables the field, hides remove buttons, and excludes chips from form submission.', control: 'boolean' },
  readonly: { description: 'Displays chips without allowing addition or removal.', control: 'boolean' },
  required: { description: 'Blocks form submission when there are no chips.', control: 'boolean' },
  name: { description: 'Form field name. Each chip is submitted as an entry.', control: 'text' },
  inputName: { description: 'Legacy form field name, alias for `name`.', control: 'text' },
  dataTest: { description: 'Value of `data-test` on the field for automated tests.', control: 'text' },
  dtButtonClose: { description: 'Value of `data-test` on each remove button.', control: 'text' },
  height: {
    table: { category: 'deprecated' },
    description: 'Deprecated with no effect: the field grows with chips starting from `size`.',
    control: false,
  },
  maxHeight: {
    table: { category: 'deprecated' },
    description: 'Deprecated with no effect: the field grows with chips starting from `size`.',
    control: false,
  },
  disableSubmit: {
    table: { category: 'deprecated' },
    description: 'Deprecated with no effect, matching legacy behavior.',
    control: false,
  },
};

/**
 * Field states in both themes.
 */
export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiInputChips
        label={translate(COPY, 'emptyLabel', locale)}
        placeholder={translate(COPY, 'placeholderEnter', locale)}
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputChips
        label={translate(COPY, 'filledLabel', locale)}
        chips={['design', 'product']}
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputChips
        label={translate(COPY, 'errorLabel', locale)}
        chips={['design', 'product']}
        danger
        errorMessage={translate(COPY, 'reviewTags', locale)}
      />
      <UaiInputChips
        label={translate(COPY, 'successLabel', locale)}
        chips={['design', 'product']}
        success
        successMessage={translate(COPY, 'tagsSaved', locale)}
      />
      <UaiInputChips
        label={translate(COPY, 'disabledLabel', locale)}
        chips={['design', 'product']}
        disabled
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputChips
        label={translate(COPY, 'readonlyLabel', locale)}
        chips={['design', 'product']}
        readonly
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
    </div>
  );
};

/**
 * `short` and `medium` (default) sizes. Size sets the minimum height: with more chips, the field expands.
 */
export const Sizes = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      {['short', 'medium'].map((size) => (
        <div key={size} style={column}>
          <div style={caption}>size="{size}"</div>
          <UaiInputChips size={size} label={translate(COPY, 'tagsLabel', locale)} chips={['design']} />
          <UaiInputChips
            size={size}
            label={translate(COPY, 'manyTagsLabel', locale)}
            chips={['design', 'product', 'research', 'content', 'engineering', 'data', 'support', 'sales']}
          />
        </div>
      ))}
    </div>
  );
};

/**
 * With `type="email"`, non-email chips show error styling. Blur the field to see the message.
 */
export const Email = () => {
  const locale = useStorybookLocale();
  const field = useRef(null);
  const [valid, setValid] = useState(null);
  return (
    <div style={column}>
      <UaiInputChips
        ref={field}
        type="email"
        label={translate(COPY, 'guestsLabel', locale)}
        chips={['ana@blip.ai', 'bia']}
        emailErrorMessage={translate(COPY, 'emailError', locale)}
        helperMessage={translate(COPY, 'emailHelper', locale)}
      />
      <div style={row}>
        <UaiButton variant="outline" color="content" onUaiClick={async () => setValid(await field.current.isValid())}>
          {translate(COPY, 'checkIsValid', locale)}
        </UaiButton>
      </div>
      <div style={caption}>{valid === null ? translate(COPY, 'nothingChecked', locale) : `isValid(): ${valid}`}</div>
    </div>
  );
};

/**
 * `maxChipsLength` caps the number of chips and `counterLength` shows the count. Once reached, the input hides
 * and `uaiExtendedQuantityInput` is emitted.
 */
export const Limit = () => {
  const locale = useStorybookLocale();
  const [full, setFull] = useState(false);
  return (
    <div style={column}>
      <UaiInputChips
        label={translate(COPY, 'upToThree', locale)}
        chips={['design']}
        maxChipsLength={3}
        counterLength
        helperMessage={translate(COPY, 'upToThreeHelper', locale)}
        onUaiExtendedQuantityInput={(event) => setFull(event.detail.value)}
      />
      <div style={caption}>{full ? translate(COPY, 'limitReached', locale) : translate(COPY, 'moreTagsFit', locale)}</div>
    </div>
  );
};

/**
 * Native form: with `name`, each chip is submitted as an entry (`FormData.getAll`). With no chips, nothing is sent.
 * Reset restores the initial chips.
 */
export const Form = () => {
  const locale = useStorybookLocale();
  const [sent, setSent] = useState(null);
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(JSON.stringify(new FormData(event.currentTarget).getAll('tags')));
      }}
    >
      <UaiInputChips
        name="tags"
        label={translate(COPY, 'tagsLabel', locale)}
        chips={['design', 'product']}
        required
        requiredErrorMessage={translate(COPY, 'requiredTag', locale)}
      />
      <div style={row}>
        <UaiButton type="submit">{translate(COPY, 'submit', locale)}</UaiButton>
        <UaiButton type="reset" variant="outline" color="content">
          {translate(COPY, 'reset', locale)}
        </UaiButton>
      </div>
      <div style={caption}>{sent ? `getAll('tags'): ${sent}` : translate(COPY, 'nothingSent', locale)}</div>
    </form>
  );
};

/**
 * Events emitted when typing, creating, removing, focusing, and blurring, plus `add()`, `get()`, and `clear()`.
 */
export const Events = () => {
  const locale = useStorybookLocale();
  const field = useRef(null);
  const [log, setLog] = useState([]);
  const push = (entry) => setLog((items) => [entry, ...items].slice(0, 8));
  const add = (name) => (event) => {
    const { detail } = event;
    let text = '';
    if (Array.isArray(detail)) text = `: ${JSON.stringify(detail)}`;
    else if (detail && detail.data) text = `: ${JSON.stringify(detail.data)}`;
    else if (detail && detail.value !== undefined) text = `: ${JSON.stringify(detail.value)}`;
    push(`${name}${text}`);
  };
  return (
    <div style={column}>
      <UaiInputChips
        ref={field}
        label={translate(COPY, 'tagsLabel', locale)}
        maxChipsLength={4}
        onUaiChange={add('uaiChange')}
        onUaiChangeChips={add('uaiChangeChips')}
        onUaiInputChipsFocus={add('uaiInputChipsFocus')}
        onUaiBlur={add('uaiBlur')}
        onUaiInputChipsInput={add('uaiInputChipsInput')}
        onUaiExtendedQuantityInput={add('uaiExtendedQuantityInput')}
        onUaiSubmit={add('uaiSubmit')}
      />
      <div style={row}>
        <UaiButton variant="outline" color="content" onUaiClick={() => field.current.add('carla')}>
          add(&apos;carla&apos;)
        </UaiButton>
        <UaiButton
          variant="outline"
          color="content"
          onUaiClick={async () => push(`get(): ${JSON.stringify(await field.current.get())}`)}
        >
          get()
        </UaiButton>
        <UaiButton variant="text" color="content" onUaiClick={() => field.current.clear()}>
          clear()
        </UaiButton>
      </div>
      <div style={caption}>
        {log.length ? log.map((item, index) => <div key={index}>{item}</div>) : translate(COPY, 'noEvents', locale)}
      </div>
    </div>
  );
};

const usageSource = `import React, { useState } from 'react';
import { UaiButton, UaiInputChips, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function InviteForm() {
  const [emails, setEmails] = useState([]);
  const [sent, setSent] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(new FormData(event.currentTarget).getAll('emails'));
  };

  return (
    <UaiThemeProvider theme="light">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
        <UaiInputChips
          type="email"
          name="emails"
          label="Invite people"
          placeholder="name@company.com"
          helperMessage="Separate emails with a comma or press Enter."
          chips={emails}
          required
          requiredErrorMessage="Add at least one email."
          emailErrorMessage="Review the highlighted emails."
          onUaiChangeChips={(event) => setEmails([...event.detail.data])}
        />
        <UaiButton type="submit">Send invites</UaiButton>
        {sent.length > 0 && <span>Invites for: {sent.join(', ')}</span>}
      </form>
    </UaiThemeProvider>
  );
}`;

/**
 * Inviting people by email with state-controlled chips. Each email is submitted as an entry of `emails`
 * (`FormData.getAll`).
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [emails, setEmails] = useState([]);
  const [sent, setSent] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(new FormData(event.currentTarget).getAll('emails'));
  };

  return (
    <form onSubmit={handleSubmit} style={column}>
      <UaiInputChips
        type="email"
        name="emails"
        label={translate(COPY, 'invitePeople', locale)}
        placeholder={translate(COPY, 'emailPlaceholder', locale)}
        helperMessage={translate(COPY, 'inviteHelper', locale)}
        chips={emails}
        required
        requiredErrorMessage={translate(COPY, 'requiredEmail', locale)}
        emailErrorMessage={translate(COPY, 'emailError', locale)}
        onUaiChangeChips={(event) => setEmails([...event.detail.data])}
      />
      <UaiButton type="submit">{translate(COPY, 'sendInvites', locale)}</UaiButton>
      {sent.length > 0 && (
        <span style={caption}>
          {translate(COPY, 'invitesFor', locale)} {sent.join(', ')}
        </span>
      )}
    </form>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

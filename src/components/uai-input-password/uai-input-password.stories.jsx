import React, { useState } from 'react';
import { UaiButton, UaiInputPassword, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-input-password.mdx';

const COPY = {
  en: {
    defaultLabel: 'Default',
    filledLabel: 'Filled',
    errorLabel: 'Error',
    successLabel: 'Success',
    disabledLabel: 'Disabled',
    readonlyLabel: 'Read-only',
    enterPassword: 'Enter your password',
    helperMessage: 'Helper message',
    reviewPassword: 'Review the password entered.',
    passwordConfirmed: 'Password confirmed.',
    shortLabel: 'Short',
    shortPlaceholder: 'Short field',
    mediumLabel: 'Medium',
    mediumPlaceholder: 'Medium field',
    strengthNone: 'Not provided',
    strengthLow: 'Low',
    strengthMedium: 'Medium',
    strengthHigh: 'High',
    passwordLabel: 'Password',
    requiredPassword: 'Enter the password.',
    min8Chars: 'Use at least 8 characters.',
    accountPasswordHelper: 'Use your account password.',
    confirmationLabel: 'Confirmation',
    submit: 'Submit',
    reset: 'Reset',
    submitted: 'Submitted:',
    nothingSent: 'Nothing submitted yet.',
    typeAndEnter: 'Type and press Enter',
    noEvents: 'No events yet.',
    newPassword: 'New password',
    savePassword: 'Save password',
    passwordSaved: 'Password saved.',
  },
  'pt-BR': {
    defaultLabel: 'Padrão',
    filledLabel: 'Preenchido',
    errorLabel: 'Erro',
    successLabel: 'Sucesso',
    disabledLabel: 'Desabilitado',
    readonlyLabel: 'Somente leitura',
    enterPassword: 'Digite sua senha',
    helperMessage: 'Mensagem de ajuda',
    reviewPassword: 'Revise a senha informada.',
    passwordConfirmed: 'Senha confirmada.',
    shortLabel: 'Curta',
    shortPlaceholder: 'Campo curto',
    mediumLabel: 'Média',
    mediumPlaceholder: 'Campo médio',
    strengthNone: 'Não informada',
    strengthLow: 'Baixa',
    strengthMedium: 'Média',
    strengthHigh: 'Alta',
    passwordLabel: 'Senha',
    requiredPassword: 'Informe a senha.',
    min8Chars: 'Use pelo menos 8 caracteres.',
    accountPasswordHelper: 'Use a senha da sua conta.',
    confirmationLabel: 'Confirmação',
    submit: 'Enviar',
    reset: 'Restaurar',
    submitted: 'Enviado:',
    nothingSent: 'Nada enviado ainda.',
    typeAndEnter: 'Digite e pressione Enter',
    noEvents: 'Nenhum evento ainda.',
    newPassword: 'Nova senha',
    savePassword: 'Salvar senha',
    passwordSaved: 'Senha salva.',
  },
  es: {
    defaultLabel: 'Predeterminado',
    filledLabel: 'Completado',
    errorLabel: 'Error',
    successLabel: 'Éxito',
    disabledLabel: 'Deshabilitado',
    readonlyLabel: 'Solo lectura',
    enterPassword: 'Ingresa tu contraseña',
    helperMessage: 'Mensaje de ayuda',
    reviewPassword: 'Revisa la contraseña ingresada.',
    passwordConfirmed: 'Contraseña confirmada.',
    shortLabel: 'Corta',
    shortPlaceholder: 'Campo corto',
    mediumLabel: 'Mediana',
    mediumPlaceholder: 'Campo mediano',
    strengthNone: 'No informada',
    strengthLow: 'Baja',
    strengthMedium: 'Media',
    strengthHigh: 'Alta',
    passwordLabel: 'Contraseña',
    requiredPassword: 'Ingresa la contraseña.',
    min8Chars: 'Usa al menos 8 caracteres.',
    accountPasswordHelper: 'Usa la contraseña de tu cuenta.',
    confirmationLabel: 'Confirmación',
    submit: 'Enviar',
    reset: 'Restablecer',
    submitted: 'Enviado:',
    nothingSent: 'Nada enviado aún.',
    typeAndEnter: 'Escribe y presiona Enter',
    noEvents: 'Ningún evento aún.',
    newPassword: 'Nueva contraseña',
    savePassword: 'Guardar contraseña',
    passwordSaved: 'Contraseña guardada.',
  },
};

export default {
  id: 'uai-components-input-password',
  title: 'Components/Inputs/Input Password',
  component: UaiInputPassword,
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

export const Playground = (args) => <UaiInputPassword {...args} />;

Playground.args = {
  label: 'Password',
  placeholder: 'Enter your password',
  helperMessage: 'Use your account password.',
  errorMessage: 'Review the password entered.',
  successMessage: 'Password confirmed.',
  size: 'medium',
  autoComplete: 'new-password',
  openEyes: false,
  showStrength: false,
  strengthLevel: 'none',
  danger: false,
  success: false,
  disabled: false,
  readonly: false,
  required: false,
  maxlength: 128,
  minlength: 8,
};

Playground.argTypes = {
  label: { description: 'Label above the field.', control: 'text' },
  placeholder: { description: 'Example of expected input. Does not replace the label.', control: 'text' },
  helperMessage: { description: 'Helper message below the field.', control: 'text' },
  errorMessage: { description: 'Message shown with `danger`.', control: 'text' },
  successMessage: { description: 'Message shown with `success`.', control: 'text' },
  size: {
    description: 'Field height shared with other UAI inputs.',
    options: ['short', 'medium'],
    control: { type: 'select' },
  },
  autoComplete: {
    description: 'Autocomplete hint used when the password is revealed.',
    options: ['off', 'current-password', 'new-password'],
    control: { type: 'select' },
  },
  openEyes: { description: 'Controls whether the password is visible.', control: 'boolean' },
  showStrength: { description: 'Shows the strength indicator provided by the consumer.', control: 'boolean' },
  strengthLevel: {
    description: 'Visual strength level provided by the consumer; not calculated by the component.',
    options: ['none', 'low', 'medium', 'high'],
    control: { type: 'select' },
  },
  danger: { description: 'Error state. Takes precedence over `success`.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: { description: 'Disables the field and excludes it from form submission.', control: 'boolean' },
  readonly: { description: 'Allows selecting and copying without editing.', control: 'boolean' },
  required: { description: 'Blocks form submission when the field is empty.', control: 'boolean' },
  minlength: { description: 'Minimum character count.', control: 'number' },
  maxlength: { description: 'Maximum character count.', control: 'number' },
};

export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiInputPassword
        label={translate(COPY, 'defaultLabel', locale)}
        placeholder={translate(COPY, 'enterPassword', locale)}
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputPassword
        label={translate(COPY, 'filledLabel', locale)}
        value="example-password"
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputPassword
        label={translate(COPY, 'errorLabel', locale)}
        value="example-password"
        danger
        errorMessage={translate(COPY, 'reviewPassword', locale)}
      />
      <UaiInputPassword
        label={translate(COPY, 'successLabel', locale)}
        value="example-password"
        success
        successMessage={translate(COPY, 'passwordConfirmed', locale)}
      />
      <UaiInputPassword
        label={translate(COPY, 'disabledLabel', locale)}
        value="example-password"
        disabled
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputPassword
        label={translate(COPY, 'readonlyLabel', locale)}
        value="example-password"
        readonly
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
    </div>
  );
};

export const Sizes = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <UaiInputPassword
        label={translate(COPY, 'shortLabel', locale)}
        size="short"
        placeholder={translate(COPY, 'shortPlaceholder', locale)}
      />
      <UaiInputPassword
        label={translate(COPY, 'mediumLabel', locale)}
        size="medium"
        placeholder={translate(COPY, 'mediumPlaceholder', locale)}
      />
    </div>
  );
};

export const StrengthLevels = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      {[
        ['none', translate(COPY, 'strengthNone', locale)],
        ['low', translate(COPY, 'strengthLow', locale)],
        ['medium', translate(COPY, 'strengthMedium', locale)],
        ['high', translate(COPY, 'strengthHigh', locale)],
      ].map(([strengthLevel, description]) => (
        <div key={strengthLevel}>
          <div style={caption}>{description}</div>
          <UaiInputPassword
            label={translate(COPY, 'passwordLabel', locale)}
            value="example-password"
            showStrength
            strengthLevel={strengthLevel}
          />
        </div>
      ))}
    </div>
  );
};

export const Form = () => {
  const locale = useStorybookLocale();
  const [sent, setSent] = useState(null);
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
      }}
    >
      <UaiInputPassword
        label={translate(COPY, 'passwordLabel', locale)}
        name="password"
        required
        minlength={8}
        requiredErrorMessage={translate(COPY, 'requiredPassword', locale)}
        minlengthErrorMessage={translate(COPY, 'min8Chars', locale)}
        helperMessage={translate(COPY, 'accountPasswordHelper', locale)}
        autoComplete="new-password"
      />
      <UaiInputPassword
        label={translate(COPY, 'confirmationLabel', locale)}
        inputName="confirmation"
        autoComplete="new-password"
      />
      <div style={{ display: 'flex', gap: 'var(--uai-spacing-xs)' }}>
        <UaiButton type="submit">{translate(COPY, 'submit', locale)}</UaiButton>
        <UaiButton type="reset" variant="outline" color="content">
          {translate(COPY, 'reset', locale)}
        </UaiButton>
      </div>
      <div style={caption}>
        {sent ? `${translate(COPY, 'submitted', locale)} ${sent}` : translate(COPY, 'nothingSent', locale)}
      </div>
    </form>
  );
};

export const Events = () => {
  const locale = useStorybookLocale();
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
      <UaiInputPassword
        label={translate(COPY, 'passwordLabel', locale)}
        placeholder={translate(COPY, 'typeAndEnter', locale)}
        onUaiInputPasswordChange={add('uaiInputPasswordChange')}
        onUaiInputPasswordFocus={add('uaiInputPasswordFocus')}
        onUaiInputPasswordBlur={add('uaiInputPasswordBlur')}
        onUaiInputPasswordSubmit={add('uaiInputPasswordSubmit')}
      />
      <div style={caption}>
        {log.length ? log.map((item, index) => <div key={index}>{item}</div>) : translate(COPY, 'noEvents', locale)}
      </div>
    </div>
  );
};

const usageSource = `import React, { useState } from 'react';
import { UaiButton, UaiInputPassword, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

// The component does not compute strength: apply your product's password policy.
const getStrength = (password) => {
  if (!password) return 'none';
  if (password.length < 8) return 'low';
  if (password.length < 12) return 'medium';
  return 'high';
};

export function NewPasswordForm() {
  const [password, setPassword] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <UaiThemeProvider theme="light">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
        <UaiInputPassword
          label="New password"
          name="password"
          autoComplete="new-password"
          helperMessage="Use at least 8 characters."
          value={password}
          required
          minlength={8}
          requiredErrorMessage="Enter the password."
          minlengthErrorMessage="Use at least 8 characters."
          showStrength
          strengthLevel={getStrength(password)}
          onUaiInputPasswordChange={(event) => setPassword(event.detail.value)}
        />
        <UaiButton type="submit">Save password</UaiButton>
        {saved && <span>Password saved.</span>}
      </form>
    </UaiThemeProvider>
  );
}`;

// Same illustrative rule shown in the usage code; the component never evaluates the password.
const getStrength = (password) => {
  if (!password) return 'none';
  if (password.length < 8) return 'low';
  if (password.length < 12) return 'medium';
  return 'high';
};

/**
 * Complete React example: controlled password with a consumer-computed strength indicator.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [password, setPassword] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <form onSubmit={handleSubmit} style={column}>
      <UaiInputPassword
        label={translate(COPY, 'newPassword', locale)}
        name="password"
        autoComplete="new-password"
        helperMessage={translate(COPY, 'min8Chars', locale)}
        value={password}
        required
        minlength={8}
        requiredErrorMessage={translate(COPY, 'requiredPassword', locale)}
        minlengthErrorMessage={translate(COPY, 'min8Chars', locale)}
        showStrength
        strengthLevel={getStrength(password)}
        onUaiInputPasswordChange={(event) => setPassword(event.detail.value)}
      />
      <UaiButton type="submit">{translate(COPY, 'savePassword', locale)}</UaiButton>
      {saved && <span style={caption}>{translate(COPY, 'passwordSaved', locale)}</span>}
    </form>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

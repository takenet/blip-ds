import React, { useRef, useState } from 'react';
import { UaiButton, UaiInputPhone, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-input-phone.mdx';

const COPY = {
  en: {
    defaultLabel: 'Default',
    filledLabel: 'Filled',
    errorLabel: 'Error',
    successLabel: 'Success',
    disabledLabel: 'Disabled',
    readonlyLabel: 'Read-only',
    helperMessage: 'Helper message',
    validNumberError: 'Enter a valid number.',
    numberConfirmed: 'Number confirmed.',
    focusLabel: 'Focus',
    focusField: 'Focus field',
    phoneLabel: 'Phone',
    numberPlaceholder: 'Number',
    unitedStates: 'United States',
    brazil: 'Brazil',
    noPublishedFlag: 'Without published flag',
    requiredPhone: 'Enter the phone number.',
    numberCharsError: 'Use only digits, spaces, and + - ( ) .',
    submit: 'Submit',
    reset: 'Reset',
    submitted: 'Submitted:',
    nothingSent: 'Nothing submitted yet.',
    typeOrSwitchCountry: 'Type or switch country',
    noEvents: 'No events yet.',
    mobileLabel: 'Mobile phone',
    mobileHelper: 'We will use this number to contact you.',
    requiredMobile: 'Enter your mobile number.',
  },
  'pt-BR': {
    defaultLabel: 'Padrão',
    filledLabel: 'Preenchido',
    errorLabel: 'Erro',
    successLabel: 'Sucesso',
    disabledLabel: 'Desabilitado',
    readonlyLabel: 'Somente leitura',
    helperMessage: 'Mensagem de ajuda',
    validNumberError: 'Informe um número válido.',
    numberConfirmed: 'Número confirmado.',
    focusLabel: 'Foco',
    focusField: 'Focar o campo',
    phoneLabel: 'Telefone',
    numberPlaceholder: 'Número',
    unitedStates: 'Estados Unidos',
    brazil: 'Brasil',
    noPublishedFlag: 'Sem bandeira publicada',
    requiredPhone: 'Informe o telefone.',
    numberCharsError: 'Use apenas números, espaços e os caracteres + - ( ) .',
    submit: 'Enviar',
    reset: 'Restaurar',
    submitted: 'Enviado:',
    nothingSent: 'Nada enviado ainda.',
    typeOrSwitchCountry: 'Digite ou troque o país',
    noEvents: 'Nenhum evento ainda.',
    mobileLabel: 'Celular',
    mobileHelper: 'Usaremos este número para falar com você.',
    requiredMobile: 'Informe o celular.',
  },
  es: {
    defaultLabel: 'Predeterminado',
    filledLabel: 'Completado',
    errorLabel: 'Error',
    successLabel: 'Éxito',
    disabledLabel: 'Deshabilitado',
    readonlyLabel: 'Solo lectura',
    helperMessage: 'Mensaje de ayuda',
    validNumberError: 'Ingresa un número válido.',
    numberConfirmed: 'Número confirmado.',
    focusLabel: 'Foco',
    focusField: 'Enfocar el campo',
    phoneLabel: 'Teléfono',
    numberPlaceholder: 'Número',
    unitedStates: 'Estados Unidos',
    brazil: 'Brasil',
    noPublishedFlag: 'Sin bandera publicada',
    requiredPhone: 'Ingresa el teléfono.',
    numberCharsError: 'Usa solo números, espacios y los caracteres + - ( ) .',
    submit: 'Enviar',
    reset: 'Restablecer',
    submitted: 'Enviado:',
    nothingSent: 'Nada enviado aún.',
    typeOrSwitchCountry: 'Escribe o cambia el país',
    noEvents: 'Ningún evento aún.',
    mobileLabel: 'Celular',
    mobileHelper: 'Usaremos este número para comunicarnos contigo.',
    requiredMobile: 'Ingresa el celular.',
  },
};

export default {
  id: 'uai-components-input-phone',
  title: 'Components/Inputs/Input Phone',
  component: UaiInputPhone,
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
export const Playground = (args) => <UaiInputPhone {...args} />;

Playground.args = {
  label: '',
  text: '',
  value: '+55',
  language: 'en_US',
  placeholder: '11 99999-0000',
  size: 'medium',
  helperMessage: 'Enter the number with area code.',
  errorMessage: 'Enter a valid number.',
  successMessage: 'Number confirmed.',
  requiredErrorMessage: 'Enter the phone number.',
  numberErrorMessage: 'Use only digits, spaces, and + - ( ) .',
  icon: '',
  danger: false,
  success: false,
  disabled: false,
  readonly: false,
  required: false,
};

Playground.argTypes = {
  label: {
    description: 'Label above the field. When omitted, uses the default localized label ("Phone").',
    control: 'text',
  },
  text: { description: 'Typed number without country dialing code or mask.', control: 'text' },
  value: {
    table: { defaultValue: { summary: '+55' } },
    description: 'Selected country dialing code, such as `+55` or `+1`.',
    control: 'text',
  },
  language: {
    table: { defaultValue: { summary: 'pt_BR' } },
    description: 'Language of the country list and default texts.',
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: { type: 'select' },
  },
  placeholder: { description: 'Example of expected number. Does not replace the label.', control: 'text' },
  size: {
    table: { defaultValue: { summary: 'medium' } },
    description: 'Field height.',
    options: ['short', 'medium'],
    control: { type: 'select' },
  },
  helperMessage: { description: 'Helper message below the field.', control: 'text' },
  errorMessage: { description: 'Message shown with `danger`.', control: 'text' },
  successMessage: { description: 'Message shown with `success`.', control: 'text' },
  requiredErrorMessage: { description: 'Message when `required` and empty.', control: 'text' },
  numberErrorMessage: { description: 'Message when the number contains invalid characters.', control: 'text' },
  icon: { description: 'Name of a UaiIcon displayed before the prefix.', control: 'text' },
  danger: { description: 'Error state. Takes precedence over `success`.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: { description: 'Disables the field and prefix and excludes the value from form submission.', control: 'boolean' },
  readonly: { description: 'Allows selecting and copying without editing or changing the country.', control: 'boolean' },
  required: { description: 'Blocks form submission when the number is empty.', control: 'boolean' },
};

/**
 * Field states in both themes.
 */
export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiInputPhone
        label={translate(COPY, 'defaultLabel', locale)}
        placeholder="11 99999-0000"
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputPhone
        label={translate(COPY, 'filledLabel', locale)}
        text="11 99999-0000"
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputPhone
        label={translate(COPY, 'errorLabel', locale)}
        text="11 9999"
        danger
        errorMessage={translate(COPY, 'validNumberError', locale)}
      />
      <UaiInputPhone
        label={translate(COPY, 'successLabel', locale)}
        text="11 99999-0000"
        success
        successMessage={translate(COPY, 'numberConfirmed', locale)}
      />
      <UaiInputPhone
        label={translate(COPY, 'disabledLabel', locale)}
        text="11 99999-0000"
        disabled
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputPhone
        label={translate(COPY, 'readonlyLabel', locale)}
        text="11 99999-0000"
        readonly
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
    </div>
  );
};

/**
 * Focus appears on the field outline. Use the button to focus programmatically (`setFocus()`).
 */
export const Focus = () => {
  const locale = useStorybookLocale();
  const field = useRef(null);
  return (
    <div style={column}>
      <UaiInputPhone
        ref={field}
        label={translate(COPY, 'focusLabel', locale)}
        text="11 99999-0000"
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <div style={row}>
        <UaiButton variant="outline" color="content" onUaiClick={() => field.current.setFocus()}>
          {translate(COPY, 'focusField', locale)}
        </UaiButton>
      </div>
    </div>
  );
};

/**
 * `short` and `medium` (default) sizes.
 */
export const Sizes = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      {['short', 'medium'].map((size) => (
        <div key={size}>
          <div style={caption}>size="{size}"</div>
          <UaiInputPhone size={size} label={translate(COPY, 'phoneLabel', locale)} placeholder="11 99999-0000" />
        </div>
      ))}
    </div>
  );
};

/**
 * Country selector: the prefix opens the country list. `changeCountry()` switches countries by code.
 * Countries without a published flag show only the code.
 */
export const Countries = () => {
  const locale = useStorybookLocale();
  const field = useRef(null);
  return (
    <div style={grid}>
      <div style={column}>
        <UaiInputPhone
          ref={field}
          label={translate(COPY, 'phoneLabel', locale)}
          placeholder={translate(COPY, 'numberPlaceholder', locale)}
        />
        <div style={row}>
          <UaiButton
            variant="outline"
            color="content"
            size="short"
            onUaiClick={() => field.current.changeCountry('+1', 'US / USA', 'united-states-flag')}
          >
            {translate(COPY, 'unitedStates', locale)}
          </UaiButton>
          <UaiButton
            variant="outline"
            color="content"
            size="short"
            onUaiClick={() => field.current.changeCountry('+55', 'BR / BRA', 'brazil-flag')}
          >
            {translate(COPY, 'brazil', locale)}
          </UaiButton>
        </div>
      </div>
      <UaiInputPhone label={translate(COPY, 'noPublishedFlag', locale)} value="+298" text="123456" />
    </div>
  );
};

/**
 * Default texts across all three languages without `label`.
 */
export const Languages = () => (
  <div style={grid}>
    {['pt_BR', 'en_US', 'es_ES'].map((language) => (
      <div key={language}>
        <div style={caption}>language="{language}"</div>
        <UaiInputPhone language={language} placeholder="11 99999-0000" />
      </div>
    ))}
  </div>
);

/**
 * Native form: with `name`, submits a single "<code> <number>" entry. Reset restores the initial number and country code.
 */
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
      <UaiInputPhone
        name="phone"
        text="11 99999-0000"
        required
        requiredErrorMessage={translate(COPY, 'requiredPhone', locale)}
        numberErrorMessage={translate(COPY, 'numberCharsError', locale)}
      />
      <div style={row}>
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

/**
 * Events emitted when typing, changing country, closing the list, focusing, and blurring.
 */
export const Events = () => {
  const locale = useStorybookLocale();
  const [log, setLog] = useState([]);
  const add = (name) => (event) => {
    const detail =
      event.detail && event.detail.code !== undefined ? `: ${event.detail.code} ${event.detail.value}` : '';
    setLog((items) => [`${name}${detail}`, ...items].slice(0, 6));
  };
  return (
    <div style={column}>
      <UaiInputPhone
        label={translate(COPY, 'phoneLabel', locale)}
        placeholder={translate(COPY, 'typeOrSwitchCountry', locale)}
        onUaiPhoneNumberChange={add('uaiPhoneNumberChange')}
        onUaiInput={add('uaiInput')}
        onUaiCancel={add('uaiCancel')}
        onUaiFocus={add('uaiFocus')}
        onUaiBlur={add('uaiBlur')}
      />
      <div style={caption}>
        {log.length ? log.map((item, index) => <div key={index}>{item}</div>) : translate(COPY, 'noEvents', locale)}
      </div>
    </div>
  );
};

const usageSource = `import React, { useState } from 'react';
import { UaiButton, UaiInputPhone, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function ContactForm() {
  const [phone, setPhone] = useState({ code: '+55', value: '' });
  const [sent, setSent] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(new FormData(event.currentTarget).get('phone'));
  };

  return (
    <UaiThemeProvider theme="light">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
        <UaiInputPhone
          name="phone"
          label="Mobile phone"
          placeholder="11 99999-0000"
          helperMessage="We will use this number to contact you."
          value={phone.code}
          text={phone.value}
          required
          requiredErrorMessage="Enter your mobile number."
          numberErrorMessage="Use only digits, spaces, and + - ( ) ."
          onUaiPhoneNumberChange={(event) => setPhone(event.detail)}
        />
        <UaiButton type="submit">Submit</UaiButton>
        {sent && <span>Submitted: {sent}</span>}
      </form>
    </UaiThemeProvider>
  );
}`;

/**
 * Contact form with a state-controlled phone number. The submitted value is "<code> <number>".
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [phone, setPhone] = useState({ code: '+55', value: '' });
  const [sent, setSent] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(new FormData(event.currentTarget).get('phone'));
  };

  return (
    <form onSubmit={handleSubmit} style={column}>
      <UaiInputPhone
        name="phone"
        label={translate(COPY, 'mobileLabel', locale)}
        placeholder="11 99999-0000"
        helperMessage={translate(COPY, 'mobileHelper', locale)}
        value={phone.code}
        text={phone.value}
        required
        requiredErrorMessage={translate(COPY, 'requiredMobile', locale)}
        numberErrorMessage={translate(COPY, 'numberCharsError', locale)}
        onUaiPhoneNumberChange={(event) => setPhone(event.detail)}
      />
      <UaiButton type="submit">{translate(COPY, 'submit', locale)}</UaiButton>
      {sent && (
        <span style={caption}>
          {translate(COPY, 'submitted', locale)} {sent}
        </span>
      )}
    </form>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

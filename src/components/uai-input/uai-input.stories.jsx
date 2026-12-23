import React, { useState } from 'react';
import { UaiButton, UaiInput, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-input.mdx';

const COPY = {
  en: {
    default: 'Default',
    typeHere: 'Type here',
    helperMessage: 'Helper message',
    filled: 'Filled',
    error: 'Error',
    validEmailError: 'Enter a valid email address.',
    success: 'Success',
    emailConfirmed: 'Email confirmed.',
    disabled: 'Disabled',
    readonly: 'Read-only',
    name: 'Name',
    search: 'Search',
    amount: 'Amount',
    currency: '$',
    currencyValue: '1,250.00',
    savedSearch: 'Saved search',
    salesReport: 'Sales report',
    clear: 'Clear',
    shortDescription: 'Short description',
    octoberCampaign: 'October campaign',
    longLabel: 'Long label that wraps onto more than one line',
    longHelper: 'Long helper message that also wraps onto more than one line',
    longValueLabel: 'Long value',
    longValue: 'This is a long value that does not fit within the field width and therefore appears truncated at the end',
    requiredNameError: 'Enter your name.',
    email: 'Email',
    requiredEmailError: 'Enter your email.',
    submit: 'Submit',
    reset: 'Reset',
    submittedPrefix: 'Submitted:',
    nothingSubmitted: 'Nothing submitted yet.',
    message: 'Message',
    typeAndEnter: 'Type and press Enter',
    noEventsYet: 'No events yet.',
    emailPlaceholder: 'name@company.com',
    newsletterHelper: 'We will send updates to this email.',
    subscribe: 'Subscribe',
    subscribedPrefix: 'Subscribed for',
    quantity: 'Quantity',
    integersOnly: 'Integers only (default step).',
    temperature: 'Temperature',
    temperatureHelper: 'From 0 to 2, with one decimal place.',
    temperatureError: 'Use one decimal place.',
    anyDecimal: 'Any decimal.',
    journeyVariable: 'Journey variable',
    typeOrChoose: 'Type or choose',
    variableHelper: 'Choose an existing variable or create a new one.',
    suggestionName: 'name',
    suggestionId: 'tax_id',
    suggestionEmail: 'email',
    suggestionPhone: 'phone',
  },
  'pt-BR': {
    default: 'Padrão',
    typeHere: 'Digite aqui',
    helperMessage: 'Mensagem de ajuda',
    filled: 'Preenchido',
    error: 'Erro',
    validEmailError: 'Informe um e-mail válido.',
    success: 'Sucesso',
    emailConfirmed: 'E-mail confirmado.',
    disabled: 'Desabilitado',
    readonly: 'Somente leitura',
    name: 'Nome',
    search: 'Buscar',
    amount: 'Valor',
    currency: 'R$',
    currencyValue: '1.250,00',
    savedSearch: 'Busca salva',
    salesReport: 'Relatório de vendas',
    clear: 'Limpar',
    shortDescription: 'Descrição curta',
    octoberCampaign: 'Campanha de outubro',
    longLabel: 'Rótulo longo que quebra em mais de uma linha',
    longHelper: 'Mensagem de ajuda longa que também quebra em mais de uma linha',
    longValueLabel: 'Valor longo',
    longValue: 'Este é um valor longo que não cabe na largura do campo e por isso aparece truncado no final',
    requiredNameError: 'Informe o nome.',
    email: 'E-mail',
    requiredEmailError: 'Informe o e-mail.',
    submit: 'Enviar',
    reset: 'Restaurar',
    submittedPrefix: 'Enviado:',
    nothingSubmitted: 'Nada enviado ainda.',
    message: 'Mensagem',
    typeAndEnter: 'Digite e pressione Enter',
    noEventsYet: 'Nenhum evento ainda.',
    emailPlaceholder: 'nome@empresa.com',
    newsletterHelper: 'Enviaremos as novidades para este e-mail.',
    subscribe: 'Assinar',
    subscribedPrefix: 'Inscrição feita para',
    quantity: 'Quantidade',
    integersOnly: 'Só inteiros (step padrão).',
    temperature: 'Temperatura',
    temperatureHelper: 'De 0 a 2, com uma casa decimal.',
    temperatureError: 'Use uma casa decimal.',
    anyDecimal: 'Qualquer decimal.',
    journeyVariable: 'Variável da jornada',
    typeOrChoose: 'Digite ou escolha',
    variableHelper: 'Escolha uma variável existente ou crie outra.',
    suggestionName: 'nome',
    suggestionId: 'cpf',
    suggestionEmail: 'email',
    suggestionPhone: 'telefone',
  },
  es: {
    default: 'Predeterminado',
    typeHere: 'Escribe aquí',
    helperMessage: 'Mensaje de ayuda',
    filled: 'Completado',
    error: 'Error',
    validEmailError: 'Ingresa un correo electrónico válido.',
    success: 'Éxito',
    emailConfirmed: 'Correo confirmado.',
    disabled: 'Deshabilitado',
    readonly: 'Solo lectura',
    name: 'Nombre',
    search: 'Buscar',
    amount: 'Importe',
    currency: '$',
    currencyValue: '1.250,00',
    savedSearch: 'Búsqueda guardada',
    salesReport: 'Informe de ventas',
    clear: 'Limpiar',
    shortDescription: 'Descripción corta',
    octoberCampaign: 'Campaña de octubre',
    longLabel: 'Etiqueta larga que se divide en más de una línea',
    longHelper: 'Mensaje de ayuda largo que también se divide en más de una línea',
    longValueLabel: 'Valor largo',
    longValue: 'Este es un valor largo que no cabe en el ancho del campo y por eso aparece truncado al final',
    requiredNameError: 'Ingresa el nombre.',
    email: 'Correo electrónico',
    requiredEmailError: 'Ingresa el correo electrónico.',
    submit: 'Enviar',
    reset: 'Restablecer',
    submittedPrefix: 'Enviado:',
    nothingSubmitted: 'Nada enviado aún.',
    message: 'Mensaje',
    typeAndEnter: 'Escribe y presiona Enter',
    noEventsYet: 'Ningún evento aún.',
    emailPlaceholder: 'nombre@empresa.com',
    newsletterHelper: 'Enviaremos las novedades a este correo.',
    subscribe: 'Suscribirse',
    subscribedPrefix: 'Suscripción realizada para',
    quantity: 'Cantidad',
    integersOnly: 'Solo enteros (step predeterminado).',
    temperature: 'Temperatura',
    temperatureHelper: 'De 0 a 2, con un decimal.',
    temperatureError: 'Usa un decimal.',
    anyDecimal: 'Cualquier decimal.',
    journeyVariable: 'Variable del flujo',
    typeOrChoose: 'Escribe o elige',
    variableHelper: 'Elige una variable existente o crea otra.',
    suggestionName: 'nombre',
    suggestionId: 'documento',
    suggestionEmail: 'email',
    suggestionPhone: 'telefono',
  },
};

export default {
  id: 'uai-components-input',
  title: 'Components/Inputs/Input',
  component: UaiInput,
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
// Same as the UAI Core adornment: surface/muted, radius/md, spacing/xs and sizing/lg high.
const tag = {
  display: 'inline-flex',
  alignItems: 'center',
  height: 'var(--uai-sizing-lg)',
  padding: '0 var(--uai-spacing-xs)',
  borderRadius: 'var(--uai-radius-md)',
  background: 'var(--uai-surface-muted)',
  color: 'var(--uai-content-secondary)',
  fontFamily: 'var(--uai-font-family-sans)',
  fontSize: 'var(--uai-body-base-font-size)',
  lineHeight: 'var(--uai-body-base-line-height)',
};

/**
 * Test all properties.
 */
export const Playground = (args) => <UaiInput {...args} />;

Playground.args = {
  label: 'Full name',
  placeholder: 'e.g. Ana Souza',
  helperMessage: 'Use the name shown on your ID document.',
  errorMessage: 'Enter your full name.',
  successMessage: 'Name confirmed.',
  type: 'text',
  size: 'medium',
  icon: '',
  danger: false,
  success: false,
  disabled: false,
  readonly: false,
  required: false,
  counterLength: false,
  maxlength: 60,
};

Playground.argTypes = {
  label: { description: 'Label above the field.', control: 'text' },
  placeholder: { description: 'Example of expected text. Does not replace the label.', control: 'text' },
  helperMessage: { description: 'Helper message below the field.', control: 'text' },
  errorMessage: { description: 'Message shown when `danger` is active.', control: 'text' },
  successMessage: { description: 'Message shown when `success` is active.', control: 'text' },
  type: {
    table: { defaultValue: { summary: 'text' } },
    description: 'Input text type.',
    options: ['text', 'email', 'number', 'search'],
    control: { type: 'select' },
  },
  size: {
    table: { defaultValue: { summary: 'medium' } },
    description: 'Field height.',
    options: ['short', 'medium'],
    control: { type: 'select' },
  },
  icon: { description: 'Name of a UaiIcon displayed before the text, such as `search`.', control: 'text' },
  danger: { description: 'Error state. Takes priority over `success`.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: { description: 'Disables the field and removes it from form submission.', control: 'boolean' },
  readonly: { description: 'Allows selecting and copying without editing.', control: 'boolean' },
  required: { description: 'Blocks form submission when the field is empty.', control: 'boolean' },
  counterLength: { description: 'Displays character count and `maxlength`.', control: 'boolean' },
  maxlength: { description: 'Maximum number of characters.', control: 'number' },
};

/**
 * Field states in both themes.
 */
export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={grid}>
      <UaiInput label={t('default')} placeholder={t('typeHere')} helperMessage={t('helperMessage')} />
      <UaiInput label={t('filled')} value="Ana Souza" helperMessage={t('helperMessage')} />
      <UaiInput label={t('error')} value="ana@" danger errorMessage={t('validEmailError')} />
      <UaiInput label={t('success')} value="ana@blip.ai" success successMessage={t('emailConfirmed')} />
      <UaiInput label={t('disabled')} value="Ana Souza" disabled helperMessage={t('helperMessage')} />
      <UaiInput label={t('readonly')} value="Ana Souza" readonly helperMessage={t('helperMessage')} />
    </div>
  );
};

/**
 * `short` and `medium` (default) sizes.
 */
export const Sizes = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      {['short', 'medium'].map((size) => (
        <div key={size}>
          <div style={caption}>size="{size}"</div>
          <UaiInput size={size} label={t('name')} placeholder={t('typeHere')} />
        </div>
      ))}
    </div>
  );
};

/**
 * Search, adornments, and counter are compositions of the same field.
 */
export const SearchAndAdornments = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [query, setQuery] = useState(t('salesReport'));
  return (
    <div style={grid}>
      <UaiInput type="search" icon="search" aria-label={t('search')} placeholder={t('search')} />
      <UaiInput label={t('amount')} value={t('currencyValue')}>
        <span slot="inside-input-left" style={tag}>
          {t('currency')}
        </span>
      </UaiInput>
      <UaiInput label={t('savedSearch')} value={query} onUaiChange={(event) => setQuery(event.detail.value)}>
        <UaiButton
          slot="input-right"
          variant="text"
          color="content"
          size="compact"
          icon="close"
          aria-label={t('clear')}
          onUaiClick={() => setQuery('')}
        />
      </UaiInput>
      <UaiInput label={t('shortDescription')} value={t('octoberCampaign')} counterLength maxlength={40} />
    </div>
  );
};

/**
 * The field takes the container width. Label and message wrap; a long value is truncated.
 */
export const Widths = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <div style={{ width: 'var(--uai-width-menu)' }}>
        <UaiInput label={t('longLabel')} placeholder={t('typeHere')} helperMessage={t('longHelper')} />
      </div>
      <UaiInput label={t('longValueLabel')} value={t('longValue')} />
    </div>
  );
};

/**
 * Native form: value is submitted via `name`, reset restores the initial value, and `required` blocks submission.
 */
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
      <UaiInput label={t('name')} name="name" value="Ana Souza" required requiredErrorMessage={t('requiredNameError')} />
      <UaiInput
        label={t('email')}
        name="email"
        type="email"
        required
        requiredErrorMessage={t('requiredEmailError')}
        emailErrorMessage={t('validEmailError')}
      />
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

/**
 * Events emitted on input, focus, blur, and pressing Enter.
 */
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
      <UaiInput
        label={t('message')}
        placeholder={t('typeAndEnter')}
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
import { UaiButton, UaiInput, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setSentTo(email);
  };

  return (
    <UaiThemeProvider theme="light">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
        <UaiInput
          label="Email"
          name="email"
          type="email"
          placeholder="name@company.com"
          helperMessage="We will send updates to this email."
          value={email}
          required
          requiredErrorMessage="Enter your email."
          emailErrorMessage="Enter a valid email address."
          onUaiChange={(event) => setEmail(event.detail.value)}
        />
        <UaiButton type="submit">Subscribe</UaiButton>
        {sentTo && <span>Subscribed for {sentTo}.</span>}
      </form>
    </UaiThemeProvider>
  );
}`;

/**
 * Complete React example: controlled field with native validation inside a form.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setSentTo(email);
  };

  return (
    <form onSubmit={handleSubmit} style={column}>
      <UaiInput
        label={t('email')}
        name="email"
        type="email"
        placeholder={t('emailPlaceholder')}
        helperMessage={t('newsletterHelper')}
        value={email}
        required
        requiredErrorMessage={t('requiredEmailError')}
        emailErrorMessage={t('validEmailError')}
        onUaiChange={(event) => setEmail(event.detail.value)}
      />
      <UaiButton type="submit">{t('subscribe')}</UaiButton>
      {sentTo && <span style={caption}>{`${t('subscribedPrefix')} ${sentTo}.`}</span>}
    </form>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

/**
 * Decimal numbers with `step`: `"1"` (browser default) accepts integers only, `"0.1"` one decimal place, and `"any"`
 * any decimal. Spinners and arrow keys step by `step`; outside it, `stepErrorMessage` is shown.
 */
export const Step = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={grid}>
      <UaiInput label={t('quantity')} type="number" min="1" helperMessage={t('integersOnly')} />
      <UaiInput
        label={t('temperature')}
        type="number"
        min="0"
        max="2"
        step="0.1"
        value="0.7"
        helperMessage={t('temperatureHelper')}
        stepErrorMessage={t('temperatureError')}
      />
      <UaiInput label={t('amount')} type="number" step="any" helperMessage={t('anyDecimal')} />
    </div>
  );
};

/**
 * Suggestions while typing that the user can pick or ignore. To restrict input to a fixed list, use `uai-select`.
 */
export const Suggestions = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={grid}>
      <UaiInput
        label={t('journeyVariable')}
        placeholder={t('typeOrChoose')}
        suggestions={[t('suggestionName'), t('suggestionId'), t('suggestionEmail'), t('suggestionPhone')]}
        helperMessage={t('variableHelper')}
      />
    </div>
  );
};

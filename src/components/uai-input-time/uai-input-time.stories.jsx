import React, { useState } from 'react';
import { UaiButton, UaiInputDate, UaiInputTime, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-input-time.mdx';

const COPY = {
  en: {
    defaultLabel: 'Default',
    filledLabel: 'Filled',
    errorLabel: 'Error',
    successLabel: 'Success',
    disabledLabel: 'Disabled',
    readonlyLabel: 'Read-only',
    helperMessage: 'Helper message',
    outsideHours: 'Outside business hours.',
    timeConfirmed: 'Time confirmed.',
    opening: 'Opening',
    closing: 'Closing',
    businessHoursHelper: 'From 08:00 to 18:00.',
    returnDate: 'Return date',
    returnTime: 'Return time',
    openingRequired: 'Enter the opening time.',
    save: 'Save',
    submitted: 'Submitted:',
    earlyHoursHelper: 'From 06:00 to 12:00.',
    opensAt: 'Opens at',
  },
  'pt-BR': {
    defaultLabel: 'Padrão',
    filledLabel: 'Preenchido',
    errorLabel: 'Erro',
    successLabel: 'Sucesso',
    disabledLabel: 'Desabilitado',
    readonlyLabel: 'Somente leitura',
    helperMessage: 'Mensagem de ajuda',
    outsideHours: 'Fora do horário de atendimento.',
    timeConfirmed: 'Horário confirmado.',
    opening: 'Abertura',
    closing: 'Fechamento',
    businessHoursHelper: 'Das 08:00 às 18:00.',
    returnDate: 'Data do retorno',
    returnTime: 'Horário do retorno',
    openingRequired: 'Informe a abertura.',
    save: 'Salvar',
    submitted: 'Enviado:',
    earlyHoursHelper: 'Das 06:00 às 12:00.',
    opensAt: 'Abre às',
  },
  es: {
    defaultLabel: 'Predeterminado',
    filledLabel: 'Completado',
    errorLabel: 'Error',
    successLabel: 'Éxito',
    disabledLabel: 'Deshabilitado',
    readonlyLabel: 'Solo lectura',
    helperMessage: 'Mensaje de ayuda',
    outsideHours: 'Fuera del horario de atención.',
    timeConfirmed: 'Hora confirmada.',
    opening: 'Apertura',
    closing: 'Cierre',
    businessHoursHelper: 'De 08:00 a 18:00.',
    returnDate: 'Fecha de regreso',
    returnTime: 'Hora de regreso',
    openingRequired: 'Ingresa la hora de apertura.',
    save: 'Guardar',
    submitted: 'Enviado:',
    earlyHoursHelper: 'De 06:00 a 12:00.',
    opensAt: 'Abre a las',
  },
};

export default {
  id: 'uai-components-input-time',
  title: 'Components/Inputs/Input Time',
  component: UaiInputTime,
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
const row = { display: 'flex', gap: 'var(--uai-spacing-md)', alignItems: 'flex-start' };
const caption = {
  fontFamily: 'monospace',
  fontSize: 'var(--uai-caption-font-size)',
  color: 'var(--uai-content-secondary)',
};

/**
 * Test all properties.
 */
export const Playground = (args) => <UaiInputTime {...args} />;

Playground.args = {
  label: '',
  value: '',
  min: '',
  max: '',
  minuteStep: 5,
  language: 'en_US',
  placeholder: '',
  size: 'medium',
  helperMessage: 'Click to pick or type digits only.',
  errorMessage: 'Enter a valid time.',
  successMessage: 'Time confirmed.',
  requiredErrorMessage: 'Enter the time.',
  timeErrorMessage: '',
  minErrorMessage: '',
  maxErrorMessage: '',
  icon: '',
  danger: false,
  success: false,
  disabled: false,
  readonly: false,
  required: false,
};

Playground.argTypes = {
  label: {
    description: 'Label above the field. When omitted, uses the default localized label ("Time", "Horário", or "Hora").',
    control: 'text',
  },
  value: { description: 'Time in `HH:mm`, from `00:00` to `23:59`. Empty while incomplete.', control: 'text' },
  min: { description: 'Minimum accepted time in `HH:mm`. Also disables earlier items in the picker.', control: 'text' },
  max: { description: 'Maximum accepted time in `HH:mm`. Also disables later items in the picker.', control: 'text' },
  minuteStep: {
    table: { defaultValue: { summary: 5 } },
    description: 'Minute interval offered in the picker, from 1 to 30. Typing accepts any minute.',
    control: { type: 'number', min: 1, max: 30 },
  },
  language: {
    table: { defaultValue: { summary: 'pt_BR' } },
    description: 'Language of default texts.',
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: { type: 'select' },
  },
  placeholder: { description: 'Placeholder text. Defaults to `hh:mm` when omitted.', control: 'text' },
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
  timeErrorMessage: { description: 'Message when the time is incomplete.', control: 'text' },
  minErrorMessage: { description: 'Message when the time is earlier than `min`.', control: 'text' },
  maxErrorMessage: { description: 'Message when the time is later than `max`.', control: 'text' },
  icon: { description: 'Name of a UaiIcon displayed before the text.', control: 'text' },
  danger: { description: 'Error state. Takes precedence over `success`.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: {
    description: 'Disables the field and picker button and excludes the value from form submission.',
    control: 'boolean',
  },
  readonly: { description: 'Allows selecting and copying without editing. Hides the picker button.', control: 'boolean' },
  required: { description: 'Blocks form submission without a time.', control: 'boolean' },
};

/**
 * Field states in both themes.
 */
export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiInputTime label={translate(COPY, 'defaultLabel', locale)} helperMessage={translate(COPY, 'helperMessage', locale)} />
      <UaiInputTime
        label={translate(COPY, 'filledLabel', locale)}
        value="09:30"
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputTime
        label={translate(COPY, 'errorLabel', locale)}
        value="09:30"
        danger
        errorMessage={translate(COPY, 'outsideHours', locale)}
      />
      <UaiInputTime
        label={translate(COPY, 'successLabel', locale)}
        value="09:30"
        success
        successMessage={translate(COPY, 'timeConfirmed', locale)}
      />
      <UaiInputTime
        label={translate(COPY, 'disabledLabel', locale)}
        value="09:30"
        disabled
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputTime
        label={translate(COPY, 'readonlyLabel', locale)}
        value="09:30"
        readonly
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
    </div>
  );
};

/**
 * `short` and `medium` sizes.
 */
export const Sizes = () => (
  <div style={grid}>
    <UaiInputTime label="Short" size="short" value="08:00" />
    <UaiInputTime label="Medium" size="medium" value="08:00" />
  </div>
);

/**
 * `min` and `max` in `HH:mm`. Outside the range, the field displays the default message with the bound.
 */
export const Range = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiInputTime
        label={translate(COPY, 'opening', locale)}
        min="08:00"
        max="18:00"
        value="07:30"
        helperMessage={translate(COPY, 'businessHoursHelper', locale)}
      />
      <UaiInputTime
        label={translate(COPY, 'closing', locale)}
        min="08:00"
        max="18:00"
        value="12:00"
        helperMessage={translate(COPY, 'businessHoursHelper', locale)}
      />
    </div>
  );
};

/**
 * Date and time side by side, such as when returning from a pause.
 */
export const DateAndTime = () => {
  const locale = useStorybookLocale();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  return (
    <div style={column}>
      <div style={row}>
        <UaiInputDate
          label={translate(COPY, 'returnDate', locale)}
          value={date}
          onUaiChange={(event) => setDate(event.detail.value)}
        />
        <UaiInputTime
          label={translate(COPY, 'returnTime', locale)}
          value={time}
          onUaiChange={(event) => setTime(event.detail.value)}
        />
      </div>
      <span style={caption}>
        value: {date || '—'} {time || '—'}
      </span>
    </div>
  );
};

/**
 * Inside a form: the value is submitted in `HH:mm` under `name`.
 */
export const Form = () => {
  const locale = useStorybookLocale();
  const [sent, setSent] = useState('');
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(new FormData(event.currentTarget).get('opening') || '');
      }}
    >
      <UaiInputTime
        label={translate(COPY, 'opening', locale)}
        name="opening"
        required
        requiredErrorMessage={translate(COPY, 'openingRequired', locale)}
      />
      <UaiButton type="submit">{translate(COPY, 'save', locale)}</UaiButton>
      {sent && (
        <span style={caption}>
          {translate(COPY, 'submitted', locale)} {sent}
        </span>
      )}
    </form>
  );
};

const usageSource = `import React, { useState } from 'react';
import { UaiButton, UaiInputTime } from 'blip-ds-react/dist/components';

export function OpeningHours() {
  const [opening, setOpening] = useState('08:00');
  const [saved, setSaved] = useState('');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(opening);
      }}
    >
      <UaiInputTime
        label="Opening"
        name="opening"
        min="06:00"
        max="12:00"
        value={opening}
        required
        helperMessage="From 06:00 to 12:00."
        onUaiChange={(event) => setOpening(event.detail.value)}
      />
      <UaiButton type="submit">Save</UaiButton>
      {saved && <span>Opens at {saved}.</span>}
    </form>
  );
}`;

/**
 * A state-controlled time bounded by `min` and `max`, with native validation and submission.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [opening, setOpening] = useState('08:00');
  const [saved, setSaved] = useState('');
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(opening);
      }}
    >
      <UaiInputTime
        label={translate(COPY, 'opening', locale)}
        name="opening"
        min="06:00"
        max="12:00"
        value={opening}
        required
        helperMessage={translate(COPY, 'earlyHoursHelper', locale)}
        onUaiChange={(event) => setOpening(event.detail.value)}
      />
      <UaiButton type="submit">{translate(COPY, 'save', locale)}</UaiButton>
      {saved && (
        <span style={caption}>
          {translate(COPY, 'opensAt', locale)} {saved}.
        </span>
      )}
    </form>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

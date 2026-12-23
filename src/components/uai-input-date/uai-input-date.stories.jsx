import React, { useRef, useState } from 'react';
import { UaiButton, UaiInputDate, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-input-date.mdx';

const COPY = {
  en: {
    defaultLabel: 'Default',
    filledLabel: 'Filled',
    errorLabel: 'Error',
    successLabel: 'Success',
    disabledLabel: 'Disabled',
    readonlyLabel: 'Read-only',
    helperMessage: 'Helper message',
    chooseBusinessDay: 'Choose a business day.',
    dateConfirmed: 'Date confirmed.',
    focusLabel: 'Focus',
    focusField: 'Focus field',
    blurField: 'Remove focus',
    dateLabel: 'Date',
    checkIn2026: 'Check-in in 2026',
    rangeHelper: 'Between 2026-01-01 and 2026-12-31.',
    customMessages: 'With custom messages',
    checkInStarts: 'Check-in starts on 2026-01-01.',
    checkInEnds: 'Check-in ends on 2026-12-31.',
    birthDate: 'Date of birth',
    birthRequired: 'Enter your date of birth.',
    invalidDate: 'This date does not exist.',
    birthMax: 'The date must be before 2026-01-01.',
    submit: 'Submit',
    reset: 'Reset',
    submitted: 'Submitted:',
    nothingSent: 'Nothing submitted yet.',
    noEvents: 'No events yet.',
    visitDate: 'Visit date',
    visitHelper: 'We operate from January to June 2026.',
    visitRequired: 'Enter the visit date.',
    visitMin: 'Choose a date starting from 2026-01-01.',
    visitMax: 'Choose a date up to 2026-06-30.',
    schedule: 'Schedule',
    scheduledFor: 'Scheduled for:',
  },
  'pt-BR': {
    defaultLabel: 'Padrão',
    filledLabel: 'Preenchido',
    errorLabel: 'Erro',
    successLabel: 'Sucesso',
    disabledLabel: 'Desabilitado',
    readonlyLabel: 'Somente leitura',
    helperMessage: 'Mensagem de ajuda',
    chooseBusinessDay: 'Escolha um dia útil.',
    dateConfirmed: 'Data confirmada.',
    focusLabel: 'Foco',
    focusField: 'Focar o campo',
    blurField: 'Tirar o foco',
    dateLabel: 'Data',
    checkIn2026: 'Check-in em 2026',
    rangeHelper: 'Entre 01/01/2026 e 31/12/2026.',
    customMessages: 'Com mensagens próprias',
    checkInStarts: 'O check-in começa em 01/01/2026.',
    checkInEnds: 'O check-in termina em 31/12/2026.',
    birthDate: 'Data de nascimento',
    birthRequired: 'Informe a data de nascimento.',
    invalidDate: 'Essa data não existe.',
    birthMax: 'A data precisa ser anterior a 01/01/2026.',
    submit: 'Enviar',
    reset: 'Restaurar',
    submitted: 'Enviado:',
    nothingSent: 'Nada enviado ainda.',
    noEvents: 'Nenhum evento ainda.',
    visitDate: 'Data da visita',
    visitHelper: 'Atendemos de janeiro a junho de 2026.',
    visitRequired: 'Informe a data da visita.',
    visitMin: 'Escolha uma data a partir de 01/01/2026.',
    visitMax: 'Escolha uma data até 30/06/2026.',
    schedule: 'Agendar',
    scheduledFor: 'Agendado para:',
  },
  es: {
    defaultLabel: 'Predeterminado',
    filledLabel: 'Completado',
    errorLabel: 'Error',
    successLabel: 'Éxito',
    disabledLabel: 'Deshabilitado',
    readonlyLabel: 'Solo lectura',
    helperMessage: 'Mensaje de ayuda',
    chooseBusinessDay: 'Elige un día hábil.',
    dateConfirmed: 'Fecha confirmada.',
    focusLabel: 'Foco',
    focusField: 'Enfocar el campo',
    blurField: 'Quitar el foco',
    dateLabel: 'Fecha',
    checkIn2026: 'Check-in en 2026',
    rangeHelper: 'Entre 01/01/2026 y 31/12/2026.',
    customMessages: 'Con mensajes propios',
    checkInStarts: 'El check-in comienza el 01/01/2026.',
    checkInEnds: 'El check-in termina el 31/12/2026.',
    birthDate: 'Fecha de nacimiento',
    birthRequired: 'Ingresa la fecha de nacimiento.',
    invalidDate: 'Esa fecha no existe.',
    birthMax: 'La fecha debe ser anterior al 01/01/2026.',
    submit: 'Enviar',
    reset: 'Restablecer',
    submitted: 'Enviado:',
    nothingSent: 'Nada enviado aún.',
    noEvents: 'Ningún evento aún.',
    visitDate: 'Fecha de la visita',
    visitHelper: 'Atendemos de enero a junio de 2026.',
    visitRequired: 'Ingresa la fecha de la visita.',
    visitMin: 'Elige una fecha a partir del 01/01/2026.',
    visitMax: 'Elige una fecha hasta el 30/06/2026.',
    schedule: 'Agendar',
    scheduledFor: 'Agendado para:',
  },
};

export default {
  id: 'uai-components-input-date',
  title: 'Components/Inputs/Input Date',
  component: UaiInputDate,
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
export const Playground = (args) => <UaiInputDate {...args} />;

Playground.args = {
  label: '',
  value: '',
  min: '',
  max: '',
  language: 'en_US',
  placeholder: '',
  size: 'medium',
  helperMessage: 'Type digits only; separators are added automatically.',
  errorMessage: 'Enter a valid date.',
  successMessage: 'Date confirmed.',
  requiredErrorMessage: 'Enter the date.',
  dateErrorMessage: 'This date does not exist.',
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
    description: 'Label above the field. When omitted, uses the default localized label ("Date", "Data", or "Fecha").',
    control: 'text',
  },
  value: {
    description: 'Date in ISO `YYYY-MM-DD`. Display follows the browser locale; form submission uses ISO.',
    control: 'text',
  },
  min: { description: 'Minimum accepted date in ISO `YYYY-MM-DD`. Also constrains the calendar.', control: 'text' },
  max: { description: 'Maximum accepted date in ISO `YYYY-MM-DD`. Also constrains the calendar.', control: 'text' },
  language: {
    table: { defaultValue: { summary: 'pt_BR' } },
    description: 'Language of default texts. The date format follows the browser locale, not this prop.',
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: { type: 'select' },
  },
  placeholder: {
    description: 'Placeholder text. When omitted, displays the browser regional format.',
    control: 'text',
  },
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
  dateErrorMessage: { description: 'Message when the date is incomplete or invalid.', control: 'text' },
  minErrorMessage: { description: 'Message when the date is earlier than `min`.', control: 'text' },
  maxErrorMessage: { description: 'Message when the date is later than `max`.', control: 'text' },
  icon: { description: 'Name of a UaiIcon displayed before the text.', control: 'text' },
  danger: { description: 'Error state. Takes precedence over `success`.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: {
    description: 'Disables the field and calendar button and excludes the value from form submission.',
    control: 'boolean',
  },
  readonly: {
    description: 'Allows selecting and copying without editing. Hides the calendar button.',
    control: 'boolean',
  },
  required: { description: 'Blocks form submission without a date.', control: 'boolean' },
};

/**
 * Field states in both themes.
 */
export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiInputDate label={translate(COPY, 'defaultLabel', locale)} helperMessage={translate(COPY, 'helperMessage', locale)} />
      <UaiInputDate
        label={translate(COPY, 'filledLabel', locale)}
        value="2026-12-25"
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputDate
        label={translate(COPY, 'errorLabel', locale)}
        value="2026-12-25"
        danger
        errorMessage={translate(COPY, 'chooseBusinessDay', locale)}
      />
      <UaiInputDate
        label={translate(COPY, 'successLabel', locale)}
        value="2026-12-25"
        success
        successMessage={translate(COPY, 'dateConfirmed', locale)}
      />
      <UaiInputDate
        label={translate(COPY, 'disabledLabel', locale)}
        value="2026-12-25"
        disabled
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiInputDate
        label={translate(COPY, 'readonlyLabel', locale)}
        value="2026-12-25"
        readonly
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
    </div>
  );
};

/**
 * Focus appears on the field outline and as its own ring on the calendar button.
 * Use the buttons to focus and blur programmatically (`setFocus()` and `removeFocus()`).
 */
export const Focus = () => {
  const locale = useStorybookLocale();
  const field = useRef(null);
  return (
    <div style={column}>
      <UaiInputDate
        ref={field}
        label={translate(COPY, 'focusLabel', locale)}
        value="2026-12-25"
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <div style={row}>
        <UaiButton variant="outline" color="content" onUaiClick={() => field.current.setFocus()}>
          {translate(COPY, 'focusField', locale)}
        </UaiButton>
        <UaiButton variant="text" color="content" onUaiClick={() => field.current.removeFocus()}>
          {translate(COPY, 'blurField', locale)}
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
          <UaiInputDate size={size} label={translate(COPY, 'dateLabel', locale)} />
        </div>
      ))}
    </div>
  );
};

/**
 * The same ISO `value` across all three languages: changes default texts while keeping the browser locale format.
 */
export const Languages = () => (
  <div style={grid}>
    {['pt_BR', 'en_US', 'es_ES'].map((language) => (
      <div key={language} style={column}>
        <div style={caption}>language="{language}"</div>
        <UaiInputDate language={language} value="2026-12-25" />
        <UaiInputDate language={language} />
      </div>
    ))}
  </div>
);

/**
 * `min` and `max` constrain valid input and the calendar. Blur the field with an out-of-range date to see the message;
 * without `minErrorMessage` or `maxErrorMessage`, the default message with the bound is shown.
 */
export const Range = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiInputDate
        label={translate(COPY, 'checkIn2026', locale)}
        min="2026-01-01"
        max="2026-12-31"
        value="2025-12-31"
        helperMessage={translate(COPY, 'rangeHelper', locale)}
      />
      <UaiInputDate
        label={translate(COPY, 'customMessages', locale)}
        min="2026-01-01"
        max="2026-12-31"
        value="2027-01-15"
        minErrorMessage={translate(COPY, 'checkInStarts', locale)}
        maxErrorMessage={translate(COPY, 'checkInEnds', locale)}
      />
    </div>
  );
};

/**
 * Native form: with `name`, submits the date in ISO format. Without a valid date, nothing is submitted. Reset restores
 * the initial date.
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
      <UaiInputDate
        name="birth"
        label={translate(COPY, 'birthDate', locale)}
        value="1990-05-20"
        max="2026-01-01"
        required
        requiredErrorMessage={translate(COPY, 'birthRequired', locale)}
        dateErrorMessage={translate(COPY, 'invalidDate', locale)}
        maxErrorMessage={translate(COPY, 'birthMax', locale)}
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
 * Events emitted when typing, picking from the calendar, focusing, and blurring. `uaiChange` carries the ISO date.
 */
export const Events = () => {
  const locale = useStorybookLocale();
  const [log, setLog] = useState([]);
  const add = (name) => (event) => {
    const detail = event.detail && event.detail.value !== undefined ? `: "${event.detail.value}"` : '';
    setLog((items) => [`${name}${detail}`, ...items].slice(0, 6));
  };
  return (
    <div style={column}>
      <UaiInputDate
        label={translate(COPY, 'dateLabel', locale)}
        onUaiChange={add('uaiChange')}
        onUaiInput={add('uaiInput')}
        onUaiFocus={add('uaiFocus')}
        onUaiOnBlur={add('uaiOnBlur')}
      />
      <div style={caption}>
        {log.length ? log.map((item, index) => <div key={index}>{item}</div>) : translate(COPY, 'noEvents', locale)}
      </div>
    </div>
  );
};

const usageSource = `import React, { useState } from 'react';
import { UaiButton, UaiInputDate, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function ScheduleForm() {
  const [date, setDate] = useState('');
  const [sent, setSent] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(new FormData(event.currentTarget).get('visit'));
  };

  return (
    <UaiThemeProvider theme="light">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
        <UaiInputDate
          name="visit"
          label="Visit date"
          helperMessage="We operate from January to June 2026."
          value={date}
          min="2026-01-01"
          max="2026-06-30"
          required
          requiredErrorMessage="Enter the visit date."
          minErrorMessage="Choose a date starting from 2026-01-01."
          maxErrorMessage="Choose a date up to 2026-06-30."
          onUaiChange={(event) => setDate(event.detail.value)}
        />
        <UaiButton type="submit">Schedule</UaiButton>
        {sent && <span>Scheduled for: {sent}</span>}
      </form>
    </UaiThemeProvider>
  );
}`;

/**
 * Scheduling form with state-controlled date bounded by `min` and `max`. The submitted value is ISO.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [date, setDate] = useState('');
  const [sent, setSent] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(new FormData(event.currentTarget).get('visit'));
  };

  return (
    <form onSubmit={handleSubmit} style={column}>
      <UaiInputDate
        name="visit"
        label={translate(COPY, 'visitDate', locale)}
        helperMessage={translate(COPY, 'visitHelper', locale)}
        value={date}
        min="2026-01-01"
        max="2026-06-30"
        required
        requiredErrorMessage={translate(COPY, 'visitRequired', locale)}
        minErrorMessage={translate(COPY, 'visitMin', locale)}
        maxErrorMessage={translate(COPY, 'visitMax', locale)}
        onUaiChange={(event) => setDate(event.detail.value)}
      />
      <UaiButton type="submit">{translate(COPY, 'schedule', locale)}</UaiButton>
      {sent && (
        <span style={caption}>
          {translate(COPY, 'scheduledFor', locale)} {sent}
        </span>
      )}
    </form>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

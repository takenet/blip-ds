import React, { useId, useState } from 'react';
import { UaiButton, UaiButtonGroup, UaiDatepicker, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-datepicker.mdx';

const COPY = {
  en: {
    sendDate: 'Send date',
    reportPeriod: 'Report period',
    campaign: 'Campaign',
    limitMessage: 'Choose a period from Jan 5 to Mar 20.',
    defaultLabel: 'Default',
    helperMessage: 'Helper message',
    filledLabel: 'Filled',
    errorLabel: 'Error',
    chooseDate: 'Choose a date.',
    disabledLabel: 'Disabled',
    periodLabel: 'Period',
    days7: '7 days',
    days30: '30 days',
    custom: 'Custom',
  },
  'pt-BR': {
    sendDate: 'Data do envio',
    reportPeriod: 'Período do relatório',
    campaign: 'Campanha',
    limitMessage: 'Escolha um período de 5/jan a 20/mar.',
    defaultLabel: 'Padrão',
    helperMessage: 'Mensagem de ajuda',
    filledLabel: 'Preenchido',
    errorLabel: 'Erro',
    chooseDate: 'Escolha uma data.',
    disabledLabel: 'Desabilitado',
    periodLabel: 'Período',
    days7: '7 dias',
    days30: '30 dias',
    custom: 'Personalizado',
  },
  es: {
    sendDate: 'Fecha de envío',
    reportPeriod: 'Período del informe',
    campaign: 'Campaña',
    limitMessage: 'Elige un período del 5/ene al 20/mar.',
    defaultLabel: 'Predeterminado',
    helperMessage: 'Mensaje de ayuda',
    filledLabel: 'Completado',
    errorLabel: 'Error',
    chooseDate: 'Elige una fecha.',
    disabledLabel: 'Deshabilitado',
    periodLabel: 'Período',
    days7: '7 días',
    days30: '30 días',
    custom: 'Personalizado',
  },
};

export default {
  id: 'uai-components-datepicker',
  title: 'Components/Selection/Datepicker',
  component: UaiDatepicker,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ minHeight: 'calc(12 * var(--uai-control-height-medium))' }}>
          <Story />
        </div>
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

/**
 * Test all properties.
 */
export const Playground = (args) => (
  <div style={{ maxWidth: 'var(--uai-width-dialog)' }}>
    <UaiDatepicker {...args} />
  </div>
);

Playground.args = {
  typeOfDate: 'period',
  label: 'Period',
  placeholder: '',
  valueDateSelected: '',
  valueEndDateSelected: '',
  startDateLimit: '',
  endDateLimit: '',
  message: '',
  variantBanner: 'warning',
  language: 'en_US',
  positionOptions: 'auto',
  size: 'medium',
  helperMessage: 'Choose the start and end dates and click Apply.',
  danger: false,
  errorMessage: 'Choose a valid period.',
  disabled: false,
};

Playground.argTypes = {
  typeOfDate: {
    table: { defaultValue: { summary: 'single' } },
    description: 'A single date (`single`) or a date range (`period`).',
    options: ['single', 'period'],
    control: { type: 'select' },
  },
  label: { description: 'Label above the field. When omitted, uses the default localized label ("Date").', control: 'text' },
  placeholder: { description: 'Placeholder when empty. When omitted, shows the regional date format.', control: 'text' },
  valueDateSelected: { description: 'Selected date or period start in ISO `YYYY-MM-DD`.', control: 'text' },
  valueEndDateSelected: { description: 'Period end in ISO `YYYY-MM-DD`.', control: 'text' },
  startDateLimit: { description: 'Earliest selectable date in ISO format.', control: 'text' },
  endDateLimit: { description: 'Latest selectable date in ISO format.', control: 'text' },
  message: { description: 'Message inside the panel, above the buttons.', control: 'text' },
  variantBanner: {
    table: { defaultValue: { summary: 'warning' } },
    description: 'Tone of the panel message.',
    options: ['system', 'info', 'success', 'warning', 'error'],
    control: { type: 'select' },
  },
  language: {
    table: { defaultValue: { summary: 'pt_BR' } },
    description: 'Language for built-in copy and calendar.',
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: { type: 'select' },
  },
  positionOptions: {
    table: { defaultValue: { summary: 'auto' } },
    description: 'Side and alignment of the panel.',
    options: ['auto', 'bottom-left', 'bottom-right', 'top-left', 'top-right', 'bottom-center', 'top-center'],
    control: { type: 'select' },
  },
  size: {
    table: { defaultValue: { summary: 'medium' } },
    description: 'Field height.',
    options: ['short', 'medium'],
    control: { type: 'select' },
  },
  helperMessage: { description: 'Helper message below the field.', control: 'text' },
  danger: { description: 'Error state.', control: 'boolean' },
  errorMessage: { description: 'Message shown with `danger`.', control: 'text' },
  disabled: { description: 'Disables the field.', control: 'boolean' },
  trigger: {
    description:
      'Id of an element on the page that opens the panel, such as a `uai-button`. When set, the field is hidden. See the "ExternalTrigger" story.',
    control: false,
  },
};

/**
 * Single date: one month and the "Date" field.
 */
export const Single = () => {
  const locale = useStorybookLocale();
  const [date, setDate] = useState('2026-01-15');
  return (
    <div style={column}>
      <UaiDatepicker
        label={translate(COPY, 'sendDate', locale)}
        valueDateSelected={date}
        onUaiConcludeDatepicker={(event) => setDate(event.detail.startDate)}
        onUaiEmptyConcludeDatepicker={() => setDate(null)}
      />
      <span style={caption}>startDate: {date || '—'}</span>
    </div>
  );
};

/**
 * Period: two months side by side, start and end inputs, filled range, and hover preview.
 */
export const Period = () => {
  const locale = useStorybookLocale();
  const [period, setPeriod] = useState({ startDate: '2026-01-15', endDate: '2026-02-15' });
  return (
    <div style={column}>
      <UaiDatepicker
        label={translate(COPY, 'reportPeriod', locale)}
        typeOfDate="period"
        valueDateSelected={period.startDate}
        valueEndDateSelected={period.endDate}
        onUaiConcludeDatepicker={(event) => setPeriod(event.detail)}
        onUaiEmptyConcludeDatepicker={() => setPeriod({ startDate: null, endDate: null })}
      />
      <span style={caption}>
        startDate: {period.startDate || '—'} · endDate: {period.endDate || '—'}
      </span>
    </div>
  );
};

/**
 * Limits and message: days outside `startDateLimit` and `endDateLimit` are disabled.
 */
export const Limits = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <UaiDatepicker
        label={translate(COPY, 'campaign', locale)}
        typeOfDate="period"
        startDateLimit="2026-01-05"
        endDateLimit="2026-03-20"
        message={translate(COPY, 'limitMessage', locale)}
        variantBanner="info"
      />
    </div>
  );
};

/**
 * Field states.
 */
export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiDatepicker
        label={translate(COPY, 'defaultLabel', locale)}
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiDatepicker
        label={translate(COPY, 'filledLabel', locale)}
        typeOfDate="period"
        valueDateSelected="2026-01-15"
        valueEndDateSelected="2026-02-15"
      />
      <UaiDatepicker
        label={translate(COPY, 'errorLabel', locale)}
        danger
        errorMessage={translate(COPY, 'chooseDate', locale)}
      />
      <UaiDatepicker
        label={translate(COPY, 'disabledLabel', locale)}
        disabled
        valueDateSelected="2026-01-15"
      />
    </div>
  );
};

const usageSource = `import React, { useState } from 'react';
import { UaiDatepicker } from 'blip-ds-react/dist/components';

export function ReportPeriod() {
  const [period, setPeriod] = useState({ startDate: null, endDate: null });

  return (
    <UaiDatepicker
      label="Report period"
      typeOfDate="period"
      endDateLimit="2026-12-31"
      valueDateSelected={period.startDate}
      valueEndDateSelected={period.endDate}
      onUaiConcludeDatepicker={(event) => setPeriod(event.detail)}
      onUaiEmptyConcludeDatepicker={() => setPeriod({ startDate: null, endDate: null })}
    />
  );
}`;

/**
 * A state-controlled period: the value updates only when the user clicks Apply.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [period, setPeriod] = useState({ startDate: null, endDate: null });
  return (
    <div style={column}>
      <UaiDatepicker
        label={translate(COPY, 'reportPeriod', locale)}
        typeOfDate="period"
        endDateLimit="2026-12-31"
        valueDateSelected={period.startDate}
        valueEndDateSelected={period.endDate}
        onUaiConcludeDatepicker={(event) => setPeriod(event.detail)}
        onUaiEmptyConcludeDatepicker={() => setPeriod({ startDate: null, endDate: null })}
      />
      <span style={caption}>
        startDate: {period.startDate || '—'} · endDate: {period.endDate || '—'}
      </span>
    </div>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

const shownDay = (iso) => iso.split('-').reverse().slice(0, 2).join('/');

const triggerSource = `import React, { useState } from 'react';
import { UaiButton, UaiButtonGroup, UaiDatepicker } from 'blip-ds-react/dist/components';

export function ContactsPeriod() {
  const [period, setPeriod] = useState(null);

  return (
    <>
      <UaiButtonGroup label="Period" size="medium">
        <UaiButton id="period-7">7 days</UaiButton>
        <UaiButton id="period-30">30 days</UaiButton>
        <UaiButton id="period-custom" iconLeft="calendar">
          {period ? \`\${period.startDate} – \${period.endDate}\` : 'Custom'}
        </UaiButton>
      </UaiButtonGroup>
      <UaiDatepicker
        trigger="period-custom"
        typeOfDate="period"
        positionOptions="bottom-left"
        endDateLimit="2026-12-31"
        valueDateSelected={period?.startDate}
        valueEndDateSelected={period?.endDate}
        onUaiConcludeDatepicker={(event) => setPeriod(event.detail)}
      />
    </>
  );
}`;

/**
 * External trigger: the "Custom" button in a `uai-button-group` opens only the panel. With `trigger`, the field is
 * hidden, the panel anchors to the button, and focus returns to it on close.
 */
export const ExternalTrigger = () => {
  const locale = useStorybookLocale();
  const [period, setPeriod] = useState(null);
  const custom = `period-custom-${useId().replace(/[^\w-]/g, '')}`;
  return (
    <div style={{ ...column, maxWidth: 'none', alignItems: 'flex-start' }}>
      <UaiButtonGroup label={translate(COPY, 'periodLabel', locale)} size="medium">
        <UaiButton id={`${custom}-7`}>{translate(COPY, 'days7', locale)}</UaiButton>
        <UaiButton id={`${custom}-30`}>{translate(COPY, 'days30', locale)}</UaiButton>
        <UaiButton id={custom} iconLeft="calendar">
          {period ? `${shownDay(period.startDate)} – ${shownDay(period.endDate)}` : translate(COPY, 'custom', locale)}
        </UaiButton>
      </UaiButtonGroup>
      <UaiDatepicker
        trigger={custom}
        typeOfDate="period"
        positionOptions="bottom-left"
        endDateLimit="2026-12-31"
        valueDateSelected={period?.startDate}
        valueEndDateSelected={period?.endDate}
        onUaiConcludeDatepicker={(event) => setPeriod(event.detail)}
        onUaiEmptyConcludeDatepicker={() => setPeriod(null)}
      />
      <span style={caption}>
        startDate: {period?.startDate || '—'} · endDate: {period?.endDate || '—'}
      </span>
    </div>
  );
};

ExternalTrigger.parameters = {
  docs: { source: { code: triggerSource, language: 'jsx' } },
};

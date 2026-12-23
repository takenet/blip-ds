import React, { useState } from 'react';
import { UaiAutocomplete, UaiButton, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-autocomplete.mdx';

const COPY = {
  en: {
    defaultLabel: 'Default',
    filledLabel: 'Filled',
    errorLabel: 'Error',
    successLabel: 'Success',
    disabledLabel: 'Disabled',
    withIconLabel: 'With icon',
    searchCity: 'Search city',
    helperMessage: 'Helper message',
    cityOutOfArea: 'City out of service area.',
    cityServed: 'City served.',
    servedCities: 'Served cities',
    capitals: 'Capitals',
    loadingLabel: 'Loading',
    noOptionsLabel: 'No options',
    openToSee: 'Open to see',
    deliveryCity: 'Delivery city',
    save: 'Save',
    deliveryIn: 'Delivery in',
  },
  'pt-BR': {
    defaultLabel: 'Padrão',
    filledLabel: 'Preenchido',
    errorLabel: 'Erro',
    successLabel: 'Sucesso',
    disabledLabel: 'Desabilitado',
    withIconLabel: 'Com ícone',
    searchCity: 'Buscar cidade',
    helperMessage: 'Mensagem de ajuda',
    cityOutOfArea: 'Cidade fora da área.',
    cityServed: 'Cidade atendida.',
    servedCities: 'Cidades atendidas',
    capitals: 'Capitais',
    loadingLabel: 'Carregando',
    noOptionsLabel: 'Sem opções',
    openToSee: 'Abra para ver',
    deliveryCity: 'Cidade de entrega',
    save: 'Salvar',
    deliveryIn: 'Entrega em',
  },
  es: {
    defaultLabel: 'Predeterminado',
    filledLabel: 'Completado',
    errorLabel: 'Error',
    successLabel: 'Éxito',
    disabledLabel: 'Deshabilitado',
    withIconLabel: 'Con ícono',
    searchCity: 'Buscar ciudad',
    helperMessage: 'Mensaje de ayuda',
    cityOutOfArea: 'Ciudad fuera del área.',
    cityServed: 'Ciudad atendida.',
    servedCities: 'Ciudades atendidas',
    capitals: 'Capitales',
    loadingLabel: 'Cargando',
    noOptionsLabel: 'Sin opciones',
    openToSee: 'Abre para ver',
    deliveryCity: 'Ciudad de entrega',
    save: 'Guardar',
    deliveryIn: 'Entrega en',
  },
};

export default {
  id: 'uai-components-autocomplete',
  title: 'Components/Selection/Autocomplete',
  component: UaiAutocomplete,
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

const CITIES = [
  { value: 'sp', label: 'São Paulo' },
  { value: 'rj', label: 'Rio de Janeiro' },
  { value: 'bh', label: 'Belo Horizonte' },
  { value: 'poa', label: 'Porto Alegre' },
  { value: 'cwb', label: 'Curitiba' },
  { value: 'rec', label: 'Recife' },
  { value: 'ssa', label: 'Salvador' },
  { value: 'for', label: 'Fortaleza' },
  { value: 'bsb', label: 'Brasília' },
  { value: 'man', label: 'Manaus', disabled: true },
];

/**
 * Test all properties.
 */
export const Playground = (args) => <UaiAutocomplete {...args} />;

Playground.args = {
  label: 'City',
  options: CITIES,
  value: '',
  selectionType: 'single',
  selectionTitle: '',
  selectedAll: true,
  placeholder: 'Search city',
  icon: '',
  size: 'medium',
  optionsPosition: 'auto',
  clearIconOnFocus: false,
  loading: false,
  language: 'en_US',
  helperMessage: 'Type to search.',
  errorMessage: 'Choose a served city.',
  successMessage: 'City served.',
  danger: false,
  success: false,
  disabled: false,
  required: false,
};

Playground.argTypes = {
  label: { description: 'Label above the field. Without a visible label, use `aria-label`.', control: 'text' },
  options: { description: 'Options `{ value, label, icon?, disabled?, checked? }`.', control: 'object' },
  value: { description: 'Selected value when `selectionType="single"`.', control: 'text' },
  selectionType: {
    table: { defaultValue: { summary: 'single' } },
    description: 'Single option (`single`) or multiple (`multiple`, with checkboxes).',
    options: ['single', 'multiple'],
    control: { type: 'select' },
  },
  selectionTitle: { description: 'Heading above the options in multiple selection.', control: 'text' },
  selectedAll: { description: 'In multiple selection, shows "Select all" at the top.', control: 'boolean' },
  placeholder: { description: 'Placeholder text when the field is empty.', control: 'text' },
  icon: { description: 'Name of a UaiIcon before the text, such as `search`.', control: 'text' },
  size: {
    table: { defaultValue: { summary: 'medium' } },
    description: 'Field height.',
    options: ['short', 'medium'],
    control: { type: 'select' },
  },
  optionsPosition: {
    table: { defaultValue: { summary: 'auto' } },
    description: 'List placement: wherever space is available (`auto`), above (`top`), or below (`bottom`).',
    options: ['auto', 'top', 'bottom'],
    control: { type: 'select' },
  },
  clearIconOnFocus: { description: 'Shows the clear button only while the field is focused.', control: 'boolean' },
  loading: { description: 'Indicates in the list that options are loading.', control: 'boolean' },
  language: {
    table: { defaultValue: { summary: 'pt_BR' } },
    description: 'Language of built-in default texts.',
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: { type: 'select' },
  },
  helperMessage: { description: 'Helper message below the field.', control: 'text' },
  errorMessage: { description: 'Message shown with `danger`.', control: 'text' },
  successMessage: { description: 'Message shown with `success`.', control: 'text' },
  danger: { description: 'Error state. Takes precedence over `success`.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: { description: 'Disables the field and excludes its value from form submission.', control: 'boolean' },
  required: { description: 'Requires a selection for the form to be valid.', control: 'boolean' },
};

/**
 * Field states in both themes.
 */
export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiAutocomplete
        label={translate(COPY, 'defaultLabel', locale)}
        options={CITIES}
        placeholder={translate(COPY, 'searchCity', locale)}
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiAutocomplete
        label={translate(COPY, 'filledLabel', locale)}
        options={CITIES}
        value="sp"
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiAutocomplete
        label={translate(COPY, 'errorLabel', locale)}
        options={CITIES}
        value="sp"
        danger
        errorMessage={translate(COPY, 'cityOutOfArea', locale)}
      />
      <UaiAutocomplete
        label={translate(COPY, 'successLabel', locale)}
        options={CITIES}
        value="sp"
        success
        successMessage={translate(COPY, 'cityServed', locale)}
      />
      <UaiAutocomplete
        label={translate(COPY, 'disabledLabel', locale)}
        options={CITIES}
        value="sp"
        disabled
        helperMessage={translate(COPY, 'helperMessage', locale)}
      />
      <UaiAutocomplete
        label={translate(COPY, 'withIconLabel', locale)}
        options={CITIES}
        icon="search"
        placeholder={translate(COPY, 'searchCity', locale)}
      />
    </div>
  );
};

/**
 * Multiple selection: options become checkboxes, "Select all" appears at the top, and the field shows how many are
 * checked. Selection comes from `checked` on the options.
 */
export const Multiple = () => {
  const locale = useStorybookLocale();
  const [checked, setChecked] = useState(['sp', 'rj']);
  return (
    <div style={column}>
      <UaiAutocomplete
        label={translate(COPY, 'servedCities', locale)}
        selectionType="multiple"
        selectionTitle={translate(COPY, 'capitals', locale)}
        placeholder={translate(COPY, 'searchCity', locale)}
        options={CITIES.map((city) => ({ ...city, checked: checked.includes(city.value) }))}
        onUaiMultiselectedChange={(event) => setChecked(event.detail.value.map((option) => option.value))}
      />
      <span style={caption}>checked: {checked.join(', ') || '—'}</span>
    </div>
  );
};

/**
 * Loading list and empty search results.
 */
export const ListStates = () => {
  const locale = useStorybookLocale();
  return (
    <div style={grid}>
      <UaiAutocomplete
        label={translate(COPY, 'loadingLabel', locale)}
        options={[]}
        loading
        placeholder={translate(COPY, 'openToSee', locale)}
      />
      <UaiAutocomplete
        label={translate(COPY, 'noOptionsLabel', locale)}
        options={[]}
        placeholder={translate(COPY, 'openToSee', locale)}
      />
    </div>
  );
};

/**
 * `short` and `medium` sizes.
 */
export const Sizes = () => (
  <div style={grid}>
    <UaiAutocomplete label="Short" size="short" options={CITIES} value="sp" />
    <UaiAutocomplete label="Medium" size="medium" options={CITIES} value="sp" />
  </div>
);

const usageSource = `import React, { useState } from 'react';
import { UaiAutocomplete, UaiButton } from 'blip-ds-react/dist/components';

const CITIES = [
  { value: 'sp', label: 'São Paulo' },
  { value: 'rj', label: 'Rio de Janeiro' },
  { value: 'bh', label: 'Belo Horizonte' },
];

export function DeliveryCity() {
  const [city, setCity] = useState(null);
  const [saved, setSaved] = useState('');

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(new FormData(event.currentTarget).get('city'));
      }}
    >
      <UaiAutocomplete
        label="Delivery city"
        name="city"
        placeholder="Search city"
        options={CITIES}
        value={city}
        required
        onUaiChange={(event) => setCity(event.detail.value)}
      />
      <UaiButton type="submit">Save</UaiButton>
      {saved && <span>Delivery in {saved}.</span>}
    </form>
  );
}`;

/**
 * A state-controlled, required city submitted in the form via `name`.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [city, setCity] = useState(null);
  const [saved, setSaved] = useState('');
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(new FormData(event.currentTarget).get('city'));
      }}
    >
      <UaiAutocomplete
        label={translate(COPY, 'deliveryCity', locale)}
        name="city"
        placeholder={translate(COPY, 'searchCity', locale)}
        options={CITIES}
        value={city}
        required
        onUaiChange={(event) => setCity(event.detail.value)}
      />
      <UaiButton type="submit">{translate(COPY, 'save', locale)}</UaiButton>
      {saved && (
        <span style={caption}>
          {translate(COPY, 'deliveryIn', locale)} {saved}.
        </span>
      )}
    </form>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

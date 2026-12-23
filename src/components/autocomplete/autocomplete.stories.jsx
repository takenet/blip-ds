import React, { useEffect } from 'react';
import DocumentationTemplate from './autocomplete.mdx';
import { BdsAutocomplete, BdsSelectOption } from '../../../blip-ds-react/dist/components';

export default {
  title: 'BDS Components/[deprecated] Autocomplete',
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Properties = (args) => {
  const el = document.getElementsByClassName('sb-story');
  if (el.length !== 0) {
    el[0].style.height = '300px';
    el[0].style.position = 'relative';
    el[0].style.background = 'none';
  }
  return (
    <bds-autocomplete
      label={args.label}
      icon={args.icon}
      value={args.value}
      disabled={args.disabled}
      placeholder={args.placeholder}
      selection-type={args.selectionType}
      selection-title={args.selectionTitle}
      selected-all={args.selectedAll}
      options-position={args.optionsPosition}
      danger={args.danger}
      error-message={args.errorMessage}
      helper-message={args.helperMessage}
      success-message={args.successMessage}
      success={args.success}
      options={args.options}
      search-only-title={args.searchOnlyTitle}
      clear-icon-on-focus={args.clearIconOnFocus}
      data-test={args.dataTest}
      loading={args.loading}
      language={args.language}
    >
      <bds-select-option value="1">Millie Bobby</bds-select-option>
      <bds-select-option value="2">Finn Wolfhard</bds-select-option>
      <bds-select-option value="3">David Harbour</bds-select-option>
      <bds-select-option value="4">Gaten Matarazzo</bds-select-option>
      <bds-select-option value="5">Caleb McLaughlin</bds-select-option>
      <bds-select-option value="6">Noah Schnapp</bds-select-option>
    </bds-autocomplete>
  );
};

Properties.argTypes = {
  label: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the text displayed as the component label.',
    control: 'text',
  },
  icon: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the icon used in the field (outline icons only).',
    control: 'text',
  },
  disabled: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the component is disabled (non-interactive).',
    control: 'boolean',
  },
  selectionType: {
    table: {
      defaultValue: { summary: 'single' },
    },
    description: 'Set the item selection mode. "single" allows one item at a time, "multiple" allows multiple selections.',
    options: ['single', 'multiple'],
    control: 'select',
  },
  selectedAll: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the select-all option is displayed.',
    control: 'boolean',
  },
  selectionTitle: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Title text displayed when selecting multiple items.',
    control: 'text',
  },
  placeholder: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Hint text displayed inside the input field when empty.',
    control: 'text',
  },
  errorMessage: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Error message displayed when the value is invalid.',
    control: 'text',
  },
  helperMessage: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Helper message displayed below the field guiding the user.',
    control: 'text',
  },
  successMessage: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Message displayed when the field action succeeds.',
    control: 'text',
  },
  success: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the component is in the success state.',
    control: 'boolean',
  },
  danger: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the component displays an error/danger style.',
    control: 'boolean',
  },
  options: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Selection options for the autocomplete, passed as a JSON array of objects or as `bds-select-option` child components.',
    control: 'object',
  },
  searchOnlyTitle: {
    table: {
      defaultValue: { summary: 'true' },
    },
    description: 'Set whether search matches only the option titles.',
    control: 'boolean',
  },
  clearIconOnFocus: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'When true, the clear icon appears only while the field is focused.',
    control: 'boolean',
  },
  dataTest: {
    table: {
      defaultValue: { summary: 'null' },
    },
    description: 'Attribute used for automated testing of the component.',
    control: 'text',
  },
  loading: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the component is in a loading state.',
    control: 'boolean',
  },
  language: {
    table: {
      defaultValue: { summary: 'pt_BR' },
    },
    description: 'Set the component language, affecting messages and formatting.',
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: 'select',
  },
};

Properties.args = {
  label: 'Label',
  icon: '',
  disabled: false,
  placeholder: 'Select an option',
  selectionType: 'single',
  selectedAll: true,
  selectionTitle: 'Selection Title',
  errorMessage: '',
  helperMessage: '',
  successMessage: '',
  success: false,
  danger: false,
  options: '[{"value": "1", "label": "Millie Bobby"}, {"value": "2", "label": "Finn Wolfhard"}, {"value": "3", "label": "David Harbour"}, {"value": "4", "label": "Gaten Matarazzo"}, {"value": "5", "label": "Caleb McLaughlin"}, {"value": "6", "label": "Noah Schnapp"}]',
  searchOnlyTitle: true,
  clearIconOnFocus: false,
  dataTest: '',
  loading: false,
  language: 'pt_BR',
};



export const Events = () => {
  useEffect(() => {
    const autocomplete = document.getElementById('autocomplete');
    autocomplete.addEventListener('bdsMultiselectedChange', () => {
      console.log('Evento Multiselected Change funcionando');
    });
    autocomplete.addEventListener('bdsBlur', () => {
      console.log('Evento Blur funcionando');
    });
    autocomplete.addEventListener('bdsCancel', () => {
      console.log('Evento Cancel funcionando');
    });
    autocomplete.addEventListener('bdsChange', () => {
      console.log('Evento Change funcionando');
    });
    autocomplete.addEventListener('bdsFocus', () => {
      console.log('Evento Focus funcionando');
    });
    autocomplete.addEventListener('bdsInput', () => {
      console.log('Evento Input funcionando');
    });
    autocomplete.addEventListener('bdsSelectedChange', () => {
      console.log('Evento Selected Change funcionando');
    });
  });
  return (
    <>
      <bds-autocomplete id="autocomplete" label="label" icon="email" value="" disabled={false} placeholder="Select">
        <bds-select-option value="1">Millie Bobby</bds-select-option>
        <bds-select-option value="2">Finn Wolfhard</bds-select-option>
        <bds-select-option value="3">David Harbour</bds-select-option>
        <bds-select-option value="4">Gaten Matarazzo</bds-select-option>
        <bds-select-option value="5">Caleb McLaughlin</bds-select-option>
        <bds-select-option value="6">Noah Schnapp</bds-select-option>
      </bds-autocomplete>
    </>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsAutocomplete label="label" icon="email" value="" disabled={false} placeholder="Select">
      <BdsSelectOption value="1">Millie Bobby</BdsSelectOption>
      <BdsSelectOption value="2">Finn Wolfhard</BdsSelectOption>
      <BdsSelectOption value="3">David Harbour</BdsSelectOption>
      <BdsSelectOption value="4">Gaten Matarazzo</BdsSelectOption>
      <BdsSelectOption value="5">Caleb McLaughlin</BdsSelectOption>
      <BdsSelectOption value="6">Noah Schnapp</BdsSelectOption>
    </BdsAutocomplete>
  );
};

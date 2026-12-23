import React, { useEffect } from 'react';
import DocumentationTemplate from './chip-selected.mdx';
import { BdsChipSelected } from '../../../blip-ds-react/dist/components';

export default {
  title: 'BDS Components/Chip Selected',
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Properties = (args) => (
  <bds-chip-selected
    color={args.color}
    icon={args.icon}
    selected={args.selected}
    disabled={args.disabled}
    size={args.size}
  >
    Chip-selected Default
  </bds-chip-selected>
);

Properties.argTypes = {
  color: {
    table: {
      defaultValue: { summary: 'default' },
    },
    description: 'Choose the chip selected color.',
    options: ['default', 'danger', 'info', 'outline', 'success', 'warning'],
    control: 'select',
  },
  icon: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Choose the icon displayed in the component.',
    control: 'text',
  },
  selected: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the component starts selected.',
    control: 'boolean',
  },
  disabled: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Set whether the component is disabled.',
    control: 'boolean',
  },
  size: {
    table: {
      defaultValue: { summary: 'standard' },
    },
    description: 'Choose the chip size.',
    options: ['standard', 'tall'],
    control: 'select',
  },
};

Properties.args = {
  color: 'default',
  icon: '',
  selected: false,
  disabled: false,
  size: 'tall',
};

export const Events = () => {
  useEffect(() => {
    const chip = document.getElementById('chip-selected');
    chip.addEventListener('chipClick', () => {
      console.log('Evento chipClick funcionando');
    });
  });
  return (
    <bds-chip-selected id="chip-selected" color="default" icon="" selected={false} disabled={false} size="tall">
      Chip-selected Default
    </bds-chip-selected>
  );
};

export const FrameworkReact = () => (
  <BdsChipSelected color="default" icon="" avatar="" selected={false} close={false} disabled={false} size="tall">
    Chip-selected Default
  </BdsChipSelected>
);

import React from 'react';
import { UaiAvatarGroup, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-avatar-group.mdx';

const COPY = {
  en: {
    groupSize: 'Group size',
  },
  'pt-BR': {
    groupSize: 'Grupo tamanho',
  },
  es: {
    groupSize: 'Grupo tamaño',
  },
};

const sizes = ['micro', 'extra-small', 'small', 'standard', 'large', 'extra-large'];
const sampleUsers = [
  { id: '1', name: 'Michael Scott' },
  { id: '2', name: 'Dwight Schrute' },
  { id: '3', name: 'Jim Halpert' },
  { id: '4', name: 'Pam Beesly' },
  { id: '5', name: 'Ryan Howard' },
  { id: '6', name: 'Andy Bernard' },
  { id: '7', name: 'Stanley Hudson' },
  { id: '8', name: 'Kevin Malone' },
];

export default {
  id: 'uai-components-avatargroup',
  title: 'Components/Visual Elements/AvatarGroup',
  component: UaiAvatarGroup,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
};

export const Playground = (args) => <UaiAvatarGroup {...args} />;

Playground.args = {
  size: 'standard',
  users: sampleUsers,
  canClick: false,
  ariaLabel: 'Space participants',
};

Playground.argTypes = {
  size: {
    options: sizes,
    control: 'select',
    table: { defaultValue: { summary: 'standard' } },
  },
  canClick: { control: 'boolean' },
  ariaLabel: { control: 'text' },
};

export const Sizes = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-lg)' }}>
      {sizes.map((size) => (
        <div key={size} style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}>
          <UaiTypo
            tag="span"
            variant="caption"
            margin={false}
            style={{ minWidth: 'var(--uai-sizing-5xl)', color: 'var(--uai-content-secondary)' }}
          >
            {size}
          </UaiTypo>
          <UaiAvatarGroup
            size={size}
            users={sampleUsers}
            ariaLabel={`${translate(COPY, 'groupSize', locale)} ${size}`}
          />
        </div>
      ))}
    </div>
  );
};

import React from 'react';
import { UaiIcon, UaiIconBox } from '../../../blip-ds-react/dist/components';
import { withUaiTheme } from '../../../.storybook/uai-decorators';
import DocumentationTemplate from './uai-icon-box.mdx';

const SIZES = ['sm', 'md', 'lg'];

export default {
  title: 'UAI Components/Icon Box',
  component: UaiIconBox,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [withUaiTheme({ style: { padding: 'var(--uai-spacing-md)', backgroundColor: 'var(--uai-surface-paper)' } })],
  argTypes: {
    icon: { control: 'text', description: 'Nome do glifo na fonte de ícones UAI.' },
    iconTheme: { options: ['outline', 'solid'], control: 'select', description: 'Estilo do glifo UAI.' },
    size: { options: SIZES, control: 'select', description: 'Escala do contêiner (`sm`, `md` ou `lg`).' },
  },
};

const row = { display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)', flexWrap: 'wrap' };

export const Playground = (args) => <UaiIconBox {...args} />;
Playground.args = {
  icon: 'robot-2',
  iconTheme: 'outline',
  size: 'md',
};

export const Sizes = () => (
  <div style={row}>
    {SIZES.map((size) => (
      <UaiIconBox key={size} icon="robot-2" size={size} />
    ))}
  </div>
);

export const CustomSlot = () => (
  <div style={row}>
    <UaiIconBox size="md">
      <UaiIcon name="sparkle-ai" theme="solid" color="feedback-info" />
    </UaiIconBox>
  </div>
);

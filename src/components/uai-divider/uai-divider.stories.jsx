import React from 'react';
import { UaiDivider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { withUaiTheme } from '../../../.storybook/uai-decorators';
import DocumentationTemplate from './uai-divider.mdx';

const styleTypes = ['solid', 'dashed', 'dotted'];

export default {
  title: 'UAI Components/Divider',
  component: UaiDivider,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: DocumentationTemplate },
  },
  decorators: [withUaiTheme()],
};

export const Playground = (args) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: args.orientation === 'vertical' ? 'var(--uai-sizing-5xl)' : 'auto',
      padding: 'var(--uai-spacing-md)',
    }}
  >
    <UaiDivider {...args} />
  </div>
);

Playground.args = {
  orientation: 'horizontal',
  styleType: 'solid',
  decorative: true,
};

Playground.argTypes = {
  orientation: {
    options: ['horizontal', 'vertical'],
    control: 'select',
  },
  styleType: {
    options: styleTypes,
    control: 'select',
  },
  decorative: { control: 'boolean' },
};

export const Variants = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-lg)' }}>
    {styleTypes.map((styleType) => (
      <div key={styleType} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-xs)' }}>
        <UaiTypo tag="span" variant="caption" margin={false} style={{ color: 'var(--uai-content-secondary)' }}>
          horizontal · {styleType}
        </UaiTypo>
        <UaiDivider orientation="horizontal" styleType={styleType} />
      </div>
    ))}
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-xl)', height: 'var(--uai-sizing-4xl)' }}>
      {styleTypes.map((styleType) => (
        <div key={styleType} style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-xs)', height: '100%' }}>
          <UaiTypo tag="span" variant="caption" margin={false} style={{ color: 'var(--uai-content-secondary)' }}>
            {styleType}
          </UaiTypo>
          <UaiDivider orientation="vertical" styleType={styleType} />
        </div>
      ))}
    </div>
  </div>
);

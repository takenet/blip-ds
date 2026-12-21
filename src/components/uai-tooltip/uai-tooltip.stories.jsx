import React from 'react';
import {
  UaiButton,
  UaiIcon,
  UaiModal,
  UaiThemeProvider,
  UaiTooltip,
  UaiTypo,
} from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-tooltip.mdx';

export default {
  id: 'uai-components-tooltip',
  title: 'Components/Overlays/Tooltip',
  component: UaiTooltip,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--uai-spacing-5xl)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const POSITIONS = [
  'top-left',
  'top-center',
  'top-right',
  'right-top',
  'right-center',
  'right-bottom',
  'bottom-left',
  'bottom-center',
  'bottom-right',
  'left-top',
  'left-center',
  'left-bottom',
];

export const Playground = (args) => (
  <UaiTooltip {...args}>
    <UaiButton>Passe o cursor</UaiButton>
  </UaiTooltip>
);
Playground.args = {
  tooltipText: 'Texto do tooltip',
  position: 'right-center',
  disabled: false,
  maxWidth: '',
};
Playground.argTypes = {
  tooltipText: { control: 'text' },
  position: { control: 'select', options: POSITIONS },
  disabled: { control: 'boolean' },
  maxWidth: { control: 'text' },
};

export const Positions = () => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, max-content)',
      gap: 'var(--uai-spacing-5xl) var(--uai-spacing-9xl)',
    }}
  >
    {['top-center', 'bottom-center', 'left-center', 'right-center', 'top-left', 'bottom-right'].map((position) => (
      <UaiTooltip key={position} position={position} tooltipText={position} ref={(el) => el?.visible()}>
        <UaiButton variant="outline">{position}</UaiButton>
      </UaiTooltip>
    ))}
  </div>
);

export const Methods = () => {
  const ref = React.useRef(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--uai-spacing-lg)' }}>
      <UaiTooltip ref={ref} position="top-center" tooltipText="Texto do tooltip">
        <UaiIcon name="warning" aria-label="Aviso" />
      </UaiTooltip>
      <UaiButton onClick={() => ref.current?.visible()}>Mostrar</UaiButton>
      <UaiButton variant="outline" onClick={() => ref.current?.invisible()}>
        Ocultar
      </UaiButton>
    </div>
  );
};

/**
 * Inside a container that scrolls (`overflow`), as the icons of a side menu on its rail: the tip opens in the top layer
 * and is not cut by the container (SOLFAC-292).
 */
export const InScrollingContainer = () => (
  <div
    data-test="scrolling-container"
    style={{
      overflowY: 'auto',
      width: 'var(--uai-spacing-5xl)',
      height: 'var(--uai-spacing-9xl)',
      border: 'var(--uai-border-width-default) solid var(--uai-border-default)',
    }}
  >
    <UaiTooltip position="right-center" tooltipText="Fora do contêiner" ref={(el) => el?.visible()}>
      <UaiIcon name="home" />
    </UaiTooltip>
  </div>
);

/**
 * Inside an open modal whose body scrolls: the tip follows its trigger when the body scrolls inside the modal's shadow
 * root (SOLFAC-292).
 */
export const InScrollingModal = () => (
  <UaiModal open heading="Rolagem dentro do modal">
    <UaiTooltip position="right-center" tooltipText="Segue o gatilho" ref={(el) => el?.visible()}>
      <UaiIcon name="home" />
    </UaiTooltip>
    {Array.from({ length: 40 }, (_, index) => (
      <UaiTypo key={index} variant="body-base">
        Conteúdo do modal para rolar, linha {index + 1}.
      </UaiTypo>
    ))}
  </UaiModal>
);

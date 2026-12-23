import React from 'react';
import {
  UaiButton,
  UaiIcon,
  UaiModal,
  UaiThemeProvider,
  UaiTooltip,
  UaiTypo,
} from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-tooltip.mdx';

const COPY = {
  en: {
    hoverMe: 'Hover over me',
    tooltipText: 'Tooltip text',
    warning: 'Warning',
    show: 'Show',
    hide: 'Hide',
    outsideContainer: 'Outside container',
    scrollingModalHeading: 'Scrolling inside modal',
    followsTrigger: 'Follows trigger',
    modalScrollLinePrefix: 'Scrollable modal content, line',
  },
  'pt-BR': {
    hoverMe: 'Passe o cursor',
    tooltipText: 'Texto do tooltip',
    warning: 'Aviso',
    show: 'Mostrar',
    hide: 'Ocultar',
    outsideContainer: 'Fora do contêiner',
    scrollingModalHeading: 'Rolagem dentro do modal',
    followsTrigger: 'Segue o gatilho',
    modalScrollLinePrefix: 'Conteúdo do modal para rolar, linha',
  },
  es: {
    hoverMe: 'Pasa el cursor',
    tooltipText: 'Texto del tooltip',
    warning: 'Aviso',
    show: 'Mostrar',
    hide: 'Ocultar',
    outsideContainer: 'Fuera del contenedor',
    scrollingModalHeading: 'Desplazamiento dentro del modal',
    followsTrigger: 'Sigue al disparador',
    modalScrollLinePrefix: 'Contenido desplazable del modal, línea',
  },
};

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

export const Playground = (args) => {
  const locale = useStorybookLocale();
  return (
    <UaiTooltip {...args}>
      <UaiButton>{translate(COPY, 'hoverMe', locale)}</UaiButton>
    </UaiTooltip>
  );
};
Playground.args = {
  tooltipText: 'Tooltip text',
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
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = React.useRef(null);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--uai-spacing-lg)' }}>
      <UaiTooltip ref={ref} position="top-center" tooltipText={t('tooltipText')}>
        <UaiIcon name="warning" aria-label={t('warning')} />
      </UaiTooltip>
      <UaiButton onClick={() => ref.current?.visible()}>{t('show')}</UaiButton>
      <UaiButton variant="outline" onClick={() => ref.current?.invisible()}>
        {t('hide')}
      </UaiButton>
    </div>
  );
};

/**
 * Inside a container that scrolls (`overflow`), as the icons of a side menu on its rail: the tip opens in the top layer
 * and is not cut by the container (SOLFAC-292).
 */
export const InScrollingContainer = () => {
  const locale = useStorybookLocale();
  return (
    <div
      data-test="scrolling-container"
      style={{
        overflowY: 'auto',
        width: 'var(--uai-spacing-5xl)',
        height: 'var(--uai-spacing-9xl)',
        border: 'var(--uai-border-width-default) solid var(--uai-border-default)',
      }}
    >
      <UaiTooltip position="right-center" tooltipText={translate(COPY, 'outsideContainer', locale)} ref={(el) => el?.visible()}>
        <UaiIcon name="home" />
      </UaiTooltip>
    </div>
  );
};

/**
 * Inside an open modal whose body scrolls: the tip follows its trigger when the body scrolls inside the modal's shadow
 * root (SOLFAC-292).
 */
export const InScrollingModal = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiModal open heading={t('scrollingModalHeading')}>
      <UaiTooltip position="right-center" tooltipText={t('followsTrigger')} ref={(el) => el?.visible()}>
        <UaiIcon name="home" />
      </UaiTooltip>
      {Array.from({ length: 40 }, (_, index) => (
        <UaiTypo key={index} variant="body-base">
          {`${t('modalScrollLinePrefix')} ${index + 1}.`}
        </UaiTypo>
      ))}
    </UaiModal>
  );
};

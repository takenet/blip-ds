import React from 'react';
import DocumentationTemplate from './uai-card.mdx';
import {
  UaiCard,
  UaiCardHeader,
  UaiCardTitle,
  UaiCardSubtitle,
  UaiCardBody,
  UaiCardFooter,
  UaiTypo,
  UaiButton,
  UaiIconButton,
} from '../../../blip-ds-react/dist/components';

const CARD_DEMO_WIDTH = 'calc(var(--uai-sizing-4xl) * 6)';

export default {
  id: 'uai-components-card',
  title: 'Components/Layout/Card',
  component: UaiCard,
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Playground = (args) => (
  <div style={{ maxWidth: CARD_DEMO_WIDTH }}>
    <UaiCard {...args}>
      <UaiIconButton slot="actions" icon="more-options-vertical" variant="ghost" size="short" aria-label="Mais opções" />
      <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
        R$ 184.420
      </UaiTypo>
      <div slot="footer" style={{ display: 'flex', gap: 'var(--uai-spacing-2xs)', alignItems: 'center' }}>
        <span style={{ color: 'var(--uai-feedback-success)', fontWeight: 'var(--uai-font-weight-medium)' }}>+13%</span>
        <span>de investimentos</span>
      </div>
    </UaiCard>
  </div>
);

Playground.args = {
  size: 'sm',
  heading: 'Investimentos',
  description: '',
  clickable: false,
};

Playground.argTypes = {
  size: {
    options: ['sm', 'md'],
    control: 'select',
    table: { defaultValue: { summary: 'sm' } },
  },
  heading: { control: 'text' },
  description: { control: 'text' },
  clickable: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
};

export const Usage = () => (
  <div style={{ maxWidth: CARD_DEMO_WIDTH }}>
    <UaiCard size="md" heading="Evolução temporal" description="Volume semanal de mensagens">
      <UaiTypo variant="body-base" margin={false}>
        Conteúdo principal do card, como gráficos, indicadores ou texto.
      </UaiTypo>
    </UaiCard>
  </div>
);

export const States = () => (
  <div style={{ display: 'grid', gap: 'var(--uai-spacing-md)', maxWidth: CARD_DEMO_WIDTH }}>
    <UaiCard size="sm" heading="Composição por props">
      <UaiTypo variant="body-base" margin={false}>
        Superfície passiva; ações ficam em controles internos como slot="actions".
      </UaiTypo>
    </UaiCard>
    <UaiCard size="sm">
      <UaiCardHeader>
        <div>
          <UaiCardTitle text="Composição legada compatível" />
          <UaiCardSubtitle text="Usando subcomponentes UaiCard*" />
        </div>
      </UaiCardHeader>
      <UaiCardBody>
        <UaiTypo variant="body-base" margin={false}>
          Migração direta de bds-card-* sem reescrever árvore JSX.
        </UaiTypo>
      </UaiCardBody>
      <UaiCardFooter align="flex-end">
        <UaiButton variant="outline" size="short">
          Detalhes
        </UaiButton>
      </UaiCardFooter>
    </UaiCard>
  </div>
);

export const Clickable = () => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: 'var(--uai-spacing-lg)',
      maxWidth: `calc(${CARD_DEMO_WIDTH} * 2)`,
      padding: 'var(--uai-spacing-md)',
    }}
  >
    <UaiCard size="md" heading="Passivo" description="Repouso sem sombra; não sobe no hover">
      <UaiTypo variant="body-base" margin={false}>
        Ações ficam em controles internos.
      </UaiTypo>
    </UaiCard>
    <UaiCard
      size="md"
      heading="Clicável"
      description="Hover: sobe spacing/2xs e usa elevation-2"
      clickable
      onUaiClick={() => console.log('uaiClick')}
    >
      <UaiTypo variant="body-base" margin={false}>
        O card inteiro é uma única ação: clique, Enter ou Space emitem uaiClick.
      </UaiTypo>
    </UaiCard>
  </div>
);

Clickable.storyName = 'Clicável';

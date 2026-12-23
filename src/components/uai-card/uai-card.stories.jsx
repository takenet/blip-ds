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
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

const COPY = {
  en: {
    moreOptions: 'More options',
    metricValue: '$184,420',
    inInvestments: 'in investments',
    usageHeading: 'Trend over time',
    usageDescription: 'Weekly message volume',
    usageBody: 'Main card content such as charts, indicators, or text.',
    propsHeading: 'Composition via props',
    propsBody: 'Passive surface; actions live in internal controls such as slot="actions".',
    legacyTitle: 'Compatible legacy composition',
    legacySubtitle: 'Using UaiCard* subcomponents',
    legacyBody: 'Direct migration from bds-card-* without rewriting the JSX tree.',
    details: 'Details',
    passiveHeading: 'Passive',
    passiveDescription: 'No shadow at rest; does not lift on hover',
    passiveBody: 'Actions live in internal controls.',
    clickableHeading: 'Clickable',
    clickableDescription: 'Hover: lifts by spacing/2xs and uses elevation-2',
    clickableBody: 'The entire card is a single action: click, Enter, or Space emits uaiClick.',
  },
  'pt-BR': {
    moreOptions: 'Mais opções',
    metricValue: 'R$ 184.420',
    inInvestments: 'de investimentos',
    usageHeading: 'Evolução temporal',
    usageDescription: 'Volume semanal de mensagens',
    usageBody: 'Conteúdo principal do card, como gráficos, indicadores ou texto.',
    propsHeading: 'Composição por props',
    propsBody: 'Superfície passiva; ações ficam em controles internos como slot="actions".',
    legacyTitle: 'Composição legada compatível',
    legacySubtitle: 'Usando subcomponentes UaiCard*',
    legacyBody: 'Migração direta de bds-card-* sem reescrever árvore JSX.',
    details: 'Detalhes',
    passiveHeading: 'Passivo',
    passiveDescription: 'Repouso sem sombra; não sobe no hover',
    passiveBody: 'Ações ficam em controles internos.',
    clickableHeading: 'Clicável',
    clickableDescription: 'Hover: sobe spacing/2xs e usa elevation-2',
    clickableBody: 'O card inteiro é uma única ação: clique, Enter ou Space emitem uaiClick.',
  },
  es: {
    moreOptions: 'Más opciones',
    metricValue: '$ 184.420',
    inInvestments: 'en inversiones',
    usageHeading: 'Evolución temporal',
    usageDescription: 'Volumen semanal de mensajes',
    usageBody: 'Contenido principal de la tarjeta, como gráficos, indicadores o texto.',
    propsHeading: 'Composición por props',
    propsBody: 'Superficie pasiva; las acciones viven en controles internos como slot="actions".',
    legacyTitle: 'Composición heredada compatible',
    legacySubtitle: 'Usando subcomponentes UaiCard*',
    legacyBody: 'Migración directa desde bds-card-* sin reescribir el árbol JSX.',
    details: 'Detalles',
    passiveHeading: 'Pasiva',
    passiveDescription: 'Sin sombra en reposo; no se eleva al pasar el cursor',
    passiveBody: 'Las acciones viven en controles internos.',
    clickableHeading: 'Clicable',
    clickableDescription: 'Hover: sube spacing/2xs y usa elevation-2',
    clickableBody: 'Toda la tarjeta es una única acción: clic, Enter o Space emiten uaiClick.',
  },
};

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

export const Playground = (args) => {
  const locale = useStorybookLocale();
  return (
    <div style={{ maxWidth: CARD_DEMO_WIDTH }}>
      <UaiCard {...args}>
        <UaiIconButton
          slot="actions"
          icon="more-options-vertical"
          variant="ghost"
          size="short"
          aria-label={translate(COPY, 'moreOptions', locale)}
        />
        <UaiTypo variant="heading-xl" bold="semibold" margin={false}>
          {translate(COPY, 'metricValue', locale)}
        </UaiTypo>
        <div slot="footer" style={{ display: 'flex', gap: 'var(--uai-spacing-2xs)', alignItems: 'center' }}>
          <span style={{ color: 'var(--uai-feedback-success)', fontWeight: 'var(--uai-font-weight-medium)' }}>+13%</span>
          <span>{translate(COPY, 'inInvestments', locale)}</span>
        </div>
      </UaiCard>
    </div>
  );
};

Playground.args = {
  size: 'sm',
  heading: 'Investments',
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

export const Usage = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ maxWidth: CARD_DEMO_WIDTH }}>
      <UaiCard
        size="md"
        heading={translate(COPY, 'usageHeading', locale)}
        description={translate(COPY, 'usageDescription', locale)}
      >
        <UaiTypo variant="body-base" margin={false}>
          {translate(COPY, 'usageBody', locale)}
        </UaiTypo>
      </UaiCard>
    </div>
  );
};

export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'grid', gap: 'var(--uai-spacing-md)', maxWidth: CARD_DEMO_WIDTH }}>
      <UaiCard size="sm" heading={translate(COPY, 'propsHeading', locale)}>
        <UaiTypo variant="body-base" margin={false}>
          {translate(COPY, 'propsBody', locale)}
        </UaiTypo>
      </UaiCard>
      <UaiCard size="sm">
        <UaiCardHeader>
          <div>
            <UaiCardTitle text={translate(COPY, 'legacyTitle', locale)} />
            <UaiCardSubtitle text={translate(COPY, 'legacySubtitle', locale)} />
          </div>
        </UaiCardHeader>
        <UaiCardBody>
          <UaiTypo variant="body-base" margin={false}>
            {translate(COPY, 'legacyBody', locale)}
          </UaiTypo>
        </UaiCardBody>
        <UaiCardFooter align="flex-end">
          <UaiButton variant="outline" size="short">
            {translate(COPY, 'details', locale)}
          </UaiButton>
        </UaiCardFooter>
      </UaiCard>
    </div>
  );
};

export const Clickable = () => {
  const locale = useStorybookLocale();
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: 'var(--uai-spacing-lg)',
        maxWidth: `calc(${CARD_DEMO_WIDTH} * 2)`,
        padding: 'var(--uai-spacing-md)',
      }}
    >
      <UaiCard
        size="md"
        heading={translate(COPY, 'passiveHeading', locale)}
        description={translate(COPY, 'passiveDescription', locale)}
      >
        <UaiTypo variant="body-base" margin={false}>
          {translate(COPY, 'passiveBody', locale)}
        </UaiTypo>
      </UaiCard>
      <UaiCard
        size="md"
        heading={translate(COPY, 'clickableHeading', locale)}
        description={translate(COPY, 'clickableDescription', locale)}
        clickable
        onUaiClick={() => console.log('uaiClick')}
      >
        <UaiTypo variant="body-base" margin={false}>
          {translate(COPY, 'clickableBody', locale)}
        </UaiTypo>
      </UaiCard>
    </div>
  );
};

Clickable.storyName = 'Clickable';

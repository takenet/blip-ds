import React from 'react';
import { useEffect } from 'react';
import DocumentationTemplate from './accordion.mdx';
import { BdsAccordion, BdsAccordionBody, BdsAccordionHeader, BdsTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

const COPY = {
  en: {
    accordionTitle: 'Accordion title',
    paragraph:
      'An accordion is a vertically stacked list of headers that reveal or hide associated sections of content.',
  },
  'pt-BR': {
    accordionTitle: 'Título do accordion',
    paragraph:
      'Um accordion é uma lista de cabeçalhos empilhados verticalmente que revelam ou ocultam seções de conteúdo associados.',
  },
  es: {
    accordionTitle: 'Título del accordion',
    paragraph:
      'Un accordion es una lista de encabezados apilados verticalmente que revelan u ocultan secciones de contenido asociadas.',
  },
};

export default {
  title: 'BDS Components/[deprecated] Accordion',
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

const paragraph =
  'Um accordion é uma lista de cabeçalhos empilhados verticalmente que revelam ou ocultam seções de conteúdo associados.';

export const Properties = (args) => {
  const locale = useStorybookLocale();

  return (
    <bds-accordion start-open={args.startOpen} divisor={args.divisor}>
      <bds-accordion-header
        accordion-title={args.accordionTitle}
        icon={args.icon}
        icon-color={args.iconColor}
        avatar-name={args.avatarName}
        avatar-thumb={args.avatarThumb}
      ></bds-accordion-header>
      <bds-accordion-body>
        <bds-typo variant="fs-16">{translate(COPY, 'paragraph', locale)}</bds-typo>
      </bds-accordion-body>
    </bds-accordion>
  );
};

Properties.argTypes = {
  accordionTitle: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the header title.',
    control: 'text',
  },
  icon: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the icon used in the button (outline only).',
    control: 'text',
  },
  iconColor: {
    table: {
      defaultValue: { summary: 'inherit' },
    },
    description: 'Set the color of the icon used in the button (outline only).',
    control: 'text',
  },
  avatarName: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the name applied to the avatar.',
    control: 'text',
  },
  avatarThumb: {
    table: {
      defaultValue: { summary: 'empty' },
    },
    description: 'Set the image URL.',
    control: 'text',
  },
  startOpen: {
    table: {
      defaultValue: { summary: 'false' },
    },
    description: 'Choose whether the accordion starts open.',
    control: 'boolean',
  },
  divisor: {
    table: {
      defaultValue: { summary: 'true' },
    },
    description: 'Choose whether the accordion displays the bottom divider line.',
    control: 'boolean',
  },
};

Properties.args = {
  accordionTitle: 'Accordion title',
  avatarName: '',
  avatarThumb: '',
  icon: '',
  iconColor: '',
  startOpen: false,
  divisor: true,
};

export const Methods = () => {
  const locale = useStorybookLocale();

  const btToggle = async (id) => {
    const acc = document.getElementById(id);
    await acc.toggle();
  };
  const btOpen = async (id) => {
    const acc = document.getElementById(id);
    await acc.open();
  };
  const btClose = async (id) => {
    const acc = document.getElementById(id);
    await acc.close();
  };
  return (
    <bds-grid direction="column" gap="2">
      <bds-grid gap="2">
        <bds-button onClick={() => btToggle('accordion')} variant="primary" size="short">
          Toggle
        </bds-button>
        <bds-button onClick={() => btOpen('accordion')} variant="primary" size="short">
          Open
        </bds-button>
        <bds-button onClick={() => btClose('accordion')} variant="primary" size="short">
          Close
        </bds-button>
      </bds-grid>
      <bds-accordion id="accordion">
        <bds-accordion-header
          accordion-title={translate(COPY, 'accordionTitle', locale)}
          icon=""
          icon-color=""
          avatar-name=""
          avatar-thumb=""
        ></bds-accordion-header>
        <bds-accordion-body>
          <bds-typo variant="fs-16">{translate(COPY, 'paragraph', locale)}</bds-typo>
        </bds-accordion-body>
      </bds-accordion>
    </bds-grid>
  );
};

export const Events = () => {
  useEffect(() => {
    const accToggle = document.getElementById('accEvent');
    accToggle.addEventListener('bdsToggle', () => {
      console.log('Evento toggle funcionando');
    });
    const accOpen = document.getElementById('accEvent');
    accOpen.addEventListener('bdsAccordionOpen', () => {
      console.log('Evento Open funcionando');
    });
    const accClose = document.getElementById('accEvent');
    accClose.addEventListener('bdsAccordionClose', () => {
      console.log('Evento Close funcionando');
    });
  });
  return (
    <bds-accordion id="accEvent">
      <bds-accordion-header accordion-title="Título do accordion (Veja o resultado do evento na aba Actions)" icon="info" icon-color="green" ></bds-accordion-header>
      <bds-accordion-body>
        <bds-typo variant="fs-16">{paragraph}</bds-typo>
      </bds-accordion-body>
    </bds-accordion>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsAccordion>
      <BdsAccordionHeader accordion-title="Título do accordion" icon="info" icon-color="green"></BdsAccordionHeader>
      <BdsAccordionBody>
        <BdsTypo variant="fs-16">{paragraph}</BdsTypo>
      </BdsAccordionBody>
    </BdsAccordion>
  );
};

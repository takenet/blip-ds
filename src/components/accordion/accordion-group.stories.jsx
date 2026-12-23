import React from 'react';
import { useEffect } from 'react';
import DocumentationTemplate from './accordion-group.mdx';
import {
  BdsAccordion,
  BdsAccordionGroup,
  BdsAccordionBody,
  BdsAccordionHeader,
  BdsTypo,
} from '../../../blip-ds-react/dist/components';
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
  title: 'BDS Components/[deprecated] Accordion Group',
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
  const title = translate(COPY, 'accordionTitle', locale);
  const body = translate(COPY, 'paragraph', locale);

  return (
    <bds-accordion-group collapse={args.collapse} divisor={args.divisor}>
      <bds-accordion start-open={args.startOpen}>
        <bds-accordion-header
          accordion-title={title}
          icon={args.icon}
          icon-color={args.iconColor}
        ></bds-accordion-header>
        <bds-accordion-body>
          <bds-typo variant="fs-16">{body}</bds-typo>
        </bds-accordion-body>
      </bds-accordion>
      <bds-accordion start-open={args.startOpen}>
        <bds-accordion-header
          accordion-title={title}
          icon={args.icon}
          icon-color={args.iconColor}
        ></bds-accordion-header>
        <bds-accordion-body>
          <bds-typo variant="fs-16">{body}</bds-typo>
        </bds-accordion-body>
      </bds-accordion>
    </bds-accordion-group>
  );
};
Properties.argTypes = {
  collapse: {
    table: {
      defaultValue: { summary: 'single' },
    },
    description: 'Choose the component collapse behavior.',
    options: ['single' , 'multiple'],
    control: 'select',
  },
  divisor: {
    table: {
      defaultValue: { summary: 'true' },
    },
    description: 'Choose whether the accordion group displays a divider line between accordions.',
    control: 'boolean',
  },
  icon: {
    description: 'Choose the icon for the accordion header.',
    control: 'text',
  },
  iconColor: {
    description: 'Choose the icon color for the accordion header.',
    control: 'text',
  },
};

Properties.args = {
  collapse: 'single',
  divisor: true,
  icon: '',
  iconColor: '',
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const title = translate(COPY, 'accordionTitle', locale);
  const body = translate(COPY, 'paragraph', locale);

  const handleOpen = async (id) => {
    const acc = document.getElementById(id);
    await acc.openAll();
  };

  const handleClose = async (id) => {
    const acc = document.getElementById(id);
    await acc.closeAll();
  };

  return (
    <bds-grid>
      <bds-grid direction="column" gap="2">
        <bds-grid gap="2">
          <bds-button onClick={() => handleOpen('gp')} variant="primary" size="short">
            OpenAll
          </bds-button>
          <bds-button onClick={() => handleClose('gp')} variant="primary" size="short">
            CloseAll
          </bds-button>
        </bds-grid>
        <bds-accordion-group id="gp" collapse="multiple">
          <bds-accordion id="primeiro-accordion">
            <bds-accordion-header accordion-title={title} icon="info" icon-color="green"></bds-accordion-header>
            <bds-accordion-body>
              <bds-typo variant="fs-16">{body}</bds-typo>
            </bds-accordion-body>
          </bds-accordion>
          <bds-accordion id="segundo-accordion">
            <bds-accordion-header accordion-title={title}></bds-accordion-header>
            <bds-accordion-body>
              <bds-typo variant="fs-16">{body}</bds-typo>
            </bds-accordion-body>
          </bds-accordion>
        </bds-accordion-group>
      </bds-grid>
    </bds-grid>
  );
};

export const Events = () => {
  useEffect(() => {
    const accGroupEvent = document.getElementById('accGroupEvent');
    accGroupEvent.addEventListener('bdsAccordionCloseAll', () => {
      console.log('Evento do accordion group funcionando');
    });
  });
  const handleCloseAll = (id) => {
    const close = document.getElementById(id);
    close.closeAll();
  };
  return (
    <bds-grid direction="column" gap="2">
      <bds-button onClick={() => handleCloseAll('accGroupEvent')} variant="primary" size="short">
        Close All
      </bds-button>
      <bds-accordion-group id="accGroupEvent" collapse="multiple">
        <bds-accordion>
          <bds-accordion-header accordion-title="Título do accordion" icon="info" icon-color="green"></bds-accordion-header>
          <bds-accordion-body>
            <bds-typo variant="fs-16">{paragraph}</bds-typo>
          </bds-accordion-body>
        </bds-accordion>
        <bds-accordion>
          <bds-accordion-header accordion-title="Título do accordion"></bds-accordion-header>
          <bds-accordion-body>
            <bds-typo variant="fs-16">{paragraph}</bds-typo>
          </bds-accordion-body>
        </bds-accordion>
      </bds-accordion-group>
    </bds-grid>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsAccordionGroup collapse="multiple">
      <BdsAccordion>
        <BdsAccordionHeader accordion-title="Título do accordion" icon="info" icon-color="green"></BdsAccordionHeader>
        <BdsAccordionBody>
          <BdsTypo variant="fs-16">{paragraph}</BdsTypo>
        </BdsAccordionBody>
      </BdsAccordion>
      <BdsAccordion>
        <BdsAccordionHeader accordion-title="Título do accordion"></BdsAccordionHeader>
        <BdsAccordionBody>
          <BdsTypo variant="fs-16">{paragraph}</BdsTypo>
        </BdsAccordionBody>
      </BdsAccordion>
    </BdsAccordionGroup>
  );
};

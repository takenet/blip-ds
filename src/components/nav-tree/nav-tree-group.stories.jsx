import React, { useEffect } from 'react';
import DocumentationTemplate from './nav-tree-group.mdx';
import { BdsNavTree, BdsNavTreeGroup, BdsNavTreeItem } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';

const COPY = {
  en: {
    title: 'Title',
    shortDescription: 'Short description',
  },
  'pt-BR': {
    title: 'Título',
    shortDescription: 'Breve Descrição',
  },
  es: {
    title: 'Título',
    shortDescription: 'Descripción breve',
  },
};

export default {
  title: 'BDS Components/[deprecated] Nav Tree Group',
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
};

export const Properties = (args) => {
  const locale = useStorybookLocale();
  const title = translate(COPY, 'title', locale);
  const shortDescription = translate(COPY, 'shortDescription', locale);
  return (
    <bds-nav-tree-group collapse={args.colapse}>
      <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
        <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
        <bds-nav-tree-item text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item icon="heart" text={title} isOpen></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
        </bds-nav-tree-item>
        <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item text={title}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}></bds-nav-tree-item>
          <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        </bds-nav-tree-item>
      </bds-nav-tree>
      <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
        <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
        <bds-nav-tree-item text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item icon="heart" text={title} isOpen></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
        </bds-nav-tree-item>
        <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item text={title}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}></bds-nav-tree-item>
          <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        </bds-nav-tree-item>
      </bds-nav-tree>
      <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
        <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
        <bds-nav-tree-item text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item icon="heart" text={title} isOpen></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
        </bds-nav-tree-item>
        <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item text={title}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}></bds-nav-tree-item>
          <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        </bds-nav-tree-item>
      </bds-nav-tree>
      <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
        <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
        <bds-nav-tree-item text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item icon="heart" text={title} isOpen></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
        </bds-nav-tree-item>
        <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item text={title}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}></bds-nav-tree-item>
          <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        </bds-nav-tree-item>
      </bds-nav-tree>
    </bds-nav-tree-group>
  );
};
Properties.args = { colapse: 'single' };

Properties.argTypes = {
  colapse: {
    table: {
      defaultValue: { summary: 'single' },
    },
    description: 'Select the expand and collapse behavior rule for the options.',
    control: 'select',
    options: ['single', 'multiple'],
  },
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const title = translate(COPY, 'title', locale);
  const shortDescription = translate(COPY, 'shortDescription', locale);
  const btOpenAll = async (id) => {
    const acc = document.getElementById(id);
    await acc.openAll();
  };
  const btCloseAll = async (id) => {
    const acc = document.getElementById(id);
    await acc.closeAll();
  };
  return (
    <bds-grid direction="column" gap="2">
      <bds-button onClick={() => btOpenAll('nav-tree-group')} variant="primary" size="short">
        openAll
      </bds-button>
      <bds-button onClick={() => btCloseAll('nav-tree-group')} variant="primary" size="short">
        closeAll
      </bds-button>
      <bds-nav-tree-group id="nav-tree-group" collapse="multiple">
        <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
          <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        </bds-nav-tree>
        <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
          <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        </bds-nav-tree>
        <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
          <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        </bds-nav-tree>
        <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
          <bds-nav-tree-item icon="heart" text={title}></bds-nav-tree-item>
          <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        </bds-nav-tree>
      </bds-nav-tree-group>
    </bds-grid>
  );
};

export const Events = () => {
  const btOpenAll = async (id) => {
    const acc = document.getElementById(id);
    await acc.openAll();
  };
  const btCloseAll = async (id) => {
    const acc = document.getElementById(id);
    await acc.closeAll();
  };
  useEffect(() => {
    const bdsNavTreeGroupCloseAll = document.getElementById('nav-tree-group');
    bdsNavTreeGroupCloseAll.addEventListener('bdsNavTreeGroupCloseAll', () => {
      console.log('Evento bdsNavTreeGroupCloseAll funcionando');
    });
    const bdsNavTreeGroupOpenAll = document.getElementById('nav-tree-group');
    bdsNavTreeGroupOpenAll.addEventListener('bdsNavTreeGroupOpenAll', () => {
      console.log('Evento bdsNavTreeGroupOpenAll funcionando');
    });
  });
  return (
    <bds-grid direction="column" gap="2">
      <bds-button onClick={() => btOpenAll('nav-tree-group')} variant="primary" size="short">
        openAll
      </bds-button>
      <bds-button onClick={() => btCloseAll('nav-tree-group')} variant="primary" size="short">
        closeAll
      </bds-button>
      <bds-nav-tree-group id="nav-tree-group" collapse="multiple">
        <bds-nav-tree id="nav-tree" icon="heart" text="Título" secondary-text="Breve Descrição">
          <bds-nav-tree-item icon="heart" text="Título"></bds-nav-tree-item>
          <bds-nav-tree-item text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
        </bds-nav-tree>
        <bds-nav-tree id="nav-tree" icon="heart" text="Título" secondary-text="Breve Descrição">
          <bds-nav-tree-item icon="heart" text="Título"></bds-nav-tree-item>
          <bds-nav-tree-item text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
        </bds-nav-tree>
        <bds-nav-tree id="nav-tree" icon="heart" text="Título" secondary-text="Breve Descrição">
          <bds-nav-tree-item icon="heart" text="Título"></bds-nav-tree-item>
          <bds-nav-tree-item text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
        </bds-nav-tree>
        <bds-nav-tree id="nav-tree" icon="heart" text="Título" secondary-text="Breve Descrição">
          <bds-nav-tree-item icon="heart" text="Título"></bds-nav-tree-item>
          <bds-nav-tree-item text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
          <bds-nav-tree-item icon="heart" text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
        </bds-nav-tree>
      </bds-nav-tree-group>
    </bds-grid>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsNavTreeGroup>
      <BdsNavTree icon="heart" text="Título" secondaryText="Breve Descrição">
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
      </BdsNavTree>
      <BdsNavTree icon="heart" text="Título" secondaryText="Breve Descrição">
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
      </BdsNavTree>
      <BdsNavTree icon="heart" text="Título" secondaryText="Breve Descrição">
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
      </BdsNavTree>
      <BdsNavTree icon="heart" text="Título" secondaryText="Breve Descrição">
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
      </BdsNavTree>
    </BdsNavTreeGroup>
  );
};

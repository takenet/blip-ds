import React, { useEffect } from 'react';
import DocumentationTemplate from './nav-tree.mdx';
import { BdsNavTree, BdsNavTreeItem } from '../../../blip-ds-react/dist/components';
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
  title: 'BDS Components/[deprecated] Nav Tree',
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
    <bds-nav-tree
      isOpen={args.isOpen}
      colapse={args.colapse}
      icon={args.icon}
      text={args.text}
      secondary-text={args.secondaryText}
    >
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
  );
};
Properties.args = { isOpen: true, colapse: 'single', text: 'Title', icon: 'heart', secondaryText: 'Short description', active: false };

Properties.argTypes = {
  isOpen: {
    table: {
      defaultValue: { summary: 'true' },
    },
    control: 'boolean',
  },
  colapse: {
    table: {
      defaultValue: { summary: 'single' },
    },
    description: 'Select the expand and collapse behavior rule for the options.',
    control: 'select',
    options: ['single', 'multiple'],
  },
  icon: {
    table: {
      defaultValue: { summary: 'heart' },
    },
    control: 'text',
  },
  text: {
    table: {
      defaultValue: { summary: 'Title' },
    },
    control: 'text',
  },
  secondaryText: {
    table: {
      defaultValue: { summary: 'Short description' },
    },
    control: 'text',
  },
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const title = translate(COPY, 'title', locale);
  const shortDescription = translate(COPY, 'shortDescription', locale);
  const btToggle = async (id) => {
    const acc = document.getElementById(id);
    await acc.toggle();
  };
  return (
    <bds-grid direction="column" gap="2">
      <bds-button onClick={() => btToggle('nav-tree')} variant="primary" size="short">
        Toggle
      </bds-button>
      <bds-nav-tree id="nav-tree" icon="heart" text={title} secondary-text={shortDescription}>
        <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
        <bds-nav-tree-item text={title} secondary-text={shortDescription}></bds-nav-tree-item>
      </bds-nav-tree>
    </bds-grid>
  );
};

export const Events = () => {
  const btToggle = (id) => {
    const acc = document.getElementById(id);
    acc.isOpen = !acc.isOpen;
  };
  useEffect(() => {
    const bdsToogleChange = document.getElementById('nav-tree');
    bdsToogleChange.addEventListener('bdsToogleChange', () => {
      console.log('Evento toggle funcionando');
    });
  });
  return (
    <bds-grid direction="column" gap="2">
      <bds-button onClick={() => btToggle('nav-tree')} variant="primary" size="short">
        Toggle
      </bds-button>
      <bds-nav-tree id="nav-tree" icon="heart" text="Título" secondary-text="Breve Descrição">
        <bds-nav-tree-item text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
        <bds-nav-tree-item text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
        <bds-nav-tree-item text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
        <bds-nav-tree-item text="Título" secondary-text="Breve Descrição"></bds-nav-tree-item>
      </bds-nav-tree>
    </bds-grid>
  );
};

export const FrameworkReact = () => {
  return (
    <BdsNavTree icon="heart" text="Título" secondaryText="Breve Descrição">
      <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
      <BdsNavTreeItem text="Título" secondaryText="Breve Descrição">
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição">
          <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
          <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
          <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
          <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        </BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
        <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
      </BdsNavTreeItem>
      <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
      <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
      <BdsNavTreeItem text="Título" secondaryText="Breve Descrição"></BdsNavTreeItem>
    </BdsNavTree>
  );
};

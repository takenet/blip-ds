import React from 'react';
import {
  UaiButton,
  UaiDropdown,
  UaiIcon,
  UaiInput,
  UaiList,
  UaiListItem,
  UaiThemeProvider,
  UaiTypo,
} from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-dropdown.mdx';

const COPY = {
  en: {
    branchesAndVersions: 'Branches and versions',
    search: 'Search',
    manage: 'Manage',
    createBranch: 'Create branch',
    openDropdown: 'Open dropdown',
    bodyOnly: 'Body only',
    withHeader: 'With header',
    withFooter: 'With footer',
    headerBodyFooter: 'Header, body and footer',
    none: 'none',
    lastEvent: 'Last uaiToggle event:',
    toggleOutside: 'Toggle from outside',
  },
  'pt-BR': {
    branchesAndVersions: 'Branchs e versões',
    search: 'Buscar',
    manage: 'Gerenciar',
    createBranch: 'Criar Branch',
    openDropdown: 'Abrir dropdown',
    bodyOnly: 'Só o corpo',
    withHeader: 'Com header',
    withFooter: 'Com footer',
    headerBodyFooter: 'Header, corpo e footer',
    none: 'nenhum',
    lastEvent: 'Último evento uaiToggle:',
    toggleOutside: 'Alternar de fora',
  },
  es: {
    branchesAndVersions: 'Ramas y versiones',
    search: 'Buscar',
    manage: 'Gestionar',
    createBranch: 'Crear rama',
    openDropdown: 'Abrir menú',
    bodyOnly: 'Solo cuerpo',
    withHeader: 'Con encabezado',
    withFooter: 'Con pie',
    headerBodyFooter: 'Encabezado, cuerpo y pie',
    none: 'ninguno',
    lastEvent: 'Último evento uaiToggle:',
    toggleOutside: 'Alternar desde fuera',
  },
};

export default {
  id: 'uai-components-dropdown',
  title: 'Components/Overlays/Dropdown',
  component: UaiDropdown,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ minHeight: 'calc(var(--uai-width-panel) * 2)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const BRANCHES = [
  'Main',
  'branch-name-6',
  'branch-name-5',
  'branch-name-4',
  'branch-name-3',
  'branch-name-2',
];

// The check and the selected overlay mark the current row.
const Items = ({ selected, onSelect }) => (
  <UaiList>
    {BRANCHES.map((branch) => (
      <UaiListItem
        key={branch}
        text={branch}
        size="short"
        clickable
        borderRadius
        active={branch === selected}
        onClick={() => onSelect?.(branch)}
      >
        {branch === selected && <UaiIcon slot="action-area" name="check" size="small" />}
      </UaiListItem>
    ))}
  </UaiList>
);

const Header = ({ locale }) => (
  <>
    <UaiTypo slot="header" variant="title-md" bold="semibold" tag="h2" margin={false}>
      {translate(COPY, 'branchesAndVersions', locale)}
    </UaiTypo>
    <UaiInput slot="header" icon="search" placeholder={translate(COPY, 'search', locale)} />
  </>
);

const Footer = ({ onClose, locale }) => (
  <>
    <UaiButton slot="footer" variant="text" color="content" onClick={onClose}>
      {translate(COPY, 'manage', locale)}
    </UaiButton>
    <UaiButton slot="footer" onClick={onClose}>
      {translate(COPY, 'createBranch', locale)}
    </UaiButton>
  </>
);

export const Usage = () => {
  const locale = useStorybookLocale();
  const [selected, setSelected] = React.useState('Main');
  const ref = React.useRef(null);
  const close = () => ref.current?.setClose();
  return (
    <UaiDropdown ref={ref} label={translate(COPY, 'branchesAndVersions', locale)}>
      <UaiButton slot="activator" variant="outline">
        {selected}
      </UaiButton>
      <Header locale={locale} />
      <Items
        selected={selected}
        onSelect={(branch) => {
          setSelected(branch);
          close();
        }}
      />
      <Footer onClose={close} locale={locale} />
    </UaiDropdown>
  );
};

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const ref = React.useRef(null);
  return (
    <UaiDropdown ref={ref} {...args}>
      <UaiButton slot="activator" variant="outline">
        {translate(COPY, 'openDropdown', locale)}
      </UaiButton>
      <Header locale={locale} />
      <Items selected="Main" />
      <Footer onClose={() => ref.current?.setClose()} locale={locale} />
    </UaiDropdown>
  );
};
Playground.args = { open: false, position: 'auto', label: 'Branches and versions' };
Playground.argTypes = {
  position: {
    options: ['auto', 'bottom-left', 'bottom-right', 'top-left', 'top-right'],
    control: 'select',
    table: { defaultValue: { summary: 'auto' } },
  },
  open: { control: 'boolean', table: { defaultValue: { summary: 'false' } } },
  width: { control: { type: 'number', min: 14, step: 1 }, description: 'Panel width in rem. Default: 21.' },
  activeMode: { table: { disable: true } },
};

const Example = ({ title, children, ...props }) => (
  <UaiDropdown label={title} {...props}>
    <UaiButton slot="activator" variant="outline">
      {title}
    </UaiButton>
    {children}
  </UaiDropdown>
);

export const Structure = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-md)' }}>
      <Example title={translate(COPY, 'bodyOnly', locale)}>
        <Items selected="Main" />
      </Example>
      <Example title={translate(COPY, 'withHeader', locale)}>
        <Header locale={locale} />
        <Items selected="Main" />
      </Example>
      <Example title={translate(COPY, 'withFooter', locale)}>
        <Items selected="Main" />
        <Footer locale={locale} />
      </Example>
      <Example title={translate(COPY, 'headerBodyFooter', locale)}>
        <Header locale={locale} />
        <Items selected="Main" />
        <Footer locale={locale} />
      </Example>
    </div>
  );
};

export const Positions = () => (
  <div
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 'var(--uai-spacing-md)',
      paddingTop: 'calc(var(--uai-width-panel) * 2)',
    }}
  >
    {['bottom-left', 'bottom-right', 'top-left', 'top-right'].map((position) => (
      <Example key={position} title={position} position={position}>
        <Items selected="Main" />
      </Example>
    ))}
  </div>
);

// Opened on load, for the visual regression tests. The docs page does not render it, so it never opens over the docs.
export const Opened = () => {
  const locale = useStorybookLocale();
  return (
    <UaiDropdown open label={translate(COPY, 'branchesAndVersions', locale)}>
      <UaiButton slot="activator" variant="outline">
        Main
      </UaiButton>
      <Header locale={locale} />
      <Items selected="Main" />
      <Footer locale={locale} />
    </UaiDropdown>
  );
};

export const Events = () => {
  const locale = useStorybookLocale();
  const [status, setStatus] = React.useState(null);
  return (
    <>
      <UaiTypo variant="body-base">
        {`${translate(COPY, 'lastEvent', locale)} ${status ?? translate(COPY, 'none', locale)}`}
      </UaiTypo>
      <UaiDropdown onUaiToggle={(event) => setStatus(String(event.detail.value))}>
        <UaiButton slot="activator" variant="outline">
          {translate(COPY, 'openDropdown', locale)}
        </UaiButton>
        <Items selected="Main" />
      </UaiDropdown>
    </>
  );
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const ref = React.useRef(null);
  return (
    <>
      <UaiButton onClick={() => ref.current?.toggle()}>{translate(COPY, 'toggleOutside', locale)}</UaiButton>
      <UaiDropdown ref={ref}>
        <UaiButton slot="activator" variant="outline">
          {translate(COPY, 'openDropdown', locale)}
        </UaiButton>
        <Items selected="Main" />
      </UaiDropdown>
    </>
  );
};

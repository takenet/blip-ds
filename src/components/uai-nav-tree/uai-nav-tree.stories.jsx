import React from 'react';
import {
  UaiBadge,
  UaiNavTree,
  UaiNavTreeGroup,
  UaiNavTreeItem,
  UaiThemeProvider,
} from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-nav-tree.mdx';

export default {
  id: 'uai-components-nav-tree',
  title: 'Components/Navigation/Nav Tree',
  component: UaiNavTree,
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
};

// The width of a side menu: the tree takes the width of its container.
const menu = {
  width: 'calc(var(--uai-sizing-5xl) * 4)',
  padding: 'var(--uai-spacing-xs)',
  background: 'var(--uai-surface-paper)',
  borderRadius: 'var(--uai-radius-lg)',
};
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'flex-start', gap: 'var(--uai-spacing-xl)' };
// The rail of the icon-only examples, on the paper of the theme.
const rail = {
  width: 'fit-content',
  padding: 'var(--uai-spacing-xs)',
  background: 'var(--uai-surface-paper)',
  borderRadius: 'var(--uai-radius-lg)',
};

export const Playground = (args) => (
  <div style={menu}>
    <UaiNavTreeGroup collapse="single">
      <UaiNavTree {...args}>
        <UaiNavTreeItem text="Anúncios" selected hasSubpanel />
        <UaiNavTreeItem text="Mensagens ativas" hasSubpanel />
        <UaiNavTreeItem text="Réguas de engajamento" />
      </UaiNavTree>
    </UaiNavTreeGroup>
  </div>
);
Playground.args = {
  icon: 'megaphone',
  text: 'Campanhas',
  secondaryText: '',
  isOpen: true,
  selected: false,
  loading: false,
  disable: false,
  iconOnly: false,
};
Playground.argTypes = {
  icon: { control: 'text' },
  text: { control: 'text' },
  secondaryText: { control: 'text' },
  isOpen: { control: 'boolean' },
  selected: { control: 'boolean' },
  loading: { control: 'boolean' },
  disable: { control: 'boolean' },
  iconOnly: { control: 'boolean' },
};

/** The states of the Figma (default, selected, loading, disabled), closed and open, and only the icon. */
export const States = () => {
  const states = [
    { label: 'Default', props: {} },
    { label: 'Selected', props: { selected: true } },
    { label: 'Loading', props: { loading: true } },
    { label: 'Disable', props: { disable: true } },
  ];
  return (
    <div style={row}>
      {[false, true].map((open) => (
        <div key={String(open)} style={menu}>
          <UaiNavTreeGroup collapse="multiple">
            {states.map((state) => (
              <UaiNavTree
                key={state.label}
                icon="megaphone"
                text={`Campanhas · ${state.label}`}
                isOpen={open}
                {...state.props}
              >
                <UaiNavTreeItem text="Anúncios" />
              </UaiNavTree>
            ))}
          </UaiNavTreeGroup>
        </div>
      ))}
      <div style={rail}>
        <UaiNavTreeGroup iconOnly>
          {states.map((state) => (
            <UaiNavTree key={state.label} icon="megaphone" text={`Campanhas · ${state.label}`} {...state.props} />
          ))}
        </UaiNavTreeGroup>
      </div>
    </div>
  );
};

/** A side menu: a parent open with its items (the current page selected), a closed parent and a counter in header-content. */
export const Group = () => (
  <div style={row}>
    {['single', 'multiple'].map((collapse) => (
      <div key={collapse} style={menu}>
        <UaiNavTreeGroup collapse={collapse} treeLabel={`Menu (${collapse})`}>
          <UaiNavTree icon="megaphone" text="Campanhas" isOpen>
            <UaiNavTreeItem text="Anúncios" selected hasSubpanel href="#anuncios" />
            <UaiNavTreeItem text="Mensagens ativas" hasSubpanel />
            <UaiNavTreeItem text="Réguas de engajamento" />
          </UaiNavTree>
          <UaiNavTree icon="megaphone" text="Atendimento" isOpen={collapse === 'multiple'}>
            <UaiNavTreeItem text="Filas" />
          </UaiNavTree>
          <UaiNavTree icon="megaphone" text="Monitor de erros">
            <UaiBadge slot="header-content" number={3} />
          </UaiNavTree>
        </UaiNavTreeGroup>
      </div>
    ))}
  </div>
);

/** Only the icons (a narrow rail): the text goes to the tooltip and the aria-label. */
export const IconOnly = () => (
  <div style={rail}>
    <UaiNavTreeGroup iconOnly treeLabel="Menu">
      <UaiNavTree icon="megaphone" text="Campanhas" selected />
      <UaiNavTree icon="megaphone" text="Atendimento" />
      <UaiNavTree icon="megaphone" text="Monitor de erros" />
    </UaiNavTreeGroup>
  </div>
);

/** Out of a menu: a docs index without icons, with nested items. */
export const Index = () => (
  <div style={menu}>
    <UaiNavTreeGroup collapse="multiple" treeLabel="Índice">
      <UaiNavTree text="Primeiros passos" />
      <UaiNavTree text="Canais suportados" isOpen>
        <UaiNavTreeItem text="WhatsApp Business" selected />
        <UaiNavTreeItem text="Blip Chat" />
      </UaiNavTree>
    </UaiNavTreeGroup>
  </div>
);

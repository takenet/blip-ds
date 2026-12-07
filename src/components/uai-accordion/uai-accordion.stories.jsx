import React, { useRef, useState } from 'react';
import {
  UaiAccordion,
  UaiAccordionBody,
  UaiAccordionGroup,
  UaiAccordionHeader,
  UaiButton,
  UaiThemeProvider,
  UaiTypo,
} from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-accordion.mdx';

export default {
  title: 'UAI Components/Accordion',
  component: UaiAccordionGroup,
  subcomponents: { UaiAccordion, UaiAccordionHeader, UaiAccordionBody },
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: DocumentationTemplate },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'} style={{ display: 'block', width: '100%' }}>
        <div style={{ padding: 'var(--uai-spacing-xl)', width: '100%', maxWidth: 'var(--uai-width-content)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const sections = [
  { title: 'Dados do contato', icon: 'user-default', text: 'Nome, telefone e e-mail informados na conversa.' },
  { title: 'Histórico', icon: 'clock', text: 'Atendimentos anteriores e transferências entre filas.' },
  { title: 'Variáveis', icon: 'file-txt-1', text: 'Variáveis salvas pelo fluxo durante esta sessão.' },
];

const row = { display: 'flex', gap: 'var(--uai-spacing-xs)', marginBottom: 'var(--uai-spacing-md)' };

const Items = ({ startOpen } = {}) =>
  sections.map((section, index) => (
    <UaiAccordion key={section.title} startOpen={startOpen === index}>
      <UaiAccordionHeader accordionTitle={section.title} icon={section.icon} />
      <UaiAccordionBody>
        <UaiTypo variant="body-base">{section.text}</UaiTypo>
      </UaiAccordionBody>
    </UaiAccordion>
  ));

const CopyAction = ({ title, iconOnly }) =>
  iconOnly ? (
    <UaiButton slot="actions" variant="text" size="short" iconLeft="copy" aria-label={`Copiar JSON de ${title}`} />
  ) : (
    <UaiButton slot="actions" variant="text" size="short" iconLeft="copy">
      Copiar JSON
    </UaiButton>
  );

export const Playground = (args) => (
  <UaiAccordionGroup collapse={args.collapse} divisor={args.divisor}>
    {sections.map((section, index) => (
      <UaiAccordion key={section.title} startOpen={index === 0 && args.startOpen}>
        <UaiAccordionHeader
          accordionTitle={section.title}
          size={args.size}
          icon={args.leading === 'icon' ? section.icon : undefined}
          avatarName={args.leading === 'avatar' ? 'Ana Souza' : undefined}
          iconColor={args.iconColor}
        >
          {args.headerSlot && <span>3 itens</span>}
          {args.actions !== 'none' && <CopyAction title={section.title} iconOnly={args.actions === 'icon'} />}
        </UaiAccordionHeader>
        <UaiAccordionBody>
          <UaiTypo variant="body-base">{section.text}</UaiTypo>
        </UaiAccordionBody>
      </UaiAccordion>
    ))}
  </UaiAccordionGroup>
);
Playground.args = {
  collapse: 'single',
  divisor: true,
  startOpen: true,
  size: 'standard',
  leading: 'icon',
  iconColor: 'inherit',
  headerSlot: false,
  actions: 'none',
};
Playground.argTypes = {
  collapse: { control: 'select', options: ['single', 'multiple'] },
  size: { control: 'select', options: ['standard', 'short'] },
  actions: { control: 'select', options: ['none', 'text', 'icon'] },
  leading: { control: 'select', options: ['none', 'icon', 'avatar'] },
  iconColor: { control: 'select', options: ['inherit', 'content-primary', 'content-secondary', 'content-link'] },
};

export const Leading = () => (
  <div>
    <UaiAccordion>
      <UaiAccordionHeader accordionTitle="Sem ícone" />
      <UaiAccordionBody>
        <UaiTypo variant="body-base">Só o título.</UaiTypo>
      </UaiAccordionBody>
    </UaiAccordion>
    <UaiAccordion>
      <UaiAccordionHeader accordionTitle="Com ícone" icon="settings-general" />
      <UaiAccordionBody>
        <UaiTypo variant="body-base">Ícone UAI de 24 px à esquerda.</UaiTypo>
      </UaiAccordionBody>
    </UaiAccordion>
    <UaiAccordion>
      <UaiAccordionHeader accordionTitle="Com avatar" avatarName="Ana Souza" icon="settings-general" />
      <UaiAccordionBody>
        <UaiTypo variant="body-base">O avatar tem prioridade sobre o ícone.</UaiTypo>
      </UaiAccordionBody>
    </UaiAccordion>
    <UaiAccordion>
      <UaiAccordionHeader accordionTitle="Com resumo" icon="file-txt-1">
        <span>Atualizado há 2 h</span>
      </UaiAccordionHeader>
      <UaiAccordionBody>
        <UaiTypo variant="body-base">O slot default fica entre o título e a seta, dentro da área clicável.</UaiTypo>
      </UaiAccordionBody>
    </UaiAccordion>
  </div>
);

export const SizesAndActions = () => (
  <div style={{ display: 'grid', gap: 'var(--uai-spacing-xl)' }}>
    {['standard', 'short'].map((size) => (
      <div key={size}>
        <UaiTypo variant="title" bold="semibold">
          size=&quot;{size}&quot;
        </UaiTypo>
        <UaiAccordionGroup collapse="multiple">
          {[
            { title: 'Sem ações', actions: 'none' },
            { title: 'Trace', actions: 'text' },
            { title: 'Gravação do turno', actions: 'icon' },
          ].map((entry) => (
            <UaiAccordion key={entry.title}>
              <UaiAccordionHeader accordionTitle={entry.title} size={size} icon="file-txt-1">
                <span>gatilho: mensagem</span>
                {entry.actions !== 'none' && <CopyAction title={entry.title} iconOnly={entry.actions === 'icon'} />}
              </UaiAccordionHeader>
              <UaiAccordionBody>
                <UaiTypo variant="body-base">O body segue o size do header.</UaiTypo>
              </UaiAccordionBody>
            </UaiAccordion>
          ))}
        </UaiAccordionGroup>
      </div>
    ))}
  </div>
);
SizesAndActions.parameters = {
  docs: {
    source: {
      code: `<UaiAccordion>
  <UaiAccordionHeader size="short" accordionTitle="Trace">
    <span>gatilho: mensagem</span>
    <UaiButton slot="actions" variant="text" size="short" iconLeft="copy">Copiar JSON</UaiButton>
  </UaiAccordionHeader>
  <UaiAccordionBody>Conteúdo</UaiAccordionBody>
</UaiAccordion>`,
    },
  },
};

export const LongTitle = () => (
  <div style={{ maxWidth: 'var(--uai-width-panel)' }}>
    <UaiAccordion>
      <UaiAccordionHeader
        size="short"
        accordionTitle="7f3c2a90-5e1b-4c8d-9a6f-2b4e8d1c0f37 · turno com um título longo que trunca"
      >
        <span>resumo que cede espaço primeiro</span>
        <CopyAction title="turno" iconOnly />
      </UaiAccordionHeader>
      <UaiAccordionBody>
        <UaiTypo variant="body-base">O título trunca com reticências; as ações e a seta não encolhem.</UaiTypo>
      </UaiAccordionBody>
    </UaiAccordion>
  </div>
);

export const Nested = () => (
  <UaiAccordionGroup collapse="multiple" divisor={false}>
    {['Turno 1', 'Turno 2'].map((turn) => (
      <UaiAccordion key={turn}>
        <UaiAccordionHeader size="short" accordionTitle={turn}>
          <span>gatilho: mensagem</span>
        </UaiAccordionHeader>
        <UaiAccordionBody>
          {['Trace', 'Gravação do turno'].map((part) => (
            <UaiAccordion key={part} startOpen divisor={false}>
              <UaiAccordionHeader size="short" accordionTitle={part}>
                <CopyAction title={`${part} de ${turn}`} />
              </UaiAccordionHeader>
              <UaiAccordionBody>
                <UaiTypo variant="body-base">JSON de {part}</UaiTypo>
              </UaiAccordionBody>
            </UaiAccordion>
          ))}
        </UaiAccordionBody>
      </UaiAccordion>
    ))}
  </UaiAccordionGroup>
);

export const Collapse = () => (
  <div style={{ display: 'grid', gap: 'var(--uai-spacing-xl)' }}>
    <div>
      <UaiTypo variant="title" bold="semibold">
        collapse=&quot;single&quot;
      </UaiTypo>
      <UaiAccordionGroup collapse="single">
        <Items startOpen={0} />
      </UaiAccordionGroup>
    </div>
    <div>
      <UaiTypo variant="title" bold="semibold">
        collapse=&quot;multiple&quot;
      </UaiTypo>
      <UaiAccordionGroup collapse="multiple">
        <Items startOpen={0} />
      </UaiAccordionGroup>
    </div>
  </div>
);

export const Methods = () => {
  const group = useRef(null);
  const first = useRef(null);
  return (
    <div>
      <div style={row}>
        <UaiButton size="short" variant="outline" onUaiClick={() => group.current?.openAll()}>
          openAll()
        </UaiButton>
        <UaiButton size="short" variant="outline" onUaiClick={() => group.current?.closeAll()}>
          closeAll()
        </UaiButton>
        <UaiButton size="short" variant="outline" onUaiClick={() => first.current?.toggle()}>
          toggle() no primeiro
        </UaiButton>
      </div>
      <UaiAccordionGroup ref={group} collapse="single">
        {sections.map((section, index) => (
          <UaiAccordion key={section.title} ref={index === 0 ? first : undefined}>
            <UaiAccordionHeader accordionTitle={section.title} icon={section.icon} />
            <UaiAccordionBody>
              <UaiTypo variant="body-base">{section.text}</UaiTypo>
            </UaiAccordionBody>
          </UaiAccordion>
        ))}
      </UaiAccordionGroup>
    </div>
  );
};
Methods.parameters = {
  docs: {
    source: {
      code: `const group = useRef(null);

<UaiButton onUaiClick={() => group.current?.openAll()}>Abrir todos</UaiButton>
<UaiButton onUaiClick={() => group.current?.closeAll()}>Fechar todos</UaiButton>

<UaiAccordionGroup ref={group} collapse="single">
  <UaiAccordion>
    <UaiAccordionHeader accordionTitle="Dados do contato" icon="user-default" />
    <UaiAccordionBody>Conteúdo</UaiAccordionBody>
  </UaiAccordion>
</UaiAccordionGroup>`,
    },
  },
};

export const Events = () => {
  const [log, setLog] = useState([]);
  const push = (text) => setLog((current) => [text, ...current].slice(0, 6));
  return (
    <div>
      <UaiAccordionGroup
        collapse="single"
        onUaiAccordionOpenAll={() => push('uaiAccordionOpenAll')}
        onUaiAccordionCloseAll={() => push('uaiAccordionCloseAll')}
      >
        {sections.map((section) => (
          <UaiAccordion
            key={section.title}
            onUaiToggle={(event) => push(`uaiToggle ${section.title}: ${event.detail.value}`)}
            onUaiAccordionOpen={() => push(`uaiAccordionOpen ${section.title}`)}
            onUaiAccordionClose={() => push(`uaiAccordionClose ${section.title}`)}
          >
            <UaiAccordionHeader accordionTitle={section.title} icon={section.icon} />
            <UaiAccordionBody>
              <UaiTypo variant="body-base">{section.text}</UaiTypo>
            </UaiAccordionBody>
          </UaiAccordion>
        ))}
      </UaiAccordionGroup>
      <pre style={{ marginTop: 'var(--uai-spacing-md)' }}>{log.join('\n') || 'Clique num cabeçalho.'}</pre>
    </div>
  );
};
Events.parameters = {
  docs: {
    source: {
      code: `<UaiAccordion
  onUaiToggle={(event) => console.log('toggle', event.detail.value)}
  onUaiAccordionOpen={() => console.log('open')}
  onUaiAccordionClose={() => console.log('close')}
>
  <UaiAccordionHeader accordionTitle="Dados do contato" />
  <UaiAccordionBody>Conteúdo</UaiAccordionBody>
</UaiAccordion>`,
    },
  },
};

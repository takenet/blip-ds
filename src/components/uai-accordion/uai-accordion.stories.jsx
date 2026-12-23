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
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-accordion.mdx';

const COPY = {
  en: {
    contactTitle: 'Contact details',
    contactText: 'Name, phone number, and email provided during the conversation.',
    historyTitle: 'History',
    historyText: 'Previous support sessions and queue transfers.',
    variablesTitle: 'Variables',
    variablesText: 'Variables saved by the flow during this session.',
    copyJson: 'Copy JSON',
    copyJsonOf: 'Copy JSON for',
    itemsCount: '3 items',
    noIconTitle: 'Without icon',
    noIconText: 'Title only.',
    withIconTitle: 'With icon',
    withIconText: '24 px UAI icon on the left.',
    withAvatarTitle: 'With avatar',
    withAvatarText: 'The avatar takes priority over the icon.',
    withSummaryTitle: 'With summary',
    withSummarySlot: 'Updated 2h ago',
    withSummaryText: 'The default slot sits between the title and the chevron, inside the clickable area.',
    noActionsTitle: 'No actions',
    traceTitle: 'Trace',
    recordingTitle: 'Turn recording',
    triggerMessage: 'trigger: message',
    bodyFollowsHeader: 'The body follows the header size.',
    longTitle: '7f3c2a90-5e1b-4c8d-9a6f-2b4e8d1c0f37 · turn with a long title that truncates',
    summaryYields: 'summary that yields space first',
    turn: 'turn',
    longTitleBody: 'The title truncates with ellipsis; actions and the chevron do not shrink.',
    turn1: 'Turn 1',
    turn2: 'Turn 2',
    jsonOf: 'JSON for',
    of: 'of',
    toggleFirst: 'toggle() on first',
    clickHeader: 'Click a header.',
  },
  'pt-BR': {
    contactTitle: 'Dados do contato',
    contactText: 'Nome, telefone e e-mail informados na conversa.',
    historyTitle: 'Histórico',
    historyText: 'Atendimentos anteriores e transferências entre filas.',
    variablesTitle: 'Variáveis',
    variablesText: 'Variáveis salvas pelo fluxo durante esta sessão.',
    copyJson: 'Copiar JSON',
    copyJsonOf: 'Copiar JSON de',
    itemsCount: '3 itens',
    noIconTitle: 'Sem ícone',
    noIconText: 'Só o título.',
    withIconTitle: 'Com ícone',
    withIconText: 'Ícone UAI de 24 px à esquerda.',
    withAvatarTitle: 'Com avatar',
    withAvatarText: 'O avatar tem prioridade sobre o ícone.',
    withSummaryTitle: 'Com resumo',
    withSummarySlot: 'Atualizado há 2 h',
    withSummaryText: 'O slot default fica entre o título e a seta, dentro da área clicável.',
    noActionsTitle: 'Sem ações',
    traceTitle: 'Trace',
    recordingTitle: 'Gravação do turno',
    triggerMessage: 'gatilho: mensagem',
    bodyFollowsHeader: 'O body segue o size do header.',
    longTitle: '7f3c2a90-5e1b-4c8d-9a6f-2b4e8d1c0f37 · turno com um título longo que trunca',
    summaryYields: 'resumo que cede espaço primeiro',
    turn: 'turno',
    longTitleBody: 'O título trunca com reticências; as ações e a seta não encolhem.',
    turn1: 'Turno 1',
    turn2: 'Turno 2',
    jsonOf: 'JSON de',
    of: 'de',
    toggleFirst: 'toggle() no primeiro',
    clickHeader: 'Clique num cabeçalho.',
  },
  es: {
    contactTitle: 'Datos del contacto',
    contactText: 'Nombre, teléfono y correo electrónico informados en la conversación.',
    historyTitle: 'Historial',
    historyText: 'Atenciones anteriores y transferencias entre colas.',
    variablesTitle: 'Variables',
    variablesText: 'Variables guardadas por el flujo durante esta sesión.',
    copyJson: 'Copiar JSON',
    copyJsonOf: 'Copiar JSON de',
    itemsCount: '3 elementos',
    noIconTitle: 'Sin ícono',
    noIconText: 'Solo el título.',
    withIconTitle: 'Con ícono',
    withIconText: 'Ícono UAI de 24 px a la izquierda.',
    withAvatarTitle: 'Con avatar',
    withAvatarText: 'El avatar tiene prioridad sobre el ícono.',
    withSummaryTitle: 'Con resumen',
    withSummarySlot: 'Actualizado hace 2 h',
    withSummaryText: 'El slot por defecto queda entre el título y la flecha, dentro del área clicable.',
    noActionsTitle: 'Sin acciones',
    traceTitle: 'Trace',
    recordingTitle: 'Grabación del turno',
    triggerMessage: 'disparador: mensaje',
    bodyFollowsHeader: 'El body sigue el size del header.',
    longTitle: '7f3c2a90-5e1b-4c8d-9a6f-2b4e8d1c0f37 · turno con un título largo que se trunca',
    summaryYields: 'resumen que cede espacio primero',
    turn: 'turno',
    longTitleBody: 'El título se trunca con puntos suspensivos; las acciones y la flecha no se encogen.',
    turn1: 'Turno 1',
    turn2: 'Turno 2',
    jsonOf: 'JSON de',
    of: 'de',
    toggleFirst: 'toggle() en el primero',
    clickHeader: 'Haz clic en un encabezado.',
  },
};

export default {
  id: 'uai-components-accordion',
  title: 'Components/Layout/Accordion',
  component: UaiAccordionGroup,
  subcomponents: { UaiAccordion, UaiAccordionHeader, UaiAccordionBody },
  tags: ['autodocs'],
  parameters: { docs: { page: DocumentationTemplate } },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ padding: 'var(--uai-spacing-xl)', maxWidth: 'var(--uai-width-content)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const getSections = (locale) => [
  {
    key: 'contact',
    title: translate(COPY, 'contactTitle', locale),
    icon: 'user-default',
    text: translate(COPY, 'contactText', locale),
  },
  {
    key: 'history',
    title: translate(COPY, 'historyTitle', locale),
    icon: 'clock',
    text: translate(COPY, 'historyText', locale),
  },
  {
    key: 'variables',
    title: translate(COPY, 'variablesTitle', locale),
    icon: 'file-txt-1',
    text: translate(COPY, 'variablesText', locale),
  },
];

const row = { display: 'flex', gap: 'var(--uai-spacing-xs)', marginBottom: 'var(--uai-spacing-md)' };

const Items = ({ startOpen, locale } = {}) =>
  getSections(locale).map((section, index) => (
    <UaiAccordion key={section.key} startOpen={startOpen === index}>
      <UaiAccordionHeader accordionTitle={section.title} icon={section.icon} />
      <UaiAccordionBody>
        <UaiTypo variant="body-base">{section.text}</UaiTypo>
      </UaiAccordionBody>
    </UaiAccordion>
  ));

const CopyAction = ({ title, iconOnly, locale }) =>
  iconOnly ? (
    <UaiButton
      slot="actions"
      variant="text"
      size="short"
      iconLeft="copy"
      aria-label={`${translate(COPY, 'copyJsonOf', locale)} ${title}`}
    />
  ) : (
    <UaiButton slot="actions" variant="text" size="short" iconLeft="copy">
      {translate(COPY, 'copyJson', locale)}
    </UaiButton>
  );

export const Playground = (args) => {
  const locale = useStorybookLocale();
  const sections = getSections(locale);
  return (
    <UaiAccordionGroup collapse={args.collapse} divisor={args.divisor}>
      {sections.map((section, index) => (
        <UaiAccordion key={section.key} startOpen={index === 0 && args.startOpen}>
          <UaiAccordionHeader
            accordionTitle={section.title}
            size={args.size}
            icon={args.leading === 'icon' ? section.icon : undefined}
            avatarName={args.leading === 'avatar' ? 'Ana Souza' : undefined}
            iconColor={args.iconColor}
          >
            {args.headerSlot && <span>{translate(COPY, 'itemsCount', locale)}</span>}
            {args.actions !== 'none' && (
              <CopyAction title={section.title} iconOnly={args.actions === 'icon'} locale={locale} />
            )}
          </UaiAccordionHeader>
          <UaiAccordionBody>
            <UaiTypo variant="body-base">{section.text}</UaiTypo>
          </UaiAccordionBody>
        </UaiAccordion>
      ))}
    </UaiAccordionGroup>
  );
};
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

export const Leading = () => {
  const locale = useStorybookLocale();
  return (
    <div>
      <UaiAccordion>
        <UaiAccordionHeader accordionTitle={translate(COPY, 'noIconTitle', locale)} />
        <UaiAccordionBody>
          <UaiTypo variant="body-base">{translate(COPY, 'noIconText', locale)}</UaiTypo>
        </UaiAccordionBody>
      </UaiAccordion>
      <UaiAccordion>
        <UaiAccordionHeader accordionTitle={translate(COPY, 'withIconTitle', locale)} icon="settings-general" />
        <UaiAccordionBody>
          <UaiTypo variant="body-base">{translate(COPY, 'withIconText', locale)}</UaiTypo>
        </UaiAccordionBody>
      </UaiAccordion>
      <UaiAccordion>
        <UaiAccordionHeader
          accordionTitle={translate(COPY, 'withAvatarTitle', locale)}
          avatarName="Ana Souza"
          icon="settings-general"
        />
        <UaiAccordionBody>
          <UaiTypo variant="body-base">{translate(COPY, 'withAvatarText', locale)}</UaiTypo>
        </UaiAccordionBody>
      </UaiAccordion>
      <UaiAccordion>
        <UaiAccordionHeader accordionTitle={translate(COPY, 'withSummaryTitle', locale)} icon="file-txt-1">
          <span>{translate(COPY, 'withSummarySlot', locale)}</span>
        </UaiAccordionHeader>
        <UaiAccordionBody>
          <UaiTypo variant="body-base">{translate(COPY, 'withSummaryText', locale)}</UaiTypo>
        </UaiAccordionBody>
      </UaiAccordion>
    </div>
  );
};

export const SizesAndActions = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'grid', gap: 'var(--uai-spacing-xl)' }}>
      {['standard', 'short'].map((size) => (
        <div key={size}>
          <UaiTypo variant="title" bold="semibold">
            size=&quot;{size}&quot;
          </UaiTypo>
          <UaiAccordionGroup collapse="multiple">
            {[
              { key: 'none', title: translate(COPY, 'noActionsTitle', locale), actions: 'none' },
              { key: 'text', title: translate(COPY, 'traceTitle', locale), actions: 'text' },
              { key: 'icon', title: translate(COPY, 'recordingTitle', locale), actions: 'icon' },
            ].map((entry) => (
              <UaiAccordion key={entry.key}>
                <UaiAccordionHeader accordionTitle={entry.title} size={size} icon="file-txt-1">
                  <span>{translate(COPY, 'triggerMessage', locale)}</span>
                  {entry.actions !== 'none' && (
                    <CopyAction title={entry.title} iconOnly={entry.actions === 'icon'} locale={locale} />
                  )}
                </UaiAccordionHeader>
                <UaiAccordionBody>
                  <UaiTypo variant="body-base">{translate(COPY, 'bodyFollowsHeader', locale)}</UaiTypo>
                </UaiAccordionBody>
              </UaiAccordion>
            ))}
          </UaiAccordionGroup>
        </div>
      ))}
    </div>
  );
};
SizesAndActions.parameters = {
  docs: {
    source: {
      code: `<UaiAccordion>
  <UaiAccordionHeader size="short" accordionTitle="Trace">
    <span>trigger: message</span>
    <UaiButton slot="actions" variant="text" size="short" iconLeft="copy">Copy JSON</UaiButton>
  </UaiAccordionHeader>
  <UaiAccordionBody>Content</UaiAccordionBody>
</UaiAccordion>`,
    },
  },
};

export const LongTitle = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ maxWidth: 'var(--uai-width-panel)' }}>
      <UaiAccordion>
        <UaiAccordionHeader size="short" accordionTitle={translate(COPY, 'longTitle', locale)}>
          <span>{translate(COPY, 'summaryYields', locale)}</span>
          <CopyAction title={translate(COPY, 'turn', locale)} iconOnly locale={locale} />
        </UaiAccordionHeader>
        <UaiAccordionBody>
          <UaiTypo variant="body-base">{translate(COPY, 'longTitleBody', locale)}</UaiTypo>
        </UaiAccordionBody>
      </UaiAccordion>
    </div>
  );
};

export const Nested = () => {
  const locale = useStorybookLocale();
  const turns = [
    { key: 't1', label: translate(COPY, 'turn1', locale) },
    { key: 't2', label: translate(COPY, 'turn2', locale) },
  ];
  const parts = [
    { key: 'trace', label: translate(COPY, 'traceTitle', locale) },
    { key: 'recording', label: translate(COPY, 'recordingTitle', locale) },
  ];
  return (
    <UaiAccordionGroup collapse="multiple" divisor={false}>
      {turns.map((turn) => (
        <UaiAccordion key={turn.key}>
          <UaiAccordionHeader size="short" accordionTitle={turn.label}>
            <span>{translate(COPY, 'triggerMessage', locale)}</span>
          </UaiAccordionHeader>
          <UaiAccordionBody>
            {parts.map((part) => (
              <UaiAccordion key={part.key} startOpen divisor={false}>
                <UaiAccordionHeader size="short" accordionTitle={part.label}>
                  <CopyAction
                    title={`${part.label} ${translate(COPY, 'of', locale)} ${turn.label}`}
                    locale={locale}
                  />
                </UaiAccordionHeader>
                <UaiAccordionBody>
                  <UaiTypo variant="body-base">
                    {translate(COPY, 'jsonOf', locale)} {part.label}
                  </UaiTypo>
                </UaiAccordionBody>
              </UaiAccordion>
            ))}
          </UaiAccordionBody>
        </UaiAccordion>
      ))}
    </UaiAccordionGroup>
  );
};

export const Collapse = () => {
  const locale = useStorybookLocale();
  return (
    <div style={{ display: 'grid', gap: 'var(--uai-spacing-xl)' }}>
      <div>
        <UaiTypo variant="title" bold="semibold">
          collapse=&quot;single&quot;
        </UaiTypo>
        <UaiAccordionGroup collapse="single">
          <Items startOpen={0} locale={locale} />
        </UaiAccordionGroup>
      </div>
      <div>
        <UaiTypo variant="title" bold="semibold">
          collapse=&quot;multiple&quot;
        </UaiTypo>
        <UaiAccordionGroup collapse="multiple">
          <Items startOpen={0} locale={locale} />
        </UaiAccordionGroup>
      </div>
    </div>
  );
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const sections = getSections(locale);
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
          {translate(COPY, 'toggleFirst', locale)}
        </UaiButton>
      </div>
      <UaiAccordionGroup ref={group} collapse="single">
        {sections.map((section, index) => (
          <UaiAccordion key={section.key} ref={index === 0 ? first : undefined}>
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

<UaiButton onUaiClick={() => group.current?.openAll()}>Open all</UaiButton>
<UaiButton onUaiClick={() => group.current?.closeAll()}>Close all</UaiButton>

<UaiAccordionGroup ref={group} collapse="single">
  <UaiAccordion>
    <UaiAccordionHeader accordionTitle="Contact details" icon="user-default" />
    <UaiAccordionBody>Content</UaiAccordionBody>
  </UaiAccordion>
</UaiAccordionGroup>`,
    },
  },
};

export const Events = () => {
  const locale = useStorybookLocale();
  const sections = getSections(locale);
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
            key={section.key}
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
      <pre style={{ marginTop: 'var(--uai-spacing-md)' }}>
        {log.join('\n') || translate(COPY, 'clickHeader', locale)}
      </pre>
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
  <UaiAccordionHeader accordionTitle="Contact details" />
  <UaiAccordionBody>Content</UaiAccordionBody>
</UaiAccordion>`,
    },
  },
};

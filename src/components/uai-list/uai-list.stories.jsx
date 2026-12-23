import React, { useState } from 'react';
import { UaiList, UaiListItem, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-list.mdx';

const COPY = {
  en: {
    agent: 'Agent',
    supervisor: 'Supervisor',
    admin: 'Administrator',
    notifications: 'Notifications',
    pushAndEmail: 'Push and email',
    quietMode: 'Quiet mode',
    afterHours: 'After hours',
    dailyDigest: 'Daily digest',
    at8am: 'At 8 AM',
    monthlyReport: 'Monthly report',
    updated2hAgo: 'Updated 2h ago',
    textOnlyItem: 'Text-only item',
    noAvatarOrIcon: 'No avatar or icon',
    defaultState: 'Default',
    notClickable: 'Not clickable',
    clickable: 'Clickable',
    hoverPressedFocus: 'Hover, pressed, and focus',
    active: 'Active',
    activeDesc: 'Overlay, solid icon, and bold',
    withBorderRadius: 'With rounded border',
    checkedCheckbox: 'Checked checkbox',
    selectedRadio: 'Selected radio',
    switchOn: 'Switch on',
    secondaryText: 'Secondary text',
    longTitleSuffix: 'a long title that does not fit on one line',
    longSecondary: 'Secondary text also stays on one line and ends with an ellipsis',
    conv1Msg: 'Good morning, I need help with my order that still has not arrived',
    conv2Msg: 'Thank you!',
    conv3Title: 'Unnamed contact with a very long identifier',
    conv3Msg: 'I want to cancel my subscription and speak with an agent now',
    contact: 'Contact',
    chipsHelper: 'Chips over 30 characters are truncated and show the full text in a tooltip',
    customerChip: 'Customer',
    longChip: 'A very long label that exceeds thirty characters',
  },
  'pt-BR': {
    agent: 'Atendente',
    supervisor: 'Supervisor',
    admin: 'Administradora',
    notifications: 'Notificações',
    pushAndEmail: 'Push e e-mail',
    quietMode: 'Modo silencioso',
    afterHours: 'Fora do horário',
    dailyDigest: 'Resumo diário',
    at8am: 'Às 8h',
    monthlyReport: 'Relatório mensal',
    updated2hAgo: 'Atualizado há 2 h',
    textOnlyItem: 'Item só com texto',
    noAvatarOrIcon: 'Sem avatar nem ícone',
    defaultState: 'Padrão',
    notClickable: 'Sem clique',
    clickable: 'Clicável',
    hoverPressedFocus: 'Hover, pressed e foco',
    active: 'Ativo',
    activeDesc: 'Overlay, ícone sólido e negrito',
    withBorderRadius: 'Com borda arredondada',
    checkedCheckbox: 'Checkbox marcado',
    selectedRadio: 'Radio marcado',
    switchOn: 'Switch ligado',
    secondaryText: 'Texto secundário',
    longTitleSuffix: 'um título longo que não cabe numa linha',
    longSecondary: 'O texto secundário também fica numa linha e termina em reticências',
    conv1Msg: 'Bom dia, preciso de ajuda com o meu pedido que ainda não chegou',
    conv2Msg: 'Obrigado!',
    conv3Title: 'Contato sem nome com um identificador bem comprido',
    conv3Msg: 'Quero cancelar a assinatura e falar com um atendente agora',
    contact: 'Contato',
    chipsHelper: 'Chips acima de 30 caracteres são cortados e mostram o texto completo no tooltip',
    customerChip: 'Cliente',
    longChip: 'Um rótulo bem longo que passa de trinta caracteres',
  },
  es: {
    agent: 'Agente',
    supervisor: 'Supervisor',
    admin: 'Administradora',
    notifications: 'Notificaciones',
    pushAndEmail: 'Push y correo',
    quietMode: 'Modo silencioso',
    afterHours: 'Fuera de horario',
    dailyDigest: 'Resumen diario',
    at8am: 'A las 8:00',
    monthlyReport: 'Informe mensual',
    updated2hAgo: 'Actualizado hace 2 h',
    textOnlyItem: 'Elemento solo con texto',
    noAvatarOrIcon: 'Sin avatar ni ícono',
    defaultState: 'Predeterminado',
    notClickable: 'Sin clic',
    clickable: 'Clicable',
    hoverPressedFocus: 'Hover, presionado y foco',
    active: 'Activo',
    activeDesc: 'Overlay, ícono sólido y negrita',
    withBorderRadius: 'Con borde redondeado',
    checkedCheckbox: 'Casilla marcada',
    selectedRadio: 'Radio seleccionado',
    switchOn: 'Interruptor activado',
    secondaryText: 'Texto secundario',
    longTitleSuffix: 'un título largo que no cabe en una línea',
    longSecondary: 'El texto secundario también queda en una línea y termina con puntos suspensivos',
    conv1Msg: 'Buenos días, necesito ayuda con mi pedido que aún no ha llegado',
    conv2Msg: '¡Gracias!',
    conv3Title: 'Contacto sin nombre con un identificador muy largo',
    conv3Msg: 'Quiero cancelar la suscripción y hablar con un agente ahora',
    contact: 'Contacto',
    chipsHelper: 'Los chips de más de 30 caracteres se truncan y muestran el texto completo en el tooltip',
    customerChip: 'Cliente',
    longChip: 'Una etiqueta muy larga que supera los treinta caracteres',
  },
};

export default {
  id: 'uai-components-list',
  title: 'Components/Layout/List',
  component: UaiList,
  subcomponents: { UaiListItem },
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

const getPeople = (t) => [
  { value: '01', text: 'Ana Souza', secondaryText: t('agent'), avatarName: 'Ana Souza' },
  { value: '02', text: 'Bruno Lima', secondaryText: t('supervisor'), avatarName: 'Bruno Lima' },
  { value: '03', text: 'Carla Dias', secondaryText: t('admin'), avatarName: 'Carla Dias' },
];

const getSettings = (t) => [
  { value: '01', text: t('notifications'), secondaryText: t('pushAndEmail'), icon: 'bell', checked: true },
  { value: '02', text: t('quietMode'), secondaryText: t('afterHours'), icon: 'bell' },
  { value: '03', text: t('dailyDigest'), secondaryText: t('at8am'), icon: 'bell', checked: true },
];

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' };

export const Playground = (args) => (
  <UaiListItem {...args} />
);
Playground.args = {
  text: 'Item title',
  secondaryText: 'Secondary text',
  icon: 'file-txt-1',
  typeList: 'default',
  size: 'standard',
  clickable: true,
  active: false,
  borderRadius: false,
  checked: false,
  chips: '["Chip", "Tag"]',
  actionsButtons: '["copy", "settings-general", "more-options-horizontal"]',
};
Playground.argTypes = {
  typeList: { control: 'select', options: ['default', 'checkbox', 'radio', 'switch'] },
  size: { control: 'select', options: ['tall', 'standard', 'short'] },
};

export const TypeLists = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const people = getPeople(t);
  const settings = getSettings(t);
  return (
    <div style={column}>
      <UaiList
        data={JSON.stringify([
          {
            value: '01',
            text: t('monthlyReport'),
            secondaryText: t('updated2hAgo'),
            icon: 'file-txt-1',
            actionsButtons: ['copy', 'settings-general', 'more-options-horizontal'],
          },
          { value: '02', text: 'Maria Oliveira', secondaryText: 'WhatsApp', avatarName: 'Maria Oliveira', chips: ['Chip', 'Tag'] },
          { value: '03', text: t('textOnlyItem'), secondaryText: t('noAvatarOrIcon') },
        ])}
      />
      <UaiList typeList="checkbox" data={JSON.stringify(settings)} />
      <UaiList typeList="radio" value="02" data={JSON.stringify(people)} />
      <UaiList typeList="switch" data={JSON.stringify(settings)} />
    </div>
  );
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <UaiListItem text={t('defaultState')} secondaryText={t('notClickable')} icon="file-txt-1" />
      <UaiListItem text={t('clickable')} secondaryText={t('hoverPressedFocus')} icon="file-txt-1" clickable />
      <UaiListItem text={t('active')} secondaryText={t('activeDesc')} icon="file-txt-1" clickable active />
      <UaiListItem text={t('withBorderRadius')} icon="file-txt-1" clickable active borderRadius />
      <UaiListItem text={t('checkedCheckbox')} typeList="checkbox" checked />
      <UaiListItem text={t('selectedRadio')} typeList="radio" checked />
      <UaiListItem text={t('switchOn')} typeList="switch" checked />
    </div>
  );
};

export const Sizes = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      {['tall', 'standard', 'short'].map((size) => (
        <UaiListItem key={size} size={size} text={size} secondaryText={t('secondaryText')} icon="file-txt-1" clickable />
      ))}
    </div>
  );
};

export const LongText = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const conversations = [
    { value: '01', text: 'Maria Oliveira · 5531988776678', secondaryText: t('conv1Msg'), avatarName: 'Maria Oliveira' },
    { value: '02', text: 'João Pereira', secondaryText: t('conv2Msg'), avatarName: 'João Pereira' },
    { value: '03', text: t('conv3Title'), secondaryText: t('conv3Msg'), avatarName: t('contact') },
  ];
  return (
    <div style={{ ...column, maxWidth: 'var(--uai-width-side-menu)' }}>
      {['tall', 'standard'].map((size) => (
        <UaiListItem
          key={size}
          size={size}
          text={`${size}: ${t('longTitleSuffix')}`}
          secondaryText={t('longSecondary')}
          icon="file-txt-1"
          clickable
        />
      ))}
      <UaiList>
        {conversations.map((conversation, index) => (
          <UaiListItem key={conversation.value} size="short" clickable borderRadius active={index === 0} {...conversation} />
        ))}
      </UaiList>
    </div>
  );
};

export const Chips = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <UaiListItem
      text={t('contact')}
      secondaryText={t('chipsHelper')}
      chips={JSON.stringify([t('customerChip'), t('longChip')])}
    />
  );
};

export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [selected, setSelected] = useState('02');
  return (
    <UaiList
      typeList="radio"
      value={selected}
      data={JSON.stringify(getPeople(t))}
      onUaiListRadioChange={(event) => setSelected(event.detail.value)}
    />
  );
};
Usage.parameters = {
  docs: {
    source: {
      code: `const [selected, setSelected] = useState('02');

<UaiThemeProvider theme="light">
  <UaiList
    typeList="radio"
    value={selected}
    data={JSON.stringify(people)}
    onUaiListRadioChange={(event) => setSelected(event.detail.value)}
  />
</UaiThemeProvider>`,
    },
  },
};

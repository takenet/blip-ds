import React, { useState } from 'react';
import { UaiBadge, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-badge.mdx';

const COPY = {
  en: {
    scenarioStatus: 'Status: missing number',
    scenarioIcon: 'Icon: missing number',
    scenarioEmpty: 'Empty: zero',
    scenarioZeroIcon: 'Empty: zero with icon',
    scenarioCount: 'Count: 998 with icon',
    scenarioCap: 'Inclusive cap: 999',
    scenarioAboveCap: 'Above cap: 1000',
    scenarioAbsent: 'Status: null number',
    indicatorContent: 'Indicator content',
    taskIndicator: 'Task indicator',
    status: 'Status',
    icon: 'Icon',
    number: 'Number',
    empty: 'Empty',
    zeroWithIcon: 'Zero with icon',
    capsule: 'Capsule',
    statusIndicator: 'Status indicator',
    taskCompleted: 'Task completed',
    twelveTasks: '12 tasks',
    noTasks: 'No tasks',
    twelveTasksColor: '12 tasks; color',
    statusShape: 'Status; shape',
    providedValue: 'Provided value:',
    statusWithPulse: 'Status with pulse',
    iconWithPulse: 'Icon with pulse',
    numberWithPulse: 'Number with pulse',
    emptyWithPulse: 'Empty with pulse',
  },
  'pt-BR': {
    scenarioStatus: 'Status: número ausente',
    scenarioIcon: 'Ícone: número ausente',
    scenarioEmpty: 'Vazio: zero',
    scenarioZeroIcon: 'Vazio: zero com ícone',
    scenarioCount: 'Contagem: 998 com ícone',
    scenarioCap: 'Limite inclusivo: 999',
    scenarioAboveCap: 'Acima do limite: 1000',
    scenarioAbsent: 'Status: número null',
    indicatorContent: 'Conteúdo do indicador',
    taskIndicator: 'Indicador de tarefas',
    status: 'Status',
    icon: 'Ícone',
    number: 'Número',
    empty: 'Vazio',
    zeroWithIcon: 'Zero com ícone',
    capsule: 'Cápsula',
    statusIndicator: 'Indicador de status',
    taskCompleted: 'Tarefa concluída',
    twelveTasks: '12 tarefas',
    noTasks: 'Nenhuma tarefa',
    twelveTasksColor: '12 tarefas; cor',
    statusShape: 'Status; forma',
    providedValue: 'Valor informado:',
    statusWithPulse: 'Status com pulso',
    iconWithPulse: 'Ícone com pulso',
    numberWithPulse: 'Número com pulso',
    emptyWithPulse: 'Vazio com pulso',
  },
  es: {
    scenarioStatus: 'Estado: número ausente',
    scenarioIcon: 'Ícono: número ausente',
    scenarioEmpty: 'Vacío: cero',
    scenarioZeroIcon: 'Vacío: cero con ícono',
    scenarioCount: 'Conteo: 998 con ícono',
    scenarioCap: 'Límite inclusivo: 999',
    scenarioAboveCap: 'Por encima del límite: 1000',
    scenarioAbsent: 'Estado: número null',
    indicatorContent: 'Contenido del indicador',
    taskIndicator: 'Indicador de tareas',
    status: 'Estado',
    icon: 'Ícono',
    number: 'Número',
    empty: 'Vacío',
    zeroWithIcon: 'Cero con ícono',
    capsule: 'Cápsula',
    statusIndicator: 'Indicador de estado',
    taskCompleted: 'Tarea completada',
    twelveTasks: '12 tareas',
    noTasks: 'Ninguna tarea',
    twelveTasksColor: '12 tareas; color',
    statusShape: 'Estado; forma',
    providedValue: 'Valor informado:',
    statusWithPulse: 'Estado con pulso',
    iconWithPulse: 'Ícono con pulso',
    numberWithPulse: 'Número con pulso',
    emptyWithPulse: 'Vacío con pulso',
  },
};

const colors = ['danger', 'warning', 'success', 'neutral'];
const shapes = ['circle', 'triangle', 'triangle-reverse', 'polygon', 'square'];
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--uai-spacing-lg)' };
const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' };
const item = { display: 'grid', justifyItems: 'center', gap: 'var(--uai-spacing-xs)' };
const caption = {
  color: 'var(--uai-content-secondary)',
};
const field = {
  fontFamily: 'var(--uai-font-family-sans)',
  fontSize: 'var(--uai-body-base-font-size)',
  lineHeight: 'var(--uai-body-base-line-height)',
  color: 'var(--uai-content-primary)',
  background: 'var(--uai-surface-paper)',
  padding: 'var(--uai-spacing-xs)',
  border: 'var(--uai-border-width-default) solid var(--uai-content-secondary)',
  borderRadius: 'var(--uai-radius-md)',
};

const Labeled = ({ label, children }) => (
  <div style={item}>
    {children}
    <UaiTypo tag="span" variant="caption" margin={false} style={caption}>
      {label}
    </UaiTypo>
  </div>
);

export default {
  id: 'uai-components-badge',
  title: 'Components/Feedback/Badge',
  component: UaiBadge,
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

export const Playground = (args) => <UaiBadge {...args} />;

Playground.args = {
  color: 'neutral',
  shape: 'circle',
  icon: null,
  number: undefined,
  animation: false,
  dataTest: null,
  ariaLabel: null,
};

Playground.argTypes = {
  color: {
    description:
      'Semantic color. The API remains string; unknown values (including legacy system) fall back to neutral and warn in the console.',
    options: colors,
    control: 'select',
    table: { type: { summary: 'string' }, defaultValue: { summary: 'neutral' } },
  },
  shape: {
    description: 'Shape for status, icon, or empty mode. Numbers always use a pill capsule.',
    options: shapes,
    control: 'select',
    table: { defaultValue: { summary: 'circle' } },
  },
  icon: {
    description: 'Known UAI icon name or legacy name via fallbackBdsIcon. Zero suppresses the icon; any other number takes precedence.',
    control: 'text',
    table: { type: { summary: 'string' }, defaultValue: { summary: 'null' } },
  },
  number: {
    description:
      'Zero renders empty, even with an icon. From 999 inclusive, renders 999+. Omitting restores status or icon.',
    control: 'number',
    table: { type: { summary: 'number' }, defaultValue: { summary: 'undefined' } },
  },
  animation: {
    description: 'Enables a decorative pulse; reduced motion preserves the information without continuous animation.',
    control: 'boolean',
    table: { defaultValue: { summary: 'false' } },
  },
  dataTest: {
    description: 'Value of the data-test attribute on the internal visual element, matching legacy behavior.',
    control: 'text',
    table: { type: { summary: 'string' }, defaultValue: { summary: 'null' } },
  },
  ariaLabel: {
    description: 'Optional accessible label for the indicator. Does not create a live region or add focus.',
    control: 'text',
    table: { type: { summary: 'string' }, defaultValue: { summary: 'null' } },
  },
};

const getScenarios = (locale) => ({
  status: { label: translate(COPY, 'scenarioStatus', locale), number: undefined, icon: null },
  icon: { label: translate(COPY, 'scenarioIcon', locale), number: undefined, icon: 'check' },
  empty: { label: translate(COPY, 'scenarioEmpty', locale), number: 0, icon: null },
  zeroIcon: { label: translate(COPY, 'scenarioZeroIcon', locale), number: 0, icon: 'check' },
  count: { label: translate(COPY, 'scenarioCount', locale), number: 998, icon: 'check' },
  cap: { label: translate(COPY, 'scenarioCap', locale), number: 999, icon: null },
  aboveCap: { label: translate(COPY, 'scenarioAboveCap', locale), number: 1000, icon: null },
  absent: { label: translate(COPY, 'scenarioAbsent', locale), number: null, icon: null },
});

export const Usage = () => {
  const locale = useStorybookLocale();
  const [scenario, setScenario] = useState('count');
  const scenarios = getScenarios(locale);
  const current = scenarios[scenario];

  return (
    <div style={column}>
      <label style={column}>
        <UaiTypo tag="span" variant="caption" margin={false} style={caption}>
          {translate(COPY, 'indicatorContent', locale)}
        </UaiTypo>
        <select style={field} value={scenario} onChange={(event) => setScenario(event.target.value)}>
          {Object.entries(scenarios).map(([value, entry]) => (
            <option key={value} value={value}>
              {entry.label}
            </option>
          ))}
        </select>
      </label>
      <div style={row}>
        <UaiTypo tag="span" variant="caption" margin={false} style={caption}>
          {translate(COPY, 'taskIndicator', locale)}
        </UaiTypo>
        <UaiBadge number={current.number} icon={current.icon} ariaLabel={current.label} />
      </div>
    </div>
  );
};

Usage.parameters = {
  docs: {
    source: {
      language: 'jsx',
      code: `import React, { useState } from 'react';
import { UaiBadge, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function TaskIndicator() {
  const [mode, setMode] = useState('number');
  const number = mode === 'empty' ? 0 : mode === 'number' ? 999 : undefined;

  return (
    <UaiThemeProvider theme="light">
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--uai-spacing-md)' }}>
        <label>
          Indicator content
          <select value={mode} onChange={(event) => setMode(event.target.value)}>
            <option value="number">Count</option>
            <option value="empty">Empty, even with icon</option>
            <option value="icon">Icon</option>
          </select>
        </label>
        <UaiBadge
          number={number}
          icon="check"
          ariaLabel={mode === 'number' ? '999 tasks' : mode === 'empty' ? 'No tasks' : 'Completed tasks'}
        />
      </div>
    </UaiThemeProvider>
  );
}`,
    },
  },
};

export const States = () => {
  const locale = useStorybookLocale();
  return (
    <div style={row}>
      <Labeled label={translate(COPY, 'status', locale)}>
        <UaiBadge ariaLabel={translate(COPY, 'statusIndicator', locale)} />
      </Labeled>
      <Labeled label={translate(COPY, 'icon', locale)}>
        <UaiBadge icon="check" ariaLabel={translate(COPY, 'taskCompleted', locale)} />
      </Labeled>
      <Labeled label={translate(COPY, 'number', locale)}>
        <UaiBadge number={12} ariaLabel={translate(COPY, 'twelveTasks', locale)} />
      </Labeled>
      <Labeled label={translate(COPY, 'empty', locale)}>
        <UaiBadge number={0} ariaLabel={translate(COPY, 'noTasks', locale)} />
      </Labeled>
      <Labeled label={translate(COPY, 'zeroWithIcon', locale)}>
        <UaiBadge number={0} icon="check" ariaLabel={translate(COPY, 'noTasks', locale)} />
      </Labeled>
    </div>
  );
};

export const Colors = () => {
  const locale = useStorybookLocale();
  return (
    <div style={row}>
      {colors.map((color) => (
        <Labeled key={color} label={color}>
          <UaiBadge
            color={color}
            number={12}
            ariaLabel={`${translate(COPY, 'twelveTasksColor', locale)} ${color}`}
          />
        </Labeled>
      ))}
    </div>
  );
};

export const Shapes = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      {shapes.map((shape) => (
        <div key={shape} style={column}>
          <UaiTypo tag="span" variant="caption" margin={false} style={caption}>
            {shape}
          </UaiTypo>
          <div style={row}>
            <Labeled label={translate(COPY, 'status', locale)}>
              <UaiBadge shape={shape} ariaLabel={`${translate(COPY, 'statusShape', locale)} ${shape}`} />
            </Labeled>
            <Labeled label={translate(COPY, 'icon', locale)}>
              <UaiBadge shape={shape} icon="check" ariaLabel={translate(COPY, 'taskCompleted', locale)} />
            </Labeled>
            <Labeled label={translate(COPY, 'empty', locale)}>
              <UaiBadge shape={shape} number={0} ariaLabel={translate(COPY, 'noTasks', locale)} />
            </Labeled>
            <Labeled label={translate(COPY, 'capsule', locale)}>
              <UaiBadge shape={shape} number={12} ariaLabel={translate(COPY, 'twelveTasks', locale)} />
            </Labeled>
          </div>
        </div>
      ))}
    </div>
  );
};

export const NumberLimits = () => {
  const locale = useStorybookLocale();
  return (
    <div style={row}>
      {[-1, 0, 1.5, 998, 999, 1000].map((number) => (
        <Labeled key={number} label={`number=${number}`}>
          <UaiBadge
            number={number}
            icon="check"
            ariaLabel={`${translate(COPY, 'providedValue', locale)} ${number}`}
          />
        </Labeled>
      ))}
    </div>
  );
};

export const Animation = () => {
  const locale = useStorybookLocale();
  return (
    <div style={row}>
      <Labeled label={translate(COPY, 'statusWithPulse', locale)}>
        <UaiBadge animation ariaLabel={translate(COPY, 'statusIndicator', locale)} />
      </Labeled>
      <Labeled label={translate(COPY, 'iconWithPulse', locale)}>
        <UaiBadge animation icon="check" ariaLabel={translate(COPY, 'taskCompleted', locale)} />
      </Labeled>
      <Labeled label={translate(COPY, 'numberWithPulse', locale)}>
        <UaiBadge animation number={12} ariaLabel={translate(COPY, 'twelveTasks', locale)} />
      </Labeled>
      <Labeled label={translate(COPY, 'emptyWithPulse', locale)}>
        <UaiBadge animation number={0} ariaLabel={translate(COPY, 'noTasks', locale)} />
      </Labeled>
    </div>
  );
};

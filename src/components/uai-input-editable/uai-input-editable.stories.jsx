import React, { useEffect, useRef, useState } from 'react';
import { UaiButton, UaiInputEditable, UaiThemeProvider } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-input-editable.mdx';

const COPY = {
  en: {
    projectAlpha: 'Project Alpha',
    projectName: 'Project name',
    use3To40: 'Use between 3 and 40 characters.',
    requiredName: 'Enter the project name.',
    min3Chars: 'Use at least 3 characters.',
    saved: 'Saved:',
    reading: 'Reading',
    editing: 'Editing',
    defaultLabel: 'Default',
    errorLabel: 'Error',
    successLabel: 'Success',
    disabledLabel: 'Disabled',
    helperMessage: 'Helper message',
    reviewName: 'Review the name.',
    nameSaved: 'Name saved.',
    enterSavesEscCancels: 'Enter saves and Esc cancels.',
    projectAcronym: 'Project acronym',
    use3To6: 'Use 3 to 6 characters.',
    requiredAcronym: 'Enter the acronym.',
    submit: 'Submit',
    reset: 'Reset',
    nothingSent: 'Nothing submitted yet.',
    noEvents: 'No events yet.',
  },
  'pt-BR': {
    projectAlpha: 'Projeto Alfa',
    projectName: 'Nome do projeto',
    use3To40: 'Use entre 3 e 40 caracteres.',
    requiredName: 'Informe o nome do projeto.',
    min3Chars: 'Use pelo menos 3 caracteres.',
    saved: 'Salvo:',
    reading: 'Leitura',
    editing: 'Edição',
    defaultLabel: 'Padrão',
    errorLabel: 'Erro',
    successLabel: 'Sucesso',
    disabledLabel: 'Desabilitado',
    helperMessage: 'Mensagem de ajuda',
    reviewName: 'Revise o nome.',
    nameSaved: 'Nome salvo.',
    enterSavesEscCancels: 'Enter salva e Esc cancela.',
    projectAcronym: 'Sigla do projeto',
    use3To6: 'Use de 3 a 6 caracteres.',
    requiredAcronym: 'Informe a sigla.',
    submit: 'Enviar',
    reset: 'Restaurar',
    nothingSent: 'Nada enviado ainda.',
    noEvents: 'Nenhum evento ainda.',
  },
  es: {
    projectAlpha: 'Proyecto Alfa',
    projectName: 'Nombre del proyecto',
    use3To40: 'Usa entre 3 y 40 caracteres.',
    requiredName: 'Ingresa el nombre del proyecto.',
    min3Chars: 'Usa al menos 3 caracteres.',
    saved: 'Guardado:',
    reading: 'Lectura',
    editing: 'Edición',
    defaultLabel: 'Predeterminado',
    errorLabel: 'Error',
    successLabel: 'Éxito',
    disabledLabel: 'Deshabilitado',
    helperMessage: 'Mensaje de ayuda',
    reviewName: 'Revisa el nombre.',
    nameSaved: 'Nombre guardado.',
    enterSavesEscCancels: 'Enter guarda y Esc cancela.',
    projectAcronym: 'Sigla del proyecto',
    use3To6: 'Usa de 3 a 6 caracteres.',
    requiredAcronym: 'Ingresa la sigla.',
    submit: 'Enviar',
    reset: 'Restablecer',
    nothingSent: 'Nada enviado aún.',
    noEvents: 'Ningún evento aún.',
  },
};

export default {
  id: 'uai-components-input-editable',
  title: 'Components/Inputs/Input Editable',
  component: UaiInputEditable,
  tags: ['autodocs'],
  parameters: {
    docs: {
      page: DocumentationTemplate,
    },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </UaiThemeProvider>
    ),
  ],
};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(var(--uai-width-panel), 1fr))',
  gap: 'var(--uai-spacing-lg)',
  alignItems: 'start',
};
const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--uai-spacing-md)',
  maxWidth: 'var(--uai-width-dialog)',
};
const row = { display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-xs)' };
const caption = {
  fontFamily: 'monospace',
  fontSize: 'var(--uai-caption-font-size)',
  color: 'var(--uai-content-secondary)',
};

// Editing is internal state: the field always starts in reading mode and `edit()` opens the editing mode.
// The examples open in editing mode without keeping the focus, so the docs page does not jump to them.
const useEditOnMount = () => {
  const field = useRef(null);
  useEffect(() => {
    const scroll = { x: window.scrollX, y: window.scrollY };
    customElements
      .whenDefined('uai-input-editable')
      .then(() => field.current && field.current.edit())
      .then(() =>
        requestAnimationFrame(() => {
          field.current?.shadowRoot?.activeElement?.blur();
          window.scrollTo(scroll.x, scroll.y);
        }),
      );
  }, []);
  return field;
};

const EditingField = (props) => {
  const field = useEditOnMount();
  return <UaiInputEditable ref={field} {...props} />;
};

/**
 * Test all properties.
 */
export const Playground = (args) => <UaiInputEditable {...args} />;

Playground.args = {
  value: 'Project Alpha',
  label: 'Project name',
  'aria-label': '',
  placeholder: 'Enter the project name',
  size: 'standard',
  language: 'en_US',
  minlength: 3,
  maxlength: 40,
  helperMessage: 'Use up to 40 characters.',
  errorMessage: 'Review the name.',
  successMessage: 'Name saved.',
  requiredErrorMessage: 'Enter the project name.',
  minlengthErrorMessage: 'Use at least 3 characters.',
  danger: false,
  success: false,
  disabled: false,
};

Playground.argTypes = {
  value: { description: 'Saved value displayed in reading mode.', control: 'text' },
  label: {
    description: 'Field label. Also composes the edit button label (`"Edit <label>"`).',
    control: 'text',
  },
  'aria-label': {
    description: 'Accessible name when there is no visible `label` or when context requires more specific wording.',
    control: 'text',
  },
  placeholder: { description: 'Placeholder text in editing mode.', control: 'text' },
  size: {
    table: { defaultValue: { summary: 'standard' } },
    description: 'Field height. `medium` is an alias for `standard`. Font size is always `body/base`.',
    options: ['short', 'standard', 'tall'],
    control: { type: 'select' },
  },
  language: {
    table: { defaultValue: { summary: 'pt_BR' } },
    description: 'Language of default texts (button labels and required/minlength messages).',
    options: ['pt_BR', 'en_US', 'es_ES'],
    control: { type: 'select' },
  },
  minlength: { description: 'Minimum character count required to save.', control: 'number' },
  maxlength: { description: 'Maximum character count allowed while editing.', control: 'number' },
  helperMessage: { description: 'Helper message below the field.', control: 'text' },
  errorMessage: { description: 'Message shown with `danger`.', control: 'text' },
  successMessage: { description: 'Message shown with `success`.', control: 'text' },
  requiredErrorMessage: {
    description: 'Message shown when attempting to save empty. Defaults to the localized message when omitted.',
    control: 'text',
  },
  minlengthErrorMessage: {
    description:
      'Message shown when attempting to save fewer than `minlength` characters. Defaults to the localized message when omitted.',
    control: 'text',
  },
  danger: { description: 'Error state. Takes precedence over `success` and prevents saving.', control: 'boolean' },
  success: { description: 'Success state.', control: 'boolean' },
  disabled: {
    description: 'Disables the field, hides the edit button, and excludes the value from form submission.',
    control: 'boolean',
  },
  name: { description: 'Form field name. Only the saved value is submitted.', control: 'text' },
  inputName: { description: 'Legacy form field name, alias for `name`.', control: 'text' },
  dataTest: { description: 'Value of `data-test` on the field for automated tests.', control: 'text' },
  dtButtonEdit: { description: 'Value of `data-test` on the edit button.', control: 'text' },
  dtButtonConfirm: { description: 'Value of `data-test` on the save button.', control: 'text' },
  dtButtonClose: { description: 'Value of `data-test` on the cancel button.', control: 'text' },
  expand: {
    table: { category: 'deprecated' },
    description: 'Deprecated with no effect: the field fills its container width.',
    control: false,
  },
};

const usageSource = `import React, { useState } from 'react';
import { UaiInputEditable, UaiThemeProvider } from 'blip-ds-react/dist/components';
import 'blip-tokens/uai-icons/css';

export function ProjectTitle() {
  const [title, setTitle] = useState('Project Alpha');
  const [saved, setSaved] = useState('');

  const handleSave = (event) => {
    setTitle(event.detail.value);
    setSaved(event.detail.value);
  };

  return (
    <UaiThemeProvider theme="light">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-md)' }}>
        <UaiInputEditable
          label="Project name"
          value={title}
          minlength={3}
          maxlength={40}
          helperMessage="Use between 3 and 40 characters."
          requiredErrorMessage="Enter the project name."
          minlengthErrorMessage="Use at least 3 characters."
          onUaiInputEditableSave={handleSave}
        />
        {saved && <span>Saved: {saved}</span>}
      </div>
    </UaiThemeProvider>
  );
}`;

/**
 * Renaming a project with state-controlled value. Saving updates the state with the new value.
 */
export const Usage = () => {
  const locale = useStorybookLocale();
  const [title, setTitle] = useState(() => translate(COPY, 'projectAlpha', locale));
  const [saved, setSaved] = useState('');

  useEffect(() => {
    setTitle(translate(COPY, 'projectAlpha', locale));
  }, [locale]);

  const handleSave = (event) => {
    setTitle(event.detail.value);
    setSaved(event.detail.value);
  };

  return (
    <div style={column}>
      <UaiInputEditable
        label={translate(COPY, 'projectName', locale)}
        value={title}
        minlength={3}
        maxlength={40}
        helperMessage={translate(COPY, 'use3To40', locale)}
        requiredErrorMessage={translate(COPY, 'requiredName', locale)}
        minlengthErrorMessage={translate(COPY, 'min3Chars', locale)}
        onUaiInputEditableSave={handleSave}
      />
      {saved && (
        <span style={caption}>
          {translate(COPY, 'saved', locale)} {saved}
        </span>
      )}
    </div>
  );
};

Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

/**
 * Reading and editing modes with default, error, and success feedback, plus the disabled state. Editing fields open via
 * `edit()`.
 */
export const States = () => {
  const locale = useStorybookLocale();
  const projectAlpha = translate(COPY, 'projectAlpha', locale);
  return (
    <div style={column}>
      <div style={caption}>{translate(COPY, 'reading', locale)}</div>
      <div style={grid}>
        <UaiInputEditable
          label={translate(COPY, 'defaultLabel', locale)}
          value={projectAlpha}
          helperMessage={translate(COPY, 'helperMessage', locale)}
        />
        <UaiInputEditable
          label={translate(COPY, 'errorLabel', locale)}
          value={projectAlpha}
          danger
          errorMessage={translate(COPY, 'reviewName', locale)}
        />
        <UaiInputEditable
          label={translate(COPY, 'successLabel', locale)}
          value={projectAlpha}
          success
          successMessage={translate(COPY, 'nameSaved', locale)}
        />
        <UaiInputEditable
          label={translate(COPY, 'disabledLabel', locale)}
          value={projectAlpha}
          disabled
          helperMessage={translate(COPY, 'helperMessage', locale)}
        />
      </div>
      <div style={caption}>{translate(COPY, 'editing', locale)}</div>
      <div style={grid}>
        <EditingField
          label={translate(COPY, 'defaultLabel', locale)}
          value={projectAlpha}
          helperMessage={translate(COPY, 'helperMessage', locale)}
        />
        <EditingField
          label={translate(COPY, 'errorLabel', locale)}
          value={projectAlpha}
          danger
          errorMessage={translate(COPY, 'reviewName', locale)}
        />
        <EditingField
          label={translate(COPY, 'successLabel', locale)}
          value={projectAlpha}
          success
          successMessage={translate(COPY, 'nameSaved', locale)}
        />
      </div>
    </div>
  );
};

/**
 * `short`, `standard` (default), and `tall` sizes. Size changes only the height; font size is always `body/base`.
 */
export const Sizes = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      {['short', 'standard', 'tall'].map((size) => (
        <div key={size} style={column}>
          <div style={caption}>size="{size}"</div>
          <UaiInputEditable
            size={size}
            label={translate(COPY, 'projectName', locale)}
            value={translate(COPY, 'projectAlpha', locale)}
          />
        </div>
      ))}
    </div>
  );
};

/**
 * Opens in editing mode with `ref.current.edit()`. Enter saves, Esc cancels, and focus returns to the edit button.
 */
export const Editing = () => {
  const locale = useStorybookLocale();
  const field = useEditOnMount();
  return (
    <div style={column}>
      <UaiInputEditable
        ref={field}
        label={translate(COPY, 'projectName', locale)}
        value={translate(COPY, 'projectAlpha', locale)}
        helperMessage={translate(COPY, 'enterSavesEscCancels', locale)}
      />
      <div style={row}>
        <UaiButton variant="outline" color="content" onUaiClick={() => field.current.edit()}>
          edit()
        </UaiButton>
      </div>
    </div>
  );
};

/**
 * Saving is rejected when empty or shorter than `minlength`: the field stays in editing mode and shows the message.
 * Delete part of the text and try saving.
 */
export const Validation = () => {
  const locale = useStorybookLocale();
  return (
    <div style={column}>
      <UaiInputEditable
        label={translate(COPY, 'projectAcronym', locale)}
        value="ALFA"
        minlength={3}
        maxlength={6}
        helperMessage={translate(COPY, 'use3To6', locale)}
        requiredErrorMessage={translate(COPY, 'requiredAcronym', locale)}
        minlengthErrorMessage={translate(COPY, 'min3Chars', locale)}
      />
    </div>
  );
};

/**
 * Native form: with `name`, only the saved value is submitted; an unsaved draft is not included. Reset restores the
 * initial value and exits editing mode.
 */
export const Form = () => {
  const locale = useStorybookLocale();
  const [sent, setSent] = useState(null);
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(JSON.stringify(new FormData(event.currentTarget).get('title')));
      }}
    >
      <UaiInputEditable
        name="title"
        label={translate(COPY, 'projectName', locale)}
        value={translate(COPY, 'projectAlpha', locale)}
      />
      <div style={row}>
        <UaiButton type="submit">{translate(COPY, 'submit', locale)}</UaiButton>
        <UaiButton type="reset" variant="outline" color="content">
          {translate(COPY, 'reset', locale)}
        </UaiButton>
      </div>
      <div style={caption}>{sent ? `get('title'): ${sent}` : translate(COPY, 'nothingSent', locale)}</div>
    </form>
  );
};

/**
 * Events emitted when editing, typing, saving, canceling, focusing, and blurring, plus `edit()`, `save()`, `cancel()`,
 * and `setFocus()`.
 */
export const Events = () => {
  const locale = useStorybookLocale();
  const field = useRef(null);
  const [log, setLog] = useState([]);
  const push = (entry) => setLog((items) => [entry, ...items].slice(0, 8));
  const add = (name) => (event) => {
    const { detail } = event;
    const text = detail && detail.value !== undefined ? `: ${JSON.stringify(detail)}` : '';
    push(`${name}${text}`);
  };
  return (
    <div style={column}>
      <UaiInputEditable
        ref={field}
        label={translate(COPY, 'projectName', locale)}
        value={translate(COPY, 'projectAlpha', locale)}
        onUaiInputEditableSave={add('uaiInputEditableSave')}
        onUaiChange={add('uaiChange')}
        onUaiInput={add('uaiInput')}
        onUaiCancel={add('uaiCancel')}
        onUaiFocus={add('uaiFocus')}
        onUaiBlur={add('uaiBlur')}
      />
      <div style={row}>
        <UaiButton variant="outline" color="content" onUaiClick={() => field.current.edit()}>
          edit()
        </UaiButton>
        <UaiButton variant="outline" color="content" onUaiClick={() => field.current.save()}>
          save()
        </UaiButton>
        <UaiButton variant="outline" color="content" onUaiClick={() => field.current.cancel()}>
          cancel()
        </UaiButton>
        <UaiButton variant="text" color="content" onUaiClick={() => field.current.setFocus()}>
          setFocus()
        </UaiButton>
      </div>
      <div style={caption}>
        {log.length ? log.map((item, index) => <div key={index}>{item}</div>) : translate(COPY, 'noEvents', locale)}
      </div>
    </div>
  );
};

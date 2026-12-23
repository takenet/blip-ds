import React, { useRef, useState } from 'react';
import { UaiButton, UaiRichText, UaiThemeProvider, UaiTypo } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-rich-text.mdx';
import colors from './uai-rich-text-colors.json';
import features from './uai-rich-text-features.json';

const COPY = {
  en: {
    description: 'Description',
    writeHere: 'Write here...',
    withError: 'With error',
    reviewContent: 'Review the content.',
    errorTextHtml: '<p>Text with an error.</p>',
    withSuccess: 'With success',
    contentSaved: 'Content saved.',
    savedTextHtml: '<p>Saved text.</p>',
    readonly: 'Read-only',
    readonlyTextHtml: '<p>This text cannot be edited.</p>',
    disabled: 'Disabled',
    disabledTextHtml: '<p>Disabled field.</p>',
    basicTextAndLists: 'Basic text and lists',
    onlyEnabledHtml: '<p>Only enabled features appear in the toolbar.</p>',
    noFormatting: 'No formatting (no features enabled)',
    noToolbarHtml: '<p>No toolbar: the field only accepts paragraph text.</p>',
    content: 'Content',
    required: 'Required',
    save: 'Save',
    submittedPrefix: 'Submitted:',
    nothingSubmitted: 'Nothing submitted yet.',
    events: 'Events',
    editAndBlurHtml: '<p>Edit and leave the field.</p>',
    lastEventPrefix: 'Last event:',
    none: 'none',
    methods: 'Methods',
    initialContentHtml: '<p>Initial content.</p>',
  },
  'pt-BR': {
    description: 'Descrição',
    writeHere: 'Escreva aqui...',
    withError: 'Com erro',
    reviewContent: 'Revise o conteúdo.',
    errorTextHtml: '<p>Texto com erro.</p>',
    withSuccess: 'Com sucesso',
    contentSaved: 'Conteúdo salvo.',
    savedTextHtml: '<p>Texto salvo.</p>',
    readonly: 'Somente leitura',
    readonlyTextHtml: '<p>Este texto não pode ser editado.</p>',
    disabled: 'Desabilitado',
    disabledTextHtml: '<p>Campo desabilitado.</p>',
    basicTextAndLists: 'Texto básico e listas',
    onlyEnabledHtml: '<p>Só o que foi ligado aparece na barra.</p>',
    noFormatting: 'Sem formatação (nenhum recurso ligado)',
    noToolbarHtml: '<p>Sem barra: o campo só aceita texto em parágrafos.</p>',
    content: 'Conteúdo',
    required: 'Obrigatório',
    save: 'Salvar',
    submittedPrefix: 'Enviado:',
    nothingSubmitted: 'Nada enviado ainda.',
    events: 'Eventos',
    editAndBlurHtml: '<p>Edite e saia do campo.</p>',
    lastEventPrefix: 'Último evento:',
    none: 'nenhum',
    methods: 'Métodos',
    initialContentHtml: '<p>Conteúdo inicial.</p>',
  },
  es: {
    description: 'Descripción',
    writeHere: 'Escribe aquí...',
    withError: 'Con error',
    reviewContent: 'Revisa el contenido.',
    errorTextHtml: '<p>Texto con error.</p>',
    withSuccess: 'Con éxito',
    contentSaved: 'Contenido guardado.',
    savedTextHtml: '<p>Texto guardado.</p>',
    readonly: 'Solo lectura',
    readonlyTextHtml: '<p>Este texto no se puede editar.</p>',
    disabled: 'Deshabilitado',
    disabledTextHtml: '<p>Campo deshabilitado.</p>',
    basicTextAndLists: 'Texto básico y listas',
    onlyEnabledHtml: '<p>Solo las funciones activadas aparecen en la barra.</p>',
    noFormatting: 'Sin formato (ninguna función activada)',
    noToolbarHtml: '<p>Sin barra: el campo solo acepta texto en párrafos.</p>',
    content: 'Contenido',
    required: 'Obligatorio',
    save: 'Guardar',
    submittedPrefix: 'Enviado:',
    nothingSubmitted: 'Nada enviado aún.',
    events: 'Eventos',
    editAndBlurHtml: '<p>Edita y sal del campo.</p>',
    lastEventPrefix: 'Último evento:',
    none: 'ninguno',
    methods: 'Métodos',
    initialContentHtml: '<p>Contenido inicial.</p>',
  },
};

export default {
  id: 'uai-components-rich-text',
  title: 'Components/Text Editors/Rich Text',
  component: UaiRichText,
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

// Every feature on, as props: <UaiRichText {...ALL} />. Each feature is off by default.
const ALL = Object.fromEntries(features.groups.flat().map((feature) => [feature, true]));

const column = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--uai-spacing-md)',
  maxWidth: 'var(--uai-width-content)',
};

const PAGE = `
<h1>Help Center</h1>
<p>Welcome to the Blip <strong>Help Center</strong>. Here you will find <em>quick answers</em>, guides, and
<a href="https://www.blip.ai">useful links</a>. Text can have <span style="color: ${colors.text[2].value}">color</span> and
<span style="color: ${colors.text[0].value}; background-color: ${colors.highlight[2].value}">highlight</span>.</p>
<h2>Getting started</h2>
<ol><li><p>Create your bot.</p></li><li><p>Connect a channel.</p></li><li><p>Publish.</p></li></ol>
<blockquote><p>Tip: use <code>Ctrl + Z</code> to undo.</p></blockquote>
<h3>Plans</h3>
<table><tbody>
<tr><th><p>Plan</p></th><th><p>Messages</p></th><th><p>Support</p></th></tr>
<tr><td><p>Basic</p></td><td><p>10k</p></td><td><p>Email</p></td></tr>
<tr><td><p>Pro</p></td><td><p>100k</p></td><td><p>Chat</p></td></tr>
</tbody></table>
<p style="text-align: center">Centered text.</p>
<img src="https://cdn.blip.ai/blip-tokens/2.6.0/logos/blip-chat.svg" alt="Blip Chat logo">
<hr>
<ul><li><p>List item</p></li><li><p>Another item</p></li></ul>
`;

export const Playground = (args) => <UaiRichText {...args} />;
Playground.args = {
  label: 'Page content',
  helperMessage: 'Format the text using the toolbar.',
  placeholder: 'Write here...',
  value: PAGE,
  ...ALL,
  maxHeight: 480,
  disabled: false,
  readonly: false,
  required: false,
  danger: false,
};
Playground.argTypes = {
  value: { control: 'text' },
  ...Object.fromEntries(
    features.groups
      .flat()
      .map((feature) => [feature, { control: 'boolean', table: { defaultValue: { summary: 'false' } } }]),
  ),
};

export const Empty = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return <UaiRichText {...ALL} label={t('description')} placeholder={t('writeHere')} />;
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <UaiRichText {...ALL} label={t('withError')} danger errorMessage={t('reviewContent')} value={t('errorTextHtml')} />
      <UaiRichText {...ALL} label={t('withSuccess')} success successMessage={t('contentSaved')} value={t('savedTextHtml')} />
      <UaiRichText {...ALL} label={t('readonly')} readonly value={t('readonlyTextHtml')} />
      <UaiRichText {...ALL} label={t('disabled')} disabled value={t('disabledTextHtml')} />
    </div>
  );
};

export const SomeFeatures = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  return (
    <div style={column}>
      <UaiRichText
        label={t('basicTextAndLists')}
        bold
        italic
        underline
        bulletList
        orderedList
        value={t('onlyEnabledHtml')}
      />
      <UaiRichText label={t('noFormatting')} value={t('noToolbarHtml')} />
    </div>
  );
};

export const InAForm = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [submitted, setSubmitted] = useState('');
  return (
    <form
      style={column}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(String(new FormData(event.currentTarget).get('page') || ''));
      }}
    >
      <UaiRichText {...ALL} name="page" label={t('content')} required placeholder={t('required')} />
      <div>
        <UaiButton type="submit">{t('save')}</UaiButton>
      </div>
      <UaiTypo variant="body-sm">{submitted ? `${t('submittedPrefix')} ${submitted}` : t('nothingSubmitted')}</UaiTypo>
    </form>
  );
};

export const Events = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [last, setLast] = useState(null);
  return (
    <div style={column}>
      <UaiRichText
        {...ALL}
        label={t('events')}
        value={t('editAndBlurHtml')}
        onUaiInput={() => setLast('uaiInput')}
        onUaiChange={(event) => setLast(`uaiChange: ${event.detail.value}`)}
      />
      <UaiTypo variant="body-sm">{`${t('lastEventPrefix')} ${last ?? t('none')}`}</UaiTypo>
    </div>
  );
};

export const Methods = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = useRef(null);
  const [html, setHtml] = useState('');
  return (
    <div style={column}>
      <UaiRichText {...ALL} ref={ref} label={t('methods')} value={t('initialContentHtml')} />
      <div style={{ display: 'flex', gap: 'var(--uai-spacing-xs)' }}>
        <UaiButton variant="outline" onClick={async () => setHtml(await ref.current?.getContent())}>
          getContent()
        </UaiButton>
        <UaiButton variant="outline" onClick={() => ref.current?.clear()}>
          clear()
        </UaiButton>
        <UaiButton variant="outline" onClick={() => ref.current?.setFocus()}>
          setFocus()
        </UaiButton>
      </div>
      <UaiTypo variant="body-sm">{html || '—'}</UaiTypo>
    </div>
  );
};

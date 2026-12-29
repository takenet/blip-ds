import React, { useEffect, useRef, useState } from 'react';
import { UaiButton, UaiThemeProvider, UaiUpload } from '../../../blip-ds-react/dist/components';
import { translate, useStorybookLocale } from '../../../.storybook/Localization';
import DocumentationTemplate from './uai-upload.mdx';

const COPY = {
  en: {
    receipts: 'Receipts',
    receiptsSubtitle: 'PDF or image, up to 5 MB each, maximum 3 files',
    send: 'Send',
    clear: 'Clear',
    submittedPrefix: 'Submitted:',
    fileStatesTitle: 'File states',
    fileStatesSubtitle: 'idle, uploading, processing, error, and done',
    serverRefused: 'The server rejected the file. Try again.',
    default: 'Default',
    clickOrDrag: 'Click or drag files',
    withError: 'With error',
    pdfUpTo5Mb: 'PDF up to 5 MB',
    validationFailed: 'Could not validate the file.',
    disabled: 'Disabled',
    unavailableNow: 'Unavailable at this time',
    attachments: 'Attachments',
    immediateSubtitle: 'Each file is uploaded as soon as it is chosen',
    listDefault: 'list (default)',
    photos: 'Photos',
    loadingFirstSubtitle: 'The file being sent always comes first',
    uploadLast: 'Upload the last file',
    uploadAll: 'Upload all, one at a time',
  },
  'pt-BR': {
    receipts: 'Comprovantes',
    receiptsSubtitle: 'PDF ou imagem, até 5 MB cada, no máximo 3 arquivos',
    send: 'Enviar',
    clear: 'Limpar',
    submittedPrefix: 'Enviado:',
    fileStatesTitle: 'Estados do arquivo',
    fileStatesSubtitle: 'idle, uploading, processing, error e done',
    serverRefused: 'O servidor recusou o arquivo. Tente de novo.',
    default: 'Padrão',
    clickOrDrag: 'Clique ou arraste arquivos',
    withError: 'Com erro',
    pdfUpTo5Mb: 'PDF até 5 MB',
    validationFailed: 'Não foi possível validar o arquivo.',
    disabled: 'Desabilitado',
    unavailableNow: 'Indisponível neste momento',
    attachments: 'Anexos',
    immediateSubtitle: 'Cada arquivo é enviado assim que é escolhido',
    listDefault: 'list (padrão)',
    photos: 'Fotos',
    loadingFirstSubtitle: 'O arquivo em envio sempre aparece primeiro',
    uploadLast: 'Enviar o último arquivo',
    uploadAll: 'Enviar todos, um por vez',
  },
  es: {
    receipts: 'Comprobantes',
    receiptsSubtitle: 'PDF o imagen, hasta 5 MB cada uno, máximo 3 archivos',
    send: 'Enviar',
    clear: 'Limpiar',
    submittedPrefix: 'Enviado:',
    fileStatesTitle: 'Estados del archivo',
    fileStatesSubtitle: 'idle, uploading, processing, error y done',
    serverRefused: 'El servidor rechazó el archivo. Inténtalo de nuevo.',
    default: 'Predeterminado',
    clickOrDrag: 'Haz clic o arrastra archivos',
    withError: 'Con error',
    pdfUpTo5Mb: 'PDF hasta 5 MB',
    validationFailed: 'No se pudo validar el archivo.',
    disabled: 'Deshabilitado',
    unavailableNow: 'No disponible en este momento',
    attachments: 'Adjuntos',
    immediateSubtitle: 'Cada archivo se sube en cuanto se selecciona',
    listDefault: 'list (predeterminado)',
    photos: 'Fotos',
    loadingFirstSubtitle: 'El archivo en envío siempre aparece primero',
    uploadLast: 'Enviar el último archivo',
    uploadAll: 'Enviar todos, uno por uno',
  },
};

const toComponentLanguage = (locale) => (locale === 'pt-BR' ? 'pt_BR' : locale === 'es' ? 'es_ES' : 'en_US');

export default {
  id: 'uai-components-upload',
  title: 'Components/Actions/Upload',
  component: UaiUpload,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: { page: DocumentationTemplate },
  },
  decorators: [
    (Story, context) => (
      <UaiThemeProvider theme={context.globals.hasTheme === 'dark' ? 'dark' : 'light'}>
        <div style={{ width: '100%', boxSizing: 'border-box', maxWidth: 'var(--uai-width-dialog)' }}>
          <Story />
        </div>
      </UaiThemeProvider>
    ),
  ],
};

const column = { display: 'flex', flexDirection: 'column', gap: 'var(--uai-spacing-lg)' };
const caption = {
  font: 'var(--uai-caption-font-size) / var(--uai-caption-line-height) var(--uai-font-family-sans)',
  color: 'var(--uai-content-secondary)',
};
const MB = 1024 * 1024;

// Drops sample files on the upload, the same DOM event a user drop fires. Used only to fill the examples.
const dropFiles = (element, files) => {
  if (!element || typeof DataTransfer === 'undefined') return;
  const data = new DataTransfer();
  files.forEach(({ name, size, type }) => data.items.add(new File([new Uint8Array(size)], name, { type })));
  element.dispatchEvent(new DragEvent('drop', { dataTransfer: data, bubbles: true, composed: true, cancelable: true }));
};

export const Playground = (args) => <UaiUpload {...args} />;
Playground.args = {
  titleName: 'Receipts',
  subtitle: 'PDF or image, up to 5 MB each',
  language: 'en_US',
  multiple: true,
  accept: '.pdf,image/*',
  maxFileSize: 5 * MB,
  maxFiles: 3,
  showListPreview: true,
  listLayout: 'list',
  disabled: false,
  required: false,
  error: '',
};
Playground.argTypes = {
  titleName: { control: 'text', description: 'Drop zone title.' },
  subtitle: { control: 'text', description: 'Supporting text: accepted types and limits.' },
  language: { control: 'select', options: ['pt_BR', 'en_US', 'es_ES'], description: 'Language of the default labels.' },
  multiple: { control: 'boolean', description: 'Allows selecting multiple files.' },
  accept: { control: 'text', description: 'Accepted file types, matching the native attribute.' },
  maxFileSize: { control: 'number', description: 'Maximum size per file, in bytes.' },
  maxFiles: { control: 'number', description: 'Maximum number of files when `multiple` is enabled.' },
  showListPreview: { control: 'boolean', description: 'Displays the file list.' },
  listLayout: {
    control: 'inline-radio',
    options: ['list', 'image'],
    description: 'Compact attachment (default) or large thumbnail card; both scroll horizontally in a row.',
  },
  disabled: { control: 'boolean', description: 'Disables the field.' },
  required: { control: 'boolean', description: 'Blocks form submission without a file.' },
  error: { control: 'text', description: 'Field error message.' },
};

const usageSource = `const [files, setFiles] = useState([]);
const [sent, setSent] = useState('');

const handleSubmit = (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  setSent(data.getAll('receipts').map((file) => file.name).join(', '));
};

<UaiThemeProvider theme="light">
  <form onSubmit={handleSubmit} onReset={() => setSent('')}>
    <UaiUpload
      name="receipts"
      titleName="Receipts"
      subtitle="PDF or image, up to 5 MB each, maximum 3 files"
      multiple
      required
      accept=".pdf,image/*"
      maxFileSize={5 * 1024 * 1024}
      maxFiles={3}
      onUaiUploadChange={(event) => setFiles(event.detail.value)}
    />
    <UaiButton type="submit" disabled={files.length === 0}>Send {files.length || ''}</UaiButton>
    <UaiButton type="reset" variant="text">Clear</UaiButton>
    {sent && <span>Submitted: {sent}</span>}
  </form>
</UaiThemeProvider>`;

export const Usage = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const [files, setFiles] = useState([]);
  const [sent, setSent] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSent(
      data
        .getAll('receipts')
        .map((file) => file.name)
        .join(', '),
    );
  };

  return (
    <form onSubmit={handleSubmit} onReset={() => setSent('')} style={column}>
      <UaiUpload
        name="receipts"
        titleName={t('receipts')}
        subtitle={t('receiptsSubtitle')}
        language={toComponentLanguage(locale)}
        multiple
        required
        accept=".pdf,image/*"
        maxFileSize={5 * MB}
        maxFiles={3}
        onUaiUploadChange={(event) => setFiles(event.detail.value)}
      />
      <div style={{ display: 'flex', gap: 'var(--uai-spacing-xs)' }}>
        <UaiButton type="submit" disabled={files.length === 0}>
          {`${t('send')} ${files.length || ''}`.trim()}
        </UaiButton>
        <UaiButton type="reset" variant="text">
          {t('clear')}
        </UaiButton>
      </div>
      {sent && <span style={caption}>{`${t('submittedPrefix')} ${sent}`}</span>}
    </form>
  );
};
Usage.parameters = {
  docs: { source: { code: usageSource, language: 'jsx' } },
};

const sampleFiles = [
  { name: 'contrato.pdf', size: 2.4 * MB, type: 'application/pdf' },
  { name: 'planilha.xlsx', size: 0.8 * MB, type: '' },
  { name: 'video-onboarding.mp4', size: 3.1 * MB, type: 'video/mp4' },
  { name: 'relatorio.pdf', size: 1.2 * MB, type: 'application/pdf' },
  { name: 'notas.txt', size: 0.1 * MB, type: 'text/plain' },
];

const FileStates = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    element?.componentOnReady?.().then(async () => {
      dropFiles(element, sampleFiles);
      await element.setFileState(1, 'uploading', 45);
      await element.setFileState(2, 'processing', 90);
      await element.setFileState(3, 'error', undefined, t('serverRefused'));
      await element.setFileState(4, 'done');
    });
  }, [locale]);
  return (
    <UaiUpload
      ref={ref}
      multiple
      language={toComponentLanguage(locale)}
      titleName={t('fileStatesTitle')}
      subtitle={t('fileStatesSubtitle')}
    />
  );
};

export const States = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const language = toComponentLanguage(locale);
  return (
    <div style={column}>
      <UaiUpload language={language} titleName={t('default')} subtitle={t('clickOrDrag')} />
      <UaiUpload language={language} titleName={t('withError')} subtitle={t('pdfUpTo5Mb')} error={t('validationFailed')} />
      <UaiUpload language={language} titleName={t('disabled')} subtitle={t('unavailableNow')} disabled />
      <FileStates />
    </div>
  );
};

// Progress without timers: each animation frame advances the upload, like a request reporting its progress.
// The index is looked up on every step, so removing another file does not break the progress.
const simulateUpload = (element, file, current, onDone) => {
  let progress = 0;
  const step = () => {
    const index = current().indexOf(file);
    if (index < 0) return;
    progress = Math.min(100, progress + 1);
    element.setFileState(index, progress < 100 ? 'uploading' : 'done', progress);
    if (progress < 100) requestAnimationFrame(step);
    else onDone?.();
  };
  requestAnimationFrame(step);
};

const immediateSource = `const ref = useRef(null);
const files = useRef([]);

const handleChange = (event) => {
  const added = event.detail.value.filter((file) => !files.current.includes(file));
  files.current = event.detail.value;
  // Start the upload of each new file and report its progress with setFileState.
  added.forEach((file) => {
    const index = () => files.current.indexOf(file);
    upload(file, (percent) => ref.current.setFileState(index(), 'uploading', percent))
      .then(() => ref.current.setFileState(index(), 'done'))
      .catch((error) => ref.current.setFileState(index(), 'error', undefined, error.message));
  });
};

<UaiUpload ref={ref} multiple titleName="Attachments" onUaiUploadChange={handleChange} />`;

/** Immediate upload: the app uploads each file as soon as it is selected and reports progress with `setFileState`. */
export const ImmediateUpload = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = useRef(null);
  const files = useRef([]);
  const handleChange = (event) => {
    const added = event.detail.value.filter((file) => !files.current.includes(file));
    files.current = event.detail.value;
    added.forEach((file) => simulateUpload(ref.current, file, () => files.current));
  };
  return (
    <UaiUpload
      ref={ref}
      multiple
      language={toComponentLanguage(locale)}
      titleName={t('attachments')}
      subtitle={t('immediateSubtitle')}
      onUaiUploadChange={handleChange}
    />
  );
};
ImmediateUpload.parameters = {
  docs: { source: { code: immediateSource, language: 'jsx' } },
};

const nineFiles = Array.from({ length: 9 }, (_, index) => ({
  name: 'documento-' + (index + 1) + '.pdf',
  size: (index + 1) * 0.1 * MB,
  type: 'application/pdf',
}));

const loadingFirstSource = `// The index is always the position in the files of uaiUploadChange, even while the file is shown first.
await ref.current.setFileState(8, 'uploading', 45);
await ref.current.setFileState(8, 'done');`;

/** Nine files with two being sent: they come first in the row, and go back to their place when they finish. */
export const LoadingFirst = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const ref = useRef(null);
  const files = useRef([]);
  useEffect(() => {
    const element = ref.current;
    element?.componentOnReady?.().then(async () => {
      if (files.current.length) return;
      dropFiles(element, nineFiles);
      await element.setFileState(0, 'done');
      await element.setFileState(6, 'uploading', 45);
      await element.setFileState(8, 'processing');
    });
  }, []);
  const settle = () => files.current.forEach((_, index) => ref.current.setFileState(index, 'idle'));
  const uploadLast = () => {
    settle();
    simulateUpload(ref.current, files.current[files.current.length - 1], () => files.current);
  };
  const uploadAll = () => {
    settle();
    const queue = [...files.current];
    const next = () => {
      const file = queue.shift();
      if (file) simulateUpload(ref.current, file, () => files.current, next);
    };
    next();
  };
  return (
    <div style={column}>
      <UaiUpload
        ref={ref}
        multiple
        language={toComponentLanguage(locale)}
        titleName={t('attachments')}
        subtitle={t('loadingFirstSubtitle')}
        onUaiUploadChange={(event) => {
          files.current = event.detail.value;
        }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--uai-spacing-xs)' }}>
        <UaiButton variant="outline" onUaiClick={uploadLast}>
          {t('uploadLast')}
        </UaiButton>
        <UaiButton variant="text" onUaiClick={uploadAll}>
          {t('uploadAll')}
        </UaiButton>
      </div>
    </div>
  );
};
LoadingFirst.parameters = {
  docs: { source: { code: loadingFirstSource, language: 'jsx' } },
};

// Sample images drawn on a canvas with two UAI color tokens read from the element, so the cards show real
// thumbnails. Used only to fill the example.
const sampleImage = (element, name, from, to) =>
  new Promise((resolve) => {
    const style = getComputedStyle(element);
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 240;
    const context = canvas.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, 320, 240);
    gradient.addColorStop(0, style.getPropertyValue(from).trim());
    gradient.addColorStop(1, style.getPropertyValue(to).trim());
    context.fillStyle = gradient;
    context.fillRect(0, 0, 320, 240);
    canvas.toBlob((blob) => resolve(new File([blob], name, { type: 'image/png' })), 'image/png');
  });

const rowSource = `<UaiUpload multiple accept=".pdf,.csv,image/*" titleName="Attachments" />

<UaiUpload multiple listLayout="image" accept="image/*" titleName="Photos" />`;

/** Attachment row: list (default) and image, both above the drop zone, with horizontal scrolling and faded edges. */
export const RowLayout = () => {
  const locale = useStorybookLocale();
  const t = (key) => translate(COPY, key, locale);
  const language = toComponentLanguage(locale);
  const ref = useRef(null);
  const imageRef = useRef(null);
  useEffect(() => {
    [ref.current, imageRef.current].forEach((element) =>
      element?.componentOnReady?.().then(async () => {
        const images = await Promise.all([
          sampleImage(element, 'escritorio.png', '--uai-feedback-info', '--uai-accent-ai-start'),
          sampleImage(element, 'mesa.png', '--uai-feedback-success', '--uai-feedback-info'),
          sampleImage(element, 'reuniao.png', '--uai-feedback-warning', '--uai-feedback-error'),
        ]);
        const data = new DataTransfer();
        images.forEach((file) => data.items.add(file));
        [
          { name: 'briefing.pdf', size: 1.4 * MB, type: 'application/pdf' },
          { name: 'clientes.csv', size: 0.02 * MB, type: 'text/csv' },
        ].forEach(({ name, size, type }) => data.items.add(new File([new Uint8Array(size)], name, { type })));
        element.dispatchEvent(
          new DragEvent('drop', { dataTransfer: data, bubbles: true, composed: true, cancelable: true }),
        );
        await element.setFileState(0, 'uploading', 30);
        await element.setFileState(3, 'uploading', 64);
      }),
    );
  }, []);
  return (
    <div style={column}>
      <UaiUpload ref={ref} multiple language={language} accept=".pdf,.csv,image/*" titleName={t('attachments')} subtitle={t('listDefault')} />
      <UaiUpload
        ref={imageRef}
        multiple
        language={language}
        listLayout="image"
        accept=".pdf,.csv,image/*"
        titleName={t('photos')}
        subtitle="image"
      />
    </div>
  );
};
RowLayout.parameters = {
  docs: { source: { code: rowSource, language: 'jsx' } },
};

export const Languages = () => (
  <div style={column}>
    <UaiUpload language="pt_BR" titleName="pt_BR" />
    <UaiUpload language="en_US" titleName="en_US" />
    <UaiUpload language="es_ES" titleName="es_ES" />
  </div>
);

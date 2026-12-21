import React, { useEffect, useRef, useState } from 'react';
import { UaiButton, UaiThemeProvider, UaiUpload } from '../../../blip-ds-react/dist/components';
import DocumentationTemplate from './uai-upload.mdx';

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
  titleName: 'Comprovantes',
  subtitle: 'PDF ou imagem, até 5 MB cada',
  language: 'pt_BR',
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
  titleName: { control: 'text', description: 'Título da área de soltar.' },
  subtitle: { control: 'text', description: 'Texto de apoio: tipos e limites.' },
  language: { control: 'select', options: ['pt_BR', 'en_US', 'es_ES'], description: 'Idioma dos textos padrão.' },
  multiple: { control: 'boolean', description: 'Permite vários arquivos.' },
  accept: { control: 'text', description: 'Tipos aceitos, como no atributo nativo.' },
  maxFileSize: { control: 'number', description: 'Tamanho máximo de cada arquivo, em bytes.' },
  maxFiles: { control: 'number', description: 'Quantidade máxima de arquivos, com `multiple`.' },
  showListPreview: { control: 'boolean', description: 'Mostra a lista de arquivos.' },
  listLayout: {
    control: 'inline-radio',
    options: ['list', 'image'],
    description: 'Anexo compacto (padrão) ou cartão com miniatura grande; os dois em linha com rolagem lateral.',
  },
  disabled: { control: 'boolean', description: 'Desabilita o campo.' },
  required: { control: 'boolean', description: 'Bloqueia o envio do formulário sem arquivo.' },
  error: { control: 'text', description: 'Mensagem de erro do campo.' },
};

const usageSource = `const [files, setFiles] = useState([]);
const [sent, setSent] = useState('');

const handleSubmit = (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  setSent(data.getAll('comprovantes').map((file) => file.name).join(', '));
};

<UaiThemeProvider theme="light">
  <form onSubmit={handleSubmit} onReset={() => setSent('')}>
    <UaiUpload
      name="comprovantes"
      titleName="Comprovantes"
      subtitle="PDF ou imagem, até 5 MB cada, no máximo 3 arquivos"
      multiple
      required
      accept=".pdf,image/*"
      maxFileSize={5 * 1024 * 1024}
      maxFiles={3}
      onUaiUploadChange={(event) => setFiles(event.detail.value)}
    />
    <UaiButton type="submit" disabled={files.length === 0}>Enviar {files.length || ''}</UaiButton>
    <UaiButton type="reset" variant="text">Limpar</UaiButton>
    {sent && <span>Enviado: {sent}</span>}
  </form>
</UaiThemeProvider>`;

export const Usage = () => {
  const [files, setFiles] = useState([]);
  const [sent, setSent] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSent(
      data
        .getAll('comprovantes')
        .map((file) => file.name)
        .join(', '),
    );
  };

  return (
    <form onSubmit={handleSubmit} onReset={() => setSent('')} style={column}>
      <UaiUpload
        name="comprovantes"
        titleName="Comprovantes"
        subtitle="PDF ou imagem, até 5 MB cada, no máximo 3 arquivos"
        multiple
        required
        accept=".pdf,image/*"
        maxFileSize={5 * MB}
        maxFiles={3}
        onUaiUploadChange={(event) => setFiles(event.detail.value)}
      />
      <div style={{ display: 'flex', gap: 'var(--uai-spacing-xs)' }}>
        <UaiButton type="submit" disabled={files.length === 0}>
          Enviar {files.length || ''}
        </UaiButton>
        <UaiButton type="reset" variant="text">
          Limpar
        </UaiButton>
      </div>
      {sent && <span style={caption}>Enviado: {sent}</span>}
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
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    element?.componentOnReady?.().then(async () => {
      dropFiles(element, sampleFiles);
      await element.setFileState(1, 'uploading', 45);
      await element.setFileState(2, 'processing', 90);
      await element.setFileState(3, 'error', undefined, 'O servidor recusou o arquivo. Tente de novo.');
      await element.setFileState(4, 'done');
    });
  }, []);
  return (
    <UaiUpload ref={ref} multiple titleName="Estados do arquivo" subtitle="idle, uploading, processing, error e done" />
  );
};

export const States = () => (
  <div style={column}>
    <UaiUpload titleName="Padrão" subtitle="Clique ou arraste arquivos" />
    <UaiUpload titleName="Com erro" subtitle="PDF até 5 MB" error="Não foi possível validar o arquivo." />
    <UaiUpload titleName="Desabilitado" subtitle="Indisponível neste momento" disabled />
    <FileStates />
  </div>
);

// Progress without timers: each animation frame advances the upload, like a request reporting its progress.
// The index is looked up on every step, so removing another file does not break the progress.
const simulateUpload = (element, file, current) => {
  let progress = 0;
  const step = () => {
    const index = current().indexOf(file);
    if (index < 0) return;
    progress = Math.min(100, progress + 1);
    element.setFileState(index, progress < 100 ? 'uploading' : 'done', progress);
    if (progress < 100) requestAnimationFrame(step);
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

<UaiUpload ref={ref} multiple titleName="Anexos" onUaiUploadChange={handleChange} />`;

/** Envio na hora: o app envia cada arquivo ao ser escolhido e informa o progresso com `setFileState`. */
export const ImmediateUpload = () => {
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
      titleName="Anexos"
      subtitle="Cada arquivo é enviado assim que é escolhido"
      onUaiUploadChange={handleChange}
    />
  );
};
ImmediateUpload.parameters = {
  docs: { source: { code: immediateSource, language: 'jsx' } },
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

const rowSource = `<UaiUpload multiple accept=".pdf,.csv,image/*" titleName="Anexos" />

<UaiUpload multiple listLayout="image" accept="image/*" titleName="Fotos" />`;

/** Linha de anexos: list (padrão) e image, os dois acima da área, com rolagem lateral e bordas esmaecidas. */
export const RowLayout = () => {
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
        await element.setFileState(3, 'uploading', 64);
      }),
    );
  }, []);
  return (
    <div style={column}>
      <UaiUpload ref={ref} multiple accept=".pdf,.csv,image/*" titleName="Anexos" subtitle="list (padrão)" />
      <UaiUpload
        ref={imageRef}
        multiple
        listLayout="image"
        accept=".pdf,.csv,image/*"
        titleName="Fotos"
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

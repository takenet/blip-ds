import { newSpecPage, SpecPage } from '@stencil/core/testing';
import { UaiUpload } from '../uai-upload';
import { resetDeprecationWarnings } from '../../../utils/deprecation';

const file = (name: string, size = 10, type = '') => {
  const blob = new File(['x'.repeat(size)], name, { type });
  return blob;
};

const render = (html: string) => newSpecPage({ components: [UaiUpload], html });

const shadow = (page: SpecPage) => page.root.shadowRoot;

const add = async (page: SpecPage, files: File[]) => {
  (page.rootInstance as any).addFiles(files);
  await page.waitForChanges();
};

const record = (page: SpecPage) => {
  const events: [string, File[]][] = [];
  page.root.addEventListener('uaiUploadChange', (event: CustomEvent) => events.push(['change', event.detail.value]));
  page.root.addEventListener('uaiUploadDelete', (event: CustomEvent) => events.push(['delete', event.detail.value]));
  return events;
};

describe('uai-upload', () => {
  beforeEach(() => resetDeprecationWarnings());
  afterEach(() => jest.restoreAllMocks());

  describe('legacy contract', () => {
    it('keeps the bds-upload props and defaults', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      const upload = page.rootInstance as UaiUpload;
      expect(upload.language).toBe('pt_BR');
      expect(upload.titleName).toBeUndefined();
      expect(upload.subtitle).toBeUndefined();
      expect(upload.error).toBeUndefined();
      expect(upload.multiple).toBeUndefined();
      expect(upload.accept).toBeUndefined();
      expect(upload.dataAccept).toEqual([]);
      expect(upload.dtInputFiles).toBeNull();
      expect(upload.dtLabelAddFile).toBeNull();
      expect(upload.dtButtonDelete).toBeNull();
      expect(upload.showListPreview).toBe(true);
      expect(upload.disabled).toBe(false);
      expect(upload.required).toBe(false);
    });

    it('reads the legacy attributes', async () => {
      const page = await render(`
        <uai-upload title-name="Comprovantes" subtitle="PDF até 5 MB" language="en_US" multiple accept=".pdf"
          error="Falhou" dt-input-files="in" dt-label-add-file="label" dt-button-delete="del"></uai-upload>`);
      const input = shadow(page).querySelector('input');
      expect(page.root.getAttribute('error')).toBe('Falhou');
      expect(input.getAttribute('data-test')).toBe('in');
      expect(input.getAttribute('accept')).toBe('.pdf');
      expect(input.multiple).toBe(true);
      expect(shadow(page).querySelector('label').getAttribute('data-test')).toBe('label');
      expect(shadow(page).querySelector('.dropzone__title').textContent).toBe('Comprovantes');
      expect(shadow(page).querySelector('.dropzone__subtitle').textContent).toBe('PDF até 5 MB');
      expect(shadow(page).querySelector('.dropzone__instruction').textContent).toBe(
        'Drag and drop your files here or click to upload file',
      );
    });

    it('parses data-accept as JSON and uses it over accept', async () => {
      const page = await render(`<uai-upload accept=".doc" data-accept='[".pdf", ".png"]'></uai-upload>`);
      expect(shadow(page).querySelector('input').getAttribute('accept')).toBe('.pdf,.png');
      page.root.dataAccept = 'not json';
      await page.waitForChanges();
      expect(shadow(page).querySelector('input').getAttribute('accept')).toBe('.doc');
      page.root.dataAccept = ['.csv'];
      await page.waitForChanges();
      expect(shadow(page).querySelector('input').getAttribute('accept')).toBe('.csv');
    });

    it('replaces the file without multiple and appends with multiple', async () => {
      const single = await render(`<uai-upload></uai-upload>`);
      await add(single, [file('a.pdf'), file('b.pdf')]);
      await add(single, [file('c.pdf')]);
      expect((single.rootInstance as any).files.map((f: File) => f.name)).toEqual(['c.pdf']);

      const many = await render(`<uai-upload multiple></uai-upload>`);
      await add(many, [file('a.pdf'), file('b.pdf')]);
      await add(many, [file('c.pdf')]);
      expect((many.rootInstance as any).files.map((f: File) => f.name)).toEqual(['a.pdf', 'b.pdf', 'c.pdf']);
    });

    it('emits uaiUploadChange with { value } and the whole list', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      const events = record(page);
      const a = file('a.pdf');
      await add(page, [a]);
      expect(events).toEqual([['change', [a]]]);
    });

    it('deleteFile emits uaiUploadDelete with the removed file, then uaiUploadChange', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      const a = file('a.pdf');
      const b = file('b.pdf');
      await add(page, [a, b]);
      const events = record(page);
      await page.root.deleteFile(0);
      await page.waitForChanges();
      expect(events).toEqual([
        ['delete', [a]],
        ['change', [b]],
      ]);
      expect(shadow(page).querySelectorAll('.item')).toHaveLength(1);
    });

    it('deleteAllFiles emits uaiUploadDelete with every file and an empty uaiUploadChange', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      const a = file('a.pdf');
      const b = file('b.pdf');
      await add(page, [a, b]);
      const events = record(page);
      await page.root.deleteAllFiles();
      await page.waitForChanges();
      expect(events).toEqual([
        ['delete', [a, b]],
        ['change', []],
      ]);
      expect(shadow(page).querySelector('.list')).toBeNull();
    });

    it('shows the file count with multiple and more than one file', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      await add(page, [file('a.pdf')]);
      expect(shadow(page).querySelector('.counter')).toBeNull();
      await add(page, [file('b.pdf')]);
      expect(shadow(page).querySelector('.counter').textContent).toBe('2 arquivos');
    });

    it('hides the list and the counter with showListPreview false', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      page.root.showListPreview = false;
      await add(page, [file('a.pdf'), file('b.pdf')]);
      expect(shadow(page).querySelector('.list')).toBeNull();
      expect(shadow(page).querySelector('.counter')).toBeNull();
    });

    it('prefixes the data-test of each remove button with the index', async () => {
      const page = await render(`<uai-upload multiple dt-button-delete="del"></uai-upload>`);
      await add(page, [file('a.pdf'), file('b.pdf')]);
      const buttons = shadow(page).querySelectorAll('.item__remove');
      expect(buttons[0].getAttribute('data-test')).toBe('del-0');
      expect(buttons[1].getAttribute('data-test')).toBe('del-1');
    });
  });

  describe('validation', () => {
    it('rejects files outside accept, by extension and MIME type, with the reason', async () => {
      const page = await render(`<uai-upload multiple accept=".pdf,image/*"></uai-upload>`);
      const events = record(page);
      await add(page, [file('a.pdf'), file('b.png', 10, 'image/png'), file('c.exe')]);
      expect((page.rootInstance as any).files.map((f: File) => f.name)).toEqual(['a.pdf', 'b.png']);
      expect(events).toHaveLength(1);
      expect(shadow(page).querySelector('.message').textContent).toBe('O arquivo c.exe não está em um formato aceito.');
      expect(page.root).toHaveClass('uai-upload--error');
    });

    it('accepts legacy data-accept entries without the dot', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      page.root.dataAccept = ['jpeg'];
      await page.waitForChanges();
      await add(page, [file('photo.JPEG'), file('doc.pdf')]);
      expect((page.rootInstance as any).files.map((f: File) => f.name)).toEqual(['photo.JPEG']);
    });

    it('keeps the current file when a rejected file is selected without multiple', async () => {
      const page = await render(`<uai-upload accept=".pdf"></uai-upload>`);
      await add(page, [file('a.pdf')]);
      const events = record(page);
      await add(page, [file('b.txt')]);
      expect((page.rootInstance as any).files.map((f: File) => f.name)).toEqual(['a.pdf']);
      expect(events).toEqual([]);
    });

    it('rejects files larger than max-file-size with the formatted limit', async () => {
      const page = await render(`<uai-upload multiple max-file-size="1024"></uai-upload>`);
      await add(page, [file('small.pdf', 1024), file('big.pdf', 2048)]);
      expect((page.rootInstance as any).files.map((f: File) => f.name)).toEqual(['small.pdf']);
      expect(shadow(page).querySelector('.message').textContent).toBe(
        'O arquivo big.pdf passa do tamanho máximo de 1 KB.',
      );
    });

    it('rejects files beyond max-files once', async () => {
      const page = await render(`<uai-upload multiple max-files="2"></uai-upload>`);
      await add(page, [file('a.pdf')]);
      await add(page, [file('b.pdf'), file('c.pdf'), file('d.pdf')]);
      expect((page.rootInstance as any).files.map((f: File) => f.name)).toEqual(['a.pdf', 'b.pdf']);
      expect(shadow(page).querySelector('.message').textContent).toBe('Você pode anexar até 2 arquivos.');
    });

    it('clears the validation message after a valid selection or a removal', async () => {
      const page = await render(`<uai-upload multiple accept=".pdf"></uai-upload>`);
      await add(page, [file('a.txt')]);
      expect(shadow(page).querySelector('.message')).not.toBeNull();
      await add(page, [file('a.pdf')]);
      expect(shadow(page).querySelector('.message')).toBeNull();
      await add(page, [file('b.txt')]);
      await page.root.deleteFile(0);
      await page.waitForChanges();
      expect(shadow(page).querySelector('.message')).toBeNull();
    });

    it('does not add files while disabled', async () => {
      const page = await render(`<uai-upload disabled></uai-upload>`);
      const events = record(page);
      await add(page, [file('a.pdf')]);
      expect(events).toEqual([]);
      expect(shadow(page).querySelector('input').disabled).toBe(true);
      expect(page.root).toHaveClass('uai-upload--disabled');
    });
  });

  describe('file states', () => {
    it('shows type and size as the description of an idle file', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file('relatorio.pdf', 2.4 * 1024 * 1024)]);
      expect(shadow(page).querySelector('.item__description').textContent).toBe('PDF · 2,4 MB');
      expect(shadow(page).querySelector('.item uai-icon').getAttribute('name')).toBe('file-pdf');
    });

    it('formats the size for the language', async () => {
      const page = await render(`<uai-upload language="en_US"></uai-upload>`);
      await add(page, [file('relatorio.pdf', 2.4 * 1024 * 1024)]);
      expect(shadow(page).querySelector('.item__description').textContent).toBe('PDF · 2.4 MB');
    });

    it('shows a decorative spinner over the media and the percentage while uploading', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file('a.pdf', 1024)]);
      await page.root.setFileState(0, 'uploading', 45);
      await page.waitForChanges();
      const item = shadow(page).querySelector('.item');
      expect(item).toHaveClass('item--uploading');
      expect(item.querySelector('.item__description').textContent).toBe('PDF · 1 KB · Enviando 45%');
      expect(item.querySelector('.item__media uai-spinner')).toHaveAttribute('decorative');
    });

    it('clamps the progress, shows processing without a percentage and removes the spinner at the end', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file('a.pdf', 1024)]);
      await page.root.setFileState(0, 'uploading', 140);
      await page.waitForChanges();
      expect(shadow(page).querySelector('.item__description').textContent).toBe('PDF · 1 KB · Enviando 100%');
      await page.root.setFileState(0, 'processing');
      await page.waitForChanges();
      expect(shadow(page).querySelector('uai-spinner')).not.toBeNull();
      expect(shadow(page).querySelector('.item__description').textContent).toBe('PDF · 1 KB · Processando');
      await page.root.setFileState(0, 'done');
      await page.waitForChanges();
      expect(shadow(page).querySelector('uai-spinner')).toBeNull();
    });

    it('shows the error reason in text and announces it', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file('a.pdf')]);
      await page.root.setFileState(0, 'error', undefined, 'Servidor indisponível.');
      await page.waitForChanges();
      expect(shadow(page).querySelector('.item')).toHaveClass('item--error');
      expect(shadow(page).querySelector('.item__error').textContent).toBe('Servidor indisponível.');
      expect(shadow(page).querySelector('.live').textContent).toBe('Falha no envio: a.pdf. Servidor indisponível.');

      await page.root.setFileState(0, 'error');
      await page.waitForChanges();
      expect(shadow(page).querySelector('.item__error').textContent).toBe('Falha no envio');
    });

    it('shows a done icon and label', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file('a.pdf', 1024)]);
      await page.root.setFileState(0, 'done');
      await page.waitForChanges();
      expect(shadow(page).querySelector('.item__status').getAttribute('name')).toBe('checkball');
      expect(shadow(page).querySelector('.item__description').textContent).toBe('PDF · 1 KB · Concluído');
      expect(shadow(page).querySelector('.live').textContent).toBe('Concluído: a.pdf.');
    });

    it('ignores an unknown index and falls back to idle for an unknown state', async () => {
      const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file('a.pdf')]);
      await page.root.setFileState(3, 'done');
      await page.root.setFileState(0, 'paused' as any);
      await page.waitForChanges();
      expect(shadow(page).querySelectorAll('.item')).toHaveLength(1);
      expect(shadow(page).querySelector('.item')).toHaveClass('item--idle');
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('Unsupported state "paused"'));
    });

    it('shows the loading files first, in their own order, and puts them back at the end', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      await add(page, ['a.pdf', 'b.pdf', 'c.pdf', 'd.pdf'].map((name) => file(name)));
      const names = () => Array.from(shadow(page).querySelectorAll('.item__name')).map((item) => item.textContent);

      await page.root.setFileState(3, 'uploading', 10);
      await page.waitForChanges();
      expect(names()).toEqual(['d.pdf', 'a.pdf', 'b.pdf', 'c.pdf']);
      await page.root.setFileState(1, 'processing');
      await page.waitForChanges();
      expect(names()).toEqual(['b.pdf', 'd.pdf', 'a.pdf', 'c.pdf']);

      await page.root.setFileState(1, 'done');
      await page.root.setFileState(3, 'error');
      await page.waitForChanges();
      expect(names()).toEqual(['a.pdf', 'b.pdf', 'c.pdf', 'd.pdf']);
    });

    it('keeps the public indexes and the emitted files in the original order while the list is reordered', async () => {
      const page = await render(`<uai-upload multiple dt-button-delete="del"></uai-upload>`);
      await add(page, ['a.pdf', 'b.pdf', 'c.pdf'].map((name) => file(name)));
      const events = record(page);
      await page.root.setFileState(2, 'uploading', 10);
      await page.waitForChanges();
      expect(shadow(page).querySelector('.item__remove').getAttribute('data-test')).toBe('del-2');

      await page.root.deleteFile(0);
      await page.waitForChanges();
      expect(events.map(([type, list]) => [type, list.map(({ name }) => name)])).toEqual([
        ['delete', ['a.pdf']],
        ['change', ['b.pdf', 'c.pdf']],
      ]);
      await page.root.setFileState(1, 'done');
      await page.waitForChanges();
      expect(shadow(page).querySelector('.item--done .item__name').textContent).toBe('c.pdf');
    });

    it('keeps the states aligned with the files after a removal', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      await add(page, [file('a.pdf'), file('b.pdf')]);
      await page.root.setFileState(1, 'done');
      await page.root.deleteFile(0);
      await page.waitForChanges();
      expect(shadow(page).querySelector('.item')).toHaveClass('item--done');
    });
  });

  describe('texts', () => {
    it('uses the Spanish defaults', async () => {
      const page = await render(`<uai-upload language="es_ES" multiple></uai-upload>`);
      await add(page, [file('a.pdf'), file('b.pdf')]);
      expect(shadow(page).querySelector('.dropzone__instruction').textContent).toBe(
        'Arrastre y suelte sus archivos aquí o haga clic para cargar el archivo',
      );
      expect(shadow(page).querySelector('.counter').textContent).toBe('2 archivos');
      expect(shadow(page).querySelector('.item__remove').getAttribute('aria-label')).toBe('Eliminar a.pdf');
    });

    it('falls back to pt_BR with a warning for an unknown language', async () => {
      const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
      const page = await render(`<uai-upload language="fr_FR"></uai-upload>`);
      expect(shadow(page).querySelector('.dropzone__instruction').textContent).toBe(
        'Arraste e solte seus arquivos aqui ou clique para fazer upload do arquivo',
      );
      expect(warn).toHaveBeenCalledWith(expect.stringContaining('Unsupported language "fr_FR"'));
    });

    it('overrides each text by prop', async () => {
      const page = await render(`
        <uai-upload multiple accept=".pdf" max-files="1" drop-or-click-text="Escolha" uploaded-text="itens"
          format-error-message="{name} inválido" max-files-error-message="Máximo {max}" remove-label="Tirar {name}"
          max-file-size="10" size-error-message="{name} excede {max}"
          added-text="Novo: {names}" uploading-text="Subindo"></uai-upload>`);
      expect(shadow(page).querySelector('.dropzone__instruction').textContent).toBe('Escolha');
      await add(page, [file('a.pdf'), file('b.pdf'), file('c.txt')]);
      expect(shadow(page).querySelector('.message').textContent).toBe('Máximo 1 c.txt inválido');
      expect(shadow(page).querySelector('.item__remove').getAttribute('aria-label')).toBe('Tirar a.pdf');
      expect(shadow(page).querySelector('.live').textContent).toBe('Novo: a.pdf Máximo 1 c.txt inválido');
      await add(page, [file('d.pdf', 11)]);
      expect(shadow(page).querySelector('.message').textContent).toBe('d.pdf excede 10 B');
      await page.root.setFileState(0, 'uploading', 10);
      await page.waitForChanges();
      expect(shadow(page).querySelector('.item__description').textContent).toContain('Subindo 10%');
    });

    it('shows the drop text while dragging', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      const zone = page.root;
      zone.dispatchEvent(new Event('dragenter'));
      await page.waitForChanges();
      expect(page.root).toHaveClass('uai-upload--dragging');
      expect(shadow(page).querySelector('.dropzone__instruction').textContent).toBe('Solte aqui para anexar o arquivo');
      zone.dispatchEvent(new Event('dragleave'));
      await page.waitForChanges();
      expect(page.root).not.toHaveClass('uai-upload--dragging');
    });
  });

  describe('accessibility', () => {
    it('names the file input with the title and the instruction and describes it with the subtitle', async () => {
      const page = await render(`<uai-upload title-name="Comprovantes" subtitle="PDF"></uai-upload>`);
      const input = shadow(page).querySelector('input');
      const [title, instruction] = input.getAttribute('aria-labelledby').split(' ');
      expect(shadow(page).getElementById(title).textContent).toBe('Comprovantes');
      expect(shadow(page).getElementById(instruction)).toHaveClass('dropzone__instruction');
      expect(shadow(page).getElementById(input.getAttribute('aria-describedby')).textContent).toBe('PDF');
      expect(input.getAttribute('aria-invalid')).toBeNull();
    });

    it('describes the selection even without a preview and suppresses the native empty tooltip', async () => {
      const page = await render(`<uai-upload multiple show-list-preview="false"></uai-upload>`);
      const input = shadow(page).querySelector('input');
      const description = () => shadow(page).getElementById(input.getAttribute('aria-describedby')).textContent;
      expect(input.getAttribute('title')).toBe('');
      await add(page, [file('a.pdf')]);
      expect(description()).toBe('a.pdf');
      await add(page, [file('b.pdf')]);
      expect(description()).toBe('2 arquivos');
      await page.root.deleteAllFiles();
      await page.waitForChanges();
      expect(input.hasAttribute('aria-describedby')).toBe(false);
    });

    it('ties the error to the input with aria-describedby and aria-invalid and announces it', async () => {
      const page = await render(`<uai-upload subtitle="PDF"></uai-upload>`);
      page.root.error = 'Arquivo recusado.';
      await page.waitForChanges();
      const input = shadow(page).querySelector('input');
      const message = shadow(page).querySelector('.message');
      expect(input.getAttribute('aria-invalid')).toBe('true');
      expect(input.getAttribute('aria-describedby').split(' ')).toContain(message.id);
      expect(message.querySelector('uai-icon').getAttribute('name')).toBe('error');
      expect(shadow(page).querySelector('.live').textContent).toBe('Arquivo recusado.');
    });

    it('announces added and removed files', async () => {
      const page = await render(`<uai-upload multiple></uai-upload>`);
      await add(page, [file('a.pdf'), file('b.pdf')]);
      expect(shadow(page).querySelector('.live').textContent).toBe('Adicionado: a.pdf, b.pdf.');
      await page.root.deleteFile(1);
      await page.waitForChanges();
      expect(shadow(page).querySelector('.live').textContent).toBe('Removido: b.pdf.');
    });

    it('names each remove button with the file and hides the media from assistive technology', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file('relatorio.pdf')]);
      expect(shadow(page).querySelector('.item__remove').getAttribute('aria-label')).toBe('Remover relatorio.pdf');
      expect(shadow(page).querySelector('.item__media').getAttribute('aria-hidden')).toBe('true');
    });

    it('opens the picker with Enter on the file input', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      const input = shadow(page).querySelector('input');
      const click = jest.spyOn(input, 'click').mockImplementation(() => undefined);
      const enter = new KeyboardEvent('keydown', { key: 'Enter', cancelable: true });
      input.dispatchEvent(enter);
      input.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
      expect(click).toHaveBeenCalledTimes(1);
      expect(enter.defaultPrevented).toBe(true);
    });

    it('moves the focus back to the input after removing the last file from the list', async () => {
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file('a.pdf')]);
      const focus = jest.spyOn(shadow(page).querySelector('input'), 'focus');
      await (page.rootInstance as any).onRemove(0);
      await page.waitForChanges();
      expect(shadow(page).querySelector('.list')).toBeNull();
      expect(focus).toHaveBeenCalled();
    });

    it('skips form updates on progress but tracks changes to name and required validation', async () => {
      const page = await render(`<uai-upload name="files"></uai-upload>`);
      const control = { setValue: jest.fn(), setValidity: jest.fn() };
      page.rootInstance.formControl = control;
      await add(page, [file('a.pdf')]);
      await page.root.setFileState(0, 'uploading', 40);
      await page.waitForChanges();
      expect(control.setValue).toHaveBeenCalledTimes(1);
      expect(control.setValidity).toHaveBeenCalledTimes(1);
      page.root.setAttribute('name', 'photos');
      await page.waitForChanges();
      expect(control.setValue).toHaveBeenCalledTimes(2);
      await page.root.deleteAllFiles();
      await page.waitForChanges();
      page.root.setAttribute('required', '');
      await page.waitForChanges();
      const input = shadow(page).querySelector('input');
      expect(control.setValidity).toHaveBeenLastCalledWith({ valueMissing: true }, 'Selecione um arquivo.', input);
      page.root.setAttribute('language', 'en_US');
      await page.waitForChanges();
      expect(control.setValidity).toHaveBeenLastCalledWith({ valueMissing: true }, 'Select a file.', input);
      page.root.setAttribute('required-error-message', 'Attach a file.');
      await page.waitForChanges();
      expect(control.setValidity).toHaveBeenLastCalledWith({ valueMissing: true }, 'Attach a file.', input);
      expect(control.setValue).toHaveBeenCalledTimes(3);
    });

    it('shows the required message after an invalid event', async () => {
      const page = await render(`<uai-upload required required-error-message="Anexe o comprovante."></uai-upload>`);
      page.root.dispatchEvent(new Event('invalid'));
      await page.waitForChanges();
      expect(shadow(page).querySelector('.message').textContent).toBe('Anexe o comprovante.');
      await add(page, [file('a.pdf')]);
      expect(shadow(page).querySelector('.message')).toBeNull();
    });
  });

  describe('icons', () => {
    it.each([
      ['a.csv', '', 'file-csv'],
      ['a.docx', '', 'file-doc'],
      ['a.pptx', '', 'file-ppt'],
      ['a.xlsx', '', 'file-name-xls'],
      ['a.zip', '', 'file-name-zip'],
      ['a.json', '', 'file-json'],
      ['a.txt', '', 'file-txt'],
      ['a.mp4', 'video/mp4', 'file-video'],
      ['a.mp3', 'audio/mpeg', 'audio'],
      ['a.bin', '', 'attach'],
    ])('uses the icon of %s', async (name, type, icon) => {
      const page = await render(`<uai-upload></uai-upload>`);
      await add(page, [file(name, 1, type)]);
      expect(shadow(page).querySelector('.item__media uai-icon').getAttribute('name')).toBe(icon);
    });
  });
});

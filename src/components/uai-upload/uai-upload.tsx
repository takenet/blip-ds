import {
  AttachInternals,
  Component,
  Element,
  Event,
  EventEmitter,
  Host,
  Listen,
  Method,
  Prop,
  State,
  Watch,
  forceUpdate,
  h,
} from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';
import { UaiFormControl } from '../../utils/uai-form-control';

export type UaiUploadLanguage = 'pt_BR' | 'en_US' | 'es_ES';
export type UaiUploadFileState = 'idle' | 'uploading' | 'processing' | 'error' | 'done';
export type UaiUploadListLayout = 'list' | 'image';

/** Detail of uaiUploadChange and uaiUploadDelete: the same `{ value }` payload as bds-upload. */
export interface UaiUploadEventDetail {
  value: File[];
}

interface FileStatus {
  state: UaiUploadFileState;
  progress?: number;
  message?: string;
}

type TextKey =
  | 'dropOrClick'
  | 'dropHere'
  | 'uploaded'
  | 'formatError'
  | 'sizeError'
  | 'maxFilesError'
  | 'requiredError'
  | 'remove'
  | 'added'
  | 'removed'
  | 'uploading'
  | 'processing'
  | 'done'
  | 'failed';

const TAG = 'uai-upload';
const LANGUAGES: UaiUploadLanguage[] = ['pt_BR', 'en_US', 'es_ES'];
const STATES: UaiUploadFileState[] = ['idle', 'uploading', 'processing', 'error', 'done'];
const LOCALES: Record<UaiUploadLanguage, string> = { pt_BR: 'pt-BR', en_US: 'en-US', es_ES: 'es-ES' };

const UAI_UPLOAD_TEXTS: Record<UaiUploadLanguage, Record<TextKey, string>> = {
  pt_BR: {
    dropOrClick: 'Arraste e solte seus arquivos aqui ou clique para fazer upload do arquivo',
    dropHere: 'Solte aqui para anexar o arquivo',
    uploaded: 'arquivos',
    formatError: 'O arquivo {name} não está em um formato aceito.',
    sizeError: 'O arquivo {name} passa do tamanho máximo de {max}.',
    maxFilesError: 'Você pode anexar até {max} arquivos.',
    requiredError: 'Selecione um arquivo.',
    remove: 'Remover {name}',
    added: 'Adicionado: {names}.',
    removed: 'Removido: {names}.',
    uploading: 'Enviando',
    processing: 'Processando',
    done: 'Concluído',
    failed: 'Falha no envio',
  },
  en_US: {
    dropOrClick: 'Drag and drop your files here or click to upload file',
    dropHere: 'Drop here to attach file',
    uploaded: 'files',
    formatError: 'The file {name} is not in an accepted format.',
    sizeError: 'The file {name} is larger than the maximum size of {max}.',
    maxFilesError: 'You can attach up to {max} files.',
    requiredError: 'Select a file.',
    remove: 'Remove {name}',
    added: 'Added: {names}.',
    removed: 'Removed: {names}.',
    uploading: 'Uploading',
    processing: 'Processing',
    done: 'Done',
    failed: 'Upload failed',
  },
  es_ES: {
    dropOrClick: 'Arrastre y suelte sus archivos aquí o haga clic para cargar el archivo',
    dropHere: 'Soltar aquí para adjuntar archivo',
    uploaded: 'archivos',
    formatError: 'El archivo {name} no está en un formato aceptado.',
    sizeError: 'El archivo {name} supera el tamaño máximo de {max}.',
    maxFilesError: 'Puede adjuntar hasta {max} archivos.',
    requiredError: 'Seleccione un archivo.',
    remove: 'Eliminar {name}',
    added: 'Agregado: {names}.',
    removed: 'Eliminado: {names}.',
    uploading: 'Subiendo',
    processing: 'Procesando',
    done: 'Completado',
    failed: 'Error al subir',
  },
};

const ICONS: [RegExp, string][] = [
  [/\.pdf$/, 'file-pdf'],
  [/\.csv$/, 'file-csv'],
  [/\.(doc|docx|odt|rtf)$/, 'file-doc'],
  [/\.(ppt|pptx|odp)$/, 'file-ppt'],
  [/\.(xls|xlsx|ods)$/, 'file-name-xls'],
  [/\.(zip|rar|7z|gz|tar)$/, 'file-name-zip'],
  [/\.json$/, 'file-json'],
  [/\.(txt|md)$/, 'file-txt'],
];

const format = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));

const isLoading = (state?: UaiUploadFileState): boolean => state === 'uploading' || state === 'processing';

let uploadIds = 0;

/**
 * File upload with a drop zone and a list of the selected files. Use it to attach one or more files to a form:
 * drag and drop or choose with the native file picker, with type, size and count limits. Pair it with a form `name`
 * and, for files sent right away, `setFileState` to show the progress of each file. Avoid it for a single image that
 * becomes an avatar (use uai-avatar upload). Wrap the app in UaiThemeProvider.
 *
 * @part dropzone - The drop zone: the label that wraps the native file input, with the icon and the texts.
 * @part input - The native `input type="file"`, which holds the focus and opens the file picker.
 * @part message - The field error message (the `error` prop, a rejected file or a missing required file).
 * @part list - The list of selected files.
 * @part item - One file of the list. Carries the `item--<state>` class.
 * @part counter - The count of files, shown with `multiple` and more than one file.
 */
@Component({
  tag: 'uai-upload',
  styleUrl: 'uai-upload.scss',
  shadow: true,
  formAssociated: true,
})
export class UaiUpload {
  @Element() el!: HTMLElement;

  @AttachInternals() internals: ElementInternals;

  @State() files: File[] = [];
  @State() statuses: FileStatus[] = [];
  @State() hover = false;
  @State() internalAccepts: string[] = [];
  @State() validationError = '';
  @State() announcement = '';
  @State() invalid = false;
  @State() disabledByForm = false;

  private inputElement?: HTMLInputElement;
  private formControl?: UaiFormControl;
  private formValueDirty = true;
  private validityDirty = true;
  private dragDepth = 0;
  private pendingFocus: number | null = null;
  private focusedRemove: HTMLElement | null = null;
  private revealLoading: ScrollBehavior | null = null;
  private fileKeys = new WeakMap<File, string>();
  private nextFileKey = 0;
  private previews = new Map<File, string>();
  private listElement?: HTMLUListElement;
  private resizeObserver?: ResizeObserver;
  private readonly fieldId = `uai-upload-${++uploadIds}`;

  /**
   * Language of the default texts: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair
   * with the *Text and *ErrorMessage props to override defaults; avoid other values, which fall back to 'pt_BR' with a console warning.
   */
  @Prop() language?: UaiUploadLanguage = 'pt_BR';

  /**
   * Title of the drop zone, part of the accessible name of the file input. Use a short noun phrase ("Comprovantes");
   * pair with subtitle for the rules; avoid repeating the instruction text.
   */
  @Prop() titleName: string;

  /**
   * Supporting text under the title, announced as the description of the file input. Use it for the accepted types
   * and limits ("PDF ou PNG, até 5 MB"); pair with accept and maxFileSize; avoid error messages here (use error).
   */
  @Prop() subtitle: string;

  /**
   * Error message of the field, shown with an icon under the drop zone and set as the input's aria-invalid state.
   * Use it for server or business validation; pair with a reason the user can act on; avoid color-only feedback.
   */
  @Prop({ reflect: true, mutable: true }) error: string;

  /**
   * If true, the user can select several files, added to the list. Without it, a new file replaces the current one.
   * Use for attachments; pair with maxFiles; avoid it when the backend takes a single file.
   */
  @Prop() multiple: boolean;

  /**
   * Accepted types, as in the native accept attribute (".pdf,image/*"). Filters the picker and rejects other dropped
   * files. Use it for MIME types or extensions; pair with subtitle to tell the rule; avoid it with dataAccept.
   */
  @Prop() accept: string;

  /**
   * Accepted extensions as an array or a JSON string ('[".pdf", ".png"]'). Takes precedence over accept. Use it to
   * keep the bds-upload contract; pair with subtitle; avoid MIME types here (use accept).
   */
  @Prop() dataAccept: string[] | string = [];

  /**
   * Value of the data-test attribute of the native file input. Use in automated tests; avoid styling by it.
   */
  @Prop() dtInputFiles?: string = null;

  /**
   * Value of the data-test attribute of the drop zone label. Use in automated tests; avoid styling by it.
   */
  @Prop() dtLabelAddFile?: string = null;

  /**
   * Prefix of the data-test attribute of each remove button, followed by "-<index>". Use in automated tests; avoid
   * styling by it.
   */
  @Prop() dtButtonDelete?: string = null;

  /**
   * If true (default), shows the list of selected files above the drop zone. Use false when the app shows the
   * files elsewhere; pair with uaiUploadChange; avoid hiding it without another way to remove a file.
   */
  @Prop({ mutable: true }) showListPreview?: boolean = true;

  /**
   * Look of the attachments above the drop zone, side by side in a row that scrolls sideways, with faded edges while
   * there is more to scroll: 'list' (default) shows a small thumbnail or icon beside the name; 'image' shows a card
   * with a large thumbnail on top. Use 'image' when the files are mostly images; pair with showListPreview; avoid
   * 'image' for documents, where the large area would only hold an icon.
   */
  @Prop({ reflect: true }) listLayout?: UaiUploadListLayout = 'list';

  /**
   * Name used in the submitted form data: each file is appended under this name. Without a name, the files are not
   * submitted. Use the field name the backend expects; pair with a native form; avoid it when uploading on select.
   */
  @Prop({ reflect: true }) name?: string;

  /**
   * If true, the drop zone, the picker and the remove buttons are disabled, and the files are not submitted. A
   * disabled fieldset has the same effect. Use while the field does not apply; avoid it during an upload in progress.
   */
  @Prop({ reflect: true }) disabled = false;

  /**
   * If true, a form with no file selected is not submitted and the field shows requiredErrorMessage. Use for
   * mandatory attachments; pair with titleName stating it; avoid it without a form.
   */
  @Prop() required = false;

  /**
   * Maximum size of each file, in bytes. Larger files are rejected with sizeErrorMessage. Use the backend limit; pair
   * with subtitle to tell the limit; avoid limits the backend does not enforce.
   */
  @Prop() maxFileSize?: number;

  /**
   * Maximum number of files with multiple. Files beyond the limit are rejected with maxFilesErrorMessage. Use the
   * backend limit; pair with subtitle; avoid it without multiple (a single file is always the limit).
   */
  @Prop() maxFiles?: number;

  /** Instruction inside the drop zone. Overrides the language default. Use to adapt the instruction to the context. */
  @Prop() dropOrClickText?: string;

  /** Instruction shown while files are dragged over the drop zone. Overrides the language default. */
  @Prop() dropHereText?: string;

  /** Label after the file count ("3 arquivos"). It does not claim the files were sent, since each one has its own state. Overrides the language default. */
  @Prop() uploadedText?: string;

  /** Message for a file of a type that is not accepted. Use {name} for the file name. Overrides the default. */
  @Prop() formatErrorMessage?: string;

  /** Message for a file larger than maxFileSize. Use {name} and {max}. Overrides the language default. */
  @Prop() sizeErrorMessage?: string;

  /** Message for files beyond maxFiles. Use {max}. Overrides the language default. */
  @Prop() maxFilesErrorMessage?: string;

  /** Message when required and no file is selected on submit. Overrides the language default. */
  @Prop() requiredErrorMessage?: string;

  /** Accessible name of each remove button. Use {name} for the file name; avoid a label without it. */
  @Prop() removeLabel?: string;

  /** Screen reader announcement when files are added. Use {names}. Overrides the language default. */
  @Prop() addedText?: string;

  /** Screen reader announcement when files are removed. Use {names}. Overrides the language default. */
  @Prop() removedText?: string;

  /** Label of the uploading state of a file. Overrides the language default. */
  @Prop() uploadingText?: string;

  /** Label of the processing state of a file. Overrides the language default. */
  @Prop() processingText?: string;

  /** Label of the done state of a file. Overrides the language default. */
  @Prop() doneText?: string;

  /** Label of the error state of a file, shown when setFileState has no message. Overrides the language default. */
  @Prop() failedText?: string;

  /**
   * Emitted when the list of files changes: files added, removed or cleared by a form reset. detail: { value: File[] }
   * with the whole list. Same payload as bdsUploadChange. Use it to keep the files in the app state.
   */
  @Event() uaiUploadChange: EventEmitter<UaiUploadEventDetail>;

  /**
   * Emitted when files are removed, before uaiUploadChange. detail: { value: File[] } with the removed files. Same
   * payload as bdsUploadDelete. Use it to cancel an upload in progress.
   */
  @Event() uaiUploadDelete: EventEmitter<UaiUploadEventDetail>;

  /**
   * Removes the file at index, emitting uaiUploadDelete and uaiUploadChange. Use for a remove action outside the
   * list; pair with uaiUploadDelete to cancel its upload.
   */
  @Method()
  async deleteFile(index: number): Promise<void> {
    const removed = this.files.filter((_file, i) => i == index);
    this.uaiUploadDelete.emit({ value: removed });
    this.removeFiles(removed, (_item, i) => i != index);
  }

  /**
   * Removes every file, emitting uaiUploadDelete with all of them and uaiUploadChange with an empty list. Use to
   * clear the field after a successful submit.
   */
  @Method()
  async deleteAllFiles(): Promise<void> {
    const removed = this.files;
    this.uaiUploadDelete.emit({ value: removed });
    this.removeFiles(removed, () => false);
  }

  /**
   * Sets the state of the file at index: 'idle', 'uploading', 'processing', 'error' or 'done'. progress (0 to 100)
   * is shown as a percentage next to the status text; message is the reason shown with 'error'. Use it when the app uploads each file on select;
   * pair with uaiUploadChange; avoid it for form submission without upload. A file that is uploading or processing is
   * shown first in the list; index is always its position in the files of uaiUploadChange.
   */
  @Method()
  async setFileState(index: number, state: UaiUploadFileState, progress?: number, message?: string): Promise<void> {
    const file = this.files[index];
    if (!file) return;
    let next = state;
    if (!STATES.includes(state)) {
      warnLegacyValue(TAG, 'state', state, 'idle');
      next = 'idle';
    }
    const value =
      typeof progress === 'number' && !Number.isNaN(progress) ? Math.min(100, Math.max(0, progress)) : undefined;
    const previous = this.statuses[index]?.state;
    const statuses = [...this.statuses];
    statuses[index] = { state: next, progress: value, message };
    this.statuses = statuses;
    if (next === previous) return;
    if (isLoading(next) !== isLoading(previous) && statuses.some((status) => isLoading(status?.state))) {
      this.revealLoading = isLoading(next) ? 'smooth' : 'auto';
    }
    if (next === 'error') this.announce(`${this.text('failed')}: ${file.name}. ${message || ''}`.trim());
    if (next === 'done') this.announce(`${this.text('done')}: ${file.name}.`);
  }

  // A form-associated element reads boolean attributes the HTML way, so show-list-preview="false" would arrive as
  // true. bds-upload was not form-associated and read "false" as false; keep that contract.
  @Watch('showListPreview')
  protected showListPreviewChanged(): void {
    if (this.showListPreview === true && this.el.getAttribute('show-list-preview') === 'false') {
      this.showListPreview = false;
    }
  }

  @Watch('dataAccept')
  protected dataAcceptChanged(): void {
    if (!this.dataAccept) {
      this.internalAccepts = [];
    } else if (typeof this.dataAccept === 'string') {
      try {
        const parsed = JSON.parse(this.dataAccept);
        this.internalAccepts = Array.isArray(parsed) ? parsed : [];
      } catch {
        this.internalAccepts = [];
      }
    } else {
      this.internalAccepts = this.dataAccept;
    }
  }

  @Watch('error')
  protected errorChanged(value: string): void {
    if (value) this.announce(value);
  }

  @Listen('invalid')
  protected onInvalid(): void {
    this.invalid = true;
  }

  componentWillLoad(): void {
    this.showListPreviewChanged();
    this.dataAcceptChanged();
    if (!LANGUAGES.includes(this.language)) warnLegacyValue(TAG, 'language', this.language, 'pt_BR');
    if (typeof this.internals?.setFormValue === 'function') {
      this.formControl = new UaiFormControl({
        internals: this.internals,
        defaultValue: () => null,
        onReset: () => {
          this.files.forEach((file) => this.revokePreview(file));
          this.files = [];
          this.statuses = [];
          this.validationError = '';
          this.invalid = false;
          this.uaiUploadChange.emit({ value: this.files });
        },
        onDisabledChange: (disabled) => (this.disabledByForm = disabled),
      });
    }
  }

  @Watch('files')
  @Watch('name')
  @Watch('disabled')
  @Watch('disabledByForm')
  protected formValueChanged(): void {
    this.formValueDirty = true;
    this.validityDirty = true;
  }

  @Watch('required')
  @Watch('language')
  @Watch('requiredErrorMessage')
  protected validityChanged(): void {
    this.validityDirty = true;
  }

  componentWillRender(): void {
    const active = this.el.shadowRoot?.activeElement as HTMLElement | null;
    this.focusedRemove = active?.classList.contains('item__remove') ? active : null;
  }

  componentDidRender(): void {
    if (this.formValueDirty || this.validityDirty) this.syncForm();
    this.restoreFocus();
    this.revealLoadingFile();
    this.updateFade();
  }

  connectedCallback(): void {
    // Stencil does not render again on a DOM move, but the old thumbnail URLs were revoked.
    if (this.listElement) forceUpdate(this);
    if (this.resizeObserver || typeof ResizeObserver === 'undefined') return;
    this.resizeObserver = new ResizeObserver(() => this.updateFade());
    this.resizeObserver.observe(this.el);
  }

  disconnectedCallback(): void {
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
    this.previews.forEach((url) => URL.revokeObjectURL(url));
    this.previews.clear();
  }

  formResetCallback(): void {
    this.formControl?.reset();
  }

  formDisabledCallback(disabled: boolean): void {
    this.formControl?.setDisabled(disabled);
  }

  private get effectiveDisabled(): boolean {
    return this.disabled || this.disabledByForm;
  }

  private get resolvedLanguage(): UaiUploadLanguage {
    return LANGUAGES.includes(this.language) ? this.language : 'pt_BR';
  }

  private text(key: TextKey, values: Record<string, string | number> = {}): string {
    const overrides: Record<TextKey, string | undefined> = {
      dropOrClick: this.dropOrClickText,
      dropHere: this.dropHereText,
      uploaded: this.uploadedText,
      formatError: this.formatErrorMessage,
      sizeError: this.sizeErrorMessage,
      maxFilesError: this.maxFilesErrorMessage,
      requiredError: this.requiredErrorMessage,
      remove: this.removeLabel,
      added: this.addedText,
      removed: this.removedText,
      uploading: this.uploadingText,
      processing: this.processingText,
      done: this.doneText,
      failed: this.failedText,
    };
    return format(overrides[key] || UAI_UPLOAD_TEXTS[this.resolvedLanguage][key], values);
  }

  private formatSize(bytes: number): string {
    const units = ['B', 'KB', 'MB', 'GB'];
    let size = bytes || 0;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit++;
    }
    const number = new Intl.NumberFormat(LOCALES[this.resolvedLanguage], { maximumFractionDigits: 1 }).format(size);
    return `${number} ${units[unit]}`;
  }

  private announce(message: string): void {
    // A repeated message gets a trailing space, so it is a new text and screen readers announce it again.
    this.announcement = this.announcement === message ? `${message} ` : message;
  }

  private removeFiles(removed: File[], keep: (item: unknown, index: number) => boolean): void {
    removed.forEach((file) => this.revokePreview(file));
    this.files = this.files.filter(keep);
    this.statuses = this.statuses.filter(keep);
    this.validationError = '';
    if (removed.length) this.announce(this.text('removed', { names: removed.map((file) => file.name).join(', ') }));
    this.uaiUploadChange.emit({ value: this.files });
  }

  private acceptRules(): string[] {
    const rules = this.internalAccepts.length ? this.internalAccepts : (this.accept || '').split(',');
    return rules.map((rule) => String(rule).trim().toLowerCase()).filter(Boolean);
  }

  private accepts(file: File): boolean {
    const rules = this.acceptRules();
    if (!rules.length) return true;
    const name = file.name.toLowerCase();
    const type = (file.type || '').toLowerCase();
    return rules.some((rule) => {
      if (rule.startsWith('.')) return name.endsWith(rule);
      if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
      if (rule.includes('/')) return type === rule;
      return name.endsWith(`.${rule}`);
    });
  }

  /** Validates the incoming files, adds the accepted ones and reports the rejected ones. */
  private addFiles(list: FileList | File[] | null | undefined): void {
    if (this.effectiveDisabled) return;
    const incoming = Array.from(list || []).filter(Boolean);
    if (!incoming.length) return;

    const candidates = this.multiple ? incoming : incoming.slice(0, 1);
    const errors: string[] = [];
    const accepted: File[] = [];
    const room =
      this.multiple && this.maxFiles > 0 ? Math.max(0, this.maxFiles - this.files.length) : Number.POSITIVE_INFINITY;

    for (const file of candidates) {
      if (!this.accepts(file)) {
        errors.push(this.text('formatError', { name: file.name }));
      } else if (this.maxFileSize > 0 && file.size > this.maxFileSize) {
        errors.push(this.text('sizeError', { name: file.name, max: this.formatSize(this.maxFileSize) }));
      } else if (accepted.length >= room) {
        const limit = this.text('maxFilesError', { max: this.maxFiles });
        if (!errors.includes(limit)) errors.push(limit);
      } else {
        accepted.push(file);
      }
    }

    this.validationError = errors.join(' ');
    const messages: string[] = [];
    if (accepted.length) {
      if (!this.multiple) this.files.forEach((file) => this.revokePreview(file));
      this.files = this.multiple ? [...this.files, ...accepted] : accepted;
      const added = accepted.map((): FileStatus => ({ state: 'idle' }));
      this.statuses = this.multiple ? [...this.statuses, ...added] : added;
      this.invalid = false;
      messages.push(this.text('added', { names: accepted.map((file) => file.name).join(', ') }));
    }
    if (errors.length) messages.push(this.validationError);
    this.announce(messages.join(' '));
    if (accepted.length) this.uaiUploadChange.emit({ value: this.files });
  }

  private syncForm(): void {
    if (!this.formControl) return;
    if (this.formValueDirty) {
      const data =
        this.name && this.files.length && !this.effectiveDisabled && typeof FormData !== 'undefined'
          ? new FormData()
          : null;
      if (data) this.files.forEach((file) => data.append(this.name, file, file.name));
      this.formControl.setValue(data);
      this.formValueDirty = false;
    }
    const missing = this.required && !this.effectiveDisabled && this.files.length === 0;
    this.formControl.setValidity(
      { valueMissing: missing },
      missing ? this.text('requiredError') : '',
      this.inputElement,
    );
    this.validityDirty = false;
  }

  private revokePreview(file: File): void {
    const url = this.previews.get(file);
    if (url) URL.revokeObjectURL(url);
    this.previews.delete(file);
  }

  private preview(file: File): string | null {
    if (!this.el.isConnected || !/^image\//.test(file.type || '') || typeof URL?.createObjectURL !== 'function')
      return null;
    if (!this.previews.has(file)) this.previews.set(file, URL.createObjectURL(file));
    return this.previews.get(file);
  }

  private iconFor(file: File): string {
    const type = file.type || '';
    if (type.startsWith('image/')) return 'file-image';
    if (type.startsWith('video/')) return 'file-video';
    if (type.startsWith('audio/')) return 'audio';
    const match = ICONS.find(([pattern]) => pattern.test(file.name.toLowerCase()));
    return match ? match[1] : 'attach';
  }

  private describe(file: File, status: FileStatus): string {
    const extension = file.name.includes('.') ? file.name.split('.').pop().toUpperCase() : '';
    // The image card fits one line: the state takes the place of the type and size, so the card keeps its height.
    const stateOnly = this.listLayout === 'image' && ['uploading', 'processing', 'done'].includes(status.state);
    const parts = stateOnly ? [] : [extension, this.formatSize(file.size)].filter(Boolean);
    if (status.state === 'uploading' || status.state === 'processing') {
      const label = this.text(status.state);
      parts.push(typeof status.progress === 'number' ? `${label} ${Math.round(status.progress)}%` : label);
    }
    if (status.state === 'done') parts.push(this.text('done'));
    return parts.join(' · ');
  }

  private onDragEnter = (event: DragEvent): void => {
    event.preventDefault();
    this.dragDepth++;
    if (!this.effectiveDisabled) this.hover = true;
  };

  private onDragOver = (event: DragEvent): void => {
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = this.effectiveDisabled ? 'none' : 'copy';
  };

  private onDragLeave = (event: DragEvent): void => {
    event.preventDefault();
    this.dragDepth = Math.max(0, this.dragDepth - 1);
    if (this.dragDepth === 0) this.hover = false;
  };

  private onDrop = (event: DragEvent): void => {
    event.preventDefault();
    this.dragDepth = 0;
    this.hover = false;
    this.addFiles(event.dataTransfer?.files);
  };

  private onInputChange = (event: Event): void => {
    const input = event.target as HTMLInputElement;
    this.addFiles(input.files);
    // Clearing the native value lets the user pick the same file again after removing it.
    input.value = '';
  };

  private onInputKeyDown = (event: KeyboardEvent): void => {
    // Space opens the picker natively; Enter does it here, so both keys work in every browser.
    if (event.key !== 'Enter' || event.isComposing || this.effectiveDisabled) return;
    event.preventDefault();
    this.inputElement?.click();
  };

  private onRemove = async (index: number, position: number): Promise<void> => {
    if (this.effectiveDisabled) return;
    this.pendingFocus = position;
    await this.deleteFile(index);
  };

  /** After a removal from the list, focus moves to the remove button now at that position, or to the input. */
  private restoreFocus(): void {
    if (this.pendingFocus === null) {
      // Moving an item in the DOM drops the focus of its remove button.
      const moved = this.focusedRemove;
      if (moved?.isConnected && this.el.shadowRoot.activeElement !== moved) {
        moved.shadowRoot?.querySelector('button')?.focus();
      }
      return;
    }
    const index = this.pendingFocus;
    this.pendingFocus = null;
    const buttons = this.el.shadowRoot?.querySelectorAll('.item__remove');
    const next = buttons?.length ? (buttons[Math.min(index, buttons.length - 1)] as HTMLElement) : null;
    const target = next?.shadowRoot?.querySelector('button') as HTMLElement | null;
    (target || this.inputElement)?.focus();
  }

  /**
   * Fades the physical edges (left, right) of the list that still hide attachments. Set as an attribute, outside the
   * render, so scrolling does not re-render the list. In RTL, scrollLeft runs from -max to 0.
   */
  private updateFade = (): void => {
    const list = this.listElement;
    if (!list) return;
    const max = list.scrollWidth - list.clientWidth;
    const rtl = getComputedStyle(list).direction === 'rtl';
    const min = rtl ? -max : 0;
    const edges = [list.scrollLeft - min > 1 ? 'left' : '', (rtl ? 0 : max) - list.scrollLeft > 1 ? 'right' : '']
      .filter(Boolean)
      .join(' ');
    if (edges) list.setAttribute('data-fade', edges);
    else list.removeAttribute('data-fade');
  };

  /** Files being sent come first, so they are never hidden at the end of the row. Only the display order changes. */
  private displayOrder(): number[] {
    const indexes = this.files.map((_file, index) => index);
    const loading = (index: number) => isLoading(this.statuses[index]?.state);
    return [...indexes.filter(loading), ...indexes.filter((index) => !loading(index))];
  }

  /**
   * Keeps the files being sent in view: scrolls the row back to the start when one begins to load, and holds it there
   * when one finishes and others remain, since scroll snapping would follow the finished file to its place. Does
   * nothing while the keyboard is on one of the items.
   */
  private revealLoadingFile(): void {
    const behavior = this.revealLoading;
    if (!behavior) return;
    this.revealLoading = null;
    const active = this.el.shadowRoot?.activeElement as HTMLElement | null;
    if (active?.classList.contains('item__remove') && active.shadowRoot?.querySelector('button:focus-visible')) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    this.listElement?.scrollTo?.({ left: 0, behavior: reduce ? 'auto' : behavior });
  }

  private fileKey(file: File): string {
    if (!this.fileKeys.has(file)) this.fileKeys.set(file, `file-${this.nextFileKey++}`);
    return this.fileKeys.get(file);
  }

  private renderItem(index: number, position: number) {
    const file = this.files[index];
    const status = this.statuses[index] || { state: 'idle' };
    const preview = this.preview(file);
    const busy = isLoading(status.state);

    return (
      <li key={this.fileKey(file)} class={{ item: true, [`item--${status.state}`]: true }} part="item">
        <span class="item__media" aria-hidden="true">
          {preview ? (
            <img class="item__thumbnail" src={preview} alt="" />
          ) : (
            <uai-icon name={this.iconFor(file)} size={this.listLayout === 'image' ? 'medium' : 'small'} />
          )}
          {busy && (
            <span class="item__loading">
              <uai-spinner size={this.listLayout === 'image' ? 'small' : 'extra-small'} decorative />
            </span>
          )}
        </span>
        <span class="item__body">
          <uai-typo class="item__name" variant="body-sm" bold="semibold" tag="span" noWrap title={file.name}>
            {file.name}
          </uai-typo>
          <uai-typo class="item__description" variant="caption" tag="span" noWrap={this.listLayout === 'image'}>
            {this.describe(file, status)}
          </uai-typo>
          {status.state === 'error' && (
            <span class="item__error">
              <uai-icon name="error" size="x-small" color="feedback-error" />
              <uai-typo variant="caption" tag="span">
                {status.message || this.text('failed')}
              </uai-typo>
            </span>
          )}
        </span>
        {status.state === 'done' && (
          <uai-icon class="item__status" name="checkball" size="small" color="feedback-success" />
        )}
        <uai-icon-button
          class="item__remove"
          icon="trash"
          variant="ghost"
          color="content"
          size="compact"
          disabled={this.effectiveDisabled}
          aria-label={this.text('remove', { name: file.name })}
          data-test={this.dtButtonDelete ? `${this.dtButtonDelete}-${index}` : null}
          onUaiClick={() => this.onRemove(index, position)}
        />
      </li>
    );
  }

  render() {
    const disabled = this.effectiveDisabled;
    const message = this.error || this.validationError || (this.invalid ? this.text('requiredError') : '');
    const titleId = `${this.fieldId}-title`;
    const instructionId = `${this.fieldId}-instruction`;
    const subtitleId = `${this.fieldId}-subtitle`;
    const selectionId = `${this.fieldId}-selection`;
    const selection = this.files.length > 1 ? `${this.files.length} ${this.text('uploaded')}` : this.files[0]?.name;
    const messageId = `${this.fieldId}-message`;
    const inputId = `${this.fieldId}-input`;
    const accept = this.internalAccepts.length > 0 ? this.internalAccepts.toString() : this.accept;
    const describedBy = [this.subtitle ? subtitleId : '', selection ? selectionId : '', message ? messageId : '']
      .filter(Boolean)
      .join(' ');

    return (
      <Host
        class={{
          'uai-upload--disabled': disabled,
          'uai-upload--error': !!message,
          'uai-upload--dragging': this.hover,
        }}
        onDragEnter={this.onDragEnter}
        onDragOver={this.onDragOver}
        onDragLeave={this.onDragLeave}
        onDrop={this.onDrop}
      >
        <div class="upload">
          {this.showListPreview && this.files.length > 0 && (
            <ul class="list" part="list" ref={(list) => (this.listElement = list)} onScroll={this.updateFade}>
              {this.displayOrder().map((index, position) => this.renderItem(index, position))}
            </ul>
          )}
          {this.showListPreview && this.multiple && this.files.length > 1 ? (
            <uai-typo id={selectionId} class="counter" part="counter" variant="caption" tag="span">
              {selection}
            </uai-typo>
          ) : (
            selection && (
              <span id={selectionId} hidden>
                {selection}
              </span>
            )
          )}
          <label class="dropzone" part="dropzone" htmlFor={inputId} data-test={this.dtLabelAddFile}>
            <uai-icon class="dropzone__icon" name="upload" size="medium" />
            <span class="dropzone__text">
              {this.titleName && (
                <uai-typo id={titleId} class="dropzone__title" variant="body-base" bold="semibold" tag="span">
                  {this.titleName}
                </uai-typo>
              )}
              {this.subtitle && (
                <uai-typo id={subtitleId} class="dropzone__subtitle" variant="body-sm" tag="span">
                  {this.subtitle}
                </uai-typo>
              )}
              <uai-typo id={instructionId} class="dropzone__instruction" variant="body-sm" tag="span">
                {this.hover ? this.text('dropHere') : this.text('dropOrClick')}
              </uai-typo>
            </span>
            <input
              ref={(input) => (this.inputElement = input)}
              id={inputId}
              class="dropzone__input"
              part="input"
              type="file"
              title=""
              multiple={this.multiple}
              accept={accept}
              disabled={disabled}
              required={this.required}
              aria-labelledby={[this.titleName ? titleId : '', instructionId].filter(Boolean).join(' ')}
              aria-describedby={describedBy || null}
              aria-invalid={message ? 'true' : null}
              data-test={this.dtInputFiles}
              onChange={this.onInputChange}
              onKeyDown={this.onInputKeyDown}
            />
          </label>
          {message && (
            <span id={messageId} class="message" part="message">
              <uai-icon name="error" size="x-small" color="feedback-error" />
              <uai-typo variant="caption" tag="span">
                {message}
              </uai-typo>
            </span>
          )}
          <span class="live" role="status" aria-live="polite">
            {this.announcement}
          </span>
        </div>
      </Host>
    );
  }
}

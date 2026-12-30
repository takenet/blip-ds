'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-sR0KZkQo.js');
var uaiFormControl = require('./uai-form-control-B_Rr3WRq.js');

const uaiUploadCss = () => `:host{--upload-border:var(--uai-border-input, #adb4b8);--upload-border-style:dashed;--upload-background:var(--uai-surface-paper, #ffffff);display:block;width:var(--uai-upload-width, 100%)}:host(.uai-upload--error){--upload-border:var(--uai-feedback-error, #b91c1c)}:host(.uai-upload--dragging){--upload-border:var(--uai-border-ring, #242729);--upload-border-style:solid;--upload-background:var(--uai-overlay-selected, rgba(0, 0, 0, 0.06))}:host(.uai-upload--disabled){--upload-border:var(--uai-border-default, #e4e6e7);opacity:var(--uai-opacity-disabled, 0.5)}.upload{position:relative;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-xs, 0.5rem)}.dropzone{position:relative;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem);-webkit-box-sizing:border-box;box-sizing:border-box;padding:var(--uai-spacing-lg, 1.5rem) var(--uai-spacing-md, 1rem);border:var(--uai-border-width-default, 1px) var(--upload-border-style) var(--upload-border);border-radius:var(--uai-radius-lg, 0.75rem);background:var(--upload-background);color:var(--uai-content-secondary, #5f676d);text-align:center;cursor:pointer;-webkit-transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.dropzone{-webkit-transition:none;transition:none}}.dropzone:has(.dropzone__input:focus-visible){outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}:host(:not(.uai-upload--disabled):not(.uai-upload--dragging):not(.uai-upload--error)) .dropzone:hover{--upload-border:var(--uai-content-secondary, #5f676d);--upload-background:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08))}:host(.uai-upload--disabled) .dropzone{cursor:not-allowed}.dropzone__text{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-2xs, 0.25rem)}.dropzone__subtitle,.dropzone__instruction{--uai-typo-color:var(--uai-content-secondary, #5f676d)}.dropzone__input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:inherit}.message,.item__error{display:-ms-flexbox;display:flex;-ms-flex-align:start;align-items:flex-start;gap:var(--uai-spacing-2xs, 0.25rem);color:var(--uai-feedback-error, #b91c1c);--uai-typo-color:currentColor}.message{padding:0 var(--uai-spacing-xs, 0.5rem)}.list{--upload-fade:var(--uai-spacing-xl, 2rem);display:-ms-flexbox;display:flex;-ms-flex-align:start;align-items:flex-start;gap:var(--uai-spacing-sm, 0.75rem);margin:0;padding:var(--uai-spacing-2xs, 0.25rem) 0;overflow-x:auto;overscroll-behavior-inline:contain;list-style:none;-webkit-scroll-snap-type:x mandatory;-ms-scroll-snap-type:x mandatory;scroll-snap-type:x mandatory;scroll-padding-inline:var(--uai-spacing-xl, 2rem);scrollbar-width:thin}.list[data-fade=left]{-webkit-mask-image:-webkit-gradient(linear, left top, right top, from(transparent), to(black));-webkit-mask-image:linear-gradient(to right, transparent, black var(--upload-fade));mask-image:-webkit-gradient(linear, left top, right top, from(transparent), to(black));mask-image:linear-gradient(to right, transparent, black var(--upload-fade))}.list[data-fade=right]{-webkit-mask-image:-webkit-gradient(linear, right top, left top, from(transparent), to(black));-webkit-mask-image:linear-gradient(to left, transparent, black var(--upload-fade));mask-image:-webkit-gradient(linear, right top, left top, from(transparent), to(black));mask-image:linear-gradient(to left, transparent, black var(--upload-fade))}.list[data-fade="left right"]{-webkit-mask-image:-webkit-gradient(linear, left top, right top, from(transparent), color-stop(black), color-stop(black), to(transparent));-webkit-mask-image:linear-gradient(to right, transparent, black var(--upload-fade), black calc(100% - var(--upload-fade)), transparent);mask-image:-webkit-gradient(linear, left top, right top, from(transparent), color-stop(black), color-stop(black), to(transparent));mask-image:linear-gradient(to right, transparent, black var(--upload-fade), black calc(100% - var(--upload-fade)), transparent)}.item{position:relative;display:-ms-flexbox;display:flex;-ms-flex:none;flex:none;-ms-flex-align:center;align-items:center;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;min-width:calc(var(--uai-sizing-4xl, 4rem) * 2.5);max-width:var(--uai-upload-item-width, var(--uai-width-panel, 18rem));scroll-snap-align:start;gap:var(--uai-spacing-xs, 0.5rem);-webkit-box-sizing:border-box;box-sizing:border-box;padding:var(--uai-spacing-xs, 0.5rem);border:var(--uai-border-width-default, 1px) solid var(--uai-border-default, #e4e6e7);border-radius:var(--uai-radius-lg, 0.75rem);background:var(--uai-surface-paper, #ffffff);-webkit-transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.item{-webkit-transition:none;transition:none}}.item--error{border-color:var(--uai-feedback-error, #b91c1c)}.item__media{position:relative;display:-ms-flexbox;display:flex;-ms-flex:0 0 auto;flex:0 0 auto;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:var(--uai-sizing-2xl, 2.5rem);height:var(--uai-sizing-2xl, 2.5rem);overflow:hidden;border-radius:var(--uai-radius-md, 0.5rem);background:var(--uai-surface-muted, #f2f3f3);color:var(--uai-content-secondary, #5f676d)}.item__thumbnail{width:100%;height:100%;-o-object-fit:cover;object-fit:cover}.item--error .item__thumbnail{opacity:var(--uai-opacity-disabled, 0.5)}.item--uploading .item__media>:not(.item__loading),.item--processing .item__media>:not(.item__loading){-webkit-filter:blur(var(--uai-spacing-2xs, 0.25rem));filter:blur(var(--uai-spacing-2xs, 0.25rem))}.item--uploading .item__thumbnail,.item--processing .item__thumbnail{-webkit-transform:scale(1.25);transform:scale(1.25)}.item__loading{--upload-veil:color-mix(     in srgb,     var(--uai-surface-paper, #ffffff) calc(var(--uai-opacity-disabled, 0.5) * 100%),     transparent   );position:absolute;inset:0;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;background:var(--upload-veil)}.item__body{display:-ms-flexbox;display:flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-direction:column;flex-direction:column;gap:var(--uai-spacing-3xs, 0.125rem);min-width:0}.item__description{--uai-typo-color:var(--uai-content-secondary, #5f676d)}.item__status{-ms-flex:0 0 auto;flex:0 0 auto}.counter{--uai-typo-color:var(--uai-content-secondary, #5f676d);padding:0 var(--uai-spacing-xs, 0.5rem)}:host([list-layout=image]) .item{-ms-flex-direction:column;flex-direction:column;-ms-flex-align:stretch;align-items:stretch;width:var(--uai-upload-card-width, calc(var(--uai-sizing-3xl, 3rem) * 2.5));min-width:0;max-width:none}:host([list-layout=image]) .item__media{width:100%;height:auto;aspect-ratio:1}:host([list-layout=image]) .item__body{padding:0 var(--uai-spacing-2xs, 0.25rem)}:host([list-layout=image]) .item__status{display:none}:host([list-layout=image]) .item__remove{position:absolute;top:var(--uai-spacing-sm, 0.75rem);inset-inline-end:var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-md, 0.5rem);background:var(--uai-surface-paper, #ffffff)}.live{position:absolute;width:var(--uai-sizing-2xs, 0.5rem);height:var(--uai-sizing-2xs, 0.5rem);margin:0;padding:0;overflow:hidden;-webkit-clip-path:inset(50%);clip-path:inset(50%);white-space:nowrap;border:0;pointer-events:none}@media (forced-colors: active){.dropzone:has(.dropzone__input:focus-visible){outline-color:Highlight}}`;

const TAG = 'uai-upload';
const LANGUAGES = ['pt_BR', 'en_US', 'es_ES'];
const STATES = ['idle', 'uploading', 'processing', 'error', 'done'];
const LOCALES = { pt_BR: 'pt-BR', en_US: 'en-US', es_ES: 'es-ES' };
const UAI_UPLOAD_TEXTS = {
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
const ICONS = [
    [/\.pdf$/, 'file-pdf'],
    [/\.csv$/, 'file-csv'],
    [/\.(doc|docx|odt|rtf)$/, 'file-doc'],
    [/\.(ppt|pptx|odp)$/, 'file-ppt'],
    [/\.(xls|xlsx|ods)$/, 'file-name-xls'],
    [/\.(zip|rar|7z|gz|tar)$/, 'file-name-zip'],
    [/\.json$/, 'file-json'],
    [/\.(txt|md)$/, 'file-txt'],
];
const format = (template, values) => template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
const isLoading = (state) => state === 'uploading' || state === 'processing';
let uploadIds = 0;
const UaiUpload = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiUploadChange = index.createEvent(this, "uaiUploadChange");
        this.uaiUploadDelete = index.createEvent(this, "uaiUploadDelete");
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
        this.files = [];
        this.statuses = [];
        this.hover = false;
        this.internalAccepts = [];
        this.validationError = '';
        this.announcement = '';
        this.invalid = false;
        this.disabledByForm = false;
        this.formValueDirty = true;
        this.validityDirty = true;
        this.dragDepth = 0;
        this.pendingFocus = null;
        this.focusedRemove = null;
        this.revealLoading = null;
        this.fileKeys = new WeakMap();
        this.nextFileKey = 0;
        this.previews = new Map();
        this.fieldId = `uai-upload-${++uploadIds}`;
        /**
         * Language of the default texts: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair
         * with the *Text and *ErrorMessage props to override defaults; avoid other values, which fall back to 'pt_BR' with a console warning.
         */
        this.language = 'pt_BR';
        /**
         * Accepted extensions as an array or a JSON string ('[".pdf", ".png"]'). Takes precedence over accept. Use it to
         * keep the bds-upload contract; pair with subtitle; avoid MIME types here (use accept).
         */
        this.dataAccept = [];
        /**
         * Value of the data-test attribute of the native file input. Use in automated tests; avoid styling by it.
         */
        this.dtInputFiles = null;
        /**
         * Value of the data-test attribute of the drop zone label. Use in automated tests; avoid styling by it.
         */
        this.dtLabelAddFile = null;
        /**
         * Prefix of the data-test attribute of each remove button, followed by "-<index>". Use in automated tests; avoid
         * styling by it.
         */
        this.dtButtonDelete = null;
        /**
         * If true (default), shows the list of selected files above the drop zone. Use false when the app shows the
         * files elsewhere; pair with uaiUploadChange; avoid hiding it without another way to remove a file.
         */
        this.showListPreview = true;
        /**
         * Look of the attachments above the drop zone, side by side in a row that scrolls sideways, with faded edges while
         * there is more to scroll: 'list' (default) shows a small thumbnail or icon beside the name; 'image' shows a card
         * with a large thumbnail on top. Use 'image' when the files are mostly images; pair with showListPreview; avoid
         * 'image' for documents, where the large area would only hold an icon.
         */
        this.listLayout = 'list';
        /**
         * If true, the drop zone, the picker and the remove buttons are disabled, and the files are not submitted. A
         * disabled fieldset has the same effect. Use while the field does not apply; avoid it during an upload in progress.
         */
        this.disabled = false;
        /**
         * If true, a form with no file selected is not submitted and the field shows requiredErrorMessage. Use for
         * mandatory attachments; pair with titleName stating it; avoid it without a form.
         */
        this.required = false;
        this.onDragEnter = (event) => {
            event.preventDefault();
            this.dragDepth++;
            if (!this.effectiveDisabled)
                this.hover = true;
        };
        this.onDragOver = (event) => {
            event.preventDefault();
            if (event.dataTransfer)
                event.dataTransfer.dropEffect = this.effectiveDisabled ? 'none' : 'copy';
        };
        this.onDragLeave = (event) => {
            event.preventDefault();
            this.dragDepth = Math.max(0, this.dragDepth - 1);
            if (this.dragDepth === 0)
                this.hover = false;
        };
        this.onDrop = (event) => {
            var _a;
            event.preventDefault();
            this.dragDepth = 0;
            this.hover = false;
            this.addFiles((_a = event.dataTransfer) === null || _a === void 0 ? void 0 : _a.files);
        };
        this.onInputChange = (event) => {
            const input = event.target;
            this.addFiles(input.files);
            // Clearing the native value lets the user pick the same file again after removing it.
            input.value = '';
        };
        this.onInputKeyDown = (event) => {
            var _a;
            // Space opens the picker natively; Enter does it here, so both keys work in every browser.
            if (event.key !== 'Enter' || event.isComposing || this.effectiveDisabled)
                return;
            event.preventDefault();
            (_a = this.inputElement) === null || _a === void 0 ? void 0 : _a.click();
        };
        this.onRemove = async (index, position) => {
            if (this.effectiveDisabled)
                return;
            this.pendingFocus = position;
            await this.deleteFile(index);
        };
        /**
         * Fades the physical edges (left, right) of the list that still hide attachments. Set as an attribute, outside the
         * render, so scrolling does not re-render the list. In RTL, scrollLeft runs from -max to 0.
         */
        this.updateFade = () => {
            const list = this.listElement;
            if (!list)
                return;
            const max = list.scrollWidth - list.clientWidth;
            const rtl = getComputedStyle(list).direction === 'rtl';
            const min = rtl ? -max : 0;
            const edges = [list.scrollLeft - min > 1 ? 'left' : '', (rtl ? 0 : max) - list.scrollLeft > 1 ? 'right' : '']
                .filter(Boolean)
                .join(' ');
            if (edges)
                list.setAttribute('data-fade', edges);
            else
                list.removeAttribute('data-fade');
        };
    }
    /**
     * Removes the file at index, emitting uaiUploadDelete and uaiUploadChange. Use for a remove action outside the
     * list; pair with uaiUploadDelete to cancel its upload.
     */
    async deleteFile(index) {
        const removed = this.files.filter((_file, i) => i == index);
        this.uaiUploadDelete.emit({ value: removed });
        this.removeFiles(removed, (_item, i) => i != index);
    }
    /**
     * Removes every file, emitting uaiUploadDelete with all of them and uaiUploadChange with an empty list. Use to
     * clear the field after a successful submit.
     */
    async deleteAllFiles() {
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
    async setFileState(index, state, progress, message) {
        var _a;
        const file = this.files[index];
        if (!file)
            return;
        let next = state;
        if (!STATES.includes(state)) {
            deprecation.warnLegacyValue(TAG, 'state', state, 'idle');
            next = 'idle';
        }
        const value = typeof progress === 'number' && !Number.isNaN(progress) ? Math.min(100, Math.max(0, progress)) : undefined;
        const previous = (_a = this.statuses[index]) === null || _a === void 0 ? void 0 : _a.state;
        const statuses = [...this.statuses];
        statuses[index] = { state: next, progress: value, message };
        this.statuses = statuses;
        if (next === previous)
            return;
        if (isLoading(next) !== isLoading(previous) && statuses.some((status) => isLoading(status === null || status === void 0 ? void 0 : status.state))) {
            this.revealLoading = isLoading(next) ? 'smooth' : 'auto';
        }
        if (next === 'error')
            this.announce(`${this.text('failed')}: ${file.name}. ${message || ''}`.trim());
        if (next === 'done')
            this.announce(`${this.text('done')}: ${file.name}.`);
    }
    // A form-associated element reads boolean attributes the HTML way, so show-list-preview="false" would arrive as
    // true. bds-upload was not form-associated and read "false" as false; keep that contract.
    showListPreviewChanged() {
        if (this.showListPreview === true && this.el.getAttribute('show-list-preview') === 'false') {
            this.showListPreview = false;
        }
    }
    dataAcceptChanged() {
        if (!this.dataAccept) {
            this.internalAccepts = [];
        }
        else if (typeof this.dataAccept === 'string') {
            try {
                const parsed = JSON.parse(this.dataAccept);
                this.internalAccepts = Array.isArray(parsed) ? parsed : [];
            }
            catch (_a) {
                this.internalAccepts = [];
            }
        }
        else {
            this.internalAccepts = this.dataAccept;
        }
    }
    errorChanged(value) {
        if (value)
            this.announce(value);
    }
    onInvalid() {
        this.invalid = true;
    }
    componentWillLoad() {
        var _a;
        this.showListPreviewChanged();
        this.dataAcceptChanged();
        if (!LANGUAGES.includes(this.language))
            deprecation.warnLegacyValue(TAG, 'language', this.language, 'pt_BR');
        if (typeof ((_a = this.internals) === null || _a === void 0 ? void 0 : _a.setFormValue) === 'function') {
            this.formControl = new uaiFormControl.UaiFormControl({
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
    formValueChanged() {
        this.formValueDirty = true;
        this.validityDirty = true;
    }
    validityChanged() {
        this.validityDirty = true;
    }
    componentWillRender() {
        var _a;
        const active = (_a = this.el.shadowRoot) === null || _a === void 0 ? void 0 : _a.activeElement;
        this.focusedRemove = (active === null || active === void 0 ? void 0 : active.classList.contains('item__remove')) ? active : null;
    }
    componentDidRender() {
        if (this.formValueDirty || this.validityDirty)
            this.syncForm();
        this.restoreFocus();
        this.revealLoadingFile();
        this.updateFade();
    }
    connectedCallback() {
        // Stencil does not render again on a DOM move, but the old thumbnail URLs were revoked.
        if (this.listElement)
            index.forceUpdate(this);
        if (this.resizeObserver || typeof ResizeObserver === 'undefined')
            return;
        this.resizeObserver = new ResizeObserver(() => this.updateFade());
        this.resizeObserver.observe(this.el);
    }
    disconnectedCallback() {
        var _a;
        (_a = this.resizeObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.resizeObserver = undefined;
        this.previews.forEach((url) => URL.revokeObjectURL(url));
        this.previews.clear();
    }
    formResetCallback() {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.reset();
    }
    formDisabledCallback(disabled) {
        var _a;
        (_a = this.formControl) === null || _a === void 0 ? void 0 : _a.setDisabled(disabled);
    }
    get effectiveDisabled() {
        return this.disabled || this.disabledByForm;
    }
    get resolvedLanguage() {
        return LANGUAGES.includes(this.language) ? this.language : 'pt_BR';
    }
    text(key, values = {}) {
        const overrides = {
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
    formatSize(bytes) {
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
    announce(message) {
        // A repeated message gets a trailing space, so it is a new text and screen readers announce it again.
        this.announcement = this.announcement === message ? `${message} ` : message;
    }
    removeFiles(removed, keep) {
        removed.forEach((file) => this.revokePreview(file));
        this.files = this.files.filter(keep);
        this.statuses = this.statuses.filter(keep);
        this.validationError = '';
        if (removed.length)
            this.announce(this.text('removed', { names: removed.map((file) => file.name).join(', ') }));
        this.uaiUploadChange.emit({ value: this.files });
    }
    acceptRules() {
        const rules = this.internalAccepts.length ? this.internalAccepts : (this.accept || '').split(',');
        return rules.map((rule) => String(rule).trim().toLowerCase()).filter(Boolean);
    }
    accepts(file) {
        const rules = this.acceptRules();
        if (!rules.length)
            return true;
        const name = file.name.toLowerCase();
        const type = (file.type || '').toLowerCase();
        return rules.some((rule) => {
            if (rule.startsWith('.'))
                return name.endsWith(rule);
            if (rule.endsWith('/*'))
                return type.startsWith(rule.slice(0, -1));
            if (rule.includes('/'))
                return type === rule;
            return name.endsWith(`.${rule}`);
        });
    }
    /** Validates the incoming files, adds the accepted ones and reports the rejected ones. */
    addFiles(list) {
        if (this.effectiveDisabled)
            return;
        const incoming = Array.from(list || []).filter(Boolean);
        if (!incoming.length)
            return;
        const candidates = this.multiple ? incoming : incoming.slice(0, 1);
        const errors = [];
        const accepted = [];
        const room = this.multiple && this.maxFiles > 0 ? Math.max(0, this.maxFiles - this.files.length) : Number.POSITIVE_INFINITY;
        for (const file of candidates) {
            if (!this.accepts(file)) {
                errors.push(this.text('formatError', { name: file.name }));
            }
            else if (this.maxFileSize > 0 && file.size > this.maxFileSize) {
                errors.push(this.text('sizeError', { name: file.name, max: this.formatSize(this.maxFileSize) }));
            }
            else if (accepted.length >= room) {
                const limit = this.text('maxFilesError', { max: this.maxFiles });
                if (!errors.includes(limit))
                    errors.push(limit);
            }
            else {
                accepted.push(file);
            }
        }
        this.validationError = errors.join(' ');
        const messages = [];
        if (accepted.length) {
            if (!this.multiple)
                this.files.forEach((file) => this.revokePreview(file));
            this.files = this.multiple ? [...this.files, ...accepted] : accepted;
            const added = accepted.map(() => ({ state: 'idle' }));
            this.statuses = this.multiple ? [...this.statuses, ...added] : added;
            this.invalid = false;
            messages.push(this.text('added', { names: accepted.map((file) => file.name).join(', ') }));
        }
        if (errors.length)
            messages.push(this.validationError);
        this.announce(messages.join(' '));
        if (accepted.length)
            this.uaiUploadChange.emit({ value: this.files });
    }
    syncForm() {
        if (!this.formControl)
            return;
        if (this.formValueDirty) {
            const data = this.name && this.files.length && !this.effectiveDisabled && typeof FormData !== 'undefined'
                ? new FormData()
                : null;
            if (data)
                this.files.forEach((file) => data.append(this.name, file, file.name));
            this.formControl.setValue(data);
            this.formValueDirty = false;
        }
        const missing = this.required && !this.effectiveDisabled && this.files.length === 0;
        this.formControl.setValidity({ valueMissing: missing }, missing ? this.text('requiredError') : '', this.inputElement);
        this.validityDirty = false;
    }
    revokePreview(file) {
        const url = this.previews.get(file);
        if (url)
            URL.revokeObjectURL(url);
        this.previews.delete(file);
    }
    preview(file) {
        if (!this.el.isConnected || !/^image\//.test(file.type || '') || typeof (URL === null || URL === void 0 ? void 0 : URL.createObjectURL) !== 'function')
            return null;
        if (!this.previews.has(file))
            this.previews.set(file, URL.createObjectURL(file));
        return this.previews.get(file);
    }
    iconFor(file) {
        const type = file.type || '';
        if (type.startsWith('image/'))
            return 'file-image';
        if (type.startsWith('video/'))
            return 'file-video';
        if (type.startsWith('audio/'))
            return 'audio';
        const match = ICONS.find(([pattern]) => pattern.test(file.name.toLowerCase()));
        return match ? match[1] : 'attach';
    }
    describe(file, status) {
        const extension = file.name.includes('.') ? file.name.split('.').pop().toUpperCase() : '';
        // The image card fits one line: the state takes the place of the type and size, so the card keeps its height.
        const stateOnly = this.listLayout === 'image' && ['uploading', 'processing', 'done'].includes(status.state);
        const parts = stateOnly ? [] : [extension, this.formatSize(file.size)].filter(Boolean);
        if (status.state === 'uploading' || status.state === 'processing') {
            const label = this.text(status.state);
            parts.push(typeof status.progress === 'number' ? `${label} ${Math.round(status.progress)}%` : label);
        }
        if (status.state === 'done')
            parts.push(this.text('done'));
        return parts.join(' · ');
    }
    /** After a removal from the list, focus moves to the remove button now at that position, or to the input. */
    restoreFocus() {
        var _a, _b, _c, _d, _e;
        if (this.pendingFocus === null) {
            // Moving an item in the DOM drops the focus of its remove button.
            const moved = this.focusedRemove;
            if ((moved === null || moved === void 0 ? void 0 : moved.isConnected) && this.el.shadowRoot.activeElement !== moved) {
                (_b = (_a = moved.shadowRoot) === null || _a === void 0 ? void 0 : _a.querySelector('button')) === null || _b === void 0 ? void 0 : _b.focus();
            }
            return;
        }
        const index = this.pendingFocus;
        this.pendingFocus = null;
        const buttons = (_c = this.el.shadowRoot) === null || _c === void 0 ? void 0 : _c.querySelectorAll('.item__remove');
        const next = (buttons === null || buttons === void 0 ? void 0 : buttons.length) ? buttons[Math.min(index, buttons.length - 1)] : null;
        const target = (_d = next === null || next === void 0 ? void 0 : next.shadowRoot) === null || _d === void 0 ? void 0 : _d.querySelector('button');
        (_e = (target || this.inputElement)) === null || _e === void 0 ? void 0 : _e.focus();
    }
    /** Files being sent come first, so they are never hidden at the end of the row. Only the display order changes. */
    displayOrder() {
        const indexes = this.files.map((_file, index) => index);
        const loading = (index) => { var _a; return isLoading((_a = this.statuses[index]) === null || _a === void 0 ? void 0 : _a.state); };
        return [...indexes.filter(loading), ...indexes.filter((index) => !loading(index))];
    }
    /**
     * Keeps the files being sent in view: scrolls the row back to the start when one begins to load, and holds it there
     * when one finishes and others remain, since scroll snapping would follow the finished file to its place. Does
     * nothing while the keyboard is on one of the items.
     */
    revealLoadingFile() {
        var _a, _b, _c, _d, _e;
        const behavior = this.revealLoading;
        if (!behavior)
            return;
        this.revealLoading = null;
        const active = (_a = this.el.shadowRoot) === null || _a === void 0 ? void 0 : _a.activeElement;
        if ((active === null || active === void 0 ? void 0 : active.classList.contains('item__remove')) && ((_b = active.shadowRoot) === null || _b === void 0 ? void 0 : _b.querySelector('button:focus-visible')))
            return;
        const reduce = (_c = window.matchMedia) === null || _c === void 0 ? void 0 : _c.call(window, '(prefers-reduced-motion: reduce)').matches;
        (_e = (_d = this.listElement) === null || _d === void 0 ? void 0 : _d.scrollTo) === null || _e === void 0 ? void 0 : _e.call(_d, { left: 0, behavior: reduce ? 'auto' : behavior });
    }
    fileKey(file) {
        if (!this.fileKeys.has(file))
            this.fileKeys.set(file, `file-${this.nextFileKey++}`);
        return this.fileKeys.get(file);
    }
    renderItem(index$1, position) {
        const file = this.files[index$1];
        const status = this.statuses[index$1] || { state: 'idle' };
        const preview = this.preview(file);
        const busy = isLoading(status.state);
        return (index.h("li", { key: this.fileKey(file), class: { item: true, [`item--${status.state}`]: true }, part: "item" }, index.h("span", { class: "item__media", "aria-hidden": "true" }, preview ? (index.h("img", { class: "item__thumbnail", src: preview, alt: "" })) : (index.h("uai-icon", { name: this.iconFor(file), size: this.listLayout === 'image' ? 'medium' : 'small' })), busy && (index.h("span", { class: "item__loading" }, index.h("uai-spinner", { size: this.listLayout === 'image' ? 'small' : 'extra-small', decorative: true })))), index.h("span", { class: "item__body" }, index.h("uai-typo", { class: "item__name", variant: "body-sm", bold: "semibold", tag: "span", noWrap: true, title: file.name }, file.name), index.h("uai-typo", { class: "item__description", variant: "caption", tag: "span", noWrap: this.listLayout === 'image' }, this.describe(file, status)), status.state === 'error' && (index.h("span", { class: "item__error" }, index.h("uai-icon", { name: "error", size: "x-small", color: "feedback-error" }), index.h("uai-typo", { variant: "caption", tag: "span" }, status.message || this.text('failed'))))), status.state === 'done' && (index.h("uai-icon", { class: "item__status", name: "checkball", size: "small", color: "feedback-success" })), index.h("uai-icon-button", { class: "item__remove", icon: "trash", variant: "ghost", color: "content", size: "compact", disabled: this.effectiveDisabled, "aria-label": this.text('remove', { name: file.name }), "data-test": this.dtButtonDelete ? `${this.dtButtonDelete}-${index$1}` : null, onUaiClick: () => this.onRemove(index$1, position) })));
    }
    render() {
        var _a;
        const disabled = this.effectiveDisabled;
        const message = this.error || this.validationError || (this.invalid ? this.text('requiredError') : '');
        const titleId = `${this.fieldId}-title`;
        const instructionId = `${this.fieldId}-instruction`;
        const subtitleId = `${this.fieldId}-subtitle`;
        const selectionId = `${this.fieldId}-selection`;
        const selection = this.files.length > 1 ? `${this.files.length} ${this.text('uploaded')}` : (_a = this.files[0]) === null || _a === void 0 ? void 0 : _a.name;
        const messageId = `${this.fieldId}-message`;
        const inputId = `${this.fieldId}-input`;
        const accept = this.internalAccepts.length > 0 ? this.internalAccepts.toString() : this.accept;
        const describedBy = [this.subtitle ? subtitleId : '', selection ? selectionId : '', message ? messageId : '']
            .filter(Boolean)
            .join(' ');
        return (index.h(index.Host, { key: 'b135192792f137ed275aaf9db065350c9b326750', class: {
                'uai-upload--disabled': disabled,
                'uai-upload--error': !!message,
                'uai-upload--dragging': this.hover,
            }, onDragEnter: this.onDragEnter, onDragOver: this.onDragOver, onDragLeave: this.onDragLeave, onDrop: this.onDrop }, index.h("div", { key: '6a6c4e42e208b9a0d48d2438509325923040a0ae', class: "upload" }, this.showListPreview && this.files.length > 0 && (index.h("ul", { key: '9443d2dbccf69d7668663d0daa29ff59539d0458', class: "list", part: "list", ref: (list) => (this.listElement = list), onScroll: this.updateFade }, this.displayOrder().map((index, position) => this.renderItem(index, position)))), this.showListPreview && this.multiple && this.files.length > 1 ? (index.h("uai-typo", { id: selectionId, class: "counter", part: "counter", variant: "caption", tag: "span" }, selection)) : (selection && (index.h("span", { id: selectionId, hidden: true }, selection))), index.h("label", { key: '27ed1b833d0592515fbaa430689542802fcb85e1', class: "dropzone", part: "dropzone", htmlFor: inputId, "data-test": this.dtLabelAddFile }, index.h("uai-icon", { key: '7dfa660199bc1bcb58e16000813b5e74caa75a7d', class: "dropzone__icon", name: "upload", size: "medium" }), index.h("span", { key: '1fb9c15e550d1a32bcafce6edd1c20a5a56a306a', class: "dropzone__text" }, this.titleName && (index.h("uai-typo", { key: 'e95960c5cfa48bb1123b8e3e0a63433358be8a82', id: titleId, class: "dropzone__title", variant: "body-base", bold: "semibold", tag: "span" }, this.titleName)), this.subtitle && (index.h("uai-typo", { key: 'fb3faf12e216043f1b2afdc8039e6a7337a0f4f0', id: subtitleId, class: "dropzone__subtitle", variant: "body-sm", tag: "span" }, this.subtitle)), index.h("uai-typo", { key: 'b3edf9e7f8e1fd1898d52dfbd1adccf8512e0f88', id: instructionId, class: "dropzone__instruction", variant: "body-sm", tag: "span" }, this.hover ? this.text('dropHere') : this.text('dropOrClick'))), index.h("input", { key: '2081e123358d39410963f92855684f32a7bab7f7', ref: (input) => (this.inputElement = input), id: inputId, class: "dropzone__input", part: "input", type: "file", title: "", multiple: this.multiple, accept: accept, disabled: disabled, required: this.required, "aria-labelledby": [this.titleName ? titleId : '', instructionId].filter(Boolean).join(' '), "aria-describedby": describedBy || null, "aria-invalid": message ? 'true' : null, "data-test": this.dtInputFiles, onChange: this.onInputChange, onKeyDown: this.onInputKeyDown })), message && (index.h("span", { key: 'd7a1acdbf2e8a88b3b695daec58ccd9d1cf40ed7', id: messageId, class: "message", part: "message" }, index.h("uai-icon", { key: 'a7845ca4ee6cebec5e2d7eb3b2ca1c5c87bcc1e9', name: "error", size: "x-small", color: "feedback-error" }), index.h("uai-typo", { key: '15f171e8e717948acc580e84641a91f4e191356d', variant: "caption", tag: "span" }, message))), index.h("span", { key: '8182949575bf575bb2c88b409c7285b6b9f11d19', class: "live", role: "status", "aria-live": "polite" }, this.announcement))));
    }
    static get formAssociated() { return true; }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "showListPreview": [{
                "showListPreviewChanged": 0
            }],
        "dataAccept": [{
                "dataAcceptChanged": 0
            }],
        "error": [{
                "errorChanged": 0
            }],
        "files": [{
                "formValueChanged": 0
            }],
        "name": [{
                "formValueChanged": 0
            }],
        "disabled": [{
                "formValueChanged": 0
            }],
        "disabledByForm": [{
                "formValueChanged": 0
            }],
        "required": [{
                "validityChanged": 0
            }],
        "language": [{
                "validityChanged": 0
            }],
        "requiredErrorMessage": [{
                "validityChanged": 0
            }]
    }; }
};
UaiUpload.style = uaiUploadCss();

exports.uai_upload = UaiUpload;

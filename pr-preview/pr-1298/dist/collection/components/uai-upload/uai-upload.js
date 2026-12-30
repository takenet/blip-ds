import { Host, forceUpdate, h, } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
import { UaiFormControl } from "../../utils/uai-form-control";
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
export class UaiUpload {
    constructor() {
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
            warnLegacyValue(TAG, 'state', state, 'idle');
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
            warnLegacyValue(TAG, 'language', this.language, 'pt_BR');
        if (typeof ((_a = this.internals) === null || _a === void 0 ? void 0 : _a.setFormValue) === 'function') {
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
            forceUpdate(this);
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
    renderItem(index, position) {
        const file = this.files[index];
        const status = this.statuses[index] || { state: 'idle' };
        const preview = this.preview(file);
        const busy = isLoading(status.state);
        return (h("li", { key: this.fileKey(file), class: { item: true, [`item--${status.state}`]: true }, part: "item" }, h("span", { class: "item__media", "aria-hidden": "true" }, preview ? (h("img", { class: "item__thumbnail", src: preview, alt: "" })) : (h("uai-icon", { name: this.iconFor(file), size: this.listLayout === 'image' ? 'medium' : 'small' })), busy && (h("span", { class: "item__loading" }, h("uai-spinner", { size: this.listLayout === 'image' ? 'small' : 'extra-small', decorative: true })))), h("span", { class: "item__body" }, h("uai-typo", { class: "item__name", variant: "body-sm", bold: "semibold", tag: "span", noWrap: true, title: file.name }, file.name), h("uai-typo", { class: "item__description", variant: "caption", tag: "span", noWrap: this.listLayout === 'image' }, this.describe(file, status)), status.state === 'error' && (h("span", { class: "item__error" }, h("uai-icon", { name: "error", size: "x-small", color: "feedback-error" }), h("uai-typo", { variant: "caption", tag: "span" }, status.message || this.text('failed'))))), status.state === 'done' && (h("uai-icon", { class: "item__status", name: "checkball", size: "small", color: "feedback-success" })), h("uai-icon-button", { class: "item__remove", icon: "trash", variant: "ghost", color: "content", size: "compact", disabled: this.effectiveDisabled, "aria-label": this.text('remove', { name: file.name }), "data-test": this.dtButtonDelete ? `${this.dtButtonDelete}-${index}` : null, onUaiClick: () => this.onRemove(index, position) })));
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
        return (h(Host, { key: 'b135192792f137ed275aaf9db065350c9b326750', class: {
                'uai-upload--disabled': disabled,
                'uai-upload--error': !!message,
                'uai-upload--dragging': this.hover,
            }, onDragEnter: this.onDragEnter, onDragOver: this.onDragOver, onDragLeave: this.onDragLeave, onDrop: this.onDrop }, h("div", { key: '6a6c4e42e208b9a0d48d2438509325923040a0ae', class: "upload" }, this.showListPreview && this.files.length > 0 && (h("ul", { key: '9443d2dbccf69d7668663d0daa29ff59539d0458', class: "list", part: "list", ref: (list) => (this.listElement = list), onScroll: this.updateFade }, this.displayOrder().map((index, position) => this.renderItem(index, position)))), this.showListPreview && this.multiple && this.files.length > 1 ? (h("uai-typo", { id: selectionId, class: "counter", part: "counter", variant: "caption", tag: "span" }, selection)) : (selection && (h("span", { id: selectionId, hidden: true }, selection))), h("label", { key: '27ed1b833d0592515fbaa430689542802fcb85e1', class: "dropzone", part: "dropzone", htmlFor: inputId, "data-test": this.dtLabelAddFile }, h("uai-icon", { key: '7dfa660199bc1bcb58e16000813b5e74caa75a7d', class: "dropzone__icon", name: "upload", size: "medium" }), h("span", { key: '1fb9c15e550d1a32bcafce6edd1c20a5a56a306a', class: "dropzone__text" }, this.titleName && (h("uai-typo", { key: 'e95960c5cfa48bb1123b8e3e0a63433358be8a82', id: titleId, class: "dropzone__title", variant: "body-base", bold: "semibold", tag: "span" }, this.titleName)), this.subtitle && (h("uai-typo", { key: 'fb3faf12e216043f1b2afdc8039e6a7337a0f4f0', id: subtitleId, class: "dropzone__subtitle", variant: "body-sm", tag: "span" }, this.subtitle)), h("uai-typo", { key: 'b3edf9e7f8e1fd1898d52dfbd1adccf8512e0f88', id: instructionId, class: "dropzone__instruction", variant: "body-sm", tag: "span" }, this.hover ? this.text('dropHere') : this.text('dropOrClick'))), h("input", { key: '2081e123358d39410963f92855684f32a7bab7f7', ref: (input) => (this.inputElement = input), id: inputId, class: "dropzone__input", part: "input", type: "file", title: "", multiple: this.multiple, accept: accept, disabled: disabled, required: this.required, "aria-labelledby": [this.titleName ? titleId : '', instructionId].filter(Boolean).join(' '), "aria-describedby": describedBy || null, "aria-invalid": message ? 'true' : null, "data-test": this.dtInputFiles, onChange: this.onInputChange, onKeyDown: this.onInputKeyDown })), message && (h("span", { key: 'd7a1acdbf2e8a88b3b695daec58ccd9d1cf40ed7', id: messageId, class: "message", part: "message" }, h("uai-icon", { key: 'a7845ca4ee6cebec5e2d7eb3b2ca1c5c87bcc1e9', name: "error", size: "x-small", color: "feedback-error" }), h("uai-typo", { key: '15f171e8e717948acc580e84641a91f4e191356d', variant: "caption", tag: "span" }, message))), h("span", { key: '8182949575bf575bb2c88b409c7285b6b9f11d19', class: "live", role: "status", "aria-live": "polite" }, this.announcement))));
    }
    static get is() { return "uai-upload"; }
    static get encapsulation() { return "shadow"; }
    static get formAssociated() { return true; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-upload.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-upload.css"]
        };
    }
    static get properties() {
        return {
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiUploadLanguage",
                    "resolved": "\"en_US\" | \"es_ES\" | \"pt_BR\"",
                    "references": {
                        "UaiUploadLanguage": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-upload/uai-upload.tsx",
                            "id": "src/components/uai-upload/uai-upload.tsx::UaiUploadLanguage"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Language of the default texts: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair\nwith the *Text and *ErrorMessage props to override defaults; avoid other values, which fall back to 'pt_BR' with a console warning."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'pt_BR'"
            },
            "titleName": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Title of the drop zone, part of the accessible name of the file input. Use a short noun phrase (\"Comprovantes\");\npair with subtitle for the rules; avoid repeating the instruction text."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "title-name"
            },
            "subtitle": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Supporting text under the title, announced as the description of the file input. Use it for the accepted types\nand limits (\"PDF ou PNG, at\u00E9 5 MB\"); pair with accept and maxFileSize; avoid error messages here (use error)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "subtitle"
            },
            "error": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Error message of the field, shown with an icon under the drop zone and set as the input's aria-invalid state.\nUse it for server or business validation; pair with a reason the user can act on; avoid color-only feedback."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "error"
            },
            "multiple": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "If true, the user can select several files, added to the list. Without it, a new file replaces the current one.\nUse for attachments; pair with maxFiles; avoid it when the backend takes a single file."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "multiple"
            },
            "accept": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Accepted types, as in the native accept attribute (\".pdf,image/*\"). Filters the picker and rejects other dropped\nfiles. Use it for MIME types or extensions; pair with subtitle to tell the rule; avoid it with dataAccept."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "accept"
            },
            "dataAccept": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string[] | string",
                    "resolved": "string | string[]",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Accepted extensions as an array or a JSON string ('[\".pdf\", \".png\"]'). Takes precedence over accept. Use it to\nkeep the bds-upload contract; pair with subtitle; avoid MIME types here (use accept)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-accept",
                "defaultValue": "[]"
            },
            "dtInputFiles": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Value of the data-test attribute of the native file input. Use in automated tests; avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "dt-input-files",
                "defaultValue": "null"
            },
            "dtLabelAddFile": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Value of the data-test attribute of the drop zone label. Use in automated tests; avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "dt-label-add-file",
                "defaultValue": "null"
            },
            "dtButtonDelete": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Prefix of the data-test attribute of each remove button, followed by \"-<index>\". Use in automated tests; avoid\nstyling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "dt-button-delete",
                "defaultValue": "null"
            },
            "showListPreview": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "If true (default), shows the list of selected files above the drop zone. Use false when the app shows the\nfiles elsewhere; pair with uaiUploadChange; avoid hiding it without another way to remove a file."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-list-preview",
                "defaultValue": "true"
            },
            "listLayout": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiUploadListLayout",
                    "resolved": "\"image\" | \"list\"",
                    "references": {
                        "UaiUploadListLayout": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-upload/uai-upload.tsx",
                            "id": "src/components/uai-upload/uai-upload.tsx::UaiUploadListLayout"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Look of the attachments above the drop zone, side by side in a row that scrolls sideways, with faded edges while\nthere is more to scroll: 'list' (default) shows a small thumbnail or icon beside the name; 'image' shows a card\nwith a large thumbnail on top. Use 'image' when the files are mostly images; pair with showListPreview; avoid\n'image' for documents, where the large area would only hold an icon."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "list-layout",
                "defaultValue": "'list'"
            },
            "name": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Name used in the submitted form data: each file is appended under this name. Without a name, the files are not\nsubmitted. Use the field name the backend expects; pair with a native form; avoid it when uploading on select."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "name"
            },
            "disabled": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "If true, the drop zone, the picker and the remove buttons are disabled, and the files are not submitted. A\ndisabled fieldset has the same effect. Use while the field does not apply; avoid it during an upload in progress."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "disabled",
                "defaultValue": "false"
            },
            "required": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "If true, a form with no file selected is not submitted and the field shows requiredErrorMessage. Use for\nmandatory attachments; pair with titleName stating it; avoid it without a form."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "required",
                "defaultValue": "false"
            },
            "maxFileSize": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Maximum size of each file, in bytes. Larger files are rejected with sizeErrorMessage. Use the backend limit; pair\nwith subtitle to tell the limit; avoid limits the backend does not enforce."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max-file-size"
            },
            "maxFiles": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Maximum number of files with multiple. Files beyond the limit are rejected with maxFilesErrorMessage. Use the\nbackend limit; pair with subtitle; avoid it without multiple (a single file is always the limit)."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max-files"
            },
            "dropOrClickText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Instruction inside the drop zone. Overrides the language default. Use to adapt the instruction to the context."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "drop-or-click-text"
            },
            "dropHereText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Instruction shown while files are dragged over the drop zone. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "drop-here-text"
            },
            "uploadedText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Label after the file count (\"3 arquivos\"). It does not claim the files were sent, since each one has its own state. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "uploaded-text"
            },
            "formatErrorMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Message for a file of a type that is not accepted. Use {name} for the file name. Overrides the default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "format-error-message"
            },
            "sizeErrorMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Message for a file larger than maxFileSize. Use {name} and {max}. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "size-error-message"
            },
            "maxFilesErrorMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Message for files beyond maxFiles. Use {max}. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "max-files-error-message"
            },
            "requiredErrorMessage": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Message when required and no file is selected on submit. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "required-error-message"
            },
            "removeLabel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Accessible name of each remove button. Use {name} for the file name; avoid a label without it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "remove-label"
            },
            "addedText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Screen reader announcement when files are added. Use {names}. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "added-text"
            },
            "removedText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Screen reader announcement when files are removed. Use {names}. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "removed-text"
            },
            "uploadingText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Label of the uploading state of a file. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "uploading-text"
            },
            "processingText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Label of the processing state of a file. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "processing-text"
            },
            "doneText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Label of the done state of a file. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "done-text"
            },
            "failedText": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Label of the error state of a file, shown when setFileState has no message. Overrides the language default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "failed-text"
            }
        };
    }
    static get states() {
        return {
            "files": {},
            "statuses": {},
            "hover": {},
            "internalAccepts": {},
            "validationError": {},
            "announcement": {},
            "invalid": {},
            "disabledByForm": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiUploadChange",
                "name": "uaiUploadChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the list of files changes: files added, removed or cleared by a form reset. detail: { value: File[] }\nwith the whole list. Same payload as bdsUploadChange. Use it to keep the files in the app state."
                },
                "complexType": {
                    "original": "UaiUploadEventDetail",
                    "resolved": "UaiUploadEventDetail",
                    "references": {
                        "UaiUploadEventDetail": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-upload/uai-upload.tsx",
                            "id": "src/components/uai-upload/uai-upload.tsx::UaiUploadEventDetail"
                        }
                    }
                }
            }, {
                "method": "uaiUploadDelete",
                "name": "uaiUploadDelete",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when files are removed, before uaiUploadChange. detail: { value: File[] } with the removed files. Same\npayload as bdsUploadDelete. Use it to cancel an upload in progress."
                },
                "complexType": {
                    "original": "UaiUploadEventDetail",
                    "resolved": "UaiUploadEventDetail",
                    "references": {
                        "UaiUploadEventDetail": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-upload/uai-upload.tsx",
                            "id": "src/components/uai-upload/uai-upload.tsx::UaiUploadEventDetail"
                        }
                    }
                }
            }];
    }
    static get methods() {
        return {
            "deleteFile": {
                "complexType": {
                    "signature": "(index: number) => Promise<void>",
                    "parameters": [{
                            "name": "index",
                            "type": "number",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Removes the file at index, emitting uaiUploadDelete and uaiUploadChange. Use for a remove action outside the\nlist; pair with uaiUploadDelete to cancel its upload.",
                    "tags": []
                }
            },
            "deleteAllFiles": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Removes every file, emitting uaiUploadDelete with all of them and uaiUploadChange with an empty list. Use to\nclear the field after a successful submit.",
                    "tags": []
                }
            },
            "setFileState": {
                "complexType": {
                    "signature": "(index: number, state: UaiUploadFileState, progress?: number, message?: string) => Promise<void>",
                    "parameters": [{
                            "name": "index",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "state",
                            "type": "\"error\" | \"idle\" | \"uploading\" | \"processing\" | \"done\"",
                            "docs": ""
                        }, {
                            "name": "progress",
                            "type": "number",
                            "docs": ""
                        }, {
                            "name": "message",
                            "type": "string",
                            "docs": ""
                        }],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        },
                        "UaiUploadFileState": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-upload/uai-upload.tsx",
                            "id": "src/components/uai-upload/uai-upload.tsx::UaiUploadFileState"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Sets the state of the file at index: 'idle', 'uploading', 'processing', 'error' or 'done'. progress (0 to 100)\nis shown as a percentage next to the status text; message is the reason shown with 'error'. Use it when the app uploads each file on select;\npair with uaiUploadChange; avoid it for form submission without upload. A file that is uploading or processing is\nshown first in the list; index is always its position in the files of uaiUploadChange.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "showListPreview",
                "methodName": "showListPreviewChanged"
            }, {
                "propName": "dataAccept",
                "methodName": "dataAcceptChanged"
            }, {
                "propName": "error",
                "methodName": "errorChanged"
            }, {
                "propName": "files",
                "methodName": "formValueChanged"
            }, {
                "propName": "name",
                "methodName": "formValueChanged"
            }, {
                "propName": "disabled",
                "methodName": "formValueChanged"
            }, {
                "propName": "disabledByForm",
                "methodName": "formValueChanged"
            }, {
                "propName": "required",
                "methodName": "validityChanged"
            }, {
                "propName": "language",
                "methodName": "validityChanged"
            }, {
                "propName": "requiredErrorMessage",
                "methodName": "validityChanged"
            }];
    }
    static get listeners() {
        return [{
                "name": "invalid",
                "method": "onInvalid",
                "target": undefined,
                "capture": false,
                "passive": false
            }];
    }
    static get attachInternalsMemberName() { return "internals"; }
}

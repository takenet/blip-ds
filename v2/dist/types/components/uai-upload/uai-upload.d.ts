import { EventEmitter } from '../../stencil-public-runtime';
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
export declare class UaiUpload {
    el: HTMLElement;
    internals: ElementInternals;
    files: File[];
    statuses: FileStatus[];
    hover: boolean;
    internalAccepts: string[];
    validationError: string;
    announcement: string;
    invalid: boolean;
    disabledByForm: boolean;
    private inputElement?;
    private formControl?;
    private formValueDirty;
    private validityDirty;
    private dragDepth;
    private pendingFocus;
    private focusedRemove;
    private revealLoading;
    private fileKeys;
    private nextFileKey;
    private previews;
    private listElement?;
    private resizeObserver?;
    private readonly fieldId;
    /**
     * Language of the default texts: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair
     * with the *Text and *ErrorMessage props to override defaults; avoid other values, which fall back to 'pt_BR' with a console warning.
     */
    language?: UaiUploadLanguage;
    /**
     * Title of the drop zone, part of the accessible name of the file input. Use a short noun phrase ("Comprovantes");
     * pair with subtitle for the rules; avoid repeating the instruction text.
     */
    titleName: string;
    /**
     * Supporting text under the title, announced as the description of the file input. Use it for the accepted types
     * and limits ("PDF ou PNG, até 5 MB"); pair with accept and maxFileSize; avoid error messages here (use error).
     */
    subtitle: string;
    /**
     * Error message of the field, shown with an icon under the drop zone and set as the input's aria-invalid state.
     * Use it for server or business validation; pair with a reason the user can act on; avoid color-only feedback.
     */
    error: string;
    /**
     * If true, the user can select several files, added to the list. Without it, a new file replaces the current one.
     * Use for attachments; pair with maxFiles; avoid it when the backend takes a single file.
     */
    multiple: boolean;
    /**
     * Accepted types, as in the native accept attribute (".pdf,image/*"). Filters the picker and rejects other dropped
     * files. Use it for MIME types or extensions; pair with subtitle to tell the rule; avoid it with dataAccept.
     */
    accept: string;
    /**
     * Accepted extensions as an array or a JSON string ('[".pdf", ".png"]'). Takes precedence over accept. Use it to
     * keep the bds-upload contract; pair with subtitle; avoid MIME types here (use accept).
     */
    dataAccept: string[] | string;
    /**
     * Value of the data-test attribute of the native file input. Use in automated tests; avoid styling by it.
     */
    dtInputFiles?: string;
    /**
     * Value of the data-test attribute of the drop zone label. Use in automated tests; avoid styling by it.
     */
    dtLabelAddFile?: string;
    /**
     * Prefix of the data-test attribute of each remove button, followed by "-<index>". Use in automated tests; avoid
     * styling by it.
     */
    dtButtonDelete?: string;
    /**
     * If true (default), shows the list of selected files above the drop zone. Use false when the app shows the
     * files elsewhere; pair with uaiUploadChange; avoid hiding it without another way to remove a file.
     */
    showListPreview?: boolean;
    /**
     * Look of the attachments above the drop zone, side by side in a row that scrolls sideways, with faded edges while
     * there is more to scroll: 'list' (default) shows a small thumbnail or icon beside the name; 'image' shows a card
     * with a large thumbnail on top. Use 'image' when the files are mostly images; pair with showListPreview; avoid
     * 'image' for documents, where the large area would only hold an icon.
     */
    listLayout?: UaiUploadListLayout;
    /**
     * Name used in the submitted form data: each file is appended under this name. Without a name, the files are not
     * submitted. Use the field name the backend expects; pair with a native form; avoid it when uploading on select.
     */
    name?: string;
    /**
     * If true, the drop zone, the picker and the remove buttons are disabled, and the files are not submitted. A
     * disabled fieldset has the same effect. Use while the field does not apply; avoid it during an upload in progress.
     */
    disabled: boolean;
    /**
     * If true, a form with no file selected is not submitted and the field shows requiredErrorMessage. Use for
     * mandatory attachments; pair with titleName stating it; avoid it without a form.
     */
    required: boolean;
    /**
     * Maximum size of each file, in bytes. Larger files are rejected with sizeErrorMessage. Use the backend limit; pair
     * with subtitle to tell the limit; avoid limits the backend does not enforce.
     */
    maxFileSize?: number;
    /**
     * Maximum number of files with multiple. Files beyond the limit are rejected with maxFilesErrorMessage. Use the
     * backend limit; pair with subtitle; avoid it without multiple (a single file is always the limit).
     */
    maxFiles?: number;
    /** Instruction inside the drop zone. Overrides the language default. Use to adapt the instruction to the context. */
    dropOrClickText?: string;
    /** Instruction shown while files are dragged over the drop zone. Overrides the language default. */
    dropHereText?: string;
    /** Label after the file count ("3 arquivos"). It does not claim the files were sent, since each one has its own state. Overrides the language default. */
    uploadedText?: string;
    /** Message for a file of a type that is not accepted. Use {name} for the file name. Overrides the default. */
    formatErrorMessage?: string;
    /** Message for a file larger than maxFileSize. Use {name} and {max}. Overrides the language default. */
    sizeErrorMessage?: string;
    /** Message for files beyond maxFiles. Use {max}. Overrides the language default. */
    maxFilesErrorMessage?: string;
    /** Message when required and no file is selected on submit. Overrides the language default. */
    requiredErrorMessage?: string;
    /** Accessible name of each remove button. Use {name} for the file name; avoid a label without it. */
    removeLabel?: string;
    /** Screen reader announcement when files are added. Use {names}. Overrides the language default. */
    addedText?: string;
    /** Screen reader announcement when files are removed. Use {names}. Overrides the language default. */
    removedText?: string;
    /** Label of the uploading state of a file. Overrides the language default. */
    uploadingText?: string;
    /** Label of the processing state of a file. Overrides the language default. */
    processingText?: string;
    /** Label of the done state of a file. Overrides the language default. */
    doneText?: string;
    /** Label of the error state of a file, shown when setFileState has no message. Overrides the language default. */
    failedText?: string;
    /**
     * Emitted when the list of files changes: files added, removed or cleared by a form reset. detail: { value: File[] }
     * with the whole list. Same payload as bdsUploadChange. Use it to keep the files in the app state.
     */
    uaiUploadChange: EventEmitter<UaiUploadEventDetail>;
    /**
     * Emitted when files are removed, before uaiUploadChange. detail: { value: File[] } with the removed files. Same
     * payload as bdsUploadDelete. Use it to cancel an upload in progress.
     */
    uaiUploadDelete: EventEmitter<UaiUploadEventDetail>;
    /**
     * Removes the file at index, emitting uaiUploadDelete and uaiUploadChange. Use for a remove action outside the
     * list; pair with uaiUploadDelete to cancel its upload.
     */
    deleteFile(index: number): Promise<void>;
    /**
     * Removes every file, emitting uaiUploadDelete with all of them and uaiUploadChange with an empty list. Use to
     * clear the field after a successful submit.
     */
    deleteAllFiles(): Promise<void>;
    /**
     * Sets the state of the file at index: 'idle', 'uploading', 'processing', 'error' or 'done'. progress (0 to 100)
     * is shown as a percentage next to the status text; message is the reason shown with 'error'. Use it when the app uploads each file on select;
     * pair with uaiUploadChange; avoid it for form submission without upload. A file that is uploading or processing is
     * shown first in the list; index is always its position in the files of uaiUploadChange.
     */
    setFileState(index: number, state: UaiUploadFileState, progress?: number, message?: string): Promise<void>;
    protected showListPreviewChanged(): void;
    protected dataAcceptChanged(): void;
    protected errorChanged(value: string): void;
    protected onInvalid(): void;
    componentWillLoad(): void;
    protected formValueChanged(): void;
    protected validityChanged(): void;
    componentWillRender(): void;
    componentDidRender(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    formResetCallback(): void;
    formDisabledCallback(disabled: boolean): void;
    private get effectiveDisabled();
    private get resolvedLanguage();
    private text;
    private formatSize;
    private announce;
    private removeFiles;
    private acceptRules;
    private accepts;
    /** Validates the incoming files, adds the accepted ones and reports the rejected ones. */
    private addFiles;
    private syncForm;
    private revokePreview;
    private preview;
    private iconFor;
    private describe;
    private onDragEnter;
    private onDragOver;
    private onDragLeave;
    private onDrop;
    private onInputChange;
    private onInputKeyDown;
    private onRemove;
    /** After a removal from the list, focus moves to the remove button now at that position, or to the input. */
    private restoreFocus;
    /**
     * Fades the physical edges (left, right) of the list that still hide attachments. Set as an attribute, outside the
     * render, so scrolling does not re-render the list. In RTL, scrollLeft runs from -max to 0.
     */
    private updateFade;
    /** Files being sent come first, so they are never hidden at the end of the row. Only the display order changes. */
    private displayOrder;
    /**
     * Keeps the files being sent in view: scrolls the row back to the start when one begins to load, and holds it there
     * when one finishes and others remain, since scroll snapping would follow the finished file to its place. Does
     * nothing while the keyboard is on one of the items.
     */
    private revealLoadingFile;
    private fileKey;
    private renderItem;
    render(): any;
}
export {};

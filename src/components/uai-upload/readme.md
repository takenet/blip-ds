# uai-upload

<!-- Auto Generated Below -->


## Overview

File upload with a drop zone and a list of the selected files. Use it to attach one or more files to a form:
drag and drop or choose with the native file picker, with type, size and count limits. Pair it with a form `name`
and, for files sent right away, `setFileState` to show the progress of each file. Avoid it for a single image that
becomes an avatar (use uai-avatar upload). Wrap the app in UaiThemeProvider.

## Properties

| Property               | Attribute                 | Description                                                                                                                                                                                                                                                                                                                                                                                                         | Type                            | Default     |
| ---------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ----------- |
| `accept`               | `accept`                  | Accepted types, as in the native accept attribute (".pdf,image/*"). Filters the picker and rejects other dropped files. Use it for MIME types or extensions; pair with subtitle to tell the rule; avoid it with dataAccept.                                                                                                                                                                                         | `string`                        | `undefined` |
| `addedText`            | `added-text`              | Screen reader announcement when files are added. Use {names}. Overrides the language default.                                                                                                                                                                                                                                                                                                                       | `string`                        | `undefined` |
| `dataAccept`           | `data-accept`             | Accepted extensions as an array or a JSON string ('[".pdf", ".png"]'). Takes precedence over accept. Use it to keep the bds-upload contract; pair with subtitle; avoid MIME types here (use accept).                                                                                                                                                                                                                | `string \| string[]`            | `[]`        |
| `disabled`             | `disabled`                | If true, the drop zone, the picker and the remove buttons are disabled, and the files are not submitted. A disabled fieldset has the same effect. Use while the field does not apply; avoid it during an upload in progress.                                                                                                                                                                                        | `boolean`                       | `false`     |
| `doneText`             | `done-text`               | Label of the done state of a file. Overrides the language default.                                                                                                                                                                                                                                                                                                                                                  | `string`                        | `undefined` |
| `dropHereText`         | `drop-here-text`          | Instruction shown while files are dragged over the drop zone. Overrides the language default.                                                                                                                                                                                                                                                                                                                       | `string`                        | `undefined` |
| `dropOrClickText`      | `drop-or-click-text`      | Instruction inside the drop zone. Overrides the language default. Use to adapt the instruction to the context.                                                                                                                                                                                                                                                                                                      | `string`                        | `undefined` |
| `dtButtonDelete`       | `dt-button-delete`        | Prefix of the data-test attribute of each remove button, followed by "-<index>". Use in automated tests; avoid styling by it.                                                                                                                                                                                                                                                                                       | `string`                        | `null`      |
| `dtInputFiles`         | `dt-input-files`          | Value of the data-test attribute of the native file input. Use in automated tests; avoid styling by it.                                                                                                                                                                                                                                                                                                             | `string`                        | `null`      |
| `dtLabelAddFile`       | `dt-label-add-file`       | Value of the data-test attribute of the drop zone label. Use in automated tests; avoid styling by it.                                                                                                                                                                                                                                                                                                               | `string`                        | `null`      |
| `error`                | `error`                   | Error message of the field, shown with an icon under the drop zone and set as the input's aria-invalid state. Use it for server or business validation; pair with a reason the user can act on; avoid color-only feedback.                                                                                                                                                                                          | `string`                        | `undefined` |
| `failedText`           | `failed-text`             | Label of the error state of a file, shown when setFileState has no message. Overrides the language default.                                                                                                                                                                                                                                                                                                         | `string`                        | `undefined` |
| `formatErrorMessage`   | `format-error-message`    | Message for a file of a type that is not accepted. Use {name} for the file name. Overrides the default.                                                                                                                                                                                                                                                                                                             | `string`                        | `undefined` |
| `language`             | `language`                | Language of the default texts: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair with the *Text and *ErrorMessage props to override defaults; avoid other values, which fall back to 'pt_BR' with a console warning.                                                                                                                                                                   | `"en_US" \| "es_ES" \| "pt_BR"` | `'pt_BR'`   |
| `listLayout`           | `list-layout`             | Look of the attachments above the drop zone, side by side in a row that scrolls sideways, with faded edges while there is more to scroll: 'list' (default) shows a small thumbnail or icon beside the name; 'image' shows a card with a large thumbnail on top. Use 'image' when the files are mostly images; pair with showListPreview; avoid 'image' for documents, where the large area would only hold an icon. | `"image" \| "list"`             | `'list'`    |
| `maxFileSize`          | `max-file-size`           | Maximum size of each file, in bytes. Larger files are rejected with sizeErrorMessage. Use the backend limit; pair with subtitle to tell the limit; avoid limits the backend does not enforce.                                                                                                                                                                                                                       | `number`                        | `undefined` |
| `maxFiles`             | `max-files`               | Maximum number of files with multiple. Files beyond the limit are rejected with maxFilesErrorMessage. Use the backend limit; pair with subtitle; avoid it without multiple (a single file is always the limit).                                                                                                                                                                                                     | `number`                        | `undefined` |
| `maxFilesErrorMessage` | `max-files-error-message` | Message for files beyond maxFiles. Use {max}. Overrides the language default.                                                                                                                                                                                                                                                                                                                                       | `string`                        | `undefined` |
| `multiple`             | `multiple`                | If true, the user can select several files, added to the list. Without it, a new file replaces the current one. Use for attachments; pair with maxFiles; avoid it when the backend takes a single file.                                                                                                                                                                                                             | `boolean`                       | `undefined` |
| `name`                 | `name`                    | Name used in the submitted form data: each file is appended under this name. Without a name, the files are not submitted. Use the field name the backend expects; pair with a native form; avoid it when uploading on select.                                                                                                                                                                                       | `string`                        | `undefined` |
| `processingText`       | `processing-text`         | Label of the processing state of a file. Overrides the language default.                                                                                                                                                                                                                                                                                                                                            | `string`                        | `undefined` |
| `removeLabel`          | `remove-label`            | Accessible name of each remove button. Use {name} for the file name; avoid a label without it.                                                                                                                                                                                                                                                                                                                      | `string`                        | `undefined` |
| `removedText`          | `removed-text`            | Screen reader announcement when files are removed. Use {names}. Overrides the language default.                                                                                                                                                                                                                                                                                                                     | `string`                        | `undefined` |
| `required`             | `required`                | If true, a form with no file selected is not submitted and the field shows requiredErrorMessage. Use for mandatory attachments; pair with titleName stating it; avoid it without a form.                                                                                                                                                                                                                            | `boolean`                       | `false`     |
| `requiredErrorMessage` | `required-error-message`  | Message when required and no file is selected on submit. Overrides the language default.                                                                                                                                                                                                                                                                                                                            | `string`                        | `undefined` |
| `showListPreview`      | `show-list-preview`       | If true (default), shows the list of selected files above the drop zone. Use false when the app shows the files elsewhere; pair with uaiUploadChange; avoid hiding it without another way to remove a file.                                                                                                                                                                                                         | `boolean`                       | `true`      |
| `sizeErrorMessage`     | `size-error-message`      | Message for a file larger than maxFileSize. Use {name} and {max}. Overrides the language default.                                                                                                                                                                                                                                                                                                                   | `string`                        | `undefined` |
| `subtitle`             | `subtitle`                | Supporting text under the title, announced as the description of the file input. Use it for the accepted types and limits ("PDF ou PNG, até 5 MB"); pair with accept and maxFileSize; avoid error messages here (use error).                                                                                                                                                                                        | `string`                        | `undefined` |
| `titleName`            | `title-name`              | Title of the drop zone, part of the accessible name of the file input. Use a short noun phrase ("Comprovantes"); pair with subtitle for the rules; avoid repeating the instruction text.                                                                                                                                                                                                                            | `string`                        | `undefined` |
| `uploadedText`         | `uploaded-text`           | Label after the file count ("3 arquivos"). It does not claim the files were sent, since each one has its own state. Overrides the language default.                                                                                                                                                                                                                                                                 | `string`                        | `undefined` |
| `uploadingText`        | `uploading-text`          | Label of the uploading state of a file. Overrides the language default.                                                                                                                                                                                                                                                                                                                                             | `string`                        | `undefined` |


## Events

| Event             | Description                                                                                                                                                                                                         | Type                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `uaiUploadChange` | Emitted when the list of files changes: files added, removed or cleared by a form reset. detail: { value: File[] } with the whole list. Same payload as bdsUploadChange. Use it to keep the files in the app state. | `CustomEvent<UaiUploadEventDetail>` |
| `uaiUploadDelete` | Emitted when files are removed, before uaiUploadChange. detail: { value: File[] } with the removed files. Same payload as bdsUploadDelete. Use it to cancel an upload in progress.                                  | `CustomEvent<UaiUploadEventDetail>` |


## Methods

### `deleteAllFiles() => Promise<void>`

Removes every file, emitting uaiUploadDelete with all of them and uaiUploadChange with an empty list. Use to
clear the field after a successful submit.

#### Returns

Type: `Promise<void>`



### `deleteFile(index: number) => Promise<void>`

Removes the file at index, emitting uaiUploadDelete and uaiUploadChange. Use for a remove action outside the
list; pair with uaiUploadDelete to cancel its upload.

#### Parameters

| Name    | Type     | Description |
| ------- | -------- | ----------- |
| `index` | `number` |             |

#### Returns

Type: `Promise<void>`



### `setFileState(index: number, state: UaiUploadFileState, progress?: number, message?: string) => Promise<void>`

Sets the state of the file at index: 'idle', 'uploading', 'processing', 'error' or 'done'. progress (0 to 100)
is shown as a percentage next to the status text; message is the reason shown with 'error'. Use it when the app uploads each file on select;
pair with uaiUploadChange; avoid it for form submission without upload. A file that is uploading or processing is
shown first in the list; index is always its position in the files of uaiUploadChange.

#### Parameters

| Name       | Type                                                         | Description |
| ---------- | ------------------------------------------------------------ | ----------- |
| `index`    | `number`                                                     |             |
| `state`    | `"error" \| "idle" \| "uploading" \| "processing" \| "done"` |             |
| `progress` | `number`                                                     |             |
| `message`  | `string`                                                     |             |

#### Returns

Type: `Promise<void>`




## Shadow Parts

| Part         | Description                                                                             |
| ------------ | --------------------------------------------------------------------------------------- |
| `"counter"`  | The count of files, shown with `multiple` and more than one file.                       |
| `"dropzone"` | The drop zone: the label that wraps the native file input, with the icon and the texts. |
| `"input"`    | The native `input type="file"`, which holds the focus and opens the file picker.        |
| `"item"`     | One file of the list. Carries the `item--<state>` class.                                |
| `"list"`     | The list of selected files.                                                             |
| `"message"`  | The field error message (the `error` prop, a rejected file or a missing required file). |


## CSS Custom Properties

| Name                      | Description                                                                               |
| ------------------------- | ----------------------------------------------------------------------------------------- |
| `--uai-upload-card-width` | Width of each card with list-layout="image". Defaults to two and a half times sizing/3xl. |
| `--uai-upload-item-width` | Maximum width of each attachment with list-layout="list". Defaults to width/panel.        |
| `--uai-upload-width`      | Width of the field. Defaults to the full width of the container.                          |


## Dependencies

### Depends on

- [uai-icon](../uai-icon)
- [uai-spinner](../uai-spinner)
- [uai-typo](../uai-typo)
- [uai-icon-button](../uai-icon-button)

### Graph
```mermaid
graph TD;
  uai-upload --> uai-icon
  uai-upload --> uai-spinner
  uai-upload --> uai-typo
  uai-upload --> uai-icon-button
  uai-icon-button --> uai-spinner
  uai-icon-button --> uai-icon
  style uai-upload fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*

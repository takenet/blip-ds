import { EventEmitter } from '../../stencil-public-runtime';
/**
 * Conversational multiline composer for AI chat modules (such as Blip Brain).
 * Unifies the editable textarea, leading actions slot, and adaptive send button inside a single radius/xl container.
 * Wrap the app in UaiThemeProvider.
 *
 * @slot actions-left - Leading controls inside the bottom bar (e.g. attach button, mode selector).
 * @part container - The unified composer box with border and focus ring.
 * @part textarea - The native multiline textarea element.
 * @part actions - The internal bottom action bar.
 * @part message - The helper or error message below the composer.
 */
export declare class UaiTextareaChat {
    private nativeTextarea?;
    private readonly textareaId;
    private focused;
    /** Optional visible label above the composer. When omitted in chat, provide ariaLabel. */
    label?: string;
    /** Placeholder shown while empty. */
    placeholder?: string;
    /** Current text value. */
    value?: string;
    /** Helper or privacy caption shown below the composer when danger is false. */
    helperMessage?: string;
    /** Error message shown below the composer when danger is true. */
    errorMessage?: string;
    /** Enables error styling and displays errorMessage. */
    danger: boolean;
    /** Disables the textarea and internal actions. */
    disabled: boolean;
    /** Number of initial visible rows. */
    rows: number;
    /** Shows the trailing send icon button. */
    showSend: boolean;
    /** Accessible label for the send button. */
    sendLabel: string;
    /** Accessible label for the textarea when label is omitted. */
    ariaLabel: string;
    /** Test selector applied to the native textarea. */
    dataTest?: string;
    /** Emitted on every input event with the latest value. */
    uaiInput: EventEmitter<{
        value: string;
    }>;
    /** Emitted when the user submits via Enter or the send button while value has non-whitespace text. */
    uaiSubmit: EventEmitter<{
        value: string;
    }>;
    /** Focuses the internal textarea. */
    setFocus(): Promise<void>;
    private get canSend();
    private handleInput;
    private handleKeyDown;
    private submit;
    render(): HTMLElement;
}

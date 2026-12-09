import { EventEmitter } from '../../stencil-public-runtime';
export type UaiDialogVariant = 'system' | 'info' | 'success' | 'warning' | 'error';
/**
 * Feedback and confirmation dialog with a semantic header, concise message and action buttons.
 * Built on the native dialog in modal mode: focus moves into it, stays trapped inside, the background becomes inert and focus returns on close.
 * Use for confirmations, alerts and short decisions; pair with uai-button in the actions slot and UaiThemeProvider;
 * avoid it for long forms or rich content (use uai-modal) or non-blocking notices (use uai-banner or uai-toast).
 *
 * @slot - Body content of the dialog. Falls back to the message prop when empty.
 * @slot actions - Footer actions aligned to the end, typically one outline uai-button and one solid uai-button.
 * @part dialog - The full-screen native dialog container with the backdrop.
 * @part panel - The dialog surface card.
 * @part header - The semantic tinted header with icon and title.
 * @part icon - The header status icon.
 * @part title - The header heading text.
 * @part body - The message area.
 * @part actions - The footer actions container.
 */
export declare class UaiDialog {
    el: HTMLElement;
    /** Semantic variant of the header: system, info, success, warning or error. Use the one that matches the consequence; avoid color alone to convey meaning. */
    variant?: UaiDialogVariant;
    /** Short one-line title shown in the header. Also names the dialog for assistive technology; avoid multi-line headings. */
    heading?: string;
    /** Concise body text (up to three lines) explaining the context or consequence. Overridden when default slot content is provided. */
    message?: string;
    /** Optional icon name overriding the default icon for the variant. Use a UAI icon name; omit to keep the semantic default. */
    icon?: string;
    /** Opens or closes the dialog. Use for declarative control; pair with uaiDialogChanged; avoid toggling it on every render. */
    open?: boolean;
    /** Closes the dialog when the backdrop is clicked. Use false when the person must pick an explicit action. */
    outzoneClose?: boolean;
    /** Closes the dialog when Escape is pressed. Use false only for mandatory choices; pair with outzoneClose false. */
    escapeClose?: boolean;
    /** Accessible name of the dialog when no heading is provided. Use a short sentence; omit when heading is set. */
    label?: string;
    /** Test selector on the dialog panel. Use for automation; pair with semantic queries; avoid styling by it. */
    dataTest?: string;
    /** Test selector on the backdrop. Use for automation; pair with semantic queries; avoid styling by it. */
    dtOutzone?: string;
    /** Emitted when the dialog opens or closes. Use to sync external state; avoid duplicate handlers. */
    uaiDialogChanged: EventEmitter<{
        dialogStatus: 'opened' | 'closed';
    }>;
    /** Opens the dialog when closed and closes it when open. Use for imperative control; pair with uaiDialogChanged. */
    toggle(): Promise<void>;
    /** Tracks whether the actions slot has content so the footer collapses cleanly when empty. */
    hasActions: boolean;
    private dialogEl?;
    private scrollLocked;
    protected openChanged(): void;
    protected variantChanged(): void;
    connectedCallback(): void;
    componentWillLoad(): void;
    componentDidRender(): void;
    disconnectedCallback(): void;
    private warnVariant;
    private syncScrollLock;
    private releaseScrollLock;
    private setOpen;
    private syncNativeDialog;
    private hasActionsInLightDom;
    private onActionsSlotChange;
    private onCancel;
    private onNativeClose;
    private onOutzoneClick;
    render(): HTMLElement;
}

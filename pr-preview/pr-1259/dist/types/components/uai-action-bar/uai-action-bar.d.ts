import { EventEmitter } from '../../stencil-public-runtime';
export type UaiActionBarPosition = 'floating' | 'docked';
/**
 * Adaptive action bar for long forms and multi-step flows. Floats fixed at the bottom of the viewport while content
 * remains below, and docks seamlessly into its reserved footer container at the end of the paper.
 * Wrap the app in UaiThemeProvider.
 *
 * @slot actions - Optional custom trailing action controls replacing the default secondary/primary buttons.
 * @slot status - Optional custom status content between the cancel action and trailing buttons.
 * @part bar - The visible action bar surface.
 * @part actions - The trailing actions container.
 */
export declare class UaiActionBar {
    el: HTMLElement;
    private autoPosition;
    private fixedBounds;
    private shaking;
    private barEl?;
    private scrollTarget?;
    private resizeObserver?;
    /** Explicit position override: 'floating' or 'docked'. Omit to enable automatic scroll-based docking. */
    position?: UaiActionBarPosition;
    /** Shows the leading ghost cancel button. */
    showCancel: boolean;
    /** Label of the leading cancel button. */
    cancelLabel: string;
    /** Warning text shown in feedback/error color when required fields are missing. */
    requirementText?: string;
    /** Secondary metadata text such as last updated date. */
    updatedText?: string;
    /** Shows the saving spinner and savingText in a polite live region. */
    saving: boolean;
    /** Label shown alongside the spinner while saving is true. */
    savingText: string;
    /** Shows the secondary outline button before the primary action. */
    showSecondaryAction: boolean;
    /** Label of the secondary outline button. */
    secondaryLabel: string;
    /** Label of the primary solid button. */
    primaryLabel: string;
    /** Disables the primary action button. */
    primaryDisabled: boolean;
    /** CSS selector of the scroll container to observe when docking automatically. Defaults to window. */
    scrollContainer?: string;
    /** Test selector applied to the action bar surface. */
    dataTest?: string;
    /** Emitted when the cancel button is clicked. */
    uaiCancel: EventEmitter<void>;
    /** Emitted when the secondary action button is clicked. */
    uaiSecondaryAction: EventEmitter<void>;
    /** Emitted when the primary action button is clicked. */
    uaiPrimaryAction: EventEmitter<void>;
    protected positionChanged(): void;
    protected scrollContainerChanged(): void;
    protected requirementTextChanged(newValue?: string, oldValue?: string): void;
    /** Triggers a brief horizontal shake animation on the action bar to draw attention to missing requirements. */
    shake(): Promise<void>;
    componentDidLoad(): void;
    disconnectedCallback(): void;
    private get effectivePosition();
    private attachScrollListeners;
    private detachScrollListeners;
    private syncScrollState;
    render(): HTMLElement;
}

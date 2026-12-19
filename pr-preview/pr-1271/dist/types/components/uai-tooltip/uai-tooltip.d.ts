export type UaiTooltipPositionType = 'top-center' | 'top-left' | 'top-right' | 'left-center' | 'left-top' | 'left-bottom' | 'bottom-center' | 'bottom-right' | 'bottom-left' | 'right-center' | 'right-top' | 'right-bottom';
/**
 * Short supplementary text shown on hover or keyboard focus of the wrapped element.
 * Use for brief hints; pair with UaiThemeProvider; avoid essential information or interactive content.
 *
 * The tip opens in the top layer (Popover API; `position: fixed` where it is missing), in a layer laid over the
 * wrapped element, so a container that scrolls or clips (`overflow`) around it does not cut it.
 *
 * @slot - The element that triggers the tooltip.
 * @part tip - The floating tooltip container.
 */
export declare class UaiTooltip {
    el: HTMLElement;
    isVisible: boolean;
    textVerify: string;
    maxWidthTooltip: string;
    private readonly tipId;
    private readonly usesPopover;
    private wrapper?;
    private layer?;
    private tip?;
    private frame;
    /** Whether the layer is open (in the top layer, or shown where the Popover API is missing). */
    private layerOpen;
    /** The wrapped element's box the layer was last laid over. */
    private placed?;
    /** Bumped by every open and close: a fade-out that ends after the tooltip reopened does not close it. */
    private closing;
    /** Tooltip text; <br> breaks the line. Use short hints; pair with the wrapped element; avoid essential information. */
    tooltipText: string;
    /** Prevents the tooltip from showing. Use when the wrapped element is unavailable; pair with explanatory text elsewhere. */
    disabled?: boolean;
    /** Placement relative to the wrapped element. Use the side with free space; avoid covering related content. */
    position: UaiTooltipPositionType;
    /** Maximum tooltip width as a CSS length. Defaults to the width/tooltip token; use for long text; avoid widths narrower than the content needs. */
    maxWidth?: string;
    /** Test selector on the trigger wrapper. Use for automation; pair with semantic queries. Avoid styling by it. */
    dataTest?: string;
    /** Shows the tooltip. Use for imperative control; pair with invisible. Avoid calling it while disabled. */
    visible(): Promise<void>;
    /** Hides the tooltip. Use for imperative control; pair with visible. Avoid leaving it open after the task ends. */
    invisible(): Promise<void>;
    tooltipTextChanged(): void;
    maxWidthChanged(): void;
    disabledChanged(): void;
    componentDidRender(): void;
    disconnectedCallback(): void;
    /** Lays the layer over the wrapped element, in viewport coordinates: the tip keeps its place around it. */
    private place;
    /**
     * While shown, the layer follows the wrapped element on every frame: a scroll anywhere (also inside a shadow root, as
     * a uai-modal's body, whose scroll does not reach the window), a resize, a reflow or an animation that moves it (a
     * modal opening). It only reads the element's box and writes when it moved; it stops when the tooltip closes.
     */
    private follow;
    private openLayer;
    private closeLayer;
    /**
     * The tip fades out before the layer closes: after the fade that is running ends (or is cancelled), at once when none
     * is (no transition, reduced motion, hidden before it was painted). It waits on the animations' own finish and cancel
     * events, not on promises: a page may replace Promise with a polyfill without allSettled (an older Portal), and the
     * layer would then stay open in the top layer.
     */
    private closeLayerAfterFade;
    /**
     * Escape closes the tooltip first and is used up there, as the top overlay (the same rule as UaiOverlay): a modal or
     * overlay below it closes on the next Escape.
     */
    private onDocumentKeyDown;
    componentWillLoad(): void;
    private setVisibility;
    render(): HTMLElement;
}

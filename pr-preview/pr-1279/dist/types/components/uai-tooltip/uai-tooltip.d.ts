export type UaiTooltipPositionType = 'top-center' | 'top-left' | 'top-right' | 'left-center' | 'left-top' | 'left-bottom' | 'bottom-center' | 'bottom-right' | 'bottom-left' | 'right-center' | 'right-top' | 'right-bottom';
/**
 * Short supplementary text shown on hover or keyboard focus of the wrapped element.
 * Use for brief hints; pair with UaiThemeProvider; avoid essential information or interactive content.
 *
 * The tip opens in the top layer (Popover API; `position: fixed` where it is missing), in a layer laid over the
 * wrapped element, so a container that scrolls or clips (`overflow`) around it does not cut it.
 *
 * The trigger in the slot (each slotted element or its first focusable descendant, without looking into the light DOM of
 * another component) is described by the tooltip text: the component keeps a hidden copy of the text in its light DOM
 * and adds its id to the trigger's `aria-describedby` (an id does not cross a shadow root). When the trigger is a
 * component (a uai-button), the element that gets the focus inside its shadow root gets the description through
 * `ariaDescribedByElements`. Other elements that get the focus in the slot are not described.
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
    /**
     * The tooltip text for assistive technologies, a hidden element in the light DOM: an IDREF does not cross a shadow
     * root, so the focusable element in the slot can only be described by an element in its own tree. It stays in the
     * slot (hidden): an element left out of every slot is not in the rendered tree and the browser does not read it.
     */
    private description?;
    /** Elements that got the description's id in their aria-describedby. */
    private readonly described;
    /** Elements inside a shadow root under the slot (a uai-button's inner button) that got it in ariaDescribedByElements. */
    private readonly reflected;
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
    componentDidLoad(): void;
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
    /** The description element, put back in the light DOM if the content around it was replaced. */
    private ensureDescription;
    /**
     * The triggers in the slot, in the light DOM: for each slotted element, itself or its first descendant that is
     * focusable or a component (see findTrigger).
     */
    private triggers;
    /** Whether an element is inside the shadow root of a trigger (also through nested shadow roots). */
    private insideTrigger;
    /** Points the focusable elements in the slot to the description; takes it away from them while disabled. */
    private describeTriggers;
    /**
     * Describes an element: by id when it is in the description's tree, by ariaDescribedByElements when it is inside a
     * shadow root under the slot (an element may point to one in an ancestor tree; the browser has to support it).
     */
    private describe;
    private removeToken;
    private undescribe;
    private unreflect;
    private onSlotChange;
    /**
     * The element that got the focus inside the shadow root of a trigger (the inner button of a uai-button) is described
     * from then on, until the trigger leaves the slot or the tooltip is disabled. Any other element that gets the focus in
     * the slot (a second button, an item of a dropdown panel) is left as it is.
     */
    private onFocusIn;
    private setVisibility;
    render(): HTMLElement;
}

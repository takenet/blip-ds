import { ComponentInterface } from '../../stencil-public-runtime';
export type UaiSpinnerVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'delete';
export type UaiSpinnerSize = 'extra-small' | 'small' | 'standard';
export type UaiSpinnerColor = 'main' | 'light' | 'content' | 'positive' | 'negative' | 'current';
export type UaiSpinnerShape = 'lines' | 'ring';
export type UaiSpinnerLanguage = 'pt_BR' | 'en_US' | 'es_ES';
/**
 * Loading indicator for a wait of unknown length. Replaces bds-loading-spinner with the same props, drawn in SVG
 * with UAI tokens. Use it inline next to a text, inside a button or badge, or centered in an area that is loading;
 * pair it with a visible text when the wait is long; avoid it for a known progress (use uai-progress-bar) unless the
 * percentage is a text beside it, as in uai-upload, or for the layout of content that is loading (use uai-skeleton).
 *
 * @part spinner - The status element that holds the drawing and the accessible label.
 */
export declare class UaiSpinner implements ComponentInterface {
    el: HTMLElement;
    /**
     * @deprecated Kept from bds-loading-spinner, where it never changed the drawing. Use color.
     */
    variant?: UaiSpinnerVariant;
    /**
     * Size: 'extra-small' (sizing/sm), 'small' (sizing/xl) or 'standard' (sizing/4xl, default, as in
     * bds-loading-spinner). Use 'extra-small' inline with text and in controls, 'standard' for an area that is loading;
     * pair with --uai-spinner-size to follow the size of an icon; avoid other values, which fall back to 'standard'.
     */
    size?: UaiSpinnerSize;
    /**
     * Color: 'main' (content/primary, default), 'light' (action/primary/foreground, on a primary action), 'content'
     * (content/inverse, on surface/inverse), 'positive' (feedback/success), 'negative' (feedback/error) or 'current'
     * (the text color around it). Use 'current' inside buttons, badges and links; pair the others with the surface
     * they name; avoid status colors without a text that says the status.
     */
    color?: UaiSpinnerColor;
    /**
     * Drawing: 'lines' (default, twelve strokes that fade behind the leading one) or 'ring' (an arc, the
     * bds-loading-spinner look). Use 'ring' inside buttons and where a component already shows rings; pair 'ring' with
     * --uai-spinner-track to show the full circle; avoid mixing both drawings on the same screen.
     */
    shape?: UaiSpinnerShape;
    /**
     * Accessible name announced by screen readers. Defaults to "Carregando", "Loading" or "Cargando" by language. Use
     * what is loading ("Carregando pedidos"); pair with language; avoid it with decorative.
     */
    label?: string;
    /**
     * Language of the default label: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair
     * with label to change the text; avoid other values, which fall back to 'pt_BR'.
     */
    language?: UaiSpinnerLanguage;
    /**
     * If true, the spinner is hidden from screen readers (no status role and no label). Use it when the parent
     * already says it is loading, such as a button with aria-busy or a visible "Salvando" text; avoid it when the
     * spinner is the only sign of the wait.
     */
    decorative: boolean;
    /**
     * Value of the data-test attribute of the status element. Use in automated tests; avoid styling by it.
     */
    dataTest?: string;
    private announce;
    private frame?;
    private cancelAnnouncement;
    protected onDecorativeChange(): void;
    disconnectedCallback(): void;
    connectedCallback(): void;
    componentDidRender(): void;
    private scheduleAnnouncement;
    componentWillLoad(): void;
    private get labelText();
    private renderDrawing;
    render(): any;
}

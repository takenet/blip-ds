import { EventEmitter } from '../../stencil-public-runtime';
import { colorsVariants, LoadingSpinnerVariant } from '../loading-spinner/loading-spinner';
export type UaiButtonVariant = 'solid' | 'outline' | 'text';
export type UaiButtonColor = 'primary' | 'content' | 'negative' | 'positive';
export type UaiButtonSize = 'compact' | 'short' | 'medium' | 'large';
export type UaiButtonType = 'button' | 'submit' | 'reset';
export type UaiButtonIconType = 'icon' | 'logo' | 'emoji';
export type UaiButtonIconTheme = 'outline' | 'solid';
export type UaiButtonJustifyContent = 'center' | 'space-between';
export type UaiButtonPosition = 'first' | 'middle' | 'last';
export type UaiButtonDirection = 'row' | 'column';
/**
 * Button that triggers an action. Use variant "solid" for the main action of a screen and "outline" or "text" for the others;
 * color says what the action does (primary, content, positive, negative). With `href` it is a link that looks the same, for
 * navigation to another page: it opens in another tab with the browser's own gestures.
 * The label is the children. Icons use UaiIcon names. Wrap the app in UaiThemeProvider.
 *
 * @slot - Label of the button. Put the left icon and the label together here when using groupIcon.
 * @part button - The native button element, or the native link (`a`) with href.
 */
export declare class UaiButton {
    el: HTMLElement;
    active?: boolean;
    position?: UaiButtonPosition;
    direction: UaiButtonDirection;
    hasLabel: boolean;
    /**
     * If true, the button takes the full width of its container.
     */
    block?: boolean;
    /**
     * If true, the button takes the full width of its container with centered content.
     */
    fullWidth?: boolean;
    /**
     * Horizontal alignment of the button content. Can be one of:
     * 'center' (default), 'space-between' (left content to the left, right content to the right).
     */
    justifyContent?: UaiButtonJustifyContent;
    /**
     * @deprecated Put the left icon and the label together in the default slot instead.
     * If true, keeps the left icon together with the label when justifyContent is 'space-between'.
     */
    groupIcon?: boolean;
    /**
     * If true, the button is disabled.
     */
    disabled?: boolean;
    /**
     * Color of the button. Can be one of:
     * 'primary', 'content', 'negative', 'positive'.
     */
    color?: UaiButtonColor;
    /**
     * Size of the button. Can be one of:
     * 'compact' (`control-height/compact`), 'short' (`control-height/short`), 'medium' (`control-height/medium`), 'large' (`control-height/large`).
     * The legacy bds-button values are deprecated and still accepted with a warning: 'tall' renders 'large' and 'standard' renders 'medium'.
     */
    size?: UaiButtonSize;
    /**
     * Visual style of the button. Can be one of:
     * 'solid', 'outline', 'text'.
     * The legacy bds-button values are deprecated and still accepted with a warning, mapped to their current pair:
     * 'primary' (solid primary), 'secondary' and 'secondary--white' (outline content), 'tertiary' and 'ghost' (text content),
     * 'delete' (solid negative), 'dashed' (outline content) and 'facebook' (outline). An explicit color wins over the mapped one.
     */
    variant?: UaiButtonVariant;
    /**
     * Icon rendered before the label. Uses the bds-icon component. Takes precedence over iconLeft.
     */
    icon?: string;
    /**
     * Icon rendered before the label. Uses the bds-icon component.
     */
    iconLeft?: string;
    /**
     * Icon rendered after the label. Uses the bds-icon component.
     */
    iconRight?: string;
    /**
     * If true, renders an 'arrow-right' icon after the label.
     */
    arrow?: boolean;
    /**
     * Address the button leads to. With it, the button renders a link (an `a` element) with the same look: it opens in another
     * tab with the browser's own gestures (right click, Ctrl+click, the middle button). Use for navigation; keep the button for
     * actions. uaiClick still fires with the native click, so an app router can call `preventDefault()` on a plain click and
     * navigate itself. Disabled or loading, the link has no address.
     */
    href?: string;
    /**
     * Where the link opens, such as `_blank` for another tab. Only with href.
     */
    target?: string;
    /**
     * Relationship of the link to the page it leads to. Only with href; `noopener` is added for `_blank`.
     */
    rel?: string;
    /**
     * Type of the button. Can be one of:
     * 'button', 'submit', 'reset'. 'submit' and 'reset' act on the enclosing form.
     */
    type: UaiButtonType;
    /**
     * Theme of the icons. Can be one of:
     * 'outline', 'solid'.
     */
    iconTheme: UaiButtonIconTheme;
    /**
     * Type of the icons. Can be one of:
     * 'icon', 'logo', 'emoji'.
     */
    typeIcon: UaiButtonIconType;
    /**
     * If true, shows a loading spinner and blocks uaiClick.
     */
    loading?: boolean;
    /**
     * @deprecated Use loading instead.
     * Legacy alias of loading kept from bds-button. Use only while migrating; pair with nothing; avoid in new code: true
     * also shows the spinner and blocks uaiClick.
     */
    bdsLoading?: boolean;
    /**
     * @deprecated The spinner follows the button variant and color. This prop has no effect.
     */
    bdsLoadingVariant?: LoadingSpinnerVariant;
    /**
     * @deprecated The spinner follows the button variant and color. This prop has no effect.
     */
    bdsLoadingColor?: colorsVariants;
    /**
     * Accessible name of the button. Required when the button has no visible label.
     */
    ariaLabel: string;
    /**
     * Expansion state of a controlled panel. Use on disclosure actions; pair with an overlay; avoid on unrelated buttons.
     */
    ariaExpanded: 'true' | 'false';
    /**
     * Type of popup the button opens. Use on activators of menus, listboxes and dialogs, such as uai-dropdown; pair with
     * aria-expanded; avoid on buttons that do not open a popup.
     */
    ariaHaspopup: 'true' | 'menu' | 'listbox' | 'tree' | 'grid' | 'dialog';
    /**
     * Ids of the elements the button controls, separated by spaces, such as the uai-datepicker it opens. Use on
     * activators of a panel; pair with aria-expanded; avoid on buttons that do not control another element. The ids are
     * looked up in the button's document or shadow root.
     */
    ariaControls: string;
    /**
     * Data test is the prop to specifically test the component action object.
     */
    dataTest?: string;
    /**
     * Emitted when the button is activated by click, Enter or Space. Carries the native click event.
     * Not emitted while the button is disabled or loading.
     */
    uaiClick: EventEmitter<MouseEvent>;
    /**
     * Focuses the native button (or link). Use to restore keyboard focus; pair with overlays; avoid accessing the button Shadow DOM.
     */
    setFocus(): Promise<void>;
    /**
     * Sets the active (pressed) state of the button.
     */
    isActive(value: boolean): Promise<void>;
    /**
     * Sets the position of the button inside a group.
     */
    setPosition(position: UaiButtonPosition): Promise<void>;
    /**
     * Sets the direction of the group the button belongs to.
     */
    setDirection(direction: UaiButtonDirection): Promise<void>;
    /**
     * Sets the size of the button.
     */
    setSize(size: UaiButtonSize): Promise<void>;
    /**
     * Sets the color of the button.
     */
    setColor(color: UaiButtonColor): Promise<void>;
    /**
     * Sets the variant of the button.
     */
    setVariant(variant: UaiButtonVariant): Promise<void>;
    /** Whether the consumer chose a color; a legacy variant only sets the color when it did not. */
    private colorIsExplicit;
    protected colorChanged(): void;
    protected warnDeprecated(): void;
    componentWillLoad(): void;
    componentDidLoad(): void;
    componentDidRender(): void;
    /**
     * aria-controls on the native button, inside the shadow root, cannot name ids of the page, so the controlled elements
     * are linked by element reference (ARIA element reflection), which may point to elements of an ancestor tree.
     */
    private linkControls;
    private get isLoading();
    /** Current variant and color; a legacy bds-button variant maps to its pair, and an explicit color wins. */
    private resolveVariantAndColor;
    /** Current size; a legacy bds-button size maps to its equivalent. */
    private resolveSize;
    private updateHasLabel;
    private handleClick;
    private actOnForm;
    private renderIcon;
    render(): HTMLElement;
}

import { EventEmitter } from '../../stencil-public-runtime';
import { UaiIconTheme } from '../../globals/uai-icons';
export type UaiIconButtonVariant = 'solid' | 'outline' | 'ghost';
export type UaiIconButtonColor = 'primary' | 'content' | 'positive' | 'negative';
export type UaiIconButtonSize = 'compact' | 'short' | 'medium' | 'large';
export type UaiIconButtonType = 'button' | 'submit' | 'reset';
export type UaiIconButtonIconTheme = UaiIconTheme;
/**
 * Square icon-only action button for toolbars, card headers, and compact controls.
 * Use `variant="ghost"` or `variant="outline"` for secondary actions and `variant="solid"` for high-emphasis triggers;
 * pair with `aria-label` or `aria-labelledby` so assistive technologies announce the action; avoid omitting an accessible name.
 *
 * @part button - The native button element.
 */
export declare class UaiIconButton {
    el: HTMLElement;
    active?: boolean;
    /**
     * Name of the glyph from the UAI icon font. When omitted, nothing is rendered.
     * Use a valid glyph name from `blip-tokens`; pair with `aria-label` or `aria-labelledby`; avoid omitting `icon`.
     */
    icon?: string;
    /**
     * Style of the UAI icon glyph (`outline` or `solid`).
     * Use `outline` by default and `solid` for active/filled states; pair with `icon`; avoid mixing styles in the same toolbar.
     */
    iconTheme?: UaiIconButtonIconTheme;
    /**
     * Visual emphasis of the button (`solid`, `outline`, or `ghost`).
     * Use `ghost` in card headers and toolbars, `outline` for secondary controls, and `solid` for primary actions; pair with `color`; avoid `loading` on `ghost`.
     */
    variant?: UaiIconButtonVariant;
    /**
     * Semantic color of the action (`primary`, `content`, `positive`, or `negative`).
     * Use `content` for neutral outline/ghost actions and `negative` for destructive actions; pair with `variant`; avoid `positive`/`negative` for navigation.
     */
    color?: UaiIconButtonColor;
    /**
     * Control size (`compact`, `short`, `medium`, or `large`), mapped to `control-height/*` tokens.
     * Use `compact` or `short` in cards/tables and `medium` alongside inputs; pair with adjacent controls of matching height; avoid arbitrary CSS sizes.
     */
    size?: UaiIconButtonSize;
    /**
     * If true, disables the native button and prevents `uaiClick` emission.
     * Use when the action is temporarily unavailable; pair with contextual explanation or tooltip; avoid disabling without clear reason.
     */
    disabled?: boolean;
    /**
     * If true, renders a loading spinner instead of the icon and prevents `uaiClick` emission.
     * Use during async submission; pair with `aria-label` describing the action; avoid combining with `disabled`.
     */
    loading?: boolean;
    /**
     * Native button type (`button`, `submit`, or `reset`).
     * Use `button` for UI actions and `submit` inside forms; pair with form handlers; avoid `reset` unless explicitly needed.
     */
    type?: UaiIconButtonType;
    /**
     * Accessible name forwarded to the inner `<button>`. Required when `aria-labelledby` is not set.
     * Use a concise verb phrase (e.g. `"Mais opções"`); pair with icon-only triggers; avoid leaving empty.
     */
    ariaLabel: string | null;
    /**
     * External element ID(s) whose text is resolved from the light DOM and forwarded as the button's accessible name.
     * Use when a visible label already describes the button; pair with valid IDs; avoid pointing to empty elements.
     */
    ariaLabelledby?: string;
    /**
     * Selector attribute forwarded to the inner `<button>` for automated tests.
     * Use in automated test suites; pair with accessible role/name queries; avoid styling by this attribute.
     */
    dataTest?: string;
    /**
     * Emitted when the button is activated by pointer or keyboard while enabled and not loading.
     */
    uaiClick: EventEmitter<MouseEvent>;
    /**
     * Controls the visual active/pressed state of the button programmatically.
     */
    isActive(value: boolean): Promise<void>;
    private labelledbyText;
    private stopObservingLabelledby?;
    protected syncLabelledby(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private resolveVariantAndColor;
    private resolveSize;
    private resolveType;
    private resolveIconTheme;
    private handleClick;
    private actOnForm;
    render(): HTMLElement;
}

import { ComponentInterface, EventEmitter } from '../../stencil-public-runtime';
export type UaiCardSize = 'sm' | 'md';
export type UaiCardHeadingTag = 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';
/**
 * Structured surface for grouping related information, metrics, charts, and actions.
 * Use with `heading`, `description`, and named slots (`icon`, `actions`, `media`, `footer`) or `uai-card-*` subcomponents;
 * pair with `UaiGrid` for multi-card rows; set `clickable` when the whole card triggers one action (hover lifts the card); cards with their own controls stay passive.
 *
 * @slot - Main body content of the card (metrics, progress bars, charts, text, or `uai-card-body`).
 * @slot media - Optional top media or cover image.
 * @slot icon - Optional leading icon or `uai-icon-box` in the header.
 * @slot header - Optional custom header content or `uai-card-header`.
 * @slot actions - Optional trailing action controls (such as `uai-icon-button`) in the header.
 * @slot footer - Optional footer content or `uai-card-footer`.
 * @part card - The card surface container.
 * @part media - The top media container when rendered.
 * @part header - The header region when rendered.
 * @part body - The main content slot container.
 * @part footer - The footer region when rendered.
 */
export declare class UaiCard implements ComponentInterface {
    el: HTMLElement;
    hasMediaSlot: boolean;
    hasIconSlot: boolean;
    hasHeaderSlot: boolean;
    hasActionsSlot: boolean;
    hasFooterSlot: boolean;
    /**
     * Spacing preset of the card layout (`sm` or `md`).
     * Use `sm` for compact KPI/indicator cards and `md` for cards with subtitle or full charts; pair with `heading` and `description`; avoid arbitrary padding overrides.
     */
    size?: UaiCardSize;
    /**
     * Primary title displayed in the card header.
     * Use a short noun phrase; pair with `description`, `headingTag`, or `slot="actions"`; avoid duplicating a `uai-card-title` inside `slot="header"`.
     */
    heading?: string;
    /**
     * Semantic HTML tag rendered for `heading` (`h2`, `h3`, `h4`, `h5`, `h6`, or `p`).
     * Use to match the surrounding document outline (`h3` by default); pair with `uai-section-title`; avoid skipping heading levels.
     */
    headingTag?: UaiCardHeadingTag;
    /**
     * Supporting description displayed below `heading` in the card header.
     * Use to clarify metric scope or period; pair with `heading` and `size="md"`; avoid long paragraphs.
     */
    description?: string;
    /**
     * Optional cover image URL rendered in the top media region.
     * Use for illustrated or editorial cards; pair with `imageAlt` when informative; avoid combining with `slot="media"`.
     */
    imageSrc?: string;
    /**
     * Accessible alternative text for `imageSrc` (empty string when decorative).
     * Use to describe informative media; pair with `imageSrc`; avoid repeating the `heading` text.
     */
    imageAlt?: string;
    /**
     * Explicit CSS height applied to the card host.
     * Use token-based values or `100%` when stretching in a grid; pair with `width`; avoid hardcoded pixel heights that clip dynamic content.
     */
    height?: string;
    /**
     * Explicit CSS width applied to the card host.
     * Use `100%` or `fit-content` according to layout; pair with `UaiGrid` in multi-column rows; avoid fixed pixel widths in responsive layouts.
     */
    width?: string;
    /**
     * Automation selector applied to the inner card surface.
     * Use in automated tests; pair with accessible role queries; avoid styling by this attribute.
     */
    dataTest?: string;
    /**
     * Makes the whole card a single action: focusable, activated by click, Enter or Space, and lifted on hover.
     * Use when the card opens a detail or navigates; pair with `onUaiClick` and a descriptive `heading`; avoid placing other controls inside a clickable card (nested interactive elements); use a passive card with actions instead.
     */
    clickable?: boolean;
    /**
     * @deprecated Selection state does not exist in Figma UAI Card; use an explicit `uai-checkbox` or `uai-radio` inside the card instead.
     */
    selectable?: boolean;
    /**
     * @deprecated Selection state does not exist in Figma UAI Card; manage selection with `uai-checkbox` or `uai-radio` instead.
     */
    selected?: boolean;
    /**
     * @deprecated UAI Card always uses `--uai-surface-paper`; custom background colors are ignored.
     */
    bgColor?: string;
    /**
     * @deprecated UAI Card always uses `--uai-border-default`; custom border colors are ignored.
     */
    borderColor?: string;
    /**
     * Emitted when a `clickable` card is activated by click, Enter or Space; not emitted when the activation starts on a control inside the card.
     */
    uaiClick: EventEmitter<void>;
    componentWillLoad(): void;
    private warnLegacyProps;
    private routeLegacySubcomponents;
    private syncSlotFlags;
    private surfaceRef?;
    private startsOnChildControl;
    private handleClick;
    private handleKeyDown;
    private resolveSize;
    private resolveHeadingTag;
    render(): any;
}

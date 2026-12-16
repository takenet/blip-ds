import { EventEmitter } from '../../stencil-public-runtime';
export type UaiChipTagColor = 'system' | 'outline' | 'info' | 'success' | 'warning' | 'danger' | 'disabled';
export type UaiChipTagVariant = 'filled' | 'outline';
export type UaiChipTagSize = 'sm' | 'md';
/**
 * Small label that categorizes or tags an item. Use for short keywords or statuses; pair with a text label; avoid using
 * color alone to convey meaning. Passive by default; with `clickable` (or `href`) it is also an action that leads to what
 * it names (a destination, a filter): a native button (or link) inside, with the focus ring, Enter and Space, and `uaiClick`.
 *
 * @slot - The chip text.
 * @part chip - The chip container: a `div`, or the native `button` (clickable) or `a` (href).
 */
export declare class UaiChipTag {
    /** Icon name shown before the text. Use to reinforce the meaning; pair with the text; avoid decorative icons. */
    icon?: string;
    /** Semantic color: system, outline, info, success, warning, danger or disabled. Use for status; pair with the text; avoid arbitrary colors. The legacy default value maps to system. */
    color?: string;
    /** Visual treatment: filled (soft/solid surface) or outline (transparent surface with semantic border). Use outline for lower visual weight; pair with color; avoid mixing styles arbitrarily in one table column. */
    variant?: UaiChipTagVariant;
    /** Vertical density: sm (compact) or md (short). Use md when the tag stands alone or pairs with larger controls; avoid mixing sizes in the same list. */
    size?: UaiChipTagSize;
    /** Test selector on the chip. Use for automation; pair with semantic queries. Avoid styling by it. */
    dataTest?: string;
    /**
     * If true, the chip is an action: a native button inside, with the focus ring, Enter and Space, and `uaiClick`. Use when the
     * chip leads to what it names (go to a destination, apply a filter); pair with a label that says where it goes; avoid it for
     * passive labels and for actions that need a full button.
     */
    clickable?: boolean;
    /** Address the chip leads to: it renders a native link (`a`) and is an action too. Use for navigation; pair with the text; avoid it for in-page actions (use clickable). */
    href?: string;
    /** Where the link opens, such as `_blank` for another tab. Only with href. */
    target?: string;
    /** Relationship of the link to the page it leads to. Only with href; `noopener` is added with target `_blank` (any case). */
    rel?: string;
    /** If true, the clickable chip (or link) is disabled: no uaiClick, no navigation, the disabled look. Only with clickable or href. */
    disabled?: boolean;
    /** Accessible name of the action, when the text alone does not say where it goes. Only with clickable or href. */
    ariaLabel: string;
    /** Emitted when the clickable chip (or link) is activated by a click, Enter or Space. Not emitted while disabled. */
    uaiClick: EventEmitter<MouseEvent>;
    /** Disabled by the prop or by the disabled color: it looks disabled, so it acts disabled (no focus, no uaiClick). */
    private get inactive();
    private handleClick;
    private resolveColor;
    private resolveVariant;
    private resolveSize;
    render(): HTMLElement;
}

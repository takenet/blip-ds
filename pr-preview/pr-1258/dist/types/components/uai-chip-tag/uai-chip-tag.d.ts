export type UaiChipTagColor = 'system' | 'outline' | 'info' | 'success' | 'warning' | 'danger' | 'disabled';
export type UaiChipTagVariant = 'filled' | 'outline';
export type UaiChipTagSize = 'sm' | 'md';
/**
 * Small passive label that categorizes or tags an item. Use for short keywords or statuses;
 * pair with a text label; avoid using color alone to convey meaning or using it as an action.
 *
 * @slot - The chip text.
 * @part chip - The chip container.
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
    private resolveColor;
    private resolveVariant;
    private resolveSize;
    render(): HTMLElement;
}

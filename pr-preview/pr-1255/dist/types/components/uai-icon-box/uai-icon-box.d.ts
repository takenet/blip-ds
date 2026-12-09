import { UaiIconTheme } from '../../globals/uai-icons';
export type UaiIconBoxSize = 'sm' | 'md' | 'lg';
export type UaiIconBoxTheme = UaiIconTheme;
/**
 * Passive rounded surface container that frames a UAI icon or custom slotted graphic.
 * Use alongside card headings or KPI indicators; pair with `aria-label` only when the icon conveys standalone meaning;
 * avoid using it as an interactive button (use `uai-icon-button` instead).
 *
 * @slot - Optional custom icon content.
 * @part box - The icon box container.
 */
export declare class UaiIconBox {
    el: HTMLElement;
    /**
     * Name of the glyph from the UAI icon font. When omitted, renders the default slot content.
     * Use a valid glyph name from `blip-tokens`; pair with `iconTheme`; avoid combining `icon` with slotted SVG children.
     */
    icon?: string;
    /**
     * Style of the UAI icon glyph (`outline` or `solid`).
     * Use `outline` for standard analytical headers and `solid` for emphasized indicators; pair with `icon`; avoid mixing themes in the same card group.
     */
    iconTheme?: UaiIconBoxTheme;
    /**
     * Scale of the icon container (`sm`, `md`, or `lg`).
     * Use `sm` in compact rows, `md` in card headers, and `lg` in empty states; pair with `uai-card`; avoid custom pixel sizes.
     */
    size?: UaiIconBoxSize;
    /**
     * Accessible label when the icon box communicates standalone meaning; otherwise the box is decorative.
     * Use only when no visible text describes the icon; pair with concise noun phrases; avoid repeating adjacent headings.
     */
    ariaLabel: string | null;
    /**
     * Selector attribute applied to the box container for automated tests.
     * Use in automated test suites; pair with semantic queries; avoid styling by this attribute.
     */
    dataTest?: string;
    private resolveSize;
    private resolveTheme;
    render(): HTMLElement;
}

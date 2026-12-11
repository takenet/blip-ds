export type UaiDividerOrientation = 'horizontal' | 'vertical';
export type UaiDividerStyleType = 'solid' | 'dashed' | 'dotted';
/**
 * Visual separator between content sections using semantic UAI border tokens.
 * Preserves the bds-divider orientation and styleType contract. Wrap the app in UaiThemeProvider.
 *
 * @part line - The semantic separator element.
 */
export declare class UaiDivider {
    /** Line style: 'solid' (default), 'dashed' or 'dotted'. */
    styleType?: UaiDividerStyleType;
    /** Separator direction: 'horizontal' (default) or 'vertical'. */
    orientation?: UaiDividerOrientation;
    /** Marks the separator as purely decorative (aria-hidden="true") when true. */
    decorative: boolean;
    /** Test selector applied to the separator line. */
    dataTest?: string;
    private get resolvedOrientation();
    private get resolvedStyleType();
    render(): HTMLElement;
}

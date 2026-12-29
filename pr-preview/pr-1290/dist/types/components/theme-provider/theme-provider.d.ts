export type Themes = 'light' | 'dark' | 'high-contrast';
/**
 * @deprecated Use uai-theme-provider to apply Light and Dark UAI semantic tokens.
 */
export declare class ThemeProvider {
    /**
     * Set what theme will be aplyed inside the component.
     * 'light', 'dark';
     */
    theme?: Themes;
    render(): any;
}

export type UaiSectionTitleHeadingTag = 'h2' | 'h3' | 'h4';
/**
 * Semantic section header with heading, optional description, and optional trailing actions.
 * Use to introduce analytical or content blocks beneath `uai-page-header`; pair with `headingTag` matching document hierarchy;
 * avoid using `h1` here (reserve `h1` for the page title).
 *
 * @slot actions - Optional trailing actions.
 * @part container - The section header container.
 * @part heading - The semantic heading element.
 * @part description - The optional supporting description element.
 * @part actions - The trailing actions slot wrapper.
 */
export declare class UaiSectionTitle {
    el: HTMLElement;
    hasActions: boolean;
    /**
     * Main text of the section heading.
     * Use a short phrase introducing the section; pair with `headingTag`; avoid leaving empty if no description or actions are present.
     */
    heading?: string;
    /**
     * Optional supporting description rendered below the heading when non-empty.
     * Use to clarify scope or time range; pair with `heading`; avoid long multi-sentence paragraphs.
     */
    description?: string;
    /**
     * HTML heading element tag (`h2`, `h3`, or `h4`) to preserve document outline hierarchy.
     * Use `h2` under `uai-page-header` (`h1`) and `h3`/`h4` for nested sections; pair with `uai-card` `headingTag`; avoid skipping heading levels.
     */
    headingTag?: UaiSectionTitleHeadingTag;
    /**
     * Selector attribute applied to the container for automated tests.
     * Use in automated test suites; pair with accessible heading queries; avoid styling by this attribute.
     */
    dataTest?: string;
    private childObserver?;
    componentWillLoad(): void;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private syncActionsSlot;
    private resolveHeadingTag;
    render(): HTMLElement;
}

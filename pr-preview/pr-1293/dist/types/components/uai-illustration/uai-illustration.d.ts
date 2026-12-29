import { IllustrationType } from '../illustration/illustration-interface';
export type UaiIllustrationType = IllustrationType;
/**
 * Vector illustration loaded from the versioned blip-tokens catalog.
 * Use: empty states, onboarding, and image fallbacks.
 * Pair: UaiEmptyState, UaiImage, and UaiTypo.
 * Avoid: small UI actions or icons (use UaiIcon instead).
 *
 * @part image - The rendered illustration img element.
 * @part placeholder - The fallback placeholder element shown when no illustration is resolved.
 */
export declare class UaiIllustration {
    private illustrationContent?;
    /**
     * Category of the illustration in the blip-tokens catalog.
     * Use: match the illustration group ('default', 'empty-states', 'screens', 'spots', 'brand', etc.).
     * Pair: name prop.
     * Avoid: passing unsupported category names.
     */
    type: UaiIllustrationType;
    /**
     * Illustration asset name in the blip-tokens catalog.
     * Use: pass the asset name without extension or prefix.
     * Pair: type prop.
     * Avoid: passing raw URLs or file extensions.
     */
    name: string;
    /**
     * Alternative text describing the illustration for assistive technologies.
     * Use: provide concise alt text when the illustration conveys meaning.
     * Pair: role="img" on the host element.
     * Avoid: redundant descriptions already stated by adjacent text.
     */
    alt?: string;
    /**
     * Value forwarded to the data-test attribute for automated testing.
     * Use: target the rendered image or placeholder in integration tests.
     * Pair: testing selectors.
     * Avoid: styling hooks or user-facing identifiers.
     */
    dataTest?: string;
    componentWillLoad(): void;
    setIllustrationContent(): void;
    render(): HTMLElement;
}

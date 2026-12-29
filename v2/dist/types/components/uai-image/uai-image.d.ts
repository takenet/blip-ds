import type { JSX } from '../../stencil-public-runtime';
import type { ObjectFitValue } from '../image/image';
export type UaiImageObjectFit = ObjectFitValue;
/**
 * Responsive image component with automatic loading skeleton (UaiSkeleton) and fallback illustration (UaiIllustration).
 * Use: media previews, cards, and hero banners that need resilient loading and error states.
 * Pair: UaiCard, UaiGrid, UaiSkeleton, and UaiIllustration.
 * Avoid: small UI icons or brand marks (use UaiIcon or UaiLogo instead).
 *
 * @part image - The rendered native img element.
 * @part skeleton - The UaiSkeleton placeholder shown while loading.
 * @part fallback - The UaiIllustration shown when src is missing or fails to load.
 */
export declare class UaiImage {
    private imageHasLoading;
    element: HTMLElement;
    /**
     * URL of the main image to render.
     * Use: provide an absolute or relative image URL.
     * Pair: alt prop for accessibility.
     * Avoid: passing empty strings when an image is expected (triggers empty fallback).
     */
    src?: string;
    /**
     * Alternative text describing the image for screen readers.
     * Use: provide meaningful alt text for informative images, or empty string when decorative.
     * Pair: src prop.
     * Avoid: omitting alt on informative media.
     */
    alt?: string;
    /**
     * Width applied to the host element.
     * Use: pass a CSS dimension or token (e.g. 'var(--uai-width-panel)', '100%').
     * Pair: height and objectFit props.
     * Avoid: unvalidated arbitrary units.
     */
    width?: string;
    /**
     * Height applied to the host element.
     * Use: pass a CSS dimension or token (e.g. 'var(--uai-width-menu)', '100%').
     * Pair: width and objectFit props.
     * Avoid: collapsing height to zero when showing loading or fallback states.
     */
    height?: string;
    /**
     * Controls how the image fits inside its container.
     * Use: 'cover' (default) for cropped fills, 'contain' to preserve full framing.
     * Pair: width and height props.
     * Avoid: 'fill' when aspect ratio distortion is undesirable.
     */
    objectFit?: UaiImageObjectFit;
    /**
     * CSS brightness multiplier applied to the rendered image.
     * Use: values like 0.8 or 1.2 to adjust media contrast.
     * Pair: overlay text placed over images.
     * Avoid: extreme values that wash out the image.
     */
    brightness?: number;
    /**
     * Value forwarded to the data-test attribute for automated testing.
     * Use: target the rendered image or fallback in integration tests.
     * Pair: testing selectors.
     * Avoid: styling hooks or user-facing identifiers.
     */
    dataTest?: string;
    imageLoaded: boolean;
    loadError: boolean;
    currentSrc: string;
    private loadAttempt;
    componentWillLoad(): void;
    /**
     * Resets loading and error states and reloads the current src.
     * Use: retry image loading after transient network errors.
     * Pair: src prop.
     * Avoid: calling in tight loops on permanently broken URLs.
     */
    loadImage(): Promise<void>;
    private handleImgRef;
    render(): JSX.Element;
}

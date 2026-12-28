import { Element, Component, Prop, Method, State, Watch, h, Host } from '@stencil/core';
import type { JSX } from '@stencil/core';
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
@Component({
  tag: 'uai-image',
  styleUrl: 'uai-image.scss',
  shadow: true,
})
export class UaiImage {
  @State() private imageHasLoading = false;

  @Element() element: HTMLElement;

  /**
   * URL of the main image to render.
   * Use: provide an absolute or relative image URL.
   * Pair: alt prop for accessibility.
   * Avoid: passing empty strings when an image is expected (triggers empty fallback).
   */
  @Prop({ reflect: true, mutable: true }) src?: string;

  /**
   * Alternative text describing the image for screen readers.
   * Use: provide meaningful alt text for informative images, or empty string when decorative.
   * Pair: src prop.
   * Avoid: omitting alt on informative media.
   */
  @Prop() alt?: string;

  /**
   * Width applied to the host element.
   * Use: pass a CSS dimension or token (e.g. 'var(--uai-width-panel)', '100%').
   * Pair: height and objectFit props.
   * Avoid: unvalidated arbitrary units.
   */
  @Prop() width?: string;

  /**
   * Height applied to the host element.
   * Use: pass a CSS dimension or token (e.g. 'var(--uai-width-menu)', '100%').
   * Pair: width and objectFit props.
   * Avoid: collapsing height to zero when showing loading or fallback states.
   */
  @Prop() height?: string;

  /**
   * Controls how the image fits inside its container.
   * Use: 'cover' (default) for cropped fills, 'contain' to preserve full framing.
   * Pair: width and height props.
   * Avoid: 'fill' when aspect ratio distortion is undesirable.
   */
  @Prop() objectFit?: UaiImageObjectFit = 'cover';

  /**
   * CSS brightness multiplier applied to the rendered image.
   * Use: values like 0.8 or 1.2 to adjust media contrast.
   * Pair: overlay text placed over images.
   * Avoid: extreme values that wash out the image.
   */
  @Prop() brightness?: number;

  /**
   * Value forwarded to the data-test attribute for automated testing.
   * Use: target the rendered image or fallback in integration tests.
   * Pair: testing selectors.
   * Avoid: styling hooks or user-facing identifiers.
   */
  @Prop() dataTest?: string = null;

  @State() imageLoaded = false;

  @State() loadError = false;

  @State() currentSrc: string;

  @State() private loadAttempt = 0;

  componentWillLoad() {
    this.loadImage();
  }

  /**
   * Resets loading and error states and reloads the current src.
   * Use: retry image loading after transient network errors.
   * Pair: src prop.
   * Avoid: calling in tight loops on permanently broken URLs.
   */
  @Method()
  @Watch('src')
  async loadImage(): Promise<void> {
    this.imageLoaded = false;
    this.loadError = false;
    this.currentSrc = this.src || undefined;
    this.imageHasLoading = !!this.currentSrc;
    this.loadAttempt += 1;
  }

  private handleImgRef = (el?: HTMLImageElement): void => {
    if (el && el.complete && el.naturalWidth > 0 && !this.imageLoaded) {
      this.imageLoaded = true;
      this.imageHasLoading = false;
    }
  };

  render(): JSX.Element {
    return (
      <Host
        class={{ empty_img: !this.imageLoaded }}
        style={{
          width: this.width ? this.width : 'auto',
          height: this.height?.length > 0 ? this.height : 'auto',
        }}
      >
        {this.currentSrc && !this.loadError && (
          <img
            key={`img-${this.loadAttempt}`}
            ref={this.handleImgRef}
            part="image"
            src={this.currentSrc}
            alt={this.alt}
            hidden={!this.imageLoaded}
            onLoad={() => {
              this.imageLoaded = true;
              this.imageHasLoading = false;
            }}
            onError={() => {
              this.loadError = true;
              this.imageHasLoading = false;
            }}
            style={{
              objectFit: this.objectFit,
              width: '100%',
              height: '100%',
              filter: `brightness(${this.brightness ?? 1})`,
            }}
            data-test={this.dataTest}
            draggable={false}
          />
        )}
        {!this.imageLoaded &&
          (this.imageHasLoading ? (
            <uai-skeleton part="skeleton" shape="square" width="100%" height="100%"></uai-skeleton>
          ) : (
            <uai-illustration
              part="fallback"
              class="img-feedback"
              type="empty-states"
              name={this.loadError ? 'broken-image' : 'image-not-found'}
              alt={this.alt}
              data-test={this.dataTest}
            ></uai-illustration>
          ))}
      </Host>
    );
  }
}

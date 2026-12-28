import { Component, h, Host, Prop, State, Watch } from '@stencil/core';
import { IllustrationType } from '../illustration/illustration-interface';
import { getAssetUrl } from '../../utils/asset-loader';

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
@Component({
  tag: 'uai-illustration',
  styleUrl: 'uai-illustration.scss',
  shadow: true,
})
export class UaiIllustration {
  @State() private illustrationContent?: string;

  /**
   * Category of the illustration in the blip-tokens catalog.
   * Use: match the illustration group ('default', 'empty-states', 'screens', 'spots', 'brand', etc.).
   * Pair: name prop.
   * Avoid: passing unsupported category names.
   */
  @Prop() type: UaiIllustrationType = 'default';

  /**
   * Illustration asset name in the blip-tokens catalog.
   * Use: pass the asset name without extension or prefix.
   * Pair: type prop.
   * Avoid: passing raw URLs or file extensions.
   */
  @Prop() name: string;

  /**
   * Alternative text describing the illustration for assistive technologies.
   * Use: provide concise alt text when the illustration conveys meaning.
   * Pair: role="img" on the host element.
   * Avoid: redundant descriptions already stated by adjacent text.
   */
  @Prop() alt?: string;

  /**
   * Value forwarded to the data-test attribute for automated testing.
   * Use: target the rendered image or placeholder in integration tests.
   * Pair: testing selectors.
   * Avoid: styling hooks or user-facing identifiers.
   */
  @Prop() dataTest?: string = null;

  componentWillLoad() {
    this.setIllustrationContent();
  }

  @Watch('name')
  @Watch('type')
  setIllustrationContent(): void {
    try {
      this.illustrationContent = this.name ? getAssetUrl(`illustration/${this.type}/${this.name}`) : undefined;
    } catch {
      this.illustrationContent = undefined;
    }
  }

  render(): HTMLElement {
    const accessibleLabel = this.alt?.trim();
    return (
      <Host
        class={{
          'uai-illustration': true,
        }}
      >
        {this.illustrationContent ? (
          <img
            part="image"
            draggable={false}
            src={this.illustrationContent}
            onError={() => {
              this.illustrationContent = undefined;
            }}
            alt={this.alt ?? ''}
            data-test={this.dataTest}
          />
        ) : (
          <div
            class="default"
            part="placeholder"
            role={accessibleLabel ? 'img' : undefined}
            aria-label={accessibleLabel || undefined}
            aria-hidden={accessibleLabel ? undefined : 'true'}
            data-test={this.dataTest}
          ></div>
        )}
      </Host>
    );
  }
}

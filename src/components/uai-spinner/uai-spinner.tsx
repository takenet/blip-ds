import { Component, ComponentInterface, Element, Host, Prop, State, Watch, h } from '@stencil/core';
import { warnDeprecated, warnLegacyValue } from '../../utils/deprecation';

export type UaiSpinnerVariant = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'delete';
export type UaiSpinnerSize = 'extra-small' | 'small' | 'standard';
export type UaiSpinnerColor = 'main' | 'light' | 'content' | 'positive' | 'negative' | 'current';
export type UaiSpinnerShape = 'lines' | 'ring';
export type UaiSpinnerLanguage = 'pt_BR' | 'en_US' | 'es_ES';

const TAG = 'uai-spinner';
const SIZES: UaiSpinnerSize[] = ['extra-small', 'small', 'standard'];
const COLORS: UaiSpinnerColor[] = ['main', 'light', 'content', 'positive', 'negative', 'current'];
const SHAPES: UaiSpinnerShape[] = ['lines', 'ring'];
const LABELS: Record<UaiSpinnerLanguage, string> = {
  pt_BR: 'Carregando',
  en_US: 'Loading',
  es_ES: 'Cargando',
};
const LANGUAGES = Object.keys(LABELS) as UaiSpinnerLanguage[];

// Eight strokes around the center of a 24-unit box, from radius 5 to radius 10, every 45 degrees.
const LINES: Array<[number, number, number, number]> = [
  [12, 7, 12, 2],
  [15.54, 8.46, 19.07, 4.93],
  [17, 12, 22, 12],
  [15.54, 15.54, 19.07, 19.07],
  [12, 17, 12, 22],
  [8.46, 15.54, 4.93, 19.07],
  [7, 12, 2, 12],
  [8.46, 8.46, 4.93, 4.93],
];

const pick = <T extends string>(prop: string, value: T, allowed: T[], fallback: T): T => {
  if (allowed.includes(value)) return value;
  if (value !== undefined && value !== null) warnLegacyValue(TAG, prop, value, fallback);
  return fallback;
};

/**
 * Loading indicator for a wait of unknown length. Replaces bds-loading-spinner with the same props, drawn in SVG
 * with UAI tokens. Use it inline next to a text, inside a button or badge, or centered in an area that is loading;
 * pair it with a visible text when the wait is long; avoid it for a known progress (use uai-progress-bar) or for
 * the layout of content that is loading (use uai-skeleton).
 *
 * @part spinner - The status element that holds the drawing and the accessible label.
 */
@Component({
  tag: 'uai-spinner',
  styleUrl: 'uai-spinner.scss',
  shadow: true,
})
export class UaiSpinner implements ComponentInterface {
  @Element() el!: HTMLElement;

  /**
   * @deprecated Kept from bds-loading-spinner, where it never changed the drawing. Use color.
   */
  @Prop() variant?: UaiSpinnerVariant = 'primary';

  /**
   * Size: 'extra-small' (sizing/sm), 'small' (sizing/xl) or 'standard' (sizing/4xl, default, as in
   * bds-loading-spinner). Use 'extra-small' inline with text and in controls, 'standard' for an area that is loading;
   * pair with --uai-spinner-size to follow the size of an icon; avoid other values, which fall back to 'standard'.
   */
  @Prop() size?: UaiSpinnerSize = 'standard';

  /**
   * Color: 'main' (content/primary, default), 'light' (action/primary/foreground, on a primary action), 'content'
   * (content/inverse, on surface/inverse), 'positive' (feedback/success), 'negative' (feedback/error) or 'current'
   * (the text color around it). Use 'current' inside buttons, badges and links; pair the others with the surface
   * they name; avoid status colors without a text that says the status.
   */
  @Prop() color?: UaiSpinnerColor = 'main';

  /**
   * Drawing: 'lines' (default, eight strokes) or 'ring' (an arc, the bds-loading-spinner look). Use 'ring' inside
   * buttons and where a component already shows rings; pair 'ring' with --uai-spinner-track to show the full circle;
   * avoid mixing both drawings on the same screen.
   */
  @Prop() shape?: UaiSpinnerShape = 'lines';

  /**
   * Accessible name announced by screen readers. Defaults to "Carregando", "Loading" or "Cargando" by language. Use
   * what is loading ("Carregando pedidos"); pair with language; avoid it with decorative.
   */
  @Prop() label?: string;

  /**
   * Language of the default label: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair
   * with label to change the text; avoid other values, which fall back to 'pt_BR'.
   */
  @Prop() language?: UaiSpinnerLanguage = 'pt_BR';

  /**
   * If true, the spinner is hidden from screen readers (no status role and no label). Use it when the parent
   * already says it is loading, such as a button with aria-busy or a visible "Salvando" text; avoid it when the
   * spinner is the only sign of the wait.
   */
  @Prop() decorative = false;

  /**
   * Value of the data-test attribute of the status element. Use in automated tests; avoid styling by it.
   */
  @Prop() dataTest?: string = null;

  @State() private announce = false;
  private frame?: number;

  private cancelAnnouncement(): void {
    if (this.frame !== undefined) cancelAnimationFrame(this.frame);
    this.frame = undefined;
    this.announce = false;
  }

  @Watch('decorative')
  protected onDecorativeChange(): void {
    this.cancelAnnouncement();
  }

  disconnectedCallback(): void {
    this.cancelAnnouncement();
  }

  connectedCallback(): void {
    if (this.el.shadowRoot?.querySelector('[role="status"]')) this.scheduleAnnouncement();
  }

  componentDidRender(): void {
    this.scheduleAnnouncement();
  }

  private scheduleAnnouncement(): void {
    if (this.decorative || this.announce || this.frame !== undefined || typeof requestAnimationFrame === 'undefined')
      return;
    // Let the empty status reach the accessibility tree before changing its contents.
    this.frame = requestAnimationFrame(() => {
      this.frame = requestAnimationFrame(() => {
        this.frame = undefined;
        this.announce = true;
      });
    });
  }

  componentWillLoad(): void {
    if (this.variant && this.variant !== 'primary') warnDeprecated(TAG, 'variant', 'Use color.');
  }

  private get labelText(): string {
    if (this.label) return this.label;
    return LABELS[pick('language', this.language, LANGUAGES, 'pt_BR')];
  }

  private renderDrawing(shape: UaiSpinnerShape) {
    return (
      <svg class="spinner__drawing" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        {shape === 'ring'
          ? [
              <circle class="spinner__track" cx="12" cy="12" r="10.5" />,
              <circle class="spinner__arc" cx="12" cy="12" r="10.5" pathLength="100" />,
            ]
          : LINES.map(([x1, y1, x2, y2]) => <line class="spinner__line" x1={x1} y1={y1} x2={x2} y2={y2} />)}
      </svg>
    );
  }

  render() {
    const size = pick('size', this.size, SIZES, 'standard');
    const color = pick('color', this.color, COLORS, 'main');
    const shape = pick('shape', this.shape, SHAPES, 'lines');

    return (
      <Host
        class={{
          [`uai-spinner--${size}`]: true,
          [`uai-spinner--color-${color}`]: true,
          [`uai-spinner--${shape}`]: true,
        }}
        aria-hidden={this.decorative ? 'true' : null}
      >
        <span class="spinner" part="spinner" role={this.decorative ? null : 'status'} data-test={this.dataTest}>
          {this.renderDrawing(shape)}
          {!this.decorative && <span class="spinner__label">{this.announce ? this.labelText : ''}</span>}
        </span>
      </Host>
    );
  }
}

import { Component, Element, Event, EventEmitter, Host, Method, Prop, State, Watch, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';

export type UaiActionBarPosition = 'floating' | 'docked';

const TAG = 'uai-action-bar';
const POSITIONS: readonly UaiActionBarPosition[] = ['floating', 'docked'];

/**
 * Adaptive action bar for long forms and multi-step flows. Floats fixed at the bottom of the viewport while content
 * remains below, and docks seamlessly into its reserved footer container at the end of the paper.
 * Wrap the app in UaiThemeProvider.
 *
 * @slot actions - Optional custom trailing action controls replacing the default secondary/primary buttons.
 * @slot status - Optional custom status content between the cancel action and trailing buttons.
 * @part bar - The visible action bar surface.
 * @part actions - The trailing actions container.
 */
@Component({
  tag: 'uai-action-bar',
  styleUrl: 'uai-action-bar.scss',
  shadow: true,
})
export class UaiActionBar {
  @Element() el!: HTMLElement;

  @State() private autoPosition: UaiActionBarPosition = 'floating';
  @State() private fixedBounds: { left: number; width: number } | null = null;
  @State() private shaking = false;

  private barEl?: HTMLElement;
  private scrollTarget?: HTMLElement | Window;
  private resizeObserver?: ResizeObserver;

  /** Explicit position override: 'floating' or 'docked'. Omit to enable automatic scroll-based docking. */
  @Prop({ reflect: true }) position?: UaiActionBarPosition;

  /** Shows the leading ghost cancel button. */
  @Prop() showCancel = true;

  /** Label of the leading cancel button. */
  @Prop() cancelLabel = 'Cancelar';

  /** Warning text shown in feedback/error color when required fields are missing. */
  @Prop() requirementText?: string = null;

  /** Secondary metadata text such as last updated date. */
  @Prop() updatedText?: string = null;

  /** Shows the saving spinner and savingText in a polite live region. */
  @Prop() saving = false;

  /** Label shown alongside the spinner while saving is true. */
  @Prop() savingText = 'Salvando alterações';

  /** Shows the secondary outline button before the primary action. */
  @Prop() showSecondaryAction = true;

  /** Label of the secondary outline button. */
  @Prop() secondaryLabel = 'Voltar';

  /** Label of the primary solid button. */
  @Prop() primaryLabel = 'Avançar';

  /** Disables the primary action button. */
  @Prop() primaryDisabled = false;

  /** CSS selector of the scroll container to observe when docking automatically. Defaults to window. */
  @Prop() scrollContainer?: string = null;

  /** Test selector applied to the action bar surface. */
  @Prop() dataTest?: string = null;

  /** Emitted when the cancel button is clicked. */
  @Event() uaiCancel!: EventEmitter<void>;

  /** Emitted when the secondary action button is clicked. */
  @Event() uaiSecondaryAction!: EventEmitter<void>;

  /** Emitted when the primary action button is clicked. */
  @Event() uaiPrimaryAction!: EventEmitter<void>;

  @Watch('position')
  protected positionChanged(): void {
    this.syncScrollState();
  }

  @Watch('scrollContainer')
  protected scrollContainerChanged(): void {
    this.attachScrollListeners();
    this.syncScrollState();
  }

  @Watch('requirementText')
  protected requirementTextChanged(newValue?: string, oldValue?: string): void {
    if (newValue && newValue !== oldValue) {
      void this.shake();
    }
  }

  /** Triggers a brief horizontal shake animation on the action bar to draw attention to missing requirements. */
  @Method()
  async shake(): Promise<void> {
    if (this.barEl) {
      this.barEl.classList.remove('action-bar--shake');
      void this.barEl.offsetWidth;
      this.barEl.classList.add('action-bar--shake');
    }
    this.shaking = true;
  }

  componentDidLoad(): void {
    this.attachScrollListeners();
    this.syncScrollState();
  }

  disconnectedCallback(): void {
    this.detachScrollListeners();
  }

  private get effectivePosition(): UaiActionBarPosition {
    if (this.position !== undefined && this.position !== null) {
      if ((POSITIONS as readonly string[]).includes(this.position)) return this.position;
      warnLegacyValue(TAG, 'position', this.position, 'floating');
      return 'floating';
    }
    return this.autoPosition;
  }

  private attachScrollListeners(): void {
    this.detachScrollListeners();
    const custom = this.scrollContainer ? (document.querySelector(this.scrollContainer) as HTMLElement | null) : null;
    this.scrollTarget = custom || window;
    this.scrollTarget.addEventListener('scroll', this.syncScrollState, { passive: true });
    window.addEventListener('resize', this.syncScrollState, { passive: true });
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.syncScrollState());
      this.resizeObserver.observe(this.el);
      if (this.barEl) this.resizeObserver.observe(this.barEl);
    }
  }

  private detachScrollListeners(): void {
    this.scrollTarget?.removeEventListener('scroll', this.syncScrollState);
    window.removeEventListener('resize', this.syncScrollState);
    this.resizeObserver?.disconnect();
    this.resizeObserver = undefined;
  }

  private syncScrollState = (): void => {
    const hostRect = this.el.getBoundingClientRect();
    if (this.barEl) {
      const height = this.barEl.offsetHeight;
      if (height > 0) this.el.style.minHeight = `${height}px`;
    }

    if (this.position !== undefined && this.position !== null) {
      this.fixedBounds = null;
      return;
    }

    const viewportBottom =
      this.scrollTarget && this.scrollTarget !== window
        ? (this.scrollTarget as HTMLElement).getBoundingClientRect().bottom
        : window.innerHeight;

    const shouldDock = viewportBottom >= hostRect.bottom - 4;
    this.autoPosition = shouldDock ? 'docked' : 'floating';
    this.fixedBounds = shouldDock || hostRect.width <= 0 ? null : { left: hostRect.left, width: hostRect.width };
  };

  render(): HTMLElement {
    const pos = this.effectivePosition;
    const isFloating = pos === 'floating';
    const inlineStyle =
      isFloating && this.fixedBounds
        ? { left: `${this.fixedBounds.left}px`, width: `${this.fixedBounds.width}px` }
        : undefined;

    return (
      <Host>
        <div
          ref={(el) => (this.barEl = el)}
          part="bar"
          class={{
            'action-bar': true,
            'action-bar--floating': isFloating,
            'action-bar--docked': !isFloating,
            'action-bar--shake': this.shaking,
          }}
          style={inlineStyle}
          data-test={this.dataTest}
          onAnimationEnd={() => {
            this.shaking = false;
          }}
        >
          <div class="action-bar__left">
            {this.showCancel && (
              <uai-button
                variant="text"
                size="medium"
                onUaiClick={() => this.uaiCancel.emit()}
              >
                {this.cancelLabel}
              </uai-button>
            )}

            <span class="action-bar__live" role="status" aria-live="polite">
              {[this.requirementText, this.saving ? this.savingText : ''].filter(Boolean).join('. ')}
            </span>

            <slot name="status">
              {this.requirementText && (
                <span class="action-bar__requirement">
                  <uai-icon name="warning" size="medium" aria-hidden="true"></uai-icon>
                  <span>{this.requirementText}</span>
                </span>
              )}

              {this.updatedText && <span class="action-bar__meta">{this.updatedText}</span>}

              {this.saving && (
                <span class="action-bar__saving">
                  <span class="action-bar__spinner" aria-hidden="true"></span>
                  <span>{this.savingText}</span>
                </span>
              )}
            </slot>
          </div>

          <div class="action-bar__actions" part="actions">
            <slot name="actions">
              {this.showSecondaryAction && (
                <uai-button
                  variant="outline"
                  size="medium"
                  onUaiClick={() => this.uaiSecondaryAction.emit()}
                >
                  {this.secondaryLabel}
                </uai-button>
              )}
              <uai-button
                variant="solid"
                size="medium"
                disabled={this.primaryDisabled}
                onUaiClick={() => {
                  if (this.requirementText) void this.shake();
                  this.uaiPrimaryAction.emit();
                }}
              >
                {this.primaryLabel}
              </uai-button>
            </slot>
          </div>
        </div>
      </Host>
    );
  }
}

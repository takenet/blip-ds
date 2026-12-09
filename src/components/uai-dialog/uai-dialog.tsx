import { Component, Element, Event, EventEmitter, Host, Method, Prop, State, Watch, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';

export type UaiDialogVariant = 'system' | 'info' | 'success' | 'warning' | 'error';

const VARIANTS: readonly UaiDialogVariant[] = ['system', 'info', 'success', 'warning', 'error'];

const ICONS: Record<UaiDialogVariant, string> = {
  system: 'message-ballon',
  info: 'info',
  success: 'checkball',
  warning: 'warning',
  error: 'error',
};

let scrollLocks = 0;
let previousOverflow = '';

const lockScroll = (): void => {
  if (scrollLocks++ === 0) {
    previousOverflow = document.body.style.getPropertyValue('overflow');
    document.body.style.setProperty('overflow', 'hidden');
  }
};

const unlockScroll = (): void => {
  if (scrollLocks > 0 && --scrollLocks === 0) {
    if (previousOverflow) document.body.style.setProperty('overflow', previousOverflow);
    else document.body.style.removeProperty('overflow');
  }
};

/**
 * Feedback and confirmation dialog with a semantic header, concise message and action buttons.
 * Built on the native dialog in modal mode: focus moves into it, stays trapped inside, the background becomes inert and focus returns on close.
 * Use for confirmations, alerts and short decisions; pair with uai-button in the actions slot and UaiThemeProvider;
 * avoid it for long forms or rich content (use uai-modal) or non-blocking notices (use uai-banner or uai-toast).
 *
 * @slot - Body content of the dialog. Falls back to the message prop when empty.
 * @slot actions - Footer actions aligned to the end, typically one outline uai-button and one solid uai-button.
 * @part dialog - The full-screen native dialog container with the backdrop.
 * @part panel - The dialog surface card.
 * @part header - The semantic tinted header with icon and title.
 * @part icon - The header status icon.
 * @part title - The header heading text.
 * @part body - The message area.
 * @part actions - The footer actions container.
 */
@Component({
  tag: 'uai-dialog',
  styleUrl: 'uai-dialog.scss',
  shadow: true,
})
export class UaiDialog {
  @Element() el!: HTMLElement;

  /** Semantic variant of the header: system, info, success, warning or error. Use the one that matches the consequence; avoid color alone to convey meaning. */
  @Prop({ reflect: true }) variant?: UaiDialogVariant = 'system';

  /** Short one-line title shown in the header. Also names the dialog for assistive technology; avoid multi-line headings. */
  @Prop() heading?: string;

  /** Concise body text (up to three lines) explaining the context or consequence. Overridden when default slot content is provided. */
  @Prop() message?: string;

  /** Optional icon name overriding the default icon for the variant. Use a UAI icon name; omit to keep the semantic default. */
  @Prop() icon?: string;

  /** Opens or closes the dialog. Use for declarative control; pair with uaiDialogChanged; avoid toggling it on every render. */
  @Prop({ mutable: true, reflect: true }) open?: boolean = false;

  /** Closes the dialog when the backdrop is clicked. Use false when the person must pick an explicit action. */
  @Prop() outzoneClose?: boolean = true;

  /** Closes the dialog when Escape is pressed. Use false only for mandatory choices; pair with outzoneClose false. */
  @Prop() escapeClose?: boolean = true;

  /** Accessible name of the dialog when no heading is provided. Use a short sentence; omit when heading is set. */
  @Prop() label?: string;

  /** Test selector on the dialog panel. Use for automation; pair with semantic queries; avoid styling by it. */
  @Prop() dataTest?: string = null;

  /** Test selector on the backdrop. Use for automation; pair with semantic queries; avoid styling by it. */
  @Prop() dtOutzone?: string = null;

  /** Emitted when the dialog opens or closes. Use to sync external state; avoid duplicate handlers. */
  @Event({ bubbles: true, composed: true }) uaiDialogChanged!: EventEmitter<{ dialogStatus: 'opened' | 'closed' }>;

  /** Opens the dialog when closed and closes it when open. Use for imperative control; pair with uaiDialogChanged. */
  @Method()
  async toggle(): Promise<void> {
    this.setOpen(!this.open);
  }

  /** Tracks whether the actions slot has content so the footer collapses cleanly when empty. */
  @State() hasActions = false;

  private dialogEl?: HTMLDialogElement;
  private scrollLocked = false;

  @Watch('open')
  protected openChanged(): void {
    this.syncScrollLock();
  }

  @Watch('variant')
  protected variantChanged(): void {
    this.warnVariant();
  }

  connectedCallback(): void {
    this.syncScrollLock();
  }

  componentWillLoad(): void {
    this.warnVariant();
    this.hasActions = this.hasActionsInLightDom();
  }

  componentDidRender(): void {
    this.syncNativeDialog();
  }

  disconnectedCallback(): void {
    this.releaseScrollLock();
  }

  private warnVariant(): void {
    if (!VARIANTS.includes(this.variant)) warnLegacyValue('uai-dialog', 'variant', this.variant, 'system');
  }

  private syncScrollLock(): void {
    if (this.open && !this.scrollLocked) {
      this.scrollLocked = true;
      lockScroll();
    } else if (!this.open && this.scrollLocked) {
      this.releaseScrollLock();
    }
  }

  private releaseScrollLock(): void {
    if (!this.scrollLocked) return;
    this.scrollLocked = false;
    unlockScroll();
  }

  private setOpen(next: boolean): void {
    this.open = next;
    this.uaiDialogChanged.emit({ dialogStatus: next ? 'opened' : 'closed' });
  }

  private syncNativeDialog(): void {
    const dialog = this.dialogEl;
    if (!dialog || typeof dialog.showModal !== 'function') return;
    if (this.open && !dialog.open) dialog.showModal();
    else if (!this.open && dialog.open) dialog.close();
  }

  private hasActionsInLightDom(): boolean {
    return Array.from(this.el.children).some((child) => child.getAttribute('slot') === 'actions');
  }

  private onActionsSlotChange = (event: Event): void => {
    const slot = event.target as HTMLSlotElement;
    this.hasActions =
      typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasActionsInLightDom();
  };

  private onCancel = (event: Event): void => {
    event.preventDefault();
    if (this.escapeClose) this.setOpen(false);
  };

  private onNativeClose = (): void => {
    if (this.open) this.setOpen(false);
  };

  private onOutzoneClick = (): void => {
    if (this.outzoneClose === true) this.setOpen(false);
  };

  render(): HTMLElement {
    const variant = VARIANTS.includes(this.variant) ? this.variant : 'system';
    const iconName = this.icon || ICONS[variant];
    const urgent = variant === 'warning' || variant === 'error';

    return (
      <Host>
        <dialog
          ref={(el) => (this.dialogEl = el as HTMLDialogElement)}
          class={{
            dialog__backdrop: true,
            'dialog__backdrop--open': this.open,
          }}
          part="dialog"
          role={urgent ? 'alertdialog' : undefined}
          aria-label={this.heading ? undefined : this.label}
          aria-labelledby={this.heading ? 'dialog-title' : undefined}
          aria-describedby="dialog-message"
          onCancel={this.onCancel}
          onClose={this.onNativeClose}
        >
          <div class="outzone" onClick={this.onOutzoneClick} data-test={this.dtOutzone}></div>
          <div class="dialog" part="panel" data-test={this.dataTest}>
            <div class={{ dialog__header: true, [`dialog__header--${variant}`]: true }} part="header">
              <uai-icon class="dialog__icon" part="icon" name={iconName} size="medium" aria-hidden="true"></uai-icon>
              {this.heading && (
                <uai-typo
                  id="dialog-title"
                  class="dialog__title"
                  part="title"
                  tag="h2"
                  variant="title-md"
                  bold="semibold"
                  margin={false}
                >
                  {this.heading}
                </uai-typo>
              )}
            </div>
            <div id="dialog-message" class="dialog__body" part="body">
              <uai-typo class="dialog__message" tag="p" variant="body-base" margin={false}>
                <slot>{this.message}</slot>
              </uai-typo>
            </div>
            <div class={{ dialog__actions: true, 'dialog__actions--empty': !this.hasActions }} part="actions">
              <slot name="actions" onSlotchange={this.onActionsSlotChange}></slot>
            </div>
          </div>
        </dialog>
      </Host>
    );
  }
}

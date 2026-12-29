import { Component, Event, EventEmitter, Host, Method, Prop, State, h } from '@stencil/core';

let instances = 0;

/**
 * Conversational multiline composer for AI chat modules (such as Blip Brain).
 * Unifies the editable textarea, leading actions slot, and adaptive send button inside a single radius/xl container.
 * Wrap the app in UaiThemeProvider.
 *
 * @slot actions-left - Leading controls inside the bottom bar (e.g. attach button, mode selector).
 * @part container - The unified composer box with border and focus ring.
 * @part textarea - The native multiline textarea element.
 * @part actions - The internal bottom action bar.
 * @part message - The helper or error message below the composer.
 */
@Component({
  tag: 'uai-textarea-chat',
  styleUrl: 'uai-textarea-chat.scss',
  shadow: { delegatesFocus: true },
})
export class UaiTextareaChat {
  private nativeTextarea?: HTMLTextAreaElement;
  private readonly textareaId = `uai-textarea-chat-${++instances}`;

  @State() private focused = false;

  /** Optional visible label above the composer. When omitted in chat, provide ariaLabel. */
  @Prop() label?: string = '';

  /** Placeholder shown while empty. */
  @Prop() placeholder?: string = 'Converse com o Brain';

  /** Current text value. */
  @Prop({ mutable: true }) value?: string = '';

  /** Helper or privacy caption shown below the composer when danger is false. */
  @Prop() helperMessage?: string = '';

  /** Error message shown below the composer when danger is true. */
  @Prop() errorMessage?: string = '';

  /** Enables error styling and displays errorMessage. */
  @Prop({ reflect: true }) danger = false;

  /** Disables the textarea and internal actions. */
  @Prop({ reflect: true }) disabled = false;

  /** Number of initial visible rows. */
  @Prop() rows = 2;

  /** Shows the trailing send icon button. */
  @Prop() showSend = true;

  /** Accessible label for the send button. */
  @Prop() sendLabel = 'Enviar mensagem';

  /** Accessible label for the textarea when label is omitted. */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string = 'Converse com o Brain';

  /** Test selector applied to the native textarea. */
  @Prop() dataTest?: string = null;

  /** Emitted on every input event with the latest value. */
  @Event() uaiInput!: EventEmitter<{ value: string }>;

  /** Emitted when the user submits via Enter or the send button while value has non-whitespace text. */
  @Event() uaiSubmit!: EventEmitter<{ value: string }>;

  /** Focuses the internal textarea. */
  @Method()
  async setFocus(): Promise<void> {
    this.nativeTextarea?.focus();
  }

  private get canSend(): boolean {
    return !this.disabled && Boolean((this.value || '').trim().length > 0);
  }

  private handleInput = (event: Event): void => {
    const target = event.target as HTMLTextAreaElement;
    this.value = target.value;
    this.uaiInput.emit({ value: this.value });
  };

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.submit();
    }
  };

  private submit = (): void => {
    if (!this.canSend) return;
    this.uaiSubmit.emit({ value: (this.value || '').trim() });
  };

  render(): HTMLElement {
    const canSend = this.canSend;
    const message = this.danger ? this.errorMessage : this.helperMessage;
    const messageId = message ? `${this.textareaId}-msg` : undefined;

    return (
      <Host>
        <div
          class={{
            'textarea-chat': true,
            'textarea-chat--focused': this.focused,
            'textarea-chat--filled': canSend,
            'textarea-chat--error': this.danger,
            'textarea-chat--disabled': this.disabled,
          }}
        >
          {this.label && (
            <label class="textarea-chat__label" htmlFor={this.textareaId}>
              {this.label}
            </label>
          )}

          <div class="textarea-chat__container" part="container">
            <textarea
              ref={(el) => (this.nativeTextarea = el)}
              id={this.textareaId}
              part="textarea"
              class="textarea-chat__input"
              rows={this.rows}
              value={this.value}
              placeholder={this.placeholder}
              disabled={this.disabled}
              aria-label={!this.label ? this.ariaLabel : undefined}
              aria-invalid={this.danger ? 'true' : undefined}
              aria-describedby={messageId}
              data-test={this.dataTest}
              onInput={this.handleInput}
              onKeyDown={this.handleKeyDown}
              onFocus={() => (this.focused = true)}
              onBlur={() => (this.focused = false)}
            ></textarea>

            <div class="textarea-chat__actions" part="actions">
              <div class="textarea-chat__actions-left">
                <slot name="actions-left"></slot>
              </div>

              {this.showSend && (
                <uai-icon-button
                  class="textarea-chat__send"
                  icon="send"
                  size="short"
                  variant={canSend ? 'solid' : 'outline'}
                  disabled={!canSend}
                  aria-label={this.sendLabel}
                  onUaiClick={this.submit}
                ></uai-icon-button>
              )}
            </div>
          </div>

          {message && (
            <span id={messageId} part="message" class="textarea-chat__message">
              {message}
            </span>
          )}
        </div>
      </Host>
    );
  }
}

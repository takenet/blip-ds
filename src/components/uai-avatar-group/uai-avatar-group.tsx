import { Component, Event, EventEmitter, Host, Prop, Watch, h } from '@stencil/core';
import { warnLegacyValue } from '../../utils/deprecation';
import { UaiAvatarColor, UaiAvatarSize } from '../uai-avatar/uai-avatar';

export interface UaiAvatarGroupUser {
  id?: string;
  name?: string;
  thumbnail?: string;
}

export type UaiAvatarGroupLanguage = 'pt_BR' | 'en_US' | 'es_MX';

const TAG = 'uai-avatar-group';
const SIZES: readonly UaiAvatarSize[] = ['micro', 'extra-small', 'small', 'standard', 'large', 'extra-large'];
const LANGUAGES: readonly UaiAvatarGroupLanguage[] = ['pt_BR', 'en_US', 'es_MX'];
const MAX_VISIBLE = 5;
const FALLBACK_COLORS: readonly UaiAvatarColor[] = ['system', 'success', 'warning', 'error', 'info'];

const TEXTS: Record<
  UaiAvatarGroupLanguage,
  {
    groupLabel: string;
    overflowLabel: (count: number) => string;
  }
> = {
  pt_BR: {
    groupLabel: 'Grupo de avatares',
    overflowLabel: (count) => (count === 1 ? '+1 pessoa' : `+${count} pessoas`),
  },
  en_US: {
    groupLabel: 'Avatar group',
    overflowLabel: (count) => (count === 1 ? '+1 person' : `+${count} people`),
  },
  es_MX: {
    groupLabel: 'Grupo de avatares',
    overflowLabel: (count) => (count === 1 ? '+1 persona' : `+${count} personas`),
  },
};

/**
 * Overlapping horizontal stack of up to five UaiAvatar items with an overflow counter pill (+N).
 * Preserves the bds-avatar-group contract with UAI semantic tokens and adds the micro size.
 * Wrap the app in UaiThemeProvider.
 *
 * @slot - Optional custom UaiAvatar children when `users` is not supplied.
 * @part group - The horizontal flex container holding the avatars and overflow pill.
 * @part overflow - The "+N" counter pill shown when there are more than five users.
 */
@Component({
  tag: 'uai-avatar-group',
  styleUrl: 'uai-avatar-group.scss',
  shadow: true,
})
export class UaiAvatarGroup {
  private parsedUsers: UaiAvatarGroupUser[] = [];

  /** Avatar size: micro, extra-small, small, standard (default), large or extra-large. */
  @Prop({ reflect: true }) size?: UaiAvatarSize = 'standard';

  /** List of users (JSON string or array). Displays up to 5 avatars plus a "+N" overflow pill. */
  @Prop() users?: string | UaiAvatarGroupUser[];

  /** Enables interactive button semantics (role="button", keyboard Enter/Space, pointer cursor). */
  @Prop({ reflect: true }) canClick?: boolean = false;

  /** Accessible label for the group when interactive or standalone. Recommended for contextual descriptions. */
  @Prop({ attribute: 'aria-label' }) ariaLabel: string = null;

  /** Language used for default accessible labels: pt_BR (default), en_US or es_MX. */
  @Prop() language?: UaiAvatarGroupLanguage = 'pt_BR';

  /** Test selector applied to the group container. */
  @Prop() dataTest?: string = null;

  /** Emitted when the group is clicked or activated via Enter/Space while canClick is true. */
  @Event() uaiClickAvatarGroup!: EventEmitter<PointerEvent | KeyboardEvent>;

  @Watch('users')
  protected usersChanged(): void {
    this.parsedUsers = this.parseUsers(this.users);
  }

  componentWillLoad(): void {
    this.parsedUsers = this.parseUsers(this.users);
  }

  private parseUsers(raw?: string | UaiAvatarGroupUser[]): UaiAvatarGroupUser[] {
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private get resolvedSize(): UaiAvatarSize {
    if ((SIZES as readonly string[]).includes(this.size)) return this.size;
    warnLegacyValue(TAG, 'size', this.size, 'standard');
    return 'standard';
  }

  private handleClick = (event: PointerEvent): void => {
    if (!this.canClick) return;
    event.preventDefault();
    this.uaiClickAvatarGroup.emit(event);
  };

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (!this.canClick || (event.key !== 'Enter' && event.key !== ' ')) return;
    event.preventDefault();
    this.uaiClickAvatarGroup.emit(event);
  };

  private get resolvedLanguage(): UaiAvatarGroupLanguage {
    if ((LANGUAGES as readonly string[]).includes(this.language)) return this.language;
    return 'pt_BR';
  }

  render(): HTMLElement {
    const size = this.resolvedSize;
    const texts = TEXTS[this.resolvedLanguage];
    const hasUsers = this.users !== undefined && this.users !== null;
    const visibleUsers = this.parsedUsers.slice(0, MAX_VISIBLE);
    const overflowCount = Math.max(0, this.parsedUsers.length - MAX_VISIBLE);

    return (
      <Host>
        <div
          part="group"
          class={{
            'avatar-group': true,
            [`avatar-group--size-${size}`]: true,
            'avatar-group--clickable': !!this.canClick,
          }}
          role={this.canClick ? 'button' : 'group'}
          tabindex={this.canClick ? '0' : undefined}
          aria-label={this.ariaLabel || texts.groupLabel}
          data-test={this.dataTest}
          onClick={this.handleClick}
          onKeyDown={this.handleKeyDown}
        >
          {hasUsers ? (
            [
              ...visibleUsers.map((user, index) => (
                <uai-avatar
                  key={user.id || `${index}-${user.name || ''}`}
                  class="avatar-group__item"
                  name={user.name}
                  thumbnail={user.thumbnail}
                  color={FALLBACK_COLORS[index % FALLBACK_COLORS.length]}
                  size={size}
                ></uai-avatar>
              )),
              overflowCount > 0 && (
                <span
                  key="overflow"
                  part="overflow"
                  class={{
                    'avatar-group__overflow': true,
                    [`avatar-group__overflow--size-${size}`]: true,
                  }}
                  aria-label={texts.overflowLabel(overflowCount)}
                >
                  {`+${overflowCount}`}
                </span>
              ),
            ]
          ) : (
            <slot />
          )}
        </div>
      </Host>
    );
  }
}

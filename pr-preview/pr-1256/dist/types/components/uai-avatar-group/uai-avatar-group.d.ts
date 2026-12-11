import { EventEmitter } from '../../stencil-public-runtime';
import { UaiAvatarSize } from '../uai-avatar/uai-avatar';
export interface UaiAvatarGroupUser {
    id?: string;
    name?: string;
    thumbnail?: string;
}
/**
 * Overlapping horizontal stack of up to five UaiAvatar items with an overflow counter pill (+N).
 * Preserves the bds-avatar-group contract with UAI semantic tokens and adds the micro size.
 * Wrap the app in UaiThemeProvider.
 *
 * @slot - Optional custom UaiAvatar children when `users` is not supplied.
 * @part group - The horizontal flex container holding the avatars and overflow pill.
 * @part overflow - The "+N" counter pill shown when there are more than five users.
 */
export declare class UaiAvatarGroup {
    private parsedUsers;
    /** Avatar size: micro, extra-small, small, standard (default), large or extra-large. */
    size?: UaiAvatarSize;
    /** List of users (JSON string or array). Displays up to 5 avatars plus a "+N" overflow pill. */
    users?: string | UaiAvatarGroupUser[];
    /** Enables interactive button semantics (role="button", keyboard Enter/Space, pointer cursor). */
    canClick?: boolean;
    /** Accessible label for the group when interactive or standalone. */
    ariaLabel: string;
    /** Test selector applied to the group container. */
    dataTest?: string;
    /** Emitted when the group is clicked or activated via Enter/Space while canClick is true. */
    uaiClickAvatarGroup: EventEmitter<PointerEvent | KeyboardEvent>;
    protected usersChanged(): void;
    componentWillLoad(): void;
    private parseUsers;
    private get resolvedSize();
    private handleClick;
    private handleKeyDown;
    render(): HTMLElement;
}

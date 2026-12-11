import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const TAG = 'uai-avatar-group';
const SIZES = ['micro', 'extra-small', 'small', 'standard', 'large', 'extra-large'];
const MAX_VISIBLE = 5;
const FALLBACK_COLORS = ['system', 'success', 'warning', 'error', 'info'];
/**
 * Overlapping horizontal stack of up to five UaiAvatar items with an overflow counter pill (+N).
 * Preserves the bds-avatar-group contract with UAI semantic tokens and adds the micro size.
 * Wrap the app in UaiThemeProvider.
 *
 * @slot - Optional custom UaiAvatar children when `users` is not supplied.
 * @part group - The horizontal flex container holding the avatars and overflow pill.
 * @part overflow - The "+N" counter pill shown when there are more than five users.
 */
export class UaiAvatarGroup {
    constructor() {
        this.parsedUsers = [];
        /** Avatar size: micro, extra-small, small, standard (default), large or extra-large. */
        this.size = 'standard';
        /** Enables interactive button semantics (role="button", keyboard Enter/Space, pointer cursor). */
        this.canClick = false;
        /** Accessible label for the group when interactive or standalone. */
        this.ariaLabel = null;
        /** Test selector applied to the group container. */
        this.dataTest = null;
        this.handleClick = (event) => {
            if (!this.canClick)
                return;
            event.preventDefault();
            this.uaiClickAvatarGroup.emit(event);
        };
        this.handleKeyDown = (event) => {
            if (!this.canClick || (event.key !== 'Enter' && event.key !== ' '))
                return;
            event.preventDefault();
            this.uaiClickAvatarGroup.emit(event);
        };
    }
    usersChanged() {
        this.parsedUsers = this.parseUsers(this.users);
    }
    componentWillLoad() {
        this.parsedUsers = this.parseUsers(this.users);
    }
    parseUsers(raw) {
        if (!raw)
            return [];
        if (Array.isArray(raw))
            return raw;
        try {
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        }
        catch (_a) {
            return [];
        }
    }
    get resolvedSize() {
        if (SIZES.includes(this.size))
            return this.size;
        warnLegacyValue(TAG, 'size', this.size, 'standard');
        return 'standard';
    }
    render() {
        const size = this.resolvedSize;
        const hasUsers = this.users !== undefined && this.users !== null;
        const visibleUsers = this.parsedUsers.slice(0, MAX_VISIBLE);
        const overflowCount = Math.max(0, this.parsedUsers.length - MAX_VISIBLE);
        return (h(Host, { key: '1d77816d49adb3890c2aecf1ee776fd616f35c54' }, h("div", { key: 'da7648b8e7d47cad699c890fb70e79a1a4efe75e', part: "group", class: {
                'avatar-group': true,
                [`avatar-group--size-${size}`]: true,
                'avatar-group--clickable': !!this.canClick,
            }, role: this.canClick ? 'button' : 'group', tabindex: this.canClick ? '0' : undefined, "aria-label": this.ariaLabel || undefined, "data-test": this.dataTest, onClick: this.handleClick, onKeyDown: this.handleKeyDown }, hasUsers ? ([
            ...visibleUsers.map((user, index) => (h("uai-avatar", { key: user.id || `${index}-${user.name || ''}`, class: "avatar-group__item", name: user.name, thumbnail: user.thumbnail, color: FALLBACK_COLORS[index % FALLBACK_COLORS.length], size: size }))),
            overflowCount > 0 && (h("span", { key: "overflow", part: "overflow", class: {
                    'avatar-group__overflow': true,
                    [`avatar-group__overflow--size-${size}`]: true,
                }, "aria-label": `+${overflowCount}` }, `+${overflowCount}`)),
        ]) : (h("slot", null)))));
    }
    static get is() { return "uai-avatar-group"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-avatar-group.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-avatar-group.css"]
        };
    }
    static get properties() {
        return {
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiAvatarSize",
                    "resolved": "\"extra-large\" | \"extra-small\" | \"large\" | \"micro\" | \"small\" | \"standard\"",
                    "references": {
                        "UaiAvatarSize": {
                            "location": "import",
                            "path": "../uai-avatar/uai-avatar",
                            "id": "src/components/uai-avatar/uai-avatar.tsx::UaiAvatarSize",
                            "referenceLocation": "UaiAvatarSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Avatar size: micro, extra-small, small, standard (default), large or extra-large."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'standard'"
            },
            "users": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string | UaiAvatarGroupUser[]",
                    "resolved": "UaiAvatarGroupUser[] | string",
                    "references": {
                        "UaiAvatarGroupUser": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-avatar-group/uai-avatar-group.tsx",
                            "id": "src/components/uai-avatar-group/uai-avatar-group.tsx::UaiAvatarGroupUser"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "List of users (JSON string or array). Displays up to 5 avatars plus a \"+N\" overflow pill."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "users"
            },
            "canClick": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Enables interactive button semantics (role=\"button\", keyboard Enter/Space, pointer cursor)."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "can-click",
                "defaultValue": "false"
            },
            "ariaLabel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Accessible label for the group when interactive or standalone."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "aria-label",
                "defaultValue": "null"
            },
            "dataTest": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Test selector applied to the group container."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get events() {
        return [{
                "method": "uaiClickAvatarGroup",
                "name": "uaiClickAvatarGroup",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the group is clicked or activated via Enter/Space while canClick is true."
                },
                "complexType": {
                    "original": "PointerEvent | KeyboardEvent",
                    "resolved": "KeyboardEvent | PointerEvent",
                    "references": {
                        "PointerEvent": {
                            "location": "global",
                            "id": "global::PointerEvent"
                        },
                        "KeyboardEvent": {
                            "location": "global",
                            "id": "global::KeyboardEvent"
                        }
                    }
                }
            }];
    }
    static get watchers() {
        return [{
                "propName": "users",
                "methodName": "usersChanged"
            }];
    }
}

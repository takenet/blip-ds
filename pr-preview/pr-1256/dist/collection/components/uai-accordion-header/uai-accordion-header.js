import { Host, forceUpdate, h } from "@stencil/core";
import { accordionOf } from "../uai-accordion/uai-accordion-dom";
import { warnLegacyValue } from "../../utils/deprecation";
const ICON_COLORS = [
    'content-primary',
    'content-secondary',
    'content-disabled',
    'content-inverse',
    'content-link',
    'feedback-info',
    'feedback-success',
    'feedback-warning',
    'feedback-error',
];
const SIZES = ['standard', 'short'];
/**
 * Heading of a uai-accordion. The toggle (leading, title and default slot) is the only element with role="button":
 * click, Enter or Space toggle the item. The actions slot sits outside it, so its buttons are never nested
 * interactive content. Use one per accordion, before the body; pair it with accordionTitle; avoid more than two actions.
 *
 * @slot - Summary between the title and the arrow, inside the clickable area (caption, content/secondary). Use for short text or status; pair with accordionTitle; avoid buttons and links here (use actions).
 * @slot actions - Item actions (e.g. Copiar JSON), after the summary and before the arrow, outside the clickable area. Use UaiButton or UaiIconButton size="short", at most two, with aria-label when icon-only; pair with a specific label; avoid more than two (use a "more options" dropdown).
 * @part header - The row with the toggle, the actions and the arrow. It has the hover overlay and the focus ring.
 * @part toggle - The role="button" element: leading avatar or icon, title and the default slot.
 * @part actions - The container of the actions slot. Hidden when the slot is empty.
 * @part arrow - The 32 pixel area of the arrow. Hidden from assistive technology and not focusable.
 */
export class UaiAccordionHeader {
    constructor() {
        this.hasActions = false;
        /** Title of the section, on one line with ellipsis. Use a short name; pair with icon or avatar when it helps scanning; avoid long sentences. */
        this.accordionTitle = null;
        /** Leading UAI icon name, shown only without avatar. Use to identify the section; pair with accordionTitle; avoid icons without meaning. */
        this.icon = null;
        /** Color of the icon and the arrow: 'inherit', a UAI icon color (e.g. content-secondary) or a CSS color. Use the content colors; pair with icon; avoid color as the only meaning. */
        this.iconColor = 'inherit';
        /** Avatar name; the avatar takes priority over icon. Use for people or bots; pair with avatarThumb; avoid it together with icon. */
        this.avatarName = null;
        /** Avatar image URL; the avatar takes priority over icon. Use with avatarName as fallback; pair with avatarName; avoid decorative images. */
        this.avatarThumb = null;
        /** Header size: standard (64 pixels, default) or short (40 pixels, for dense UIs). The body follows it. Use short in inspectors and side panels; pair with size="short" actions; avoid mixing sizes in one group. */
        this.size = 'standard';
        /** Test selector on the header row. Use for automation; pair with semantic queries; avoid styling by it. */
        this.dataTest = null;
        /**
         * Open state mirrored from the owning uai-accordion.
         * @internal
         */
        this.expanded = false;
        /**
         * Ids of the bodies this header controls, set by the owning uai-accordion.
         * @internal
         */
        this.controls = null;
        /** Click on the toggle, the arrow or the header padding toggles; click on an action does not. */
        this.onClick = (event) => {
            if (this.isInActions(event))
                return;
            this.toggle();
        };
        this.onKeyDown = (event) => {
            if (event.target !== this.toggleEl)
                return;
            if (event.key === 'Enter') {
                event.preventDefault();
                this.toggle();
            }
            else if (event.key === ' ') {
                // Like a native button: Space does not scroll on keydown and toggles on keyup.
                event.preventDefault();
            }
        };
        this.onKeyUp = (event) => {
            if (event.target === this.toggleEl && event.key === ' ') {
                event.preventDefault();
                this.toggle();
            }
        };
        this.onActionsSlotChange = (event) => {
            this.hasActions = event.target.assignedElements().length > 0;
        };
    }
    /** Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async toggle() {
        const accordion = accordionOf(this.el);
        if (accordion)
            await accordion.toggle();
        else
            this.expanded = !this.expanded;
    }
    /** Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async open() {
        const accordion = accordionOf(this.el);
        if (accordion)
            await accordion.open();
        else
            this.expanded = true;
    }
    /** Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    async close() {
        const accordion = accordionOf(this.el);
        if (accordion)
            await accordion.close();
        else
            this.expanded = false;
    }
    sizeChanged() {
        const accordion = accordionOf(this.el);
        if (accordion)
            forceUpdate(accordion);
    }
    componentWillLoad() {
        this.hasActions = Array.from(this.el.children).some((child) => child.getAttribute('slot') === 'actions');
    }
    componentDidRender() {
        this.linkBodies();
    }
    get resolvedSize() {
        if (SIZES.includes(this.size))
            return this.size;
        warnLegacyValue('uai-accordion-header', 'size', this.size, 'standard');
        return 'standard';
    }
    /**
     * aria-controls on an element inside the shadow root cannot name ids of the light DOM, so the bodies are linked by
     * element reference (ARIA element reflection), which may point to elements of an ancestor tree.
     */
    linkBodies() {
        const toggle = this.toggleEl;
        if (!toggle || !('ariaControlsElements' in toggle))
            return;
        const root = this.el.getRootNode();
        const bodies = (this.controls || '')
            .split(' ')
            .filter(Boolean)
            .map((id) => { var _a; return (_a = root.getElementById) === null || _a === void 0 ? void 0 : _a.call(root, id); })
            .filter(Boolean);
        toggle.ariaControlsElements = bodies.length ? bodies : null;
    }
    isInActions(event) {
        return event.composedPath().some((target) => { var _a; return (_a = target.classList) === null || _a === void 0 ? void 0 : _a.contains('header__actions'); });
    }
    iconColorProps() {
        const color = this.iconColor;
        if (!color || color === 'inherit')
            return {};
        if (ICON_COLORS.includes(color))
            return { color: color };
        return { style: { color } };
    }
    render() {
        const size = this.resolvedSize;
        const iconSize = size === 'short' ? 'small' : 'medium';
        const iconColor = this.iconColorProps();
        const hasAvatar = !!(this.avatarName || this.avatarThumb);
        return (h(Host, { key: '17787d0738cabfa88860d69df80a16de82eeea0a', class: { 'uai-accordion-header--open': this.expanded, [`uai-accordion-header--${size}`]: true } }, h("div", { key: '38cf66536a4373a3d09949f5b542ed28c5f8b1ed', class: "header", part: "header", "data-test": this.dataTest, onClick: this.onClick }, h("div", { key: '31471849b7b33c12e77a3ccd6fd61bdbc6cb3e78', class: "header__toggle", part: "toggle", role: "button", tabindex: "0", "aria-expanded": this.expanded ? 'true' : 'false', ref: (el) => (this.toggleEl = el), onKeyDown: this.onKeyDown, onKeyUp: this.onKeyUp }, hasAvatar ? (h("uai-avatar", { class: "header__leading", name: this.avatarName, thumbnail: this.avatarThumb, size: size === 'short' ? 'micro' : 'extra-small' })) : (this.icon && h("uai-icon", Object.assign({ class: "header__leading", name: this.icon, size: iconSize }, iconColor))), this.accordionTitle && h("span", { key: 'adb03444b0c88aaf7a6ad6a91150bab2f7bc7f05', class: "header__title" }, this.accordionTitle), h("div", { key: '52309767eee360392a6e54b657e89c485ec73421', class: "header__slot" }, h("slot", { key: '1efe669b9499fdca292038b1282355ee4a5bbd49' }))), h("div", { key: '556c0331b1733678e8d4d074a1d741e636add456', class: { header__actions: true, 'header__actions--empty': !this.hasActions }, part: "actions" }, h("slot", { key: '54d24929d85f0565ff8b9ba78082b372d2846c25', name: "actions", onSlotchange: this.onActionsSlotChange })), h("span", { key: 'c55ddd82856c6ec666f5e3318746ddd2fbf7708e', class: "header__arrow", part: "arrow", "aria-hidden": "true" }, h("uai-icon", Object.assign({ key: '966685afb7436d5f61834b49f26e7cd7ba856480', name: "arrow-down", size: iconSize }, iconColor))))));
    }
    static get is() { return "uai-accordion-header"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-accordion-header.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-accordion-header.css"]
        };
    }
    static get properties() {
        return {
            "accordionTitle": {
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
                    "text": "Title of the section, on one line with ellipsis. Use a short name; pair with icon or avatar when it helps scanning; avoid long sentences."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "accordion-title",
                "defaultValue": "null"
            },
            "icon": {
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
                    "text": "Leading UAI icon name, shown only without avatar. Use to identify the section; pair with accordionTitle; avoid icons without meaning."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "icon",
                "defaultValue": "null"
            },
            "iconColor": {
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
                    "text": "Color of the icon and the arrow: 'inherit', a UAI icon color (e.g. content-secondary) or a CSS color. Use the content colors; pair with icon; avoid color as the only meaning."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "icon-color",
                "defaultValue": "'inherit'"
            },
            "avatarName": {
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
                    "text": "Avatar name; the avatar takes priority over icon. Use for people or bots; pair with avatarThumb; avoid it together with icon."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "avatar-name",
                "defaultValue": "null"
            },
            "avatarThumb": {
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
                    "text": "Avatar image URL; the avatar takes priority over icon. Use with avatarName as fallback; pair with avatarName; avoid decorative images."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "avatar-thumb",
                "defaultValue": "null"
            },
            "size": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiAccordionHeaderSize",
                    "resolved": "\"short\" | \"standard\"",
                    "references": {
                        "UaiAccordionHeaderSize": {
                            "location": "import",
                            "path": "../uai-accordion/uai-accordion-dom",
                            "id": "src/components/uai-accordion/uai-accordion-dom.ts::UaiAccordionHeaderSize",
                            "referenceLocation": "UaiAccordionHeaderSize"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Header size: standard (64 pixels, default) or short (40 pixels, for dense UIs). The body follows it. Use short in inspectors and side panels; pair with size=\"short\" actions; avoid mixing sizes in one group."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "size",
                "defaultValue": "'standard'"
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
                    "text": "Test selector on the header row. Use for automation; pair with semantic queries; avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            },
            "expanded": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [{
                            "name": "internal",
                            "text": undefined
                        }],
                    "text": "Open state mirrored from the owning uai-accordion."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "expanded",
                "defaultValue": "false"
            },
            "controls": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [{
                            "name": "internal",
                            "text": undefined
                        }],
                    "text": "Ids of the bodies this header controls, set by the owning uai-accordion."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "controls",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "hasActions": {}
        };
    }
    static get methods() {
        return {
            "toggle": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.",
                    "tags": []
                }
            },
            "open": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.",
                    "tags": []
                }
            },
            "close": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "size",
                "methodName": "sizeChanged"
            }];
    }
}

import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
import { lockScroll, unlockScroll } from "../../utils/scroll-lock";
const VARIANTS = ['system', 'info', 'success', 'warning', 'error'];
const ICONS = {
    system: 'message-ballon',
    info: 'info',
    success: 'checkball',
    warning: 'warning',
    error: 'error',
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
export class UaiDialog {
    constructor() {
        /** Semantic variant of the header: system, info, success, warning or error. Use the one that matches the consequence; avoid color alone to convey meaning. */
        this.variant = 'system';
        /** Opens or closes the dialog. Use for declarative control; pair with uaiDialogChanged; avoid toggling it on every render. */
        this.open = false;
        /** Closes the dialog when the backdrop is clicked. Use false when the person must pick an explicit action. */
        this.outzoneClose = true;
        /** Closes the dialog when Escape is pressed. Use false only for mandatory choices; pair with outzoneClose false. */
        this.escapeClose = true;
        /** Test selector on the dialog panel. Use for automation; pair with semantic queries; avoid styling by it. */
        this.dataTest = null;
        /** Test selector on the backdrop. Use for automation; pair with semantic queries; avoid styling by it. */
        this.dtOutzone = null;
        /** Tracks whether the actions slot has content so the footer collapses cleanly when empty. */
        this.hasActions = false;
        this.scrollLocked = false;
        this.onActionsSlotChange = (event) => {
            const slot = event.target;
            this.hasActions =
                typeof slot.assignedElements === 'function' ? slot.assignedElements().length > 0 : this.hasActionsInLightDom();
        };
        this.onCancel = (event) => {
            event.preventDefault();
            if (this.escapeClose)
                this.setOpen(false);
        };
        this.onNativeClose = () => {
            if (this.open)
                this.setOpen(false);
        };
        this.onOutzoneClick = () => {
            if (this.outzoneClose === true)
                this.setOpen(false);
        };
    }
    /** Opens the dialog when closed and closes it when open. Use for imperative control; pair with uaiDialogChanged. */
    async toggle() {
        this.setOpen(!this.open);
    }
    openChanged() {
        this.syncScrollLock();
    }
    variantChanged() {
        this.warnVariant();
    }
    connectedCallback() {
        this.syncScrollLock();
    }
    componentWillLoad() {
        this.warnVariant();
        this.hasActions = this.hasActionsInLightDom();
    }
    componentDidRender() {
        this.syncNativeDialog();
    }
    disconnectedCallback() {
        this.releaseScrollLock();
    }
    warnVariant() {
        if (!VARIANTS.includes(this.variant))
            warnLegacyValue('uai-dialog', 'variant', this.variant, 'system');
    }
    syncScrollLock() {
        if (this.open && !this.scrollLocked) {
            this.scrollLocked = true;
            lockScroll();
        }
        else if (!this.open && this.scrollLocked) {
            this.releaseScrollLock();
        }
    }
    releaseScrollLock() {
        if (!this.scrollLocked)
            return;
        this.scrollLocked = false;
        unlockScroll();
    }
    setOpen(next) {
        this.open = next;
        this.uaiDialogChanged.emit({ dialogStatus: next ? 'opened' : 'closed' });
    }
    syncNativeDialog() {
        const dialog = this.dialogEl;
        if (!dialog || typeof dialog.showModal !== 'function')
            return;
        if (this.open && !dialog.open)
            dialog.showModal();
        else if (!this.open && dialog.open)
            dialog.close();
    }
    hasActionsInLightDom() {
        return Array.from(this.el.children).some((child) => child.getAttribute('slot') === 'actions');
    }
    render() {
        const variant = VARIANTS.includes(this.variant) ? this.variant : 'system';
        const iconName = this.icon || ICONS[variant];
        const urgent = variant === 'warning' || variant === 'error';
        return (h(Host, { key: '7407e8682b6e2ad50503c484f0b7db082545bbab' }, h("dialog", { key: '00fd0d53bd141c91b6261e7723a5e6307eea439b', ref: (el) => (this.dialogEl = el), class: {
                dialog__backdrop: true,
                'dialog__backdrop--open': this.open,
            }, part: "dialog", role: urgent ? 'alertdialog' : undefined, "aria-label": this.heading ? undefined : this.label, "aria-labelledby": this.heading ? 'dialog-title' : undefined, "aria-describedby": "dialog-message", onCancel: this.onCancel, onClose: this.onNativeClose }, h("div", { key: '69e6ade55597127000ffb4d5e8e3cb3a178d6752', class: "outzone", onClick: this.onOutzoneClick, "data-test": this.dtOutzone }), h("div", { key: 'fae38c3b599b31418e0daa2e3d1dce4fc604c4fa', class: "dialog", part: "panel", "data-test": this.dataTest }, h("div", { key: '018c371badfe0ec7eba42489b71db3ef959d86fa', class: { dialog__header: true, [`dialog__header--${variant}`]: true }, part: "header" }, h("uai-icon", { key: '15e804e3e5f0ddaa05bb4e497dcef3dc4572e260', class: "dialog__icon", part: "icon", name: iconName, size: "medium", "aria-hidden": "true" }), this.heading && (h("uai-typo", { key: '905ce115ae407c42d685916fbdc4c5636e4b9e06', id: "dialog-title", class: "dialog__title", part: "title", tag: "h2", variant: "title-md", bold: "semibold", margin: false }, this.heading))), h("div", { key: 'dbaae642e4128a0fa351d44511b9be7abbe7fae1', id: "dialog-message", class: "dialog__body", part: "body" }, h("uai-typo", { key: '85210c75eb4054034be625cf28a8c56cb9040fab', class: "dialog__message", tag: "p", variant: "body-base", margin: false }, h("slot", { key: '3811c92cd77ecd112514d26aef863dd9d29ff274' }, this.message))), h("div", { key: '8d899ebe4535ba714021ceddeda0438a7229b163', class: { dialog__actions: true, 'dialog__actions--empty': !this.hasActions }, part: "actions" }, h("slot", { key: 'c5fcdef59c3e35a0fbf78844a3600a2a1a6c7f10', name: "actions", onSlotchange: this.onActionsSlotChange }))))));
    }
    static get is() { return "uai-dialog"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-dialog.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-dialog.css"]
        };
    }
    static get properties() {
        return {
            "variant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiDialogVariant",
                    "resolved": "\"error\" | \"info\" | \"success\" | \"system\" | \"warning\"",
                    "references": {
                        "UaiDialogVariant": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-dialog/uai-dialog.tsx",
                            "id": "src/components/uai-dialog/uai-dialog.tsx::UaiDialogVariant"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Semantic variant of the header: system, info, success, warning or error. Use the one that matches the consequence; avoid color alone to convey meaning."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "variant",
                "defaultValue": "'system'"
            },
            "heading": {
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
                    "text": "Short one-line title shown in the header. Also names the dialog for assistive technology; avoid multi-line headings."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "heading"
            },
            "message": {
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
                    "text": "Concise body text (up to three lines) explaining the context or consequence. Overridden when default slot content is provided."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "message"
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
                    "text": "Optional icon name overriding the default icon for the variant. Use a UAI icon name; omit to keep the semantic default."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "icon"
            },
            "open": {
                "type": "boolean",
                "mutable": true,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Opens or closes the dialog. Use for declarative control; pair with uaiDialogChanged; avoid toggling it on every render."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "open",
                "defaultValue": "false"
            },
            "outzoneClose": {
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
                    "text": "Closes the dialog when the backdrop is clicked. Use false when the person must pick an explicit action."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "outzone-close",
                "defaultValue": "true"
            },
            "escapeClose": {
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
                    "text": "Closes the dialog when Escape is pressed. Use false only for mandatory choices; pair with outzoneClose false."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "escape-close",
                "defaultValue": "true"
            },
            "label": {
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
                    "text": "Accessible name of the dialog when no heading is provided. Use a short sentence; omit when heading is set."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "label"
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
                    "text": "Test selector on the dialog panel. Use for automation; pair with semantic queries; avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            },
            "dtOutzone": {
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
                    "text": "Test selector on the backdrop. Use for automation; pair with semantic queries; avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "dt-outzone",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "hasActions": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiDialogChanged",
                "name": "uaiDialogChanged",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the dialog opens or closes. Use to sync external state; avoid duplicate handlers."
                },
                "complexType": {
                    "original": "{ dialogStatus: 'opened' | 'closed' }",
                    "resolved": "{ dialogStatus: \"opened\" | \"closed\"; }",
                    "references": {}
                }
            }];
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
                    "text": "Opens the dialog when closed and closes it when open. Use for imperative control; pair with uaiDialogChanged.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "open",
                "methodName": "openChanged"
            }, {
                "propName": "variant",
                "methodName": "variantChanged"
            }];
    }
}

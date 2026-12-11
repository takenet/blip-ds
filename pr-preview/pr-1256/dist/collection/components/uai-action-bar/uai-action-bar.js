import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const TAG = 'uai-action-bar';
const POSITIONS = ['floating', 'docked'];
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
export class UaiActionBar {
    constructor() {
        this.autoPosition = 'floating';
        this.fixedBounds = null;
        this.shaking = false;
        /** Shows the leading ghost cancel button. */
        this.showCancel = true;
        /** Label of the leading cancel button. */
        this.cancelLabel = 'Cancelar';
        /** Warning text shown in feedback/error color when required fields are missing. */
        this.requirementText = null;
        /** Secondary metadata text such as last updated date. */
        this.updatedText = null;
        /** Shows the saving spinner and savingText in a polite live region. */
        this.saving = false;
        /** Label shown alongside the spinner while saving is true. */
        this.savingText = 'Salvando alterações';
        /** Shows the secondary outline button before the primary action. */
        this.showSecondaryAction = true;
        /** Label of the secondary outline button. */
        this.secondaryLabel = 'Voltar';
        /** Label of the primary solid button. */
        this.primaryLabel = 'Avançar';
        /** Disables the primary action button. */
        this.primaryDisabled = false;
        /** CSS selector of the scroll container to observe when docking automatically. Defaults to window. */
        this.scrollContainer = null;
        /** Test selector applied to the action bar surface. */
        this.dataTest = null;
        this.syncScrollState = () => {
            const hostRect = this.el.getBoundingClientRect();
            if (this.barEl) {
                const height = this.barEl.offsetHeight;
                if (height > 0)
                    this.el.style.minHeight = `${height}px`;
            }
            if (this.position !== undefined && this.position !== null) {
                this.fixedBounds = null;
                return;
            }
            const viewportBottom = this.scrollTarget && this.scrollTarget !== window
                ? this.scrollTarget.getBoundingClientRect().bottom
                : window.innerHeight;
            const shouldDock = viewportBottom >= hostRect.bottom - 4;
            this.autoPosition = shouldDock ? 'docked' : 'floating';
            this.fixedBounds = shouldDock || hostRect.width <= 0 ? null : { left: hostRect.left, width: hostRect.width };
        };
    }
    positionChanged() {
        this.syncScrollState();
    }
    requirementTextChanged(newValue, oldValue) {
        if (newValue && newValue !== oldValue) {
            void this.shake();
        }
    }
    /** Triggers a brief horizontal shake animation on the action bar to draw attention to missing requirements. */
    async shake() {
        if (this.barEl) {
            this.barEl.classList.remove('action-bar--shake');
            void this.barEl.offsetWidth;
            this.barEl.classList.add('action-bar--shake');
        }
        this.shaking = true;
    }
    componentDidLoad() {
        this.attachScrollListeners();
        this.syncScrollState();
    }
    disconnectedCallback() {
        this.detachScrollListeners();
    }
    get effectivePosition() {
        if (this.position !== undefined && this.position !== null) {
            if (POSITIONS.includes(this.position))
                return this.position;
            warnLegacyValue(TAG, 'position', this.position, 'floating');
            return 'floating';
        }
        return this.autoPosition;
    }
    attachScrollListeners() {
        this.detachScrollListeners();
        const custom = this.scrollContainer ? document.querySelector(this.scrollContainer) : null;
        this.scrollTarget = custom || window;
        this.scrollTarget.addEventListener('scroll', this.syncScrollState, { passive: true });
        window.addEventListener('resize', this.syncScrollState, { passive: true });
        if (typeof ResizeObserver !== 'undefined') {
            this.resizeObserver = new ResizeObserver(() => this.syncScrollState());
            this.resizeObserver.observe(this.el);
            if (this.barEl)
                this.resizeObserver.observe(this.barEl);
        }
    }
    detachScrollListeners() {
        var _a, _b;
        (_a = this.scrollTarget) === null || _a === void 0 ? void 0 : _a.removeEventListener('scroll', this.syncScrollState);
        window.removeEventListener('resize', this.syncScrollState);
        (_b = this.resizeObserver) === null || _b === void 0 ? void 0 : _b.disconnect();
        this.resizeObserver = undefined;
    }
    render() {
        const pos = this.effectivePosition;
        const isFloating = pos === 'floating';
        const inlineStyle = isFloating && this.fixedBounds
            ? { left: `${this.fixedBounds.left}px`, width: `${this.fixedBounds.width}px` }
            : undefined;
        return (h(Host, { key: '5ba5760e638705d69388453149ab2845c64f5b47' }, h("div", { key: '02ba9890b1131043d5e580a1549a638588e95a5b', ref: (el) => (this.barEl = el), part: "bar", class: {
                'action-bar': true,
                'action-bar--floating': isFloating,
                'action-bar--docked': !isFloating,
                'action-bar--shake': this.shaking,
            }, style: inlineStyle, "data-test": this.dataTest, onAnimationEnd: () => {
                this.shaking = false;
            } }, h("div", { key: 'c26754ffc6df9eca78f0b2fdbd063c82914f06cc', class: "action-bar__left" }, this.showCancel && (h("uai-button", { key: '3f7c4b39553cbdd0110cca8fb132394c0bdc0800', variant: "text", size: "medium", onUaiClick: () => this.uaiCancel.emit() }, this.cancelLabel)), h("slot", { key: '7b28aad442a8e694c45dfe29ea721d65eea623c3', name: "status" }, this.requirementText && (h("span", { key: '67878fa7a0302510fb81bb30e7039c3920fcfa59', class: "action-bar__requirement", role: "status", "aria-live": "polite" }, h("uai-icon", { key: '456db46ce4d767b276e177258682ffc006aac3f9', name: "warning", size: "medium", "aria-hidden": "true" }), h("span", { key: 'b0113e0b004eb6a664a2ed1015737fa9009c22f0' }, this.requirementText))), this.updatedText && h("span", { key: 'ea149b446ceba08bb7cdabbdb9a03db8326b05cb', class: "action-bar__meta" }, this.updatedText), this.saving && (h("span", { key: '8b1ae757981b352ff9b4abf7d2000ee3bca8386d', class: "action-bar__saving", role: "status", "aria-live": "polite" }, h("span", { key: '2fff515f7438aa52a8e93cab7bdbc6e51c6e51ab', class: "action-bar__spinner", "aria-hidden": "true" }), h("span", { key: '68633076299abacd8af6c25d1fce8c386c1802d0' }, this.savingText))))), h("div", { key: '5686bb73b6f1feafefe931befae28c1d94c8cd87', class: "action-bar__actions", part: "actions" }, h("slot", { key: '7579f7a85a6ebff6c277f41d2fbb02e4639584b2', name: "actions" }, this.showSecondaryAction && (h("uai-button", { key: '084cc6759b6d04be4ee2c55873e6ebcc9da3f997', variant: "outline", size: "medium", onUaiClick: () => this.uaiSecondaryAction.emit() }, this.secondaryLabel)), h("uai-button", { key: '295934f311c80ce8a25d7a1db1c470dbffddb027', variant: "solid", size: "medium", disabled: this.primaryDisabled, onUaiClick: () => {
                if (this.requirementText)
                    void this.shake();
                this.uaiPrimaryAction.emit();
            } }, this.primaryLabel))))));
    }
    static get is() { return "uai-action-bar"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-action-bar.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-action-bar.css"]
        };
    }
    static get properties() {
        return {
            "position": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiActionBarPosition",
                    "resolved": "\"docked\" | \"floating\"",
                    "references": {
                        "UaiActionBarPosition": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-action-bar/uai-action-bar.tsx",
                            "id": "src/components/uai-action-bar/uai-action-bar.tsx::UaiActionBarPosition"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Explicit position override: 'floating' or 'docked'. Omit to enable automatic scroll-based docking."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "position"
            },
            "showCancel": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Shows the leading ghost cancel button."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-cancel",
                "defaultValue": "true"
            },
            "cancelLabel": {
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
                    "text": "Label of the leading cancel button."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "cancel-label",
                "defaultValue": "'Cancelar'"
            },
            "requirementText": {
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
                    "text": "Warning text shown in feedback/error color when required fields are missing."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "requirement-text",
                "defaultValue": "null"
            },
            "updatedText": {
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
                    "text": "Secondary metadata text such as last updated date."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "updated-text",
                "defaultValue": "null"
            },
            "saving": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Shows the saving spinner and savingText in a polite live region."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "saving",
                "defaultValue": "false"
            },
            "savingText": {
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
                    "text": "Label shown alongside the spinner while saving is true."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "saving-text",
                "defaultValue": "'Salvando altera\u00E7\u00F5es'"
            },
            "showSecondaryAction": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Shows the secondary outline button before the primary action."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-secondary-action",
                "defaultValue": "true"
            },
            "secondaryLabel": {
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
                    "text": "Label of the secondary outline button."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "secondary-label",
                "defaultValue": "'Voltar'"
            },
            "primaryLabel": {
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
                    "text": "Label of the primary solid button."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "primary-label",
                "defaultValue": "'Avan\u00E7ar'"
            },
            "primaryDisabled": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Disables the primary action button."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "primary-disabled",
                "defaultValue": "false"
            },
            "scrollContainer": {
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
                    "text": "CSS selector of the scroll container to observe when docking automatically. Defaults to window."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "scroll-container",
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
                    "text": "Test selector applied to the action bar surface."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "autoPosition": {},
            "fixedBounds": {},
            "shaking": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiCancel",
                "name": "uaiCancel",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the cancel button is clicked."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "uaiSecondaryAction",
                "name": "uaiSecondaryAction",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the secondary action button is clicked."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }, {
                "method": "uaiPrimaryAction",
                "name": "uaiPrimaryAction",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the primary action button is clicked."
                },
                "complexType": {
                    "original": "void",
                    "resolved": "void",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "shake": {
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
                    "text": "Triggers a brief horizontal shake animation on the action bar to draw attention to missing requirements.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "position",
                "methodName": "positionChanged"
            }, {
                "propName": "requirementText",
                "methodName": "requirementTextChanged"
            }];
    }
}

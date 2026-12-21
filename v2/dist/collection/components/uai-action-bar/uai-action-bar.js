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
    scrollContainerChanged() {
        this.attachScrollListeners();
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
        return (h(Host, { key: '58d3f14df0c3c94282571c5752872609c3247598' }, h("div", { key: '888cd78a49d0d60e720a7c6652c15580e8acc4bb', ref: (el) => (this.barEl = el), part: "bar", class: {
                'action-bar': true,
                'action-bar--floating': isFloating,
                'action-bar--docked': !isFloating,
                'action-bar--shake': this.shaking,
            }, style: inlineStyle, "data-test": this.dataTest, onAnimationEnd: () => {
                this.shaking = false;
            } }, h("div", { key: 'e6abf51bed1ae679cf05e7ebc35be68a45cccfc2', class: "action-bar__left" }, this.showCancel && (h("uai-button", { key: 'c53a78467a09d58838c22ccf52caf4a66427cae0', variant: "text", size: "medium", onUaiClick: () => this.uaiCancel.emit() }, this.cancelLabel)), h("span", { key: 'e59d41286b641d16c77c3afd6300b68b22fdc2ac', class: "action-bar__live", role: "status", "aria-live": "polite" }, [this.requirementText, this.saving ? this.savingText : ''].filter(Boolean).join('. ')), h("slot", { key: 'e8ac451fbc0765799c412e81cd5b870131ec9d58', name: "status" }, this.requirementText && (h("span", { key: 'e5f1d64f6a56de387266b4c708611f1cd6d03f0e', class: "action-bar__requirement" }, h("uai-icon", { key: '74d77405eb362883e44f2620eb707e6859570dae', name: "warning", size: "medium", "aria-hidden": "true" }), h("span", { key: '76fd9f813d974ce0e53261665a1b6760592e0cce' }, this.requirementText))), this.updatedText && h("span", { key: '81c9c90f0191d31753ceac887a1ad1d0aca4e724', class: "action-bar__meta" }, this.updatedText), this.saving && (h("span", { key: 'f7fce99b9b326f654210ba21296f7e30d3ba796a', class: "action-bar__saving" }, h("uai-spinner", { key: 'cc6ab4212a9ede4bf0a2d1bff313a1c6750146fc', shape: "ring", size: "extra-small", decorative: true }), h("span", { key: 'e748074f7dfe80dd4ad565baf0b576e2b2c8977b' }, this.savingText))))), h("div", { key: '194e6a965ed63f948834897dbb1b54ffac565134', class: "action-bar__actions", part: "actions" }, h("slot", { key: '3e7f56c4ceed62fefd179459a33491a48557b39d', name: "actions" }, this.showSecondaryAction && (h("uai-button", { key: 'd3dbf6e44927f372faec8539a586787c7bc5808f', variant: "outline", size: "medium", onUaiClick: () => this.uaiSecondaryAction.emit() }, this.secondaryLabel)), h("uai-button", { key: '974abf2c152794f9f4bc4f2d6bfddee912c5410c', variant: "solid", size: "medium", disabled: this.primaryDisabled, onUaiClick: () => {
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
                "propName": "scrollContainer",
                "methodName": "scrollContainerChanged"
            }, {
                "propName": "requirementText",
                "methodName": "requirementTextChanged"
            }];
    }
}

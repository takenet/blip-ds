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
        return (h(Host, { key: 'cc6b323677e9ecfd6ce9b6781b6c564b884dd705' }, h("div", { key: 'c65733bd34282168037ce7c156a0fb70188b846a', ref: (el) => (this.barEl = el), part: "bar", class: {
                'action-bar': true,
                'action-bar--floating': isFloating,
                'action-bar--docked': !isFloating,
            }, style: inlineStyle, "data-test": this.dataTest }, h("div", { key: 'fa492e15cb76f1552cda9315917bf032646c4a0e', class: "action-bar__left" }, this.showCancel && (h("uai-button", { key: '967768838faab2b32bfab133a9bc6edb935ef5db', variant: "text", size: "medium", onUaiClick: () => this.uaiCancel.emit() }, this.cancelLabel)), h("slot", { key: '15bb9f14de786d62f15704ff25386c00ee9365f1', name: "status" }, this.requirementText && (h("span", { key: '8f94ec866fc5295ecb0c67dcd5330ee4165eb1fc', class: "action-bar__requirement", role: "status", "aria-live": "polite" }, h("uai-icon", { key: 'dfe4d11b07c698307f365434c0f0abb7ca7d0e96', name: "warning", size: "medium", "aria-hidden": "true" }), h("span", { key: 'cd2dc02fe1d0815e98b178f4b89e2a1e88d82a35' }, this.requirementText))), this.updatedText && h("span", { key: '4246aaaab94a648eb4d8ee16883a086f06aedabf', class: "action-bar__meta" }, this.updatedText), this.saving && (h("span", { key: '750bf345fb99e658e389b4326bc076db17d0f5d1', class: "action-bar__saving", role: "status", "aria-live": "polite" }, h("span", { key: 'de84ad690f1aa32fde67cff5a2b51253520fc642', class: "action-bar__spinner", "aria-hidden": "true" }), h("span", { key: '53799381ae7f35a590f2e1dd0838bca2fa2d4bdc' }, this.savingText))))), h("div", { key: '6411da2baea9b33390b126a301b438525ee47e3c', class: "action-bar__actions", part: "actions" }, h("slot", { key: 'cd514ec9edee8f78aebf21ac3a321dba6276f481', name: "actions" }, this.showSecondaryAction && (h("uai-button", { key: '4f1cb1d40a63026e2293ba777784ee61969100f4', variant: "outline", size: "medium", onUaiClick: () => this.uaiSecondaryAction.emit() }, this.secondaryLabel)), h("uai-button", { key: '6971f37ed666dd6c5d89b0892a2a3c0605b71bc7', variant: "solid", size: "medium", disabled: this.primaryDisabled, onUaiClick: () => this.uaiPrimaryAction.emit() }, this.primaryLabel))))));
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
            "fixedBounds": {}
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
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "position",
                "methodName": "positionChanged"
            }];
    }
}

import { Host, h } from "@stencil/core";
import { warnDeprecated, warnLegacyValue } from "../../utils/deprecation";
const VARIANTS = ['system', 'warning', 'info', 'error', 'success'];
const ICONS = {
    system: 'message-ballon',
    info: 'info',
    success: 'checkball',
    warning: 'warning',
    error: 'error',
};
/**
 * Notification bar for a system, informational, success, warning or error message.
 * Use for page or section level notices; pair with UaiThemeProvider and a short text; avoid it for transient feedback.
 *
 * @slot - Short message text, preferably one line.
 * @slot link - Optional link or action shown before the close button.
 * @part holder - The banner container.
 * @part icon-box - The box around the variant icon.
 * @part close - The close button.
 */
export class UaiBanner {
    constructor() {
        this.visible = true;
        /** Kept for compatibility; the content always fills the available width. Avoid relying on it for layout. */
        this.bannerAlign = 'center';
        /** Shows the close button when 'true'. Use for dismissible notices; pair with uaiBannerClose; avoid it for critical errors. */
        this.buttonClose = 'false';
        /** Rounds the banner when 'inside' a container. Use 'outside' for a full-width bar; avoid mixing both in one page. */
        this.context = 'outside';
        /** Semantic variant: system, info, success, warning or error. Use the one that matches the message; avoid color alone to convey meaning. */
        this.variant = 'system';
        /** Optional short title shown above the text, without a final period. Use for the reason of the notice; avoid long titles. */
        this.heading = null;
        /** Accessible name of the close button. Use a translated label; pair with buttonClose. Avoid leaving it generic. */
        this.closeLabel = 'Fechar';
        /** Test selector on the close button. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dtButtonClose = null;
        this.close = () => {
            this.uaiBannerClose.emit();
            this.visible = false;
        };
    }
    /** Toggles the banner visibility. Use for imperative control; pair with uaiBannerClose. Avoid hiding critical errors. */
    async toggle() {
        this.visible = !this.visible;
    }
    componentWillLoad() {
        if (this.bannerAlign !== 'center') {
            warnDeprecated('uai-banner', 'bannerAlign', 'The content always fills the available width.');
        }
    }
    render() {
        const known = VARIANTS.find((candidate) => candidate === this.variant);
        const variant = known || 'system';
        if (!known)
            warnLegacyValue('uai-banner', 'variant', this.variant, variant);
        const urgent = variant === 'error' || variant === 'warning';
        return (h(Host, { key: 'cd7c7036d09c0c0b8b772b84d6485b9d5de96670', class: { banner: true, 'banner--hide': !this.visible } }, h("div", { key: '53fccf6d7b4d7a621b540bfd78eb1441f3c55ddc', class: {
                banner__holder: true,
                [`banner__holder--${variant}`]: true,
                'banner__holder--inside': this.context === 'inside',
            }, part: "holder", role: urgent ? 'alert' : 'status' }, h("div", { key: '2edbab13e533ac0ec4bccad4eada0a5b01046b86', class: "banner__icon-box", part: "icon-box", "aria-hidden": "true" }, h("uai-icon", { key: '27cee0260667be52c728046401691376c6c77f36', class: "banner__icon", name: ICONS[variant], size: "medium" })), h("div", { key: 'ea275cd81fc553e3458f2b5571f500cee93f0912', class: "banner__text" }, this.heading && (h("uai-typo", { key: '2e1f20fc333cf70fba35f3d670a77b5a19885854', class: "banner__title", tag: "p", variant: "body-base", bold: "medium", margin: false }, this.heading)), h("uai-typo", { key: '76a02d7c7f4c87ecab326af20150943416d4b13b', class: "banner__message", tag: "span", variant: "body-base", margin: false }, h("slot", { key: '101450cb9127b5f075c2d3315e0498f7b27c8b70' }))), h("slot", { key: '7bccc598ae8ef41e36dde2d157f24d124df498f2', name: "link" }), String(this.buttonClose) === 'true' && (h("button", { key: 'c9741148249749c53a2934a148b7dd4149679566', type: "button", class: "banner__close", part: "close", "aria-label": this.closeLabel, "data-test": this.dtButtonClose, onClick: this.close }, h("uai-icon", { key: '9e0c6ba9c1e1591a4bb6a5c8922421183766050c', name: "close", size: "medium", "aria-hidden": "true" }))))));
    }
    static get is() { return "uai-banner"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-banner.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-banner.css"]
        };
    }
    static get properties() {
        return {
            "bannerAlign": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiBannerAlign",
                    "resolved": "\"center\" | \"left\" | \"right\"",
                    "references": {
                        "UaiBannerAlign": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-banner/uai-banner.tsx",
                            "id": "src/components/uai-banner/uai-banner.tsx::UaiBannerAlign"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Kept for compatibility; the content always fills the available width. Avoid relying on it for layout."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "banner-align",
                "defaultValue": "'center'"
            },
            "buttonClose": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiBannerButtonClose",
                    "resolved": "\"false\" | \"true\"",
                    "references": {
                        "UaiBannerButtonClose": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-banner/uai-banner.tsx",
                            "id": "src/components/uai-banner/uai-banner.tsx::UaiBannerButtonClose"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Shows the close button when 'true'. Use for dismissible notices; pair with uaiBannerClose; avoid it for critical errors."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "button-close",
                "defaultValue": "'false'"
            },
            "context": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiBannerContext",
                    "resolved": "\"inside\" | \"outside\"",
                    "references": {
                        "UaiBannerContext": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-banner/uai-banner.tsx",
                            "id": "src/components/uai-banner/uai-banner.tsx::UaiBannerContext"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Rounds the banner when 'inside' a container. Use 'outside' for a full-width bar; avoid mixing both in one page."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "context",
                "defaultValue": "'outside'"
            },
            "variant": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiBannerVariant",
                    "resolved": "\"error\" | \"info\" | \"success\" | \"system\" | \"warning\"",
                    "references": {
                        "UaiBannerVariant": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-banner/uai-banner.tsx",
                            "id": "src/components/uai-banner/uai-banner.tsx::UaiBannerVariant"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Semantic variant: system, info, success, warning or error. Use the one that matches the message; avoid color alone to convey meaning."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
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
                    "text": "Optional short title shown above the text, without a final period. Use for the reason of the notice; avoid long titles."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "heading",
                "defaultValue": "null"
            },
            "closeLabel": {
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
                    "text": "Accessible name of the close button. Use a translated label; pair with buttonClose. Avoid leaving it generic."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "close-label",
                "defaultValue": "'Fechar'"
            },
            "dtButtonClose": {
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
                    "text": "Test selector on the close button. Use for automation; pair with semantic queries. Avoid styling by it."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "dt-button-close",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "visible": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiBannerClose",
                "name": "uaiBannerClose",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the banner is closed with the close button. Use to persist the dismissal; avoid duplicate handlers."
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
                    "text": "Toggles the banner visibility. Use for imperative control; pair with uaiBannerClose. Avoid hiding critical errors.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
}

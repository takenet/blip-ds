import { h, Host } from "@stencil/core";
import { getAssetUrl } from "../../utils/asset-loader";
/**
 * Vector illustration loaded from the versioned blip-tokens catalog.
 * Use: empty states, onboarding, and image fallbacks.
 * Pair: UaiEmptyState, UaiImage, and UaiTypo.
 * Avoid: small UI actions or icons (use UaiIcon instead).
 *
 * @part image - The rendered illustration img element.
 * @part placeholder - The fallback placeholder element shown when no illustration is resolved.
 */
export class UaiIllustration {
    constructor() {
        /**
         * Category of the illustration in the blip-tokens catalog.
         * Use: match the illustration group ('default', 'empty-states', 'screens', 'spots', 'brand', etc.).
         * Pair: name prop.
         * Avoid: passing unsupported category names.
         */
        this.type = 'default';
        /**
         * Value forwarded to the data-test attribute for automated testing.
         * Use: target the rendered image or placeholder in integration tests.
         * Pair: testing selectors.
         * Avoid: styling hooks or user-facing identifiers.
         */
        this.dataTest = null;
    }
    componentWillLoad() {
        this.setIllustrationContent();
    }
    setIllustrationContent() {
        try {
            this.illustrationContent = this.name ? getAssetUrl(`illustration/${this.type}/${this.name}`) : undefined;
        }
        catch (_a) {
            this.illustrationContent = undefined;
        }
    }
    render() {
        var _a, _b;
        const accessibleLabel = (_a = this.alt) === null || _a === void 0 ? void 0 : _a.trim();
        return (h(Host, { key: 'dc5261ca2dab8b2cad581d285cf39f4c3321e4d6', class: {
                'uai-illustration': true,
            } }, this.illustrationContent ? (h("img", { part: "image", draggable: false, src: this.illustrationContent, onError: () => {
                this.illustrationContent = undefined;
            }, alt: (_b = this.alt) !== null && _b !== void 0 ? _b : '', "data-test": this.dataTest })) : (h("div", { class: "default", part: "placeholder", role: accessibleLabel ? 'img' : undefined, "aria-label": accessibleLabel || undefined, "aria-hidden": accessibleLabel ? undefined : 'true', "data-test": this.dataTest }))));
    }
    static get is() { return "uai-illustration"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-illustration.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-illustration.css"]
        };
    }
    static get properties() {
        return {
            "type": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiIllustrationType",
                    "resolved": "\"blip-outline\" | \"blip-solid\" | \"brand\" | \"default\" | \"empty-states\" | \"logo-integration\" | \"screens\" | \"segmented\" | \"smartphone\" | \"spots\"",
                    "references": {
                        "UaiIllustrationType": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-illustration/uai-illustration.tsx",
                            "id": "src/components/uai-illustration/uai-illustration.tsx::UaiIllustrationType"
                        }
                    }
                },
                "required": false,
                "optional": false,
                "docs": {
                    "tags": [],
                    "text": "Category of the illustration in the blip-tokens catalog.\nUse: match the illustration group ('default', 'empty-states', 'screens', 'spots', 'brand', etc.).\nPair: name prop.\nAvoid: passing unsupported category names."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "type",
                "defaultValue": "'default'"
            },
            "name": {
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
                    "text": "Illustration asset name in the blip-tokens catalog.\nUse: pass the asset name without extension or prefix.\nPair: type prop.\nAvoid: passing raw URLs or file extensions."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "name"
            },
            "alt": {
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
                    "text": "Alternative text describing the illustration for assistive technologies.\nUse: provide concise alt text when the illustration conveys meaning.\nPair: role=\"img\" on the host element.\nAvoid: redundant descriptions already stated by adjacent text."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "alt"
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
                    "text": "Value forwarded to the data-test attribute for automated testing.\nUse: target the rendered image or placeholder in integration tests.\nPair: testing selectors.\nAvoid: styling hooks or user-facing identifiers."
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
            "illustrationContent": {}
        };
    }
    static get watchers() {
        return [{
                "propName": "name",
                "methodName": "setIllustrationContent"
            }, {
                "propName": "type",
                "methodName": "setIllustrationContent"
            }];
    }
}

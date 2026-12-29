import { h, Host } from "@stencil/core";
/**
 * Responsive image component with automatic loading skeleton (UaiSkeleton) and fallback illustration (UaiIllustration).
 * Use: media previews, cards, and hero banners that need resilient loading and error states.
 * Pair: UaiCard, UaiGrid, UaiSkeleton, and UaiIllustration.
 * Avoid: small UI icons or brand marks (use UaiIcon or UaiLogo instead).
 *
 * @part image - The rendered native img element.
 * @part skeleton - The UaiSkeleton placeholder shown while loading.
 * @part fallback - The UaiIllustration shown when src is missing or fails to load.
 */
export class UaiImage {
    constructor() {
        this.imageHasLoading = false;
        /**
         * Controls how the image fits inside its container.
         * Use: 'cover' (default) for cropped fills, 'contain' to preserve full framing.
         * Pair: width and height props.
         * Avoid: 'fill' when aspect ratio distortion is undesirable.
         */
        this.objectFit = 'cover';
        /**
         * Value forwarded to the data-test attribute for automated testing.
         * Use: target the rendered image or fallback in integration tests.
         * Pair: testing selectors.
         * Avoid: styling hooks or user-facing identifiers.
         */
        this.dataTest = null;
        this.imageLoaded = false;
        this.loadError = false;
        this.loadAttempt = 0;
        this.handleImgRef = (el) => {
            if (el && el.complete && el.naturalWidth > 0 && !this.imageLoaded) {
                this.imageLoaded = true;
                this.imageHasLoading = false;
            }
        };
    }
    componentWillLoad() {
        this.loadImage();
    }
    /**
     * Resets loading and error states and reloads the current src.
     * Use: retry image loading after transient network errors.
     * Pair: src prop.
     * Avoid: calling in tight loops on permanently broken URLs.
     */
    async loadImage() {
        this.imageLoaded = false;
        this.loadError = false;
        this.currentSrc = this.src || undefined;
        this.imageHasLoading = !!this.currentSrc;
        this.loadAttempt += 1;
    }
    render() {
        var _a, _b;
        return (h(Host, { key: '0dec27df3696481613825453eac4940d02fbd7d8', class: { empty_img: !this.imageLoaded }, style: {
                width: this.width ? this.width : 'auto',
                height: ((_a = this.height) === null || _a === void 0 ? void 0 : _a.length) > 0 ? this.height : 'auto',
            } }, this.currentSrc && !this.loadError && (h("img", { key: `img-${this.loadAttempt}`, ref: this.handleImgRef, part: "image", src: this.currentSrc, alt: this.alt, hidden: !this.imageLoaded, onLoad: () => {
                this.imageLoaded = true;
                this.imageHasLoading = false;
            }, onError: () => {
                this.loadError = true;
                this.imageHasLoading = false;
            }, style: {
                objectFit: this.objectFit,
                width: '100%',
                height: '100%',
                filter: `brightness(${(_b = this.brightness) !== null && _b !== void 0 ? _b : 1})`,
            }, "data-test": this.dataTest, draggable: false })), !this.imageLoaded &&
            (this.imageHasLoading ? (h("uai-skeleton", { part: "skeleton", shape: "square", width: "100%", height: "100%" })) : (h("uai-illustration", { part: "fallback", class: "img-feedback", type: "empty-states", name: this.loadError ? 'broken-image' : 'image-not-found', alt: this.alt, "data-test": this.dataTest })))));
    }
    static get is() { return "uai-image"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-image.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-image.css"]
        };
    }
    static get properties() {
        return {
            "src": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "URL of the main image to render.\nUse: provide an absolute or relative image URL.\nPair: alt prop for accessibility.\nAvoid: passing empty strings when an image is expected (triggers empty fallback)."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "src"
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
                    "text": "Alternative text describing the image for screen readers.\nUse: provide meaningful alt text for informative images, or empty string when decorative.\nPair: src prop.\nAvoid: omitting alt on informative media."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "alt"
            },
            "width": {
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
                    "text": "Width applied to the host element.\nUse: pass a CSS dimension or token (e.g. 'var(--uai-width-panel)', '100%').\nPair: height and objectFit props.\nAvoid: unvalidated arbitrary units."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "width"
            },
            "height": {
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
                    "text": "Height applied to the host element.\nUse: pass a CSS dimension or token (e.g. 'var(--uai-width-menu)', '100%').\nPair: width and objectFit props.\nAvoid: collapsing height to zero when showing loading or fallback states."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "height"
            },
            "objectFit": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiImageObjectFit",
                    "resolved": "\"contain\" | \"cover\" | \"fill\" | \"none\" | \"scale-down\"",
                    "references": {
                        "UaiImageObjectFit": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-image/uai-image.tsx",
                            "id": "src/components/uai-image/uai-image.tsx::UaiImageObjectFit"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Controls how the image fits inside its container.\nUse: 'cover' (default) for cropped fills, 'contain' to preserve full framing.\nPair: width and height props.\nAvoid: 'fill' when aspect ratio distortion is undesirable."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "object-fit",
                "defaultValue": "'cover'"
            },
            "brightness": {
                "type": "number",
                "mutable": false,
                "complexType": {
                    "original": "number",
                    "resolved": "number",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "CSS brightness multiplier applied to the rendered image.\nUse: values like 0.8 or 1.2 to adjust media contrast.\nPair: overlay text placed over images.\nAvoid: extreme values that wash out the image."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "brightness"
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
                    "text": "Value forwarded to the data-test attribute for automated testing.\nUse: target the rendered image or fallback in integration tests.\nPair: testing selectors.\nAvoid: styling hooks or user-facing identifiers."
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
            "imageHasLoading": {},
            "imageLoaded": {},
            "loadError": {},
            "currentSrc": {},
            "loadAttempt": {}
        };
    }
    static get methods() {
        return {
            "loadImage": {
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
                    "text": "Resets loading and error states and reloads the current src.\nUse: retry image loading after transient network errors.\nPair: src prop.\nAvoid: calling in tight loops on permanently broken URLs.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "element"; }
    static get watchers() {
        return [{
                "propName": "src",
                "methodName": "loadImage"
            }];
    }
}

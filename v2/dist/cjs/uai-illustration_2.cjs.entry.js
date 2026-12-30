'use strict';

var index = require('./index-JW9Yq-qX.js');
var assetLoader = require('./asset-loader-XrCk5TtL.js');
require('./asset-config-4F6Sf37x.js');

const uaiIllustrationCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center}:host(.uai-illustration) img{display:block;width:100%;height:100%}:host(.uai-illustration) .default{width:100%;height:100%;background-color:var(--uai-surface-muted, #f2f3f3);border-radius:var(--uai-radius-md, 0.5rem)}`;

const UaiIllustration = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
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
            this.illustrationContent = this.name ? assetLoader.getAssetUrl(`illustration/${this.type}/${this.name}`) : undefined;
        }
        catch (_a) {
            this.illustrationContent = undefined;
        }
    }
    render() {
        var _a, _b;
        const accessibleLabel = (_a = this.alt) === null || _a === void 0 ? void 0 : _a.trim();
        return (index.h(index.Host, { key: 'dc5261ca2dab8b2cad581d285cf39f4c3321e4d6', class: {
                'uai-illustration': true,
            } }, this.illustrationContent ? (index.h("img", { part: "image", draggable: false, src: this.illustrationContent, onError: () => {
                this.illustrationContent = undefined;
            }, alt: (_b = this.alt) !== null && _b !== void 0 ? _b : '', "data-test": this.dataTest })) : (index.h("div", { class: "default", part: "placeholder", role: accessibleLabel ? 'img' : undefined, "aria-label": accessibleLabel || undefined, "aria-hidden": accessibleLabel ? undefined : 'true', "data-test": this.dataTest }))));
    }
    static get watchers() { return {
        "name": [{
                "setIllustrationContent": 0
            }],
        "type": [{
                "setIllustrationContent": 0
            }]
    }; }
};
UaiIllustration.style = uaiIllustrationCss();

const uaiSkeletonCss = () => `:host{display:-ms-flexbox;display:flex;position:relative;overflow:hidden;min-width:var(--uai-sizing-2xs, 0.5rem);min-height:var(--uai-sizing-2xs, 0.5rem);border-radius:var(--uai-radius-md, 0.5rem)}:host(.uai-skeleton--circle){border-radius:var(--uai-radius-full, 624.9375rem)}.skeleton{position:relative;width:100%;height:100%;overflow:hidden;border-radius:inherit;background-color:var(--uai-surface-contrast, #e4e6e7)}.skeleton__shine{--skeleton-shine-duration:calc(var(--uai-duration-loop, 800ms) * 3.125);--skeleton-shine-easing:ease-out;position:absolute;inset:0;background:-webkit-gradient(linear, left top, right top, from(transparent), color-stop(50%, var(--uai-overlay-hover, rgba(0, 0, 0, 0.08))), to(transparent));background:linear-gradient(90deg, transparent 0%, var(--uai-overlay-hover, rgba(0, 0, 0, 0.08)) 50%, transparent 100%);-webkit-transform:translateX(-100%);transform:translateX(-100%);-webkit-animation:uai-skeleton-shine var(--skeleton-shine-duration) var(--skeleton-shine-easing) infinite;animation:uai-skeleton-shine var(--skeleton-shine-duration) var(--skeleton-shine-easing) infinite}@media (prefers-reduced-motion: reduce){.skeleton__shine{display:none;-webkit-animation:none;animation:none}}@-webkit-keyframes uai-skeleton-shine{0%{-webkit-transform:translateX(-100%);transform:translateX(-100%)}20%{-webkit-transform:translateX(100%);transform:translateX(100%)}100%{-webkit-transform:translateX(100%);transform:translateX(100%)}}@keyframes uai-skeleton-shine{0%{-webkit-transform:translateX(-100%);transform:translateX(-100%)}20%{-webkit-transform:translateX(100%);transform:translateX(100%)}100%{-webkit-transform:translateX(100%);transform:translateX(100%)}}@media (forced-colors: active){.skeleton{border:var(--uai-border-width-default, 1px) solid CanvasText}}`;

// API default inherited from bds-skeleton (50 pixels). It is the consumer-facing default of a free CSS
// length, not a design value: there is no UAI token for it and consumers set height for the content.
const BDS_DEFAULT_HEIGHT = 50;
const UaiSkeleton = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /** Corner shape: square (radius/md) or circle (radius/full). Use circle for avatars; pair with equal width and height; avoid other values, which render as square. */
        this.shape = 'square';
        /** Height as any CSS length, applied inline. Defaults to the bds-skeleton height. Use the height of the content being loaded; pair with width; avoid lengths below the minimum size. */
        this.height = `${BDS_DEFAULT_HEIGHT}px`;
        /** Width as any CSS length, applied inline. Use 100% for text lines and fixed sizes for media; pair with height; avoid widths below the minimum size. */
        this.width = '100%';
        /** Test selector on the placeholder surface. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
    }
    render() {
        const shape = this.shape === 'circle' ? 'circle' : 'square';
        return (index.h(index.Host, { key: 'c91b94f6483a511f232297ffb7fa320334316816', "aria-hidden": "true", class: { [`uai-skeleton--${shape}`]: true }, style: { width: this.width, height: this.height } }, index.h("div", { key: 'b6c5fa9f9ca78cd3910544ec617368a7071dd426', class: "skeleton", part: "skeleton", "data-test": this.dataTest }, index.h("div", { key: '1b10aec4316789159fbfe15861e88f4d6512923d', class: "skeleton__shine", part: "shine" }))));
    }
};
UaiSkeleton.style = uaiSkeletonCss();

exports.uai_illustration = UaiIllustration;
exports.uai_skeleton = UaiSkeleton;

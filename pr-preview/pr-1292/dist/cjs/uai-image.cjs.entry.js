'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiImageCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center}:host .img-feedback{height:76%}:host(.empty_img){background-color:var(--uai-surface-muted, #f2f3f3)}`;

const UaiImage = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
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
        return (index.h(index.Host, { key: '0dec27df3696481613825453eac4940d02fbd7d8', class: { empty_img: !this.imageLoaded }, style: {
                width: this.width ? this.width : 'auto',
                height: ((_a = this.height) === null || _a === void 0 ? void 0 : _a.length) > 0 ? this.height : 'auto',
            } }, this.currentSrc && !this.loadError && (index.h("img", { key: `img-${this.loadAttempt}`, ref: this.handleImgRef, part: "image", src: this.currentSrc, alt: this.alt, hidden: !this.imageLoaded, onLoad: () => {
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
            (this.imageHasLoading ? (index.h("uai-skeleton", { part: "skeleton", shape: "square", width: "100%", height: "100%" })) : (index.h("uai-illustration", { part: "fallback", class: "img-feedback", type: "empty-states", name: this.loadError ? 'broken-image' : 'image-not-found', alt: this.alt, "data-test": this.dataTest })))));
    }
    get element() { return index.getElement(this); }
    static get watchers() { return {
        "src": [{
                "loadImage": 0
            }]
    }; }
};
UaiImage.style = uaiImageCss();

exports.uai_image = UaiImage;

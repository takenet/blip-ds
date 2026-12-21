'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-eG43KjSD.js');

const uaiBannerCss = () => `:host{display:block;width:100%}:host(.banner--hide){display:none}.banner__holder{--banner-tint:var(--uai-feedback-info, #1550b8);--banner-base:var(--uai-surface-paper, #ffffff);--banner-fg:var(--uai-content-primary, #242729);--banner-bg:color-mix(in srgb, var(--banner-tint) 20%, var(--banner-base));--banner-border:color-mix(in srgb, var(--banner-tint) 50%, var(--banner-base));--banner-box-bg:color-mix(in srgb, var(--banner-tint) 40%, var(--banner-base));--banner-box-border:color-mix(in srgb, var(--banner-tint) 60%, var(--banner-base));-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-md, 1rem);width:100%;padding:var(--uai-spacing-md, 1rem);border:var(--uai-border-width-default, 1px) solid var(--banner-border);background:var(--banner-bg);-webkit-box-shadow:var(--uai-elevation-dialog, 0px 32px 32px -20px rgba(0, 0, 0, 0.1));box-shadow:var(--uai-elevation-dialog, 0px 32px 32px -20px rgba(0, 0, 0, 0.1));color:var(--banner-fg);font-family:var(--uai-font-family-sans, Figtree), sans-serif}.banner__holder--inside{border-radius:var(--uai-radius-xl, 1rem)}.banner__holder--info{--banner-tint:var(--uai-feedback-info, #1550b8)}.banner__holder--success{--banner-tint:var(--uai-feedback-success, #047857)}.banner__holder--warning{--banner-tint:var(--uai-feedback-warning, #ea580c)}.banner__holder--error{--banner-tint:var(--uai-feedback-error, #b91c1c)}.banner__holder--system{--banner-base:var(--uai-action-primary-default, #242729);--banner-tint:var(--uai-action-primary-foreground, #ffffff);--banner-fg:var(--uai-action-primary-foreground, #ffffff);--banner-bg:var(--banner-base);--banner-border:color-mix(in srgb, var(--banner-tint) 10%, var(--banner-base));--banner-box-bg:color-mix(in srgb, var(--banner-tint) 20%, var(--banner-base));--banner-box-border:var(--banner-border)}.banner__icon-box{-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-flexbox;display:flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:var(--uai-sizing-3xl, 3rem);height:var(--uai-sizing-3xl, 3rem);border:var(--uai-border-width-default, 1px) solid var(--banner-box-border);border-radius:var(--uai-radius-md, 0.5rem);background:var(--banner-box-bg)}.banner__icon{--uai-icon-size:var(--uai-sizing-xl, 2rem);color:var(--banner-fg)}.banner__text{display:-ms-flexbox;display:flex;-ms-flex:1 1 0px;flex:1 1 0;-ms-flex-direction:column;flex-direction:column;-ms-flex-pack:center;justify-content:center;min-width:0;word-break:break-word}.banner__title,.banner__message{--uai-typo-color:var(--banner-fg);display:block}::slotted([slot=link]){display:-ms-inline-flexbox;display:inline-flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;min-height:var(--uai-control-height-medium, 2.5rem);padding:0 var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-lg, 0.75rem);color:inherit;font-size:var(--uai-body-base-font-size, 0.875rem);font-weight:var(--uai-font-weight-medium, 500);line-height:var(--uai-body-base-line-height, 1.375rem);text-decoration:none;white-space:nowrap;cursor:pointer}.banner__close{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-negative:0;flex-shrink:0;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;width:var(--uai-control-height-medium, 2.5rem);height:var(--uai-control-height-medium, 2.5rem);margin:0;padding:0;border:0;border-radius:var(--uai-radius-lg, 0.75rem);background:transparent;color:inherit;cursor:pointer;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.banner__close{-webkit-transition:none;transition:none}}.banner__close:hover{background:color-mix(in srgb, var(--banner-fg) 10%, transparent)}.banner__close:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}`;

const VARIANTS = ['system', 'warning', 'info', 'error', 'success'];
const ICONS = {
    system: 'message-ballon',
    info: 'info',
    success: 'checkball',
    warning: 'warning',
    error: 'error',
};
const UaiBanner = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiBannerClose = index.createEvent(this, "uaiBannerClose");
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
            deprecation.warnDeprecated('uai-banner', 'bannerAlign', 'The content always fills the available width.');
        }
    }
    render() {
        const known = VARIANTS.find((candidate) => candidate === this.variant);
        const variant = known || 'system';
        if (!known)
            deprecation.warnLegacyValue('uai-banner', 'variant', this.variant, variant);
        const urgent = variant === 'error' || variant === 'warning';
        return (index.h(index.Host, { key: 'cd7c7036d09c0c0b8b772b84d6485b9d5de96670', class: { banner: true, 'banner--hide': !this.visible } }, index.h("div", { key: '53fccf6d7b4d7a621b540bfd78eb1441f3c55ddc', class: {
                banner__holder: true,
                [`banner__holder--${variant}`]: true,
                'banner__holder--inside': this.context === 'inside',
            }, part: "holder", role: urgent ? 'alert' : 'status' }, index.h("div", { key: '2edbab13e533ac0ec4bccad4eada0a5b01046b86', class: "banner__icon-box", part: "icon-box", "aria-hidden": "true" }, index.h("uai-icon", { key: '27cee0260667be52c728046401691376c6c77f36', class: "banner__icon", name: ICONS[variant], size: "medium" })), index.h("div", { key: 'ea275cd81fc553e3458f2b5571f500cee93f0912', class: "banner__text" }, this.heading && (index.h("uai-typo", { key: '2e1f20fc333cf70fba35f3d670a77b5a19885854', class: "banner__title", tag: "p", variant: "body-base", bold: "medium", margin: false }, this.heading)), index.h("uai-typo", { key: '76a02d7c7f4c87ecab326af20150943416d4b13b', class: "banner__message", tag: "span", variant: "body-base", margin: false }, index.h("slot", { key: '101450cb9127b5f075c2d3315e0498f7b27c8b70' }))), index.h("slot", { key: '7bccc598ae8ef41e36dde2d157f24d124df498f2', name: "link" }), String(this.buttonClose) === 'true' && (index.h("button", { key: 'c9741148249749c53a2934a148b7dd4149679566', type: "button", class: "banner__close", part: "close", "aria-label": this.closeLabel, "data-test": this.dtButtonClose, onClick: this.close }, index.h("uai-icon", { key: '9e0c6ba9c1e1591a4bb6a5c8922421183766050c', name: "close", size: "medium", "aria-hidden": "true" }))))));
    }
    get el() { return index.getElement(this); }
};
UaiBanner.style = uaiBannerCss();

exports.uai_banner = UaiBanner;

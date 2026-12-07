'use strict';

var index = require('./index-GTJCA4wH.js');

const uaiChipTagCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;max-width:100%;vertical-align:middle}.chip{--chip-bg:var(--uai-action-primary-default, #242729);--chip-border:transparent;--chip-fg:var(--uai-action-primary-foreground, #ffffff);--chip-icon:var(--uai-content-inverse, #ffffff);display:-ms-inline-flexbox;display:inline-flex;-webkit-box-sizing:border-box;box-sizing:border-box;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-2xs, 0.25rem);min-width:0;max-width:100%;height:var(--uai-control-height-compact, 1.5rem);padding:var(--uai-spacing-3xs, 0.125rem) var(--uai-spacing-xs, 0.5rem);border:var(--uai-border-width-default, 1px) solid var(--chip-border);border-radius:var(--uai-radius-md, 0.5rem);background-color:var(--chip-bg);color:var(--chip-fg)}.chip--size-md{gap:var(--uai-spacing-xs, 0.5rem);height:var(--uai-control-height-short, 2rem);padding:var(--uai-spacing-2xs, 0.25rem) var(--uai-spacing-sm, 0.75rem);border-radius:var(--uai-radius-lg, 0.75rem)}.chip--outline{--chip-bg:transparent;--chip-border:var(--uai-border-input, #adb4b8);--chip-fg:var(--uai-content-primary, #242729);--chip-icon:var(--uai-content-primary, #242729)}.chip--info,.chip--success,.chip--warning,.chip--danger{--chip-fg:var(--uai-content-primary, #242729)}.chip--info{--chip-bg:var(--uai-feedback-info-subtle, #eff6ff);--chip-icon:var(--uai-feedback-info, #0073e5)}.chip--success{--chip-bg:var(--uai-feedback-success-subtle, #ecfdf5);--chip-icon:var(--uai-feedback-success, #3da329)}.chip--warning{--chip-bg:var(--uai-feedback-warning-subtle, #fff7ed);--chip-icon:var(--uai-feedback-warning, #ff8000)}.chip--danger{--chip-bg:var(--uai-feedback-error-subtle, #fef2f2);--chip-icon:var(--uai-feedback-error, #cf0022)}.chip--disabled{--chip-bg:var(--uai-action-outline-pressed, #e4e6e7);--chip-fg:var(--uai-content-disabled, #848e94);--chip-icon:var(--uai-content-disabled, #848e94)}.chip--variant-outline{--chip-bg:transparent;--chip-border:var(--uai-border-input, #adb4b8);--chip-fg:var(--uai-content-primary, #242729);--chip-icon:var(--uai-content-primary, #242729)}.chip--variant-outline.chip--info{--chip-border:var(--uai-feedback-info, #0073e5);--chip-fg:var(--uai-feedback-info, #0073e5);--chip-icon:var(--uai-feedback-info, #0073e5)}.chip--variant-outline.chip--success{--chip-border:var(--uai-feedback-success, #3da329);--chip-fg:var(--uai-feedback-success, #3da329);--chip-icon:var(--uai-feedback-success, #3da329)}.chip--variant-outline.chip--warning{--chip-border:var(--uai-feedback-warning, #ff8000);--chip-fg:var(--uai-feedback-warning, #ff8000);--chip-icon:var(--uai-feedback-warning, #ff8000)}.chip--variant-outline.chip--danger{--chip-border:var(--uai-feedback-error, #cf0022);--chip-fg:var(--uai-feedback-error, #cf0022);--chip-icon:var(--uai-feedback-error, #cf0022)}.chip--variant-outline.chip--disabled{--chip-border:var(--uai-border-input, #adb4b8);--chip-fg:var(--uai-content-disabled, #848e94);--chip-icon:var(--uai-content-disabled, #848e94)}@media (forced-colors: active){.chip{border-color:CanvasText}}.chip__icon{-ms-flex:none;flex:none;color:var(--chip-icon)}.chip__text{--uai-typo-color:currentColor;min-width:0;white-space:nowrap}`;

const COLORS = ['system', 'outline', 'info', 'success', 'warning', 'danger', 'disabled'];
const VARIANTS = ['filled', 'outline'];
const SIZES = ['sm', 'md'];
const UaiChipTag = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /** Semantic color: system, outline, info, success, warning, danger or disabled. Use for status; pair with the text; avoid arbitrary colors. The legacy default value maps to system. */
        this.color = 'system';
        /** Visual treatment: filled (soft/solid surface) or outline (transparent surface with semantic border). Use outline for lower visual weight; pair with color; avoid mixing styles arbitrarily in one table column. */
        this.variant = 'filled';
        /** Vertical density: sm (compact) or md (short). Use md when the tag stands alone or pairs with larger controls; avoid mixing sizes in the same list. */
        this.size = 'sm';
        /** Test selector on the chip. Use for automation; pair with semantic queries. Avoid styling by it. */
        this.dataTest = null;
    }
    resolveColor() {
        if (this.color === 'default')
            return 'system';
        const known = COLORS.find((candidate) => candidate === this.color);
        if (known)
            return known;
        return 'system';
    }
    resolveVariant() {
        const known = VARIANTS.find((candidate) => candidate === this.variant);
        if (known)
            return known;
        return 'filled';
    }
    resolveSize() {
        const known = SIZES.find((candidate) => candidate === this.size);
        if (known)
            return known;
        return 'sm';
    }
    render() {
        const color = this.resolveColor();
        const variant = this.resolveVariant();
        const size = this.resolveSize();
        const isMd = size === 'md';
        return (index.h(index.Host, { key: 'd05d47914afd37a00c7843dbbc5c9ecffbd57346' }, index.h("div", { key: '1c24064c47bd83b43902308678b94f31903a49b8', class: {
                chip: true,
                [`chip--${color}`]: true,
                [`chip--variant-${variant}`]: true,
                [`chip--size-${size}`]: true,
            }, part: "chip", "data-test": this.dataTest }, this.icon && index.h("uai-icon", { key: '520bb01c6cd0e931685da84e8183e5e0ac4ee33c', class: "chip__icon", size: isMd ? 'small' : 'x-small', name: this.icon }), index.h("uai-typo", { key: '7ff7b06be739fbaeabd6ebaa4245e05a54fcfad8', class: "chip__text", tag: "span", variant: isMd ? 'body-base' : 'caption', bold: isMd ? 'medium' : undefined, margin: false, noWrap: true }, index.h("slot", { key: 'bdd3d05c0ed34b1e9a7c55297014cb498189259e' })))));
    }
};
UaiChipTag.style = uaiChipTagCss();

exports.uai_chip_tag = UaiChipTag;

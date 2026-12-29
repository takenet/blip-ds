'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-sR0KZkQo.js');

const uaiDividerCss = () => `:host{display:block}:host(.uai-divider--horizontal){width:100%}:host(.uai-divider--vertical){display:-ms-inline-flexbox;display:inline-flex;-ms-flex-item-align:stretch;align-self:stretch;height:100%}.divider{margin:var(--uai-spacing-none, 0rem);border:var(--uai-border-width-none, 0px);border-color:var(--uai-border-default, #e4e6e7)}.divider--horizontal{width:100%;border-top-width:var(--uai-border-width-default, 1px);border-top-color:var(--uai-border-default, #e4e6e7)}.divider--horizontal.divider--solid{border-top-style:solid}.divider--horizontal.divider--dashed{border-top-style:dashed}.divider--horizontal.divider--dotted{border-top-style:dotted}.divider--vertical{height:100%;border-left-width:var(--uai-border-width-default, 1px);border-left-color:var(--uai-border-default, #e4e6e7)}.divider--vertical.divider--solid{border-left-style:solid}.divider--vertical.divider--dashed{border-left-style:dashed}.divider--vertical.divider--dotted{border-left-style:dotted}@media (forced-colors: active){.divider--horizontal{border-top-color:CanvasText}.divider--vertical{border-left-color:CanvasText}}`;

const TAG = 'uai-divider';
const ORIENTATIONS = ['horizontal', 'vertical'];
const STYLE_TYPES = ['solid', 'dashed', 'dotted'];
const UaiDivider = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        /** Line style: 'solid' (default), 'dashed' or 'dotted'. */
        this.styleType = 'solid';
        /** Separator direction: 'horizontal' (default) or 'vertical'. */
        this.orientation = 'horizontal';
        /** Marks the separator as purely decorative (aria-hidden="true") when true. */
        this.decorative = true;
        /** Test selector applied to the separator line. */
        this.dataTest = null;
    }
    get resolvedOrientation() {
        if (ORIENTATIONS.includes(this.orientation))
            return this.orientation;
        deprecation.warnLegacyValue(TAG, 'orientation', this.orientation, 'horizontal');
        return 'horizontal';
    }
    get resolvedStyleType() {
        if (STYLE_TYPES.includes(this.styleType))
            return this.styleType;
        deprecation.warnLegacyValue(TAG, 'styleType', this.styleType, 'solid');
        return 'solid';
    }
    render() {
        const orientation = this.resolvedOrientation;
        const styleType = this.resolvedStyleType;
        return (index.h(index.Host, { key: 'b46ebdb74c21c5946d4b436adc62a1edc2dc6278', class: {
                [`uai-divider--${orientation}`]: true,
            } }, index.h("hr", { key: 'dd5b6d4a0c0c7419c910b706af7b4b18a8e61a08', part: "line", class: {
                divider: true,
                [`divider--${orientation}`]: true,
                [`divider--${styleType}`]: true,
            }, role: this.decorative ? undefined : 'separator', "aria-orientation": this.decorative ? undefined : orientation, "aria-hidden": this.decorative ? 'true' : undefined, "data-test": this.dataTest })));
    }
};
UaiDivider.style = uaiDividerCss();

exports.uai_divider = UaiDivider;

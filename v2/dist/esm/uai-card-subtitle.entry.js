import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

const uaiCardSubtitleCss = () => `:host{display:block;width:100%;min-width:0;color:var(--uai-content-secondary, #5f676d)}`;

const UaiCardSubtitle = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        /**
         * Text rendered as the card subtitle.
         * Use for secondary context such as timestamps or scope; pair with `UaiCardTitle`; avoid duplicating the default slot.
         */
        this.text = '';
    }
    render() {
        return (h(Host, { key: '4b95583b519abada2903e47405020edd1e42739b' }, h("uai-typo", { key: '1cafa6299d049b2a3960b6b5552b7ad1015c798d', variant: "body-base", tag: "p", bold: "regular", margin: false }, this.text ? this.text : h("slot", null))));
    }
};
UaiCardSubtitle.style = uaiCardSubtitleCss();

export { UaiCardSubtitle as uai_card_subtitle };

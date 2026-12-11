'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiModalActionCss = () => `:host{display:block;width:100%}.modal__action{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:end;justify-content:flex-end;gap:var(--uai-spacing-xs, 0.5rem)}`;

const UaiModalAction = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'f3f24e51e0ff82bc67cdf5fa508c1190c697109f' }, index.h("div", { key: '98525036ab74445ce75d39f9e2027c959421b674', class: "modal__action", part: "action" }, index.h("slot", { key: '8df0aafdca4a11f4b31dff45169e52adb889e5c3' }))));
    }
};
UaiModalAction.style = uaiModalActionCss();

exports.uai_modal_action = UaiModalAction;

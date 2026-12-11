'use strict';

var index = require('./index-JW9Yq-qX.js');

const warningCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center}.warning__body{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;width:100%;max-width:100%;max-height:100%;background-color:#ededed;border-radius:8px;padding:16px}.warning__icon{color:#f6a721}.warning__message{color:#505f79;margin-left:8px}`;

const Warning = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    render() {
        return (index.h(index.Host, { key: 'da65d77549d56c434863e593c54769f8ebec724b' }, index.h("div", { key: '83b87701e46f4a0ad3577030cf3bd6be5d0194c0', class: "warning__body" }, index.h("bds-icon", { key: '016c083e4323de7282e00080e37a0220b86b074b', class: "warning__icon", theme: "solid", size: "small", name: "warning" }), index.h("bds-typo", { key: 'ab018ae06a5d194a38c8f5a2eb5ae1efb5d0b4e3', variant: "fs-14", tag: "span", class: "warning__message" }, index.h("slot", { key: '22c15ed5fb9fb6d4add1d04eaae08f6310071e33' })))));
    }
};
Warning.style = warningCss();

exports.bds_warning = Warning;

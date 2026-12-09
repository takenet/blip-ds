import { t as transformTag, r as registerInstance, h } from './index-DUwG7Zwx.js';

const alertHeaderCss = () => `.alert__header{width:100%;min-height:64px;padding:12px 16px;-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center}.alert__header ${transformTag("bds-icon")}{min-width:32px}.alert__header ${transformTag("bds-typo")}{margin-left:8px;color:var(--color-content-din, rgb(0, 0, 0))}.alert__header--system{background:var(--color-system, rgb(178, 223, 253))}.alert__header--system ${transformTag("bds-typo")}{color:var(--color-content-default, rgb(40, 40, 40))}.alert__header--system .color-icon{color:var(--color-content-default, rgb(40, 40, 40))}.alert__header--error{background:var(--color-error, rgb(250, 190, 190))}.alert__header--error ${transformTag("bds-typo")}{color:var(--color-content-default, rgb(40, 40, 40))}.alert__header--error .color-icon{color:var(--color-content-default, rgb(40, 40, 40))}.alert__header--warning{background:var(--color-warning, rgb(253, 233, 155))}.alert__header--warning ${transformTag("bds-typo")}{color:var(--color-content-default, rgb(40, 40, 40))}.alert__header--warning .color-icon{color:var(--color-content-default, rgb(40, 40, 40))}.alert__header--delete{background:var(--color-delete, rgb(230, 15, 15))}.alert__header--delete ${transformTag("bds-typo")}{color:var(--color-content-bright, rgb(255, 255, 255))}.alert__header--delete .color-icon{color:var(--color-content-bright, rgb(255, 255, 255))}`;

const AlertHeader = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        /**
         * Variant. Entered as one of the variant. Can be one of:
         * 'system', 'error', 'warning', 'delete';
         */
        this.variant = 'system';
        /**
         * used for add icon the header. Uses the bds-icon component.
         */
        this.icon = null;
    }
    render() {
        return (h("div", { key: 'eb19f85c8a785daf3e3b5199a58177d371dd06b8', class: {
                alert__header: true,
                [`alert__header--${this.variant}`]: true,
            } }, this.icon && h("bds-icon", { key: '053b8574a8997b750cca6cc53a8d31c037fe4ee7', class: "color-icon", theme: "outline", size: "x-large", name: this.icon }), h("bds-typo", { key: '41d2fe09ba4af1a2b22a769a30481267233ba3fb', variant: "fs-16", bold: "bold" }, h("slot", { key: 'aee9ae56edf12f563950a18c4454cade3c10f590' }))));
    }
};
AlertHeader.style = alertHeaderCss();

export { AlertHeader as bds_alert_header };

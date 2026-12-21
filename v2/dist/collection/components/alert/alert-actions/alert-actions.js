import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with slot="actions" instead of bds-alert-actions.
 */
export class AlertActions {
    render() {
        return (h("div", { key: '4fd2694376e77d446c872b80e2ba412567822c2e', class: "alert__actions" }, h("slot", { key: '3179409fda4545f67578041e951a99ce1835ea31' })));
    }
    static get is() { return "bds-alert-actions"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["alert-actions.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["alert-actions.css"]
        };
    }
}

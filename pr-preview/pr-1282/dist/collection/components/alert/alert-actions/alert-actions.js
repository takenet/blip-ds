import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with slot="actions" instead of bds-alert-actions.
 */
export class AlertActions {
    render() {
        return (h("div", { key: '6cefb19e4595724a8c70e23feebb533085fcc57a', class: "alert__actions" }, h("slot", { key: 'b8004559a54b611436da08bebfc363a2c1a33437' })));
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

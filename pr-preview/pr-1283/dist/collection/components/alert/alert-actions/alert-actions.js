import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with slot="actions" instead of bds-alert-actions.
 */
export class AlertActions {
    render() {
        return (h("div", { key: '9b8604a9476334412cc144b1ef8fc3c764ca6ee1', class: "alert__actions" }, h("slot", { key: '35c287354fc465db92ceb741cd13ef734e7a9b9e' })));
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

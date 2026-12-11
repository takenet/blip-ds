import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with slot="actions" instead of bds-alert-actions.
 */
export class AlertActions {
    render() {
        return (h("div", { key: '380f96e93067c73317b30b1f61cf4212aa5e5f86', class: "alert__actions" }, h("slot", { key: 'f93e8fa9b110db297ae7b2961e481638d1d4675e' })));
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

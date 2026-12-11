import { h } from "@stencil/core";
/**
 * @deprecated Use uai-dialog with slot="actions" instead of bds-alert-actions.
 */
export class AlertActions {
    render() {
        return (h("div", { key: 'fab54de2f73f0d3bc8fc3df27a601fed598f648d', class: "alert__actions" }, h("slot", { key: '75bdaec1e3f37a2aa77c0dbad890276b29ad4723' })));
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

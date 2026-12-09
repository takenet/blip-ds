import { h } from "@stencil/core";
export class AlertBody {
    render() {
        return (h("div", { key: '0b0980aff432bd390a6214ad534eb908ab441b17', class: "alert__body" }, h("bds-typo", { key: 'a0b217cf439744a2e09d3600b8ae74544aa8cf68', variant: "fs-14", bold: "regular", slot: "body" }, h("slot", { key: 'dd1a2fe3ae646cb12259b645e9407175dbaf790a' }))));
    }
    static get is() { return "bds-alert-body"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["alert-body.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["alert-body.css"]
        };
    }
}

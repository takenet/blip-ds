import { Host, h } from "@stencil/core";
/**
 * Body container for `UaiCard` when migrating from `bds-card-body`.
 * Use inside `uai-card` (or place content directly in `uai-card`'s default slot);
 * pair with `UaiCardHeader` and `UaiCardFooter`; avoid extra manual padding that duplicates the card body spacing.
 *
 * @slot - Main body elements of the card.
 */
export class UaiCardBody {
    render() {
        return (h(Host, { key: 'c7a2be1311186dcbaa736c5fd6b42aab01f5b0dd' }, h("uai-grid", { key: 'f20446839ae70c927aca8c6ac3bddc5a55aa9d0f', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '830bf6111e5233d5e2379678e56e2e4ac07bec04' }))));
    }
    static get is() { return "uai-card-body"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-card-body.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-card-body.css"]
        };
    }
}

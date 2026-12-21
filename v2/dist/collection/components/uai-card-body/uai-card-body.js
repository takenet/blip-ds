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
        return (h(Host, { key: '758b654968c0810ed02cd113b6f0f2d70618e04d' }, h("uai-grid", { key: '54bb3f9ff89eb4545ae67a1ff9a67f273b06f5ae', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: 'bbac3647823ecb0a98f60f7c8ac82bfe5956dcc9' }))));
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

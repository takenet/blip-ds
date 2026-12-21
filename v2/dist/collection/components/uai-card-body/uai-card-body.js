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
        return (h(Host, { key: '409311170c5aed5b3097532e12fc34d3acd67985' }, h("uai-grid", { key: 'dfce7dc9cdeda03d58aaac04d357e35080a2c8bf', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '7b6b5813f59340e3c30ac172762caf76b142336d' }))));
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

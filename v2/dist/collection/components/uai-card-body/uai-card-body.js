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
        return (h(Host, { key: 'fc873b94b10f5e3fd965461de5853bf033d1a5da' }, h("uai-grid", { key: 'f3a5cc827780e7bbabb3683b0287359adb21bb99', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '40c8fb0ca866f2c0caaf51f35d3aa55d52fb9927' }))));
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

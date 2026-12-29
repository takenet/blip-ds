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
        return (h(Host, { key: '9bb25e9192d7e4bbf64391995cce6ee60f22b6c3' }, h("uai-grid", { key: 'c6ea7e16ba32c9e5a32c1c3631c9fd7ba94ed207', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: '91376292dbf2ada94af42d1eb311af504f2dd4f4' }))));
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

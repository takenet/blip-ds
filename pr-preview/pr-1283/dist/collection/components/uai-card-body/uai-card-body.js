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
        return (h(Host, { key: 'da93af36ccdf9af3310b87d639e94fb85f8780a1' }, h("uai-grid", { key: '649b7808b99f8ad5417f5563969ea3d08c5fc303', xxs: "12", direction: "column", gap: "1" }, h("slot", { key: 'c7125916b25079bec2b8be858585d06ca5fd6e35' }))));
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

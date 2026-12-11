import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const JUSTIFY = ['left', 'center', 'right'];
/**
 * Data cell of UaiTableRow. Use it for text or composed content such as avatars, badges and buttons;
 * pair with UaiTableRow. The cell stays fixed to its row height and clips overflow; use sticky="left"
 * for the selection column and sticky="right" for the actions column when the table scrolls horizontally.
 *
 * @slot - Cell content.
 */
export class UaiTableCell {
    constructor() {
        /** Horizontal alignment of the content. Use right for numbers and center for controls; avoid mixing alignments in one column. */
        this.justifyContent = 'left';
        /** Pins the cell to the left or right edge during horizontal scroll. Use left for the checkbox column and right for the actions column; avoid pinning data columns. */
        this.sticky = null;
    }
    render() {
        const justify = JUSTIFY.find((candidate) => candidate === this.justifyContent) || 'left';
        if (justify !== this.justifyContent)
            warnLegacyValue('uai-table-cell', 'justifyContent', this.justifyContent, justify);
        return (h(Host, { key: 'ecaffb7edf4bcde2a49aed292822079e85160777', role: "cell" }, h("uai-typo", { key: '2e71ef880bd27414918a3142529d671b076ab342', tag: "span", variant: "body-base", margin: false }, h("slot", { key: '2357bfc602726f1c1e56a8ca707e5584f09f5885' }))));
    }
    static get is() { return "uai-table-cell"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-table-cell.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-table-cell.css"]
        };
    }
    static get properties() {
        return {
            "justifyContent": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiTableJustify",
                    "resolved": "\"center\" | \"left\" | \"right\"",
                    "references": {
                        "UaiTableJustify": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-table-cell/uai-table-cell.tsx",
                            "id": "src/components/uai-table-cell/uai-table-cell.tsx::UaiTableJustify"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Horizontal alignment of the content. Use right for numbers and center for controls; avoid mixing alignments in one column."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "justify-content",
                "defaultValue": "'left'"
            },
            "sticky": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiTableSticky",
                    "resolved": "\"left\" | \"right\"",
                    "references": {
                        "UaiTableSticky": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-table-cell/uai-table-cell.tsx",
                            "id": "src/components/uai-table-cell/uai-table-cell.tsx::UaiTableSticky"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Pins the cell to the left or right edge during horizontal scroll. Use left for the checkbox column and right for the actions column; avoid pinning data columns."
                },
                "getter": false,
                "setter": false,
                "reflect": true,
                "attribute": "sticky",
                "defaultValue": "null"
            }
        };
    }
}

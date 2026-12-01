import { Host, h } from "@stencil/core";
import { warnLegacyValue } from "../../utils/deprecation";
const HEADING_TAGS = ['h2', 'h3', 'h4'];
/**
 * Semantic section header with heading, optional description, and optional trailing actions.
 * Use to introduce analytical or content blocks beneath `uai-page-header`; pair with `headingTag` matching document hierarchy;
 * avoid using `h1` here (reserve `h1` for the page title).
 *
 * @slot actions - Optional trailing actions.
 * @part container - The section header container.
 * @part heading - The semantic heading element.
 * @part description - The optional supporting description element.
 * @part actions - The trailing actions slot wrapper.
 */
export class UaiSectionTitle {
    constructor() {
        this.hasActions = false;
        /**
         * Main text of the section heading.
         */
        this.heading = '';
        /**
         * Optional supporting description rendered below the heading when non-empty.
         */
        this.description = '';
        /**
         * HTML heading element tag (`h2`, `h3`, or `h4`) to preserve document outline hierarchy.
         */
        this.headingTag = 'h2';
        /**
         * Selector attribute applied to the container for automated tests.
         */
        this.dataTest = null;
        this.syncActionsSlot = () => {
            this.hasActions = Array.from(this.el.children).some((child) => child.getAttribute('slot') === 'actions');
        };
    }
    componentWillLoad() {
        this.syncActionsSlot();
    }
    connectedCallback() {
        if (typeof MutationObserver === 'undefined' || this.childObserver)
            return;
        // The actions wrapper is not rendered while empty, so `slotchange` cannot detect late-added actions.
        this.childObserver = new MutationObserver(this.syncActionsSlot);
        this.childObserver.observe(this.el, { childList: true, attributes: true, attributeFilter: ['slot'], subtree: true });
    }
    disconnectedCallback() {
        var _a;
        (_a = this.childObserver) === null || _a === void 0 ? void 0 : _a.disconnect();
        this.childObserver = undefined;
    }
    resolveHeadingTag() {
        var _a;
        const rawTag = String((_a = this.headingTag) !== null && _a !== void 0 ? _a : 'h2');
        if (HEADING_TAGS.includes(rawTag)) {
            return rawTag;
        }
        warnLegacyValue('uai-section-title', 'headingTag', rawTag, 'h2');
        return 'h2';
    }
    render() {
        const HeadingTag = this.resolveHeadingTag();
        const hasDescription = Boolean(this.description && this.description.trim().length > 0);
        return (h(Host, { key: '9ef5ee63fb7b3fb6e9778bf993ad9c18cbd93323' }, h("div", { key: '2176f2c740968e782c7d21833e8f9cab3f711b84', class: "section-title", part: "container", "data-test": this.dataTest }, h("div", { key: '77177f5694e40d49d8ae506d1f47319a95db3e5f', class: "section-title__content" }, h(HeadingTag, { key: 'f3c5e424041991e9bf4b0eeefd9815e060ac4b58', class: "section-title__heading", part: "heading" }, this.heading), hasDescription && (h("p", { key: 'fdedd607222e32d05a793e26138254f55d6bece1', class: "section-title__description", part: "description" }, this.description))), this.hasActions && (h("div", { key: '0c4be58bf3a231633a30e93408e7776d4dccdfa0', class: "section-title__actions", part: "actions" }, h("slot", { key: 'd4d14887e7d493385570b7db4cae2e3159512f25', name: "actions", onSlotchange: this.syncActionsSlot }))))));
    }
    static get is() { return "uai-section-title"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-section-title.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-section-title.css"]
        };
    }
    static get properties() {
        return {
            "heading": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Main text of the section heading."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "heading",
                "defaultValue": "''"
            },
            "description": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Optional supporting description rendered below the heading when non-empty."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "description",
                "defaultValue": "''"
            },
            "headingTag": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiSectionTitleHeadingTag",
                    "resolved": "\"h2\" | \"h3\" | \"h4\"",
                    "references": {
                        "UaiSectionTitleHeadingTag": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-section-title/uai-section-title.tsx",
                            "id": "src/components/uai-section-title/uai-section-title.tsx::UaiSectionTitleHeadingTag"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "HTML heading element tag (`h2`, `h3`, or `h4`) to preserve document outline hierarchy."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "heading-tag",
                "defaultValue": "'h2'"
            },
            "dataTest": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Selector attribute applied to the container for automated tests."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "hasActions": {}
        };
    }
    static get elementRef() { return "el"; }
}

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
         * Use a short phrase introducing the section; pair with `headingTag`; avoid leaving empty if no description or actions are present.
         */
        this.heading = '';
        /**
         * Optional supporting description rendered below the heading when non-empty.
         * Use to clarify scope or time range; pair with `heading`; avoid long multi-sentence paragraphs.
         */
        this.description = '';
        /**
         * HTML heading element tag (`h2`, `h3`, or `h4`) to preserve document outline hierarchy.
         * Use `h2` under `uai-page-header` (`h1`) and `h3`/`h4` for nested sections; pair with `uai-card` `headingTag`; avoid skipping heading levels.
         */
        this.headingTag = 'h2';
        /**
         * Selector attribute applied to the container for automated tests.
         * Use in automated test suites; pair with accessible heading queries; avoid styling by this attribute.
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
        const hasHeading = Boolean(this.heading && this.heading.trim().length > 0);
        const hasDescription = Boolean(this.description && this.description.trim().length > 0);
        return (h(Host, { key: '37f42bd07dcd4cdbdba1b3e9e5951ee43d133caf' }, h("div", { key: 'fced13c15eede90a503d8459763e6b2ad86a1709', class: "section-title", part: "container", "data-test": this.dataTest }, h("div", { key: 'bd5d00173862f64158e4de7571ac938a928b4f96', class: "section-title__content" }, hasHeading && (h(HeadingTag, { key: '8d37a125b15f1b713802410668adb669c4aef5d3', class: "section-title__heading", part: "heading" }, this.heading)), hasDescription && (h("p", { key: 'aa0232bfd33e8af940d6b3eea84e8f43672f50e0', class: "section-title__description", part: "description" }, this.description))), this.hasActions && (h("div", { key: 'e7873ed8f081a8239fa4339d113844922ff6042e', class: "section-title__actions", part: "actions" }, h("slot", { key: '6aad0a653a857b6ef898da4ba6c702c10b366b4e', name: "actions", onSlotchange: this.syncActionsSlot }))))));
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
                    "text": "Main text of the section heading.\nUse a short phrase introducing the section; pair with `headingTag`; avoid leaving empty if no description or actions are present."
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
                    "text": "Optional supporting description rendered below the heading when non-empty.\nUse to clarify scope or time range; pair with `heading`; avoid long multi-sentence paragraphs."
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
                    "text": "HTML heading element tag (`h2`, `h3`, or `h4`) to preserve document outline hierarchy.\nUse `h2` under `uai-page-header` (`h1`) and `h3`/`h4` for nested sections; pair with `uai-card` `headingTag`; avoid skipping heading levels."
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
                    "text": "Selector attribute applied to the container for automated tests.\nUse in automated test suites; pair with accessible heading queries; avoid styling by this attribute."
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

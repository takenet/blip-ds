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
        return (h(Host, { key: 'bfcda496898e602b94557c7313f2df0ee52ab6f5' }, h("div", { key: '8ff4291fa9f39c2956825252b4649706b4b18a18', class: "section-title", part: "container", "data-test": this.dataTest }, h("div", { key: 'a0b34e5b55428b70e370549eeb039e2796859fd0', class: "section-title__content" }, hasHeading && (h(HeadingTag, { key: '8d7739890ef0f36fa4aeb13b00a854a01dc89b58', class: "section-title__heading", part: "heading" }, this.heading)), hasDescription && (h("p", { key: '6bf3faae9d7cf78de3c62936825ce6ff2ac45ce6', class: "section-title__description", part: "description" }, this.description))), this.hasActions && (h("div", { key: '503a828c29fdff3e7d957c0cb657cbafce95ff3c', class: "section-title__actions", part: "actions" }, h("slot", { key: '2640cf1c1126d4ec66ce87cc7b9559d1f93ed93d', name: "actions", onSlotchange: this.syncActionsSlot }))))));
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

'use strict';

// DOM helpers shared by uai-accordion-group, uai-accordion, uai-accordion-header and uai-accordion-body.
// Ownership is resolved by the closest accordion ancestor, so nested accordions never leak into the outer one.
const ITEM_TAG = 'uai-accordion';
const GROUP_TAG = 'uai-accordion-group';
const HEADER_TAG = 'uai-accordion-header';
const BODY_TAG = 'uai-accordion-body';
let nextId = 0;
/** Keeps an existing id and gives one to elements without it, so header and body can reference each other. */
const ensureId = (element, prefix) => {
    if (!element.id)
        element.id = `${prefix}-${nextId++}`;
    return element.id;
};
/** The group that owns an item: the closest group with no other accordion between them. */
const groupOf = (item) => {
    var _a;
    const owner = (_a = item.parentElement) === null || _a === void 0 ? void 0 : _a.closest(`${ITEM_TAG}, ${GROUP_TAG}`);
    return owner && owner.tagName.toLowerCase() === GROUP_TAG ? owner : null;
};
/** The accordion that owns a header or body: the closest uai-accordion ancestor. */
const accordionOf = (part) => { var _a; return ((_a = part.parentElement) === null || _a === void 0 ? void 0 : _a.closest(ITEM_TAG)) || null; };
/** Items of a group in document order, without the items of nested groups or nested accordions. */
const itemsOf = (group) => Array.from(group.querySelectorAll(ITEM_TAG)).filter((item) => groupOf(item) === group);
/** Headers or bodies of an accordion, without the ones of nested accordions. */
const partsOf = (item, tag) => Array.from(item.querySelectorAll(tag)).filter((part) => accordionOf(part) === item);
/** startOpen of an element that may not be hydrated yet: the property when known, else the attribute. */
const startsOpen = (item) => {
    if (typeof item.startOpen === 'boolean')
        return item.startOpen;
    const attribute = item.getAttribute('start-open');
    return attribute !== null && attribute !== 'false';
};

exports.BODY_TAG = BODY_TAG;
exports.HEADER_TAG = HEADER_TAG;
exports.accordionOf = accordionOf;
exports.ensureId = ensureId;
exports.groupOf = groupOf;
exports.itemsOf = itemsOf;
exports.partsOf = partsOf;
exports.startsOpen = startsOpen;

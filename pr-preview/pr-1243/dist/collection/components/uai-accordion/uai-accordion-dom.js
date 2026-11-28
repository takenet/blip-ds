// DOM helpers shared by uai-accordion-group, uai-accordion, uai-accordion-header and uai-accordion-body.
// Ownership is resolved by the closest accordion ancestor, so nested accordions never leak into the outer one.
export const ITEM_TAG = 'uai-accordion';
export const GROUP_TAG = 'uai-accordion-group';
export const HEADER_TAG = 'uai-accordion-header';
export const BODY_TAG = 'uai-accordion-body';
let nextId = 0;
/** Keeps an existing id and gives one to elements without it, so header and body can reference each other. */
export const ensureId = (element, prefix) => {
    if (!element.id)
        element.id = `${prefix}-${nextId++}`;
    return element.id;
};
/** The group that owns an item: the closest group with no other accordion between them. */
export const groupOf = (item) => {
    var _a;
    const owner = (_a = item.parentElement) === null || _a === void 0 ? void 0 : _a.closest(`${ITEM_TAG}, ${GROUP_TAG}`);
    return owner && owner.tagName.toLowerCase() === GROUP_TAG ? owner : null;
};
/** The accordion that owns a header or body: the closest uai-accordion ancestor. */
export const accordionOf = (part) => { var _a; return ((_a = part.parentElement) === null || _a === void 0 ? void 0 : _a.closest(ITEM_TAG)) || null; };
/** Items of a group in document order, without the items of nested groups or nested accordions. */
export const itemsOf = (group) => Array.from(group.querySelectorAll(ITEM_TAG)).filter((item) => groupOf(item) === group);
/** Headers or bodies of an accordion, without the ones of nested accordions. */
export const partsOf = (item, tag) => Array.from(item.querySelectorAll(tag)).filter((part) => accordionOf(part) === item);
/** startOpen of an element that may not be hydrated yet: the property when known, else the attribute. */
export const startsOpen = (item) => {
    if (typeof item.startOpen === 'boolean')
        return item.startOpen;
    const attribute = item.getAttribute('start-open');
    return attribute !== null && attribute !== 'false';
};

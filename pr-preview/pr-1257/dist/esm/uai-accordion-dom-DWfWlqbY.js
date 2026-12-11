import { t as transformTag } from './index-DUwG7Zwx.js';
import { i as isTag } from './tag-name-rZFUllgd.js';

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
    const owner = (_a = item.parentElement) === null || _a === void 0 ? void 0 : _a.closest(`${transformTag(ITEM_TAG)}, ${transformTag(GROUP_TAG)}`);
    return isTag(owner, GROUP_TAG) ? owner : null;
};
/** The accordion that owns a header or body: the closest uai-accordion ancestor. */
const accordionOf = (part) => { var _a; return ((_a = part.parentElement) === null || _a === void 0 ? void 0 : _a.closest(transformTag(ITEM_TAG))) || null; };
/** Items of a group in document order, without the items of nested groups or nested accordions. */
const itemsOf = (group) => Array.from(group.querySelectorAll(transformTag(ITEM_TAG))).filter((item) => groupOf(item) === group);
/** Headers or bodies of an accordion, without the ones of nested accordions. */
const partsOf = (item, tag) => Array.from(item.querySelectorAll(transformTag(tag))).filter((part) => accordionOf(part) === item);
/** startOpen of an element that may not be hydrated yet: the property when known, else the attribute. */
const startsOpen = (item) => {
    if (typeof item.startOpen === 'boolean')
        return item.startOpen;
    const attribute = item.getAttribute('start-open');
    return attribute !== null && attribute !== 'false';
};

export { BODY_TAG as B, HEADER_TAG as H, accordionOf as a, ensureId as e, groupOf as g, itemsOf as i, partsOf as p, startsOpen as s };

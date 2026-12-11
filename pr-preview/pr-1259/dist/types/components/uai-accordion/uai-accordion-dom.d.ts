export type UaiAccordionCollapse = 'single' | 'multiple';
export type UaiAccordionHeaderSize = 'standard' | 'short';
/** Element shape of uai-accordion as seen by its group, header and body, internal members included. */
export interface UaiAccordionItemHost extends HTMLElement {
    startOpen?: boolean;
    divisor?: boolean;
    toggle(): Promise<void>;
    open(): Promise<void>;
    close(): Promise<void>;
    reciveNumber(number: number): Promise<void>;
    openFromGroup(): Promise<void>;
}
/** Element shape of uai-accordion-group as seen by its items. */
export interface UaiAccordionGroupHost extends HTMLElement {
    collapse?: UaiAccordionCollapse;
    divisor?: boolean;
}
/** Element shape of uai-accordion-header and uai-accordion-body as seen by their accordion, internal members included. */
export interface UaiAccordionPartHost extends HTMLElement {
    expanded?: boolean;
    /** Header only: ids of the bodies it controls. */
    controls?: string;
    /** Header: the size prop. Body: the size copied from the header. */
    size?: UaiAccordionHeaderSize;
}
export declare const ITEM_TAG = "uai-accordion";
export declare const GROUP_TAG = "uai-accordion-group";
export declare const HEADER_TAG = "uai-accordion-header";
export declare const BODY_TAG = "uai-accordion-body";
/** Keeps an existing id and gives one to elements without it, so header and body can reference each other. */
export declare const ensureId: (element: HTMLElement, prefix: string) => string;
/** The group that owns an item: the closest group with no other accordion between them. */
export declare const groupOf: (item: HTMLElement) => UaiAccordionGroupHost | null;
/** The accordion that owns a header or body: the closest uai-accordion ancestor. */
export declare const accordionOf: (part: HTMLElement) => UaiAccordionItemHost | null;
/** Items of a group in document order, without the items of nested groups or nested accordions. */
export declare const itemsOf: (group: HTMLElement) => UaiAccordionItemHost[];
/** Headers or bodies of an accordion, without the ones of nested accordions. */
export declare const partsOf: <T extends HTMLElement>(item: HTMLElement, tag: string) => T[];
/** startOpen of an element that may not be hydrated yet: the property when known, else the attribute. */
export declare const startsOpen: (item: UaiAccordionItemHost) => boolean;

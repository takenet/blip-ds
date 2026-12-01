import { transformTag } from '@stencil/core';
import { isTag } from '../../utils/tag-name';

// DOM helpers shared by uai-accordion-group, uai-accordion, uai-accordion-header and uai-accordion-body.
// Ownership is resolved by the closest accordion ancestor, so nested accordions never leak into the outer one.
// The tags are resolved to their registered names (see scopeTags): the compiler only rewrites literal selectors, and
// these selectors are built from the constants below.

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

export const ITEM_TAG = 'uai-accordion';
export const GROUP_TAG = 'uai-accordion-group';
export const HEADER_TAG = 'uai-accordion-header';
export const BODY_TAG = 'uai-accordion-body';

let nextId = 0;

/** Keeps an existing id and gives one to elements without it, so header and body can reference each other. */
export const ensureId = (element: HTMLElement, prefix: string): string => {
  if (!element.id) element.id = `${prefix}-${nextId++}`;
  return element.id;
};

/** The group that owns an item: the closest group with no other accordion between them. */
export const groupOf = (item: HTMLElement): UaiAccordionGroupHost | null => {
  const owner = item.parentElement?.closest(`${transformTag(ITEM_TAG)}, ${transformTag(GROUP_TAG)}`);
  return isTag(owner, GROUP_TAG) ? (owner as UaiAccordionGroupHost) : null;
};

/** The accordion that owns a header or body: the closest uai-accordion ancestor. */
export const accordionOf = (part: HTMLElement): UaiAccordionItemHost | null =>
  (part.parentElement?.closest(transformTag(ITEM_TAG)) as UaiAccordionItemHost) || null;

/** Items of a group in document order, without the items of nested groups or nested accordions. */
export const itemsOf = (group: HTMLElement): UaiAccordionItemHost[] =>
  Array.from(group.querySelectorAll<UaiAccordionItemHost>(transformTag(ITEM_TAG))).filter(
    (item) => groupOf(item) === group,
  );

/** Headers or bodies of an accordion, without the ones of nested accordions. */
export const partsOf = <T extends HTMLElement>(item: HTMLElement, tag: string): T[] =>
  Array.from(item.querySelectorAll<T>(transformTag(tag))).filter((part) => accordionOf(part) === item);

/** startOpen of an element that may not be hydrated yet: the property when known, else the attribute. */
export const startsOpen = (item: UaiAccordionItemHost): boolean => {
  if (typeof item.startOpen === 'boolean') return item.startOpen;
  const attribute = item.getAttribute('start-open');
  return attribute !== null && attribute !== 'false';
};

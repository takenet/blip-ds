import { UaiAccordionHeaderSize } from '../uai-accordion/uai-accordion-dom';
/**
 * Content of a uai-accordion, shown while the item is open. Its height follows the content, also when the content
 * changes while open, and its padding follows the size of the header. Use one per accordion, after the header; pair it with uai-accordion-header; avoid fixed heights.
 *
 * @slot - Section content. Use any content; pair it with the header title; avoid another accordion header here.
 * @part body - The animated wrapper of the content.
 * @part content - The padded box around the slot.
 */
export declare class UaiAccordionBody {
    el: HTMLElement;
    hasDivisor: boolean;
    /** Test selector on the content box. Use for automation; pair with semantic queries; avoid styling by it. */
    dataTest?: string;
    /**
     * Open state mirrored from the owning uai-accordion.
     * @internal
     */
    expanded: boolean;
    /**
     * Size copied from the header by the owning uai-accordion; the body has no size of its own.
     * @internal
     */
    size: UaiAccordionHeaderSize;
    /** Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    toggle(): Promise<void>;
    /** Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    open(): Promise<void>;
    /** Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    close(): Promise<void>;
    /** Shows or hides the line below the item. Set by uai-accordion from its divisor; use the accordion or group divisor instead; avoid calling it directly. */
    divisor(value: boolean): Promise<void>;
    render(): any;
}

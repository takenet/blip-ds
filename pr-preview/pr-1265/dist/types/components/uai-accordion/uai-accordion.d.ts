import { EventEmitter } from '../../stencil-public-runtime';
/**
 * One expandable section: a uai-accordion-header that toggles a uai-accordion-body. Use it alone or inside
 * uai-accordion-group; pair each item with one header and one body; avoid hiding content the user needs to compare.
 *
 * The open state lives here. The header and the body only show it: their own methods ask this element.
 *
 * @slot - One uai-accordion-header and one uai-accordion-body. Use them in this order; pair them one to one; avoid other content.
 */
export declare class UaiAccordion {
    el: HTMLElement;
    private isOpen;
    private divisorExplicit;
    numberElement: number;
    /** Opens the item when it loads. Use for the section the user needs first; pair with collapse="single", where only the first item with startOpen opens; avoid changing it after load, which has no effect. */
    startOpen?: boolean;
    /** Line below the item. Use to separate stacked items; pair with the group divisor, which is the default inside a group; set the attribute explicitly to override the group. */
    divisor?: boolean;
    /** Emitted on every toggle: header click, Enter, Space and toggle(). Use to track the user's choice; pair with uaiAccordionOpen/Close for every change; avoid expecting it from open() or close(). */
    uaiToggle: EventEmitter<{
        value: boolean;
    }>;
    /** Emitted whenever the item opens, startOpen included. Use to load content lazily; pair with uaiAccordionClose; avoid reopening the item from the handler. */
    uaiAccordionOpen: EventEmitter<void>;
    /** Emitted whenever the item closes, also when a single group closes it. Use to release content; pair with uaiAccordionOpen; avoid opening other items from the handler. */
    uaiAccordionClose: EventEmitter<void>;
    /** Inverts the open state and emits uaiToggle. Use for controls outside the header; pair with uaiToggle; avoid it when the target state is known (use open or close). */
    toggle(): Promise<void>;
    /** Opens the item without emitting uaiToggle. Use to reveal a section from code; pair with uaiAccordionOpen; avoid it for user toggles. */
    open(): Promise<void>;
    /** Closes the item without emitting uaiToggle. Use to collapse a section from code; pair with uaiAccordionClose; avoid it for user toggles. */
    close(): Promise<void>;
    /**
     * Sets startOpen to false. Kept for bds-accordion parity; it has no visual effect.
     * @deprecated Kept for bds-accordion parity; it has no visual effect. Set startOpen instead.
     */
    notStart(): Promise<void>;
    /**
     * Receives the item index from the group. Kept for bds-accordion parity, with its original spelling.
     * @deprecated Internal to uai-accordion-group; kept for bds-accordion parity.
     */
    reciveNumber(number: number): Promise<void>;
    /**
     * Opens the item for openAll() without closing the other items of a single group.
     * @internal
     */
    openFromGroup(): Promise<void>;
    protected divisorChanged(): void;
    componentWillLoad(): void;
    componentDidRender(): void;
    /** In a single group, only the first item with startOpen opens. */
    private startOpenTakenByEarlierItem;
    private get effectiveDivisor();
    private setOpen;
    /** In a single group, opening this item closes the others. It does not emit uaiAccordionCloseAll. */
    private collapseSiblings;
    /** Mirrors the state on the header and the body, links them for assistive technology, copies the header size to the body and sets the divisor. */
    private syncParts;
    render(): any;
}

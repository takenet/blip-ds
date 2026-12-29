import { UaiAccordionHeaderSize } from '../uai-accordion/uai-accordion-dom';
/**
 * Heading of a uai-accordion. The toggle (leading, title and default slot) is the only element with role="button":
 * click, Enter or Space toggle the item. The actions slot sits outside it, so its buttons are never nested
 * interactive content. Use one per accordion, before the body; pair it with accordionTitle; avoid more than two actions.
 *
 * @slot - Summary between the title and the arrow, inside the clickable area (caption, content/secondary). Use for short text or status; pair with accordionTitle; avoid buttons and links here (use actions).
 * @slot actions - Item actions (e.g. Copiar JSON), after the summary and before the arrow, outside the clickable area. Use UaiButton or UaiIconButton size="short", at most two, with aria-label when icon-only; pair with a specific label; avoid more than two (use a "more options" dropdown).
 * @part header - The row with the toggle, the actions and the arrow. It has the hover overlay and the focus ring.
 * @part toggle - The role="button" element: leading avatar or icon, title and the default slot.
 * @part actions - The container of the actions slot. Hidden when the slot is empty.
 * @part arrow - The 32 pixel area of the arrow. Hidden from assistive technology and not focusable.
 */
export declare class UaiAccordionHeader {
    el: HTMLElement;
    private toggleEl?;
    hasActions: boolean;
    /** Title of the section, on one line with ellipsis. Use a short name; pair with icon or avatar when it helps scanning; avoid long sentences. */
    accordionTitle?: string;
    /** Leading UAI icon name, shown only without avatar. Use to identify the section; pair with accordionTitle; avoid icons without meaning. */
    icon?: string;
    /** Color of the icon and the arrow: 'inherit', a UAI icon color (e.g. content-secondary) or a CSS color. Use the content colors; pair with icon; avoid color as the only meaning. */
    iconColor?: string;
    /** Avatar name; the avatar takes priority over icon. Use for people or bots; pair with avatarThumb; avoid it together with icon. */
    avatarName?: string;
    /** Avatar image URL; the avatar takes priority over icon. Use with avatarName as fallback; pair with avatarName; avoid decorative images. */
    avatarThumb?: string;
    /** Header size: standard (64 pixels, default) or short (40 pixels, for dense UIs). The body follows it. Use short in inspectors and side panels; pair with size="short" actions; avoid mixing sizes in one group. */
    size?: UaiAccordionHeaderSize;
    /** Test selector on the header row. Use for automation; pair with semantic queries; avoid styling by it. */
    dataTest?: string;
    /**
     * Open state mirrored from the owning uai-accordion.
     * @internal
     */
    expanded: boolean;
    /**
     * Ids of the bodies this header controls, set by the owning uai-accordion.
     * @internal
     */
    controls: string;
    /** Toggles the owning uai-accordion, which emits uaiToggle. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    toggle(): Promise<void>;
    /** Opens the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    open(): Promise<void>;
    /** Closes the owning uai-accordion. Use the accordion methods instead; kept for bds-accordion parity; avoid it outside an accordion. */
    close(): Promise<void>;
    protected sizeChanged(): void;
    componentWillLoad(): void;
    componentDidRender(): void;
    private get resolvedSize();
    /**
     * aria-controls on an element inside the shadow root cannot name ids of the light DOM, so the bodies are linked by
     * element reference (ARIA element reflection), which may point to elements of an ancestor tree.
     */
    private linkBodies;
    private isInActions;
    /** Click on the toggle, the arrow or the header padding toggles; click on an action does not. */
    private onClick;
    private onKeyDown;
    private onKeyUp;
    private onActionsSlotChange;
    private iconColorProps;
    render(): any;
}

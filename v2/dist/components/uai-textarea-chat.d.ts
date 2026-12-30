import type { Components, JSX } from "../types/components";

interface UaiTextareaChat extends Components.UaiTextareaChat, HTMLElement {}
export const UaiTextareaChat: {
    prototype: UaiTextareaChat;
    new (): UaiTextareaChat;
};
/**
 * Used to define this component and all nested components recursively.
 */
export const defineCustomElement: () => void;

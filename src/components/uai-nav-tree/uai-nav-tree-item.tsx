import {
  Component,
  Host,
  h,
  Element,
  Prop,
  Method,
  Event,
  EventEmitter,
  Watch,
  State,
  forceUpdate,
} from '@stencil/core';
import { isTag } from '../../utils/tag-name';
import { NavTreeNode } from './uai-nav-tree-header';
import {
  handleTreeKey,
  prefersReducedMotion,
  scheduleTabStops,
  syncTabStops,
  watchChildren,
} from './uai-nav-tree-keyboard';
import type { UaiNavTreeCollapse } from './uai-nav-tree';

/**
 * A node inside a uai-nav-tree (the 1:1 migration of bds-nav-tree-item), indented with a guide line (border-width/default, border/default) aligned with
 * the parent's icon. It can hold its own uai-nav-tree-item children. Use for the pages of a section; pair with
 * selected and href for the current page; avoid it outside a uai-nav-tree.
 *
 * @slot - The nested uai-nav-tree-item children.
 * @slot header-content - Content at the end of the row, before the chevron (a uai-badge with a count).
 * @part header - The row (a link with href).
 */
@Component({
  tag: 'uai-nav-tree-item',
  styleUrl: 'uai-nav-tree.scss',
  shadow: true,
})
export class UaiNavTreeItem {
  private navTreeParent?: HTMLUaiNavTreeElement | HTMLUaiNavTreeItemElement = null;
  private itensElement?: NodeListOf<HTMLUaiNavTreeItemElement> = null;

  @Element() private element: HTMLElement;

  @State() navTreeChild = false;

  /** Kept from bds-nav-tree-item: how the children of this item close each other ('single' closes the siblings). */
  @Prop() collapse?: UaiNavTreeCollapse = 'single';
  /** UAI icon name before the text. Use sparingly in items; avoid icons that repeat the text. */
  @Prop() icon?: string = null;
  /** Text of the item. Use a short label. */
  @Prop() text!: string;
  /** Supporting text below the text. */
  @Prop() secondaryText?: string = null;
  /** Whether the item is open (its children shown) or, without children, highlighted as in bds-nav-tree-item. */
  @Prop({ mutable: true, reflect: true }) isOpen?: boolean = false;
  /** Loading state: a spinner in place of the icon, and clicks are ignored. */
  @Prop() loading?: boolean = false;
  /** Disabled state: dimmed, not focusable, clicks and keys ignored. */
  @Prop() disable?: boolean = false;
  /** Data test is the prop to specifically test the component action object. */
  @Prop() dataTest?: string = null;
  /** Marks the item as the current page (aria-current="page", the selected look). */
  @Prop({ reflect: true }) selected?: boolean = false;
  /** Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target. */
  @Prop() href?: string = null;
  /** Target of the link (with href). */
  @Prop() target?: string = null;
  /** Only the icon shows, with the text in a tooltip. Use with icon, in narrow rails. */
  @Prop() iconOnly?: boolean = false;
  /** A › chevron at the end, for an item that opens a subpanel. Avoid it with children. */
  @Prop() hasSubpanel?: boolean = false;

  /** When the item opens or closes (or, without children, is highlighted). */
  @Event() uaiToogleChange: EventEmitter<{ value?: boolean; element: HTMLElement }>;

  /** Opens or closes the item. */
  @Method()
  async toggle() {
    this.isOpen = !this.isOpen;
  }

  /** The children finished opening: nothing is clipped any more (with reduced motion, at once). */
  @State() settled = false;

  @Watch('isOpen')
  protected isOpenChanged(value?: boolean): void {
    this.settled = Boolean(value) && prefersReducedMotion();
    this.uaiToogleChange.emit({ value: value, element: this.element });
  }

  componentWillLoad() {
    this.navTreeParent =
      (isTag(this.element.parentElement, 'uai-nav-tree') && (this.element.parentElement as HTMLUaiNavTreeElement)) ||
      (isTag(this.element.parentElement, 'uai-nav-tree-item') &&
        (this.element.parentElement as HTMLUaiNavTreeItemElement)) ||
      null;
    this.navTreeChild = this.element.querySelector('uai-nav-tree-item') !== null;
    // Born open: nothing to animate, nothing clipped (a tooltip inside would be cut).
    this.settled = Boolean(this.isOpen);
  }

  componentWillRender() {
    if (this.navTreeParent) {
      this.itensElement = this.navTreeParent.querySelectorAll(
        'uai-nav-tree-item',
      ) as NodeListOf<HTMLUaiNavTreeItemElement>;
    }
  }

  private get compact(): boolean {
    return this.iconOnly || Boolean(this.element.closest('uai-nav-tree-group')?.iconOnly);
  }

  private handler = () => {
    if (!this.loading && !this.disable) {
      if (this.navTreeParent && this.navTreeParent.collapse == 'single' && this.itensElement) {
        for (let i = 0; i < this.itensElement.length; i++) {
          if (this.itensElement[i] != this.element) this.itensElement[i].isOpen = false;
        }
      }
      this.toggle();
    }
  };

  private headerEl?: HTMLElement;

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (event.composedPath()[0] !== event.currentTarget || this.disable) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (this.href && event.key === 'Enter') this.headerEl?.click();
      else this.handler();
      return;
    }
    if (handleTreeKey(event, this.element as never, this.navTreeChild, this.loading, (open) => (this.isOpen = open))) {
      event.preventDefault();
    }
  };

  componentDidRender() {
    scheduleTabStops(this.element);
  }

  private observer?: MutationObserver;

  /**
   * Children or a header-content that arrive later (a section that loads): the node and its items re-render. Created
   * on every connection (a node moved in the DOM, as React reordering a keyed list, comes back watched).
   */
  connectedCallback() {
    if (this.observer) return;
    this.observer = watchChildren(this.element, () => {
      this.navTreeChild = this.element.querySelector('uai-nav-tree-item') !== null;
      forceUpdate(this.element);
      // The items' guide line depends on their siblings (single, first, middle, last).
      Array.from(this.element.children).forEach((child) => {
        if (child.matches('uai-nav-tree-item')) forceUpdate(child);
      });
    });
  }

  disconnectedCallback() {
    this.observer?.disconnect();
    this.observer = undefined;
  }

  /** Where the item is among its sibling items (single, first, middle or last): the piece of guide line it draws. */
  private get guide(): 'single' | 'first' | 'middle' | 'last' {
    const siblings = Array.from(this.element.parentElement?.children ?? []).filter((child) =>
      isTag(child as HTMLElement, 'uai-nav-tree-item'),
    );
    const index = siblings.indexOf(this.element);
    if (siblings.length <= 1) return 'single';
    if (index === 0) return 'first';
    return index === siblings.length - 1 ? 'last' : 'middle';
  }

  render() {
    return (
      <Host data-guide={this.guide} class={{ 'icon-only': this.compact }}>
        <span class="guide-wrap" aria-hidden="true">
          <span class="guide"></span>
        </span>
        <NavTreeNode
          level="item"
          text={this.text}
          secondaryText={this.secondaryText}
          icon={this.icon}
          isOpen={this.isOpen && this.navTreeChild}
          selected={this.selected}
          highlighted={this.isOpen && !this.navTreeChild}
          loading={this.loading}
          disable={this.disable}
          hasChildren={this.navTreeChild}
          hasSubpanel={this.hasSubpanel}
          iconOnly={this.compact}
          hasHeaderContent={Array.from(this.element.children).some(
            (child) => child.getAttribute('slot') === 'header-content',
          )}
          href={this.href}
          target={this.target}
          dataTest={this.dataTest}
          onActivate={this.handler}
          onKeyDown={this.handleKeyDown}
          onFocus={() => syncTabStops(this.element, this.element)}
          headerRef={(element) => (this.headerEl = element)}
        >
          {this.navTreeChild && (
            <div
              class={{
                children: true,
                'children--open': this.isOpen,
                'children--settled': this.isOpen && this.settled,
              }}
              role="group"
              inert={!this.isOpen}
              onTransitionEnd={(event: TransitionEvent) => {
                if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows')
                  this.settled = this.isOpen;
              }}
            >
              <div class="children__inner">
                <slot></slot>
              </div>
            </div>
          )}
        </NavTreeNode>
      </Host>
    );
  }
}

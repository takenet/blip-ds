import {
  Component,
  Host,
  Element,
  State,
  Prop,
  Method,
  Event,
  EventEmitter,
  Watch,
  h,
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

export type UaiNavTreeCollapse = 'single' | 'multiple';

/**
 * Root node of a navigation tree (the 1:1 migration of bds-nav-tree): icon, text and secondary text, the
 * header-content slot (a uai-badge, for instance) and, inside, its uai-nav-tree-item children, shown while it is open.
 * Use it inside a uai-nav-tree-group; pair the container (side menu, docs index, side panel) on the app side; avoid
 * putting the container's header, footer or rail inside it.
 *
 * Keyboard (WAI-ARIA tree): ↑/↓ move between the shown nodes, → opens or enters, ← closes or goes up, Enter and
 * Space activate.
 *
 * @slot - The uai-nav-tree-item children.
 * @slot header-content - Content at the end of the row, before the chevron (a uai-badge with a count).
 * @part header - The row (a link with href).
 */
@Component({
  tag: 'uai-nav-tree',
  styleUrl: 'uai-nav-tree.scss',
  shadow: true,
})
export class UaiNavTree {
  private itemsGroup?: HTMLUaiNavTreeGroupElement = null;

  @Element() private element: HTMLElement;

  @State() navTreeChild = false;
  @State() numberElement?: number = null;

  /** Kept from bds-nav-tree: how the group closes the others. Use collapse on uai-nav-tree-group; avoid relying on it here. */
  @Prop() collapse?: UaiNavTreeCollapse = 'single';
  /** Whether the node is open (its children shown). Use to open it from the start; pair with uaiToogleChange. Avoid it on nodes without children. */
  @Prop({ mutable: true, reflect: true }) isOpen?: boolean = false;
  /** UAI icon name before the text (outline in every state, as in the Figma). Use to identify the section; avoid icons that repeat the text. */
  @Prop() icon?: string = null;
  /** Text of the node. Use a short label; pair with secondaryText for details. */
  @Prop() text!: string;
  /** Supporting text below the text. Use for a short detail; avoid long sentences. */
  @Prop() secondaryText?: string = null;
  /** Data test is the prop to specifically test the component action object. */
  @Prop() dataTest?: string = null;
  /** Loading state: a spinner in place of the icon, and clicks are ignored. Use while the node's content loads. */
  @Prop() loading?: boolean = false;
  /** Disabled state: dimmed, not focusable, clicks and keys ignored. Use for sections the user cannot reach. */
  @Prop() disable?: boolean = false;
  /** Marks the node as the current page (aria-current="page", the selected look). Use on the node of the page being shown. */
  @Prop({ reflect: true }) selected?: boolean = false;
  /** Address of the page: the row is a native link (Ctrl+click opens a tab). Pair with target; avoid it on parents with children. */
  @Prop() href?: string = null;
  /** Target of the link (with href). Use '_blank' for external pages. */
  @Prop() target?: string = null;
  /** Only the icon shows, with the text in a tooltip and the aria-label. Use in narrow rails; pair with icon. */
  @Prop() iconOnly?: boolean = false;
  /** A › chevron at the end, for a node that opens a subpanel. Use on nodes without children; avoid it with children. */
  @Prop() hasSubpanel?: boolean = false;

  /** When the node opens or closes. */
  @Event() uaiToogleChange: EventEmitter<{ value?: boolean; element: HTMLElement }>;

  /** Opens or closes the node (not while disabled). */
  @Method()
  async toggle() {
    if (!this.disable) {
      this.isOpen = !this.isOpen;
    }
  }

  /** The position of the node in its group (the group calls it). */
  @Method()
  async reciveNumber(number) {
    this.numberElement = number;
  }

  /** Opens the node. */
  @Method()
  async open() {
    this.isOpen = true;
  }

  /** Closes the node. */
  @Method()
  async close() {
    this.isOpen = false;
  }

  /** The children finished opening: nothing is clipped any more (with reduced motion, at once). */
  @State() settled = false;

  @Watch('isOpen')
  protected isOpenChanged(value?: boolean): void {
    this.settled = Boolean(value) && prefersReducedMotion();
    this.uaiToogleChange.emit({ value: value, element: this.element });
    if (value && this.itemsGroup && this.itemsGroup.collapse == 'single') {
      this.itemsGroup.closeAll(this.numberElement);
    }
  }

  componentWillLoad() {
    this.itemsGroup =
      (isTag(this.element.parentElement, 'uai-nav-tree-group') &&
        (this.element.parentElement as HTMLUaiNavTreeGroupElement)) ||
      null;
    this.navTreeChild = this.element.querySelector('uai-nav-tree-item') !== null;
    // Born open: nothing to animate, nothing clipped (a tooltip inside would be cut).
    this.settled = Boolean(this.isOpen);
  }

  private get compact(): boolean {
    return this.iconOnly || Boolean(this.itemsGroup?.iconOnly);
  }

  private handler = (): void => {
    if (!this.loading && !this.disable) {
      this.isOpen = !this.isOpen;
    }
  };

  private headerEl?: HTMLElement;

  private handleKeyDown = (event: KeyboardEvent): void => {
    // Only the keys of this treeitem: those of the nested nodes bubble through it.
    if (event.composedPath()[0] !== event.currentTarget || this.disable) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      // A link follows its address with Enter; Space and the other rows toggle.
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

  render() {
    const open = this.isOpen && this.navTreeChild;
    // Without a uai-nav-tree-group (the legacy use), the root node is the tree itself.
    const standalone = !this.itemsGroup;
    return (
      <Host
        role={standalone ? 'tree' : undefined}
        aria-label={standalone ? this.text : undefined}
        class={{ 'icon-only': this.compact }}
      >
        <NavTreeNode
          level="tree"
          text={this.text}
          secondaryText={this.secondaryText}
          icon={this.icon}
          isOpen={this.isOpen}
          selected={this.selected}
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
                'children--open': open,
                'children--settled': open && this.settled,
                'children--disable': this.disable,
              }}
              role="group"
              inert={!open}
              onTransitionEnd={(event: TransitionEvent) => {
                if (event.target === event.currentTarget && event.propertyName === 'grid-template-rows')
                  this.settled = open;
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

import {
  Component,
  Host,
  Element,
  Prop,
  h,
  EventEmitter,
  Event,
  Method,
  Watch,
  forceUpdate,
  transformTag,
} from '@stencil/core';
import type { UaiNavTreeCollapse } from './uai-nav-tree';

/**
 * Groups uai-nav-tree nodes into one tree (the 1:1 migration of bds-nav-tree-group): coordinates collapse, emits
 * closeAll/openAll and passes iconOnly to its nodes. Use one per navigation; pair with the app's container; avoid
 * putting the container's header, footer or rail inside it.
 *
 * @slot - The uai-nav-tree nodes.
 */
@Component({
  tag: 'uai-nav-tree-group',
  styleUrl: 'uai-nav-tree.scss',
  shadow: true,
})
export class UaiNavTreeGroup {
  private itemsElement?: HTMLCollectionOf<HTMLUaiNavTreeElement> = null;
  @Element() private element: HTMLElement;

  /** Interaction of the nodes: 'single' closes the others when one opens, 'multiple' keeps several open. */
  @Prop() collapse?: UaiNavTreeCollapse = 'single';
  /** Only the icons show with the text in tooltips. Use in narrow rails; the app decides when. */
  @Prop({ reflect: true }) iconOnly?: boolean = false;
  /** Accessible name of the tree. Use the name of the navigation ("Menu da solução"). */
  @Prop() treeLabel?: string = null;

  /** When closeAll runs. */
  @Event() uaiNavTreeGroupCloseAll?: EventEmitter<void>;
  /** When openAll runs. */
  @Event() uaiNavTreeGroupOpenAll?: EventEmitter<void>;

  /** The nodes read iconOnly from the group: turning it on or off re-renders them, without remounting. */
  @Watch('iconOnly')
  protected iconOnlyChanged(): void {
    this.element.querySelectorAll('uai-nav-tree, uai-nav-tree-item').forEach((node) => forceUpdate(node));
  }

  componentWillRender() {
    // getElementsByTagName is not rewritten by the compiler like querySelector, so it takes the registered name.
    this.itemsElement = this.element.getElementsByTagName(
      transformTag('uai-nav-tree'),
    ) as HTMLCollectionOf<HTMLUaiNavTreeElement>;
    for (let i = 0; i < this.itemsElement.length; i++) {
      this.itemsElement[i].reciveNumber(i);
    }
  }

  /** Closes the nodes; with 'single', all but the one at actNumber. */
  @Method()
  async closeAll(actNumber?) {
    this.uaiNavTreeGroupCloseAll.emit();
    for (let i = 0; i < this.itemsElement.length; i++) {
      if (this.collapse != 'multiple') {
        if (actNumber != i) this.itemsElement[i].close();
      } else {
        this.itemsElement[i].close();
      }
    }
  }

  /** Opens the nodes; with 'single', all but the one at actNumber. */
  @Method()
  async openAll(actNumber?) {
    this.uaiNavTreeGroupOpenAll.emit();
    for (let i = 0; i < this.itemsElement.length; i++) {
      if (this.collapse != 'multiple') {
        if (actNumber != i) this.itemsElement[i].open();
      } else {
        this.itemsElement[i].open();
      }
    }
  }

  render() {
    return (
      <Host role="tree" aria-label={this.treeLabel}>
        <div class="group">
          <slot></slot>
        </div>
      </Host>
    );
  }
}

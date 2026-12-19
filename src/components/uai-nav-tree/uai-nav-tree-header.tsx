import { h, FunctionalComponent } from '@stencil/core';

/** What a node (uai-nav-tree or uai-nav-tree-item) shows and how it answers. */
export interface NavTreeNodeProps {
  level: 'tree' | 'item';
  text: string;
  secondaryText?: string;
  icon?: string;
  isOpen: boolean;
  /** The current page (aria-current="page" and the selected look). */
  selected: boolean;
  /** The legacy highlight of bds-nav-tree-item: a leaf with isOpen looks selected, but it is not the current page. */
  highlighted?: boolean;
  loading: boolean;
  disable: boolean;
  hasChildren: boolean;
  hasSubpanel: boolean;
  iconOnly: boolean;
  /** Something in the header-content slot; empty, the slot takes no space (the text's gap to the chevron stays spacing/sm). */
  hasHeaderContent?: boolean;
  href?: string;
  target?: string;
  dataTest?: string;
  onActivate: (event: Event) => void;
  onKeyDown: (event: KeyboardEvent) => void;
  onFocus: () => void;
  onBlur?: () => void;
  /** The header, to follow the link with Enter. */
  headerRef?: (element: HTMLElement) => void;
}

/**
 * A node of the tree: one treeitem that owns its row and, with children, its group (role="group" with the slot), so
 * the children belong to the expandable node. The treeitem takes the focus (roving tabindex, set by syncTabStops) and
 * carries aria-expanded (with children), aria-current="page" (selected only), aria-disabled and aria-busy.
 *
 * The row: icon (or the loading spinner), text and secondary text, the header-content slot and the chevron (⌄/⌃ with
 * children, › for a subpanel). With href it is a native link, out of the tab order (the treeitem has the focus).
 */
export const NavTreeNode: FunctionalComponent<NavTreeNodeProps> = (props, children) => {
  const label = props.text + (props.secondaryText ? `: ${props.secondaryText}` : '');
  let tooltip: HTMLUaiTooltipElement | undefined;
  const blocked = props.disable || props.loading;
  // The text is regular, and medium on the selected row (owner), on both levels.
  const marked = props.selected || Boolean(props.highlighted);
  const Tag = props.href && !blocked ? 'a' : 'div';
  const linkProps = Tag === 'a' ? { href: props.href, target: props.target, tabindex: '-1' } : {};
  // One chevron that turns when the node opens (the CSS rotates it); › for a subpanel.
  const chevron = props.hasChildren ? 'arrow-down' : props.hasSubpanel ? 'arrow-right' : null;
  const header = (
    <Tag
      {...linkProps}
      ref={props.headerRef}
      part="header"
      class={{
        header: true,
        [`header--${props.level}`]: true,
        'header--open': props.isOpen,
        'header--selected': marked,
        'header--loading': props.loading,
        'header--disable': props.disable,
        'header--icon-only': props.iconOnly,
      }}
      data-test={props.dataTest}
      onClick={props.onActivate}
      // A click on a link must not leave the focus on it (the treeitem keeps it, so the arrows go on working).
      onMouseDown={(event: MouseEvent) => {
        if (Tag !== 'a') return;
        event.preventDefault();
        ((event.currentTarget as HTMLElement).closest('.node') as HTMLElement)?.focus();
      }}
    >
      {props.loading ? (
        <uai-spinner class="header__spinner" shape="ring" color="current" size="extra-small" decorative />
      ) : (
        props.icon && (
          <uai-icon class="header__icon" size="medium" name={props.icon} theme="outline" aria-hidden="true"></uai-icon>
        )
      )}
      {!props.iconOnly && (
        <span class="header__text" id="text">
          <uai-typo
            class="header__title"
            variant="body-base"
            bold={marked ? 'medium' : 'regular'}
            tag="span"
            margin={false}
            no-wrap
          >
            {props.text}
          </uai-typo>
          {props.secondaryText && (
            <uai-typo class="header__subtitle" variant="body-sm" tag="span" margin={false} no-wrap>
              {props.secondaryText}
            </uai-typo>
          )}
        </span>
      )}
      {!props.iconOnly && props.hasHeaderContent && (
        <span class="header__content" id="content">
          <slot name="header-content"></slot>
        </span>
      )}
      {!props.iconOnly && chevron && (
        <uai-icon
          class={{ header__chevron: true, 'header__chevron--subpanel': !props.hasChildren }}
          size="small"
          name={chevron}
          aria-hidden="true"
        ></uai-icon>
      )}
    </Tag>
  );
  return (
    <div
      class={{ node: true, 'node--icon-only': props.iconOnly }}
      role="treeitem"
      // Named by the visible text (only the icon: by aria-label); the header-content slot (a counter) is its description,
      // so a screen reader reads it too. Not the whole content: the treeitem holds its children.
      aria-label={props.iconOnly ? label : undefined}
      aria-labelledby={props.iconOnly ? undefined : 'text'}
      aria-describedby={!props.iconOnly && props.hasHeaderContent ? 'content' : undefined}
      aria-expanded={props.hasChildren ? String(props.isOpen) : undefined}
      aria-current={props.selected ? 'page' : undefined}
      aria-disabled={blocked ? 'true' : undefined}
      aria-busy={props.loading ? 'true' : undefined}
      onKeyDown={props.onKeyDown}
      onFocus={(event: FocusEvent) => {
        props.onFocus();
        // Only the icon: the keyboard shows the text too (the tooltip opens on its own trigger's focus, not on the treeitem's).
        if (props.iconOnly && (event.currentTarget as HTMLElement).matches(':focus-visible')) void tooltip?.visible();
      }}
      onBlur={() => {
        props.onBlur?.();
        if (props.iconOnly) void tooltip?.invisible();
      }}
    >
      {/* Only the icon shows: the text is the treeitem's name and the tooltip. */}
      {props.iconOnly ? (
        <uai-tooltip
          class="header-tooltip"
          position="right-center"
          tooltip-text={props.text}
          ref={(element) => (tooltip = element)}
        >
          {header}
        </uai-tooltip>
      ) : (
        header
      )}
      {children}
    </div>
  );
};

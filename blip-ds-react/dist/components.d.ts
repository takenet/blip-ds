import type { EventName, StencilReactComponent } from '@stencil/react-output-target/runtime';
import { type AutocompleteChangeEventDetail, type AutocompleteMultiSelectedChangeEventDetail, type AutocompleteSelectedChangeEventDetail, type BdsAccordionCustomEvent, type BdsAccordionGroupCustomEvent, type BdsAlertCustomEvent, type BdsAutocompleteCustomEvent, type BdsAvatarCustomEvent, type BdsAvatarGroupCustomEvent, type BdsBannerCustomEvent, type BdsBannerLinkCustomEvent, type BdsButtonCustomEvent, type BdsButtonGroupCustomEvent, type BdsButtonIconCustomEvent, type BdsCardCustomEvent, type BdsCarouselCustomEvent, type BdsCheckboxCustomEvent, type BdsChipClickableCustomEvent, type BdsChipCustomEvent, type BdsChipSelectedCustomEvent, type BdsDataTableCustomEvent, type BdsDatepickerCustomEvent, type BdsDatepickerPeriodCustomEvent, type BdsDatepickerSingleCustomEvent, type BdsDropdownCustomEvent, type BdsInputChipsCustomEvent, type BdsInputCustomEvent, type BdsInputEditableCustomEvent, type BdsInputPasswordCustomEvent, type BdsInputPhoneNumberCustomEvent, type BdsListCustomEvent, type BdsListItemCustomEvent, type BdsMenuCustomEvent, type BdsModalCustomEvent, type BdsNavTreeCustomEvent, type BdsNavTreeGroupCustomEvent, type BdsNavTreeItemCustomEvent, type BdsPaginationCustomEvent, type BdsRadioCustomEvent, type BdsRadioGroupCustomEvent, type BdsRichTextCustomEvent, type BdsSelectChipsCustomEvent, type BdsSelectCustomEvent, type BdsSelectOptionCustomEvent, type BdsSidebarCustomEvent, type BdsSliderCustomEvent, type BdsSwitchCustomEvent, type BdsTabCustomEvent, type BdsTabGroupCustomEvent, type BdsTabItemCustomEvent, type BdsTabsCustomEvent, type BdsToastCustomEvent, type BdsUploadCustomEvent, type InputEditableEventDetail, type Itens, type Overflow, type SelectChangeEvent, type SelectChangeEventDetail, type TypeList, type UaiAccordionCustomEvent, type UaiAccordionGroupCustomEvent, type UaiActionBarCustomEvent, type UaiAppliedFilters, type UaiAutocompleteChange, type UaiAutocompleteCustomEvent, type UaiAutocompleteMultiselectedChange, type UaiAutocompleteSelectedChange, type UaiAvatarCustomEvent, type UaiAvatarGroupCustomEvent, type UaiBannerCustomEvent, type UaiBarChartCustomEvent, type UaiBarChartItem, type UaiBreadcrumbCustomEvent, type UaiBreadcrumbEditDetail, type UaiBreadcrumbItem, type UaiButtonCustomEvent, type UaiButtonGroupCustomEvent, type UaiButtonGroupSelectedDetail, type UaiCardCustomEvent, type UaiCheckboxCustomEvent, type UaiChipTagCustomEvent, type UaiDatepickerConclude, type UaiDatepickerCustomEvent, type UaiDialogCustomEvent, type UaiDropdownCustomEvent, type UaiFilterBarCustomEvent, type UaiGridAddDetail, type UaiGridCustomEvent, type UaiGridReorderDetail, type UaiIconButtonCustomEvent, type UaiInputChipsChange, type UaiInputChipsCustomEvent, type UaiInputCustomEvent, type UaiInputDateCustomEvent, type UaiInputEditableCustomEvent, type UaiInputEditableEventDetail, type UaiInputPasswordCustomEvent, type UaiInputPhoneCustomEvent, type UaiInputTimeCustomEvent, type UaiLineChartCustomEvent, type UaiLineChartDatum, type UaiListActionButtonDetail, type UaiListChangeDetail, type UaiListCustomEvent, type UaiListItemCheckedDetail, type UaiListItemCustomEvent, type UaiModalCustomEvent, type UaiNavTreeCustomEvent, type UaiNavTreeGroupCustomEvent, type UaiNavTreeItemCustomEvent, type UaiPageHeaderCustomEvent, type UaiPaginationCustomEvent, type UaiPhoneNumberChange, type UaiRadioCustomEvent, type UaiRadioGroupCustomEvent, type UaiRichTextCustomEvent, type UaiSelectChange, type UaiSelectChipsChange, type UaiSelectChipsChipsChange, type UaiSelectChipsCustomEvent, type UaiSelectCustomEvent, type UaiSliderChangeDetail, type UaiSliderCustomEvent, type UaiStepCustomEvent, type UaiStepperCustomEvent, type UaiSwitchCustomEvent, type UaiTabGroupCustomEvent, type UaiTabItemCustomEvent, type UaiTableRowCustomEvent, type UaiTableSortDirection, type UaiTableThCustomEvent, type UaiTextareaChatCustomEvent, type UaiTextareaCustomEvent, type UaiToastCloseReason, type UaiToastCustomEvent, type UaiUploadCustomEvent, type UaiUploadEventDetail, type stateSelect } from "blip-ds";
import type { Components } from "blip-ds/dist/components";
import { BdsAccordionBody as BdsAccordionBodyElement } from "blip-ds/dist/components/bds-accordion-body.js";
import { BdsAccordionGroup as BdsAccordionGroupElement } from "blip-ds/dist/components/bds-accordion-group.js";
import { BdsAccordionHeader as BdsAccordionHeaderElement } from "blip-ds/dist/components/bds-accordion-header.js";
import { BdsAccordion as BdsAccordionElement } from "blip-ds/dist/components/bds-accordion.js";
import { BdsAlertActions as BdsAlertActionsElement } from "blip-ds/dist/components/bds-alert-actions.js";
import { BdsAlertBody as BdsAlertBodyElement } from "blip-ds/dist/components/bds-alert-body.js";
import { BdsAlertHeader as BdsAlertHeaderElement } from "blip-ds/dist/components/bds-alert-header.js";
import { BdsAlert as BdsAlertElement } from "blip-ds/dist/components/bds-alert.js";
import { BdsAutocomplete as BdsAutocompleteElement } from "blip-ds/dist/components/bds-autocomplete.js";
import { BdsAvatarGroup as BdsAvatarGroupElement } from "blip-ds/dist/components/bds-avatar-group.js";
import { BdsAvatar as BdsAvatarElement } from "blip-ds/dist/components/bds-avatar.js";
import { BdsBadge as BdsBadgeElement } from "blip-ds/dist/components/bds-badge.js";
import { BdsBannerLink as BdsBannerLinkElement } from "blip-ds/dist/components/bds-banner-link.js";
import { BdsBanner as BdsBannerElement } from "blip-ds/dist/components/bds-banner.js";
import { BdsBreadcrumb as BdsBreadcrumbElement } from "blip-ds/dist/components/bds-breadcrumb.js";
import { BdsButtonGroup as BdsButtonGroupElement } from "blip-ds/dist/components/bds-button-group.js";
import { BdsButtonIcon as BdsButtonIconElement } from "blip-ds/dist/components/bds-button-icon.js";
import { BdsButton as BdsButtonElement } from "blip-ds/dist/components/bds-button.js";
import { BdsCardBody as BdsCardBodyElement } from "blip-ds/dist/components/bds-card-body.js";
import { BdsCardColor as BdsCardColorElement } from "blip-ds/dist/components/bds-card-color.js";
import { BdsCardFooter as BdsCardFooterElement } from "blip-ds/dist/components/bds-card-footer.js";
import { BdsCardHeader as BdsCardHeaderElement } from "blip-ds/dist/components/bds-card-header.js";
import { BdsCardSubtitle as BdsCardSubtitleElement } from "blip-ds/dist/components/bds-card-subtitle.js";
import { BdsCardTitle as BdsCardTitleElement } from "blip-ds/dist/components/bds-card-title.js";
import { BdsCard as BdsCardElement } from "blip-ds/dist/components/bds-card.js";
import { BdsCarouselItem as BdsCarouselItemElement } from "blip-ds/dist/components/bds-carousel-item.js";
import { BdsCarousel as BdsCarouselElement } from "blip-ds/dist/components/bds-carousel.js";
import { BdsCheckbox as BdsCheckboxElement } from "blip-ds/dist/components/bds-checkbox.js";
import { BdsChipClickable as BdsChipClickableElement } from "blip-ds/dist/components/bds-chip-clickable.js";
import { BdsChipSelected as BdsChipSelectedElement } from "blip-ds/dist/components/bds-chip-selected.js";
import { BdsChipTag as BdsChipTagElement } from "blip-ds/dist/components/bds-chip-tag.js";
import { BdsChip as BdsChipElement } from "blip-ds/dist/components/bds-chip.js";
import { BdsCounterText as BdsCounterTextElement } from "blip-ds/dist/components/bds-counter-text.js";
import { BdsDataTable as BdsDataTableElement } from "blip-ds/dist/components/bds-data-table.js";
import { BdsDatepickerPeriod as BdsDatepickerPeriodElement } from "blip-ds/dist/components/bds-datepicker-period.js";
import { BdsDatepickerSingle as BdsDatepickerSingleElement } from "blip-ds/dist/components/bds-datepicker-single.js";
import { BdsDatepicker as BdsDatepickerElement } from "blip-ds/dist/components/bds-datepicker.js";
import { BdsDivider as BdsDividerElement } from "blip-ds/dist/components/bds-divider.js";
import { BdsDropdown as BdsDropdownElement } from "blip-ds/dist/components/bds-dropdown.js";
import { BdsExpansionPanelBody as BdsExpansionPanelBodyElement } from "blip-ds/dist/components/bds-expansion-panel-body.js";
import { BdsExpansionPanelHeader as BdsExpansionPanelHeaderElement } from "blip-ds/dist/components/bds-expansion-panel-header.js";
import { BdsExpansionPanel as BdsExpansionPanelElement } from "blip-ds/dist/components/bds-expansion-panel.js";
import { BdsGrid as BdsGridElement } from "blip-ds/dist/components/bds-grid.js";
import { BdsIcon as BdsIconElement } from "blip-ds/dist/components/bds-icon.js";
import { BdsIllustration as BdsIllustrationElement } from "blip-ds/dist/components/bds-illustration.js";
import { BdsImage as BdsImageElement } from "blip-ds/dist/components/bds-image.js";
import { BdsInputChips as BdsInputChipsElement } from "blip-ds/dist/components/bds-input-chips.js";
import { BdsInputEditable as BdsInputEditableElement } from "blip-ds/dist/components/bds-input-editable.js";
import { BdsInputPassword as BdsInputPasswordElement } from "blip-ds/dist/components/bds-input-password.js";
import { BdsInputPhoneNumber as BdsInputPhoneNumberElement } from "blip-ds/dist/components/bds-input-phone-number.js";
import { BdsInput as BdsInputElement } from "blip-ds/dist/components/bds-input.js";
import { BdsListItemContent as BdsListItemContentElement } from "blip-ds/dist/components/bds-list-item-content.js";
import { BdsListItem as BdsListItemElement } from "blip-ds/dist/components/bds-list-item.js";
import { BdsList as BdsListElement } from "blip-ds/dist/components/bds-list.js";
import { BdsLoadingBar as BdsLoadingBarElement } from "blip-ds/dist/components/bds-loading-bar.js";
import { BdsLoadingPage as BdsLoadingPageElement } from "blip-ds/dist/components/bds-loading-page.js";
import { BdsLoadingSpinner as BdsLoadingSpinnerElement } from "blip-ds/dist/components/bds-loading-spinner.js";
import { BdsMenuAction as BdsMenuActionElement } from "blip-ds/dist/components/bds-menu-action.js";
import { BdsMenuExibition as BdsMenuExibitionElement } from "blip-ds/dist/components/bds-menu-exibition.js";
import { BdsMenuListItem as BdsMenuListItemElement } from "blip-ds/dist/components/bds-menu-list-item.js";
import { BdsMenuList as BdsMenuListElement } from "blip-ds/dist/components/bds-menu-list.js";
import { BdsMenuSeparation as BdsMenuSeparationElement } from "blip-ds/dist/components/bds-menu-separation.js";
import { BdsMenu as BdsMenuElement } from "blip-ds/dist/components/bds-menu.js";
import { BdsModalAction as BdsModalActionElement } from "blip-ds/dist/components/bds-modal-action.js";
import { BdsModalCloseButton as BdsModalCloseButtonElement } from "blip-ds/dist/components/bds-modal-close-button.js";
import { BdsModal as BdsModalElement } from "blip-ds/dist/components/bds-modal.js";
import { BdsNavTreeGroup as BdsNavTreeGroupElement } from "blip-ds/dist/components/bds-nav-tree-group.js";
import { BdsNavTreeItem as BdsNavTreeItemElement } from "blip-ds/dist/components/bds-nav-tree-item.js";
import { BdsNavTree as BdsNavTreeElement } from "blip-ds/dist/components/bds-nav-tree.js";
import { BdsNavbarContent as BdsNavbarContentElement } from "blip-ds/dist/components/bds-navbar-content.js";
import { BdsNavbar as BdsNavbarElement } from "blip-ds/dist/components/bds-navbar.js";
import { BdsPagination as BdsPaginationElement } from "blip-ds/dist/components/bds-pagination.js";
import { BdsPaper as BdsPaperElement } from "blip-ds/dist/components/bds-paper.js";
import { BdsProgressBar as BdsProgressBarElement } from "blip-ds/dist/components/bds-progress-bar.js";
import { BdsRadioGroup as BdsRadioGroupElement } from "blip-ds/dist/components/bds-radio-group.js";
import { BdsRadio as BdsRadioElement } from "blip-ds/dist/components/bds-radio.js";
import { BdsRichText as BdsRichTextElement } from "blip-ds/dist/components/bds-rich-text.js";
import { BdsSelectChips as BdsSelectChipsElement } from "blip-ds/dist/components/bds-select-chips.js";
import { BdsSelectOption as BdsSelectOptionElement } from "blip-ds/dist/components/bds-select-option.js";
import { BdsSelect as BdsSelectElement } from "blip-ds/dist/components/bds-select.js";
import { BdsSidebar as BdsSidebarElement } from "blip-ds/dist/components/bds-sidebar.js";
import { BdsSkeleton as BdsSkeletonElement } from "blip-ds/dist/components/bds-skeleton.js";
import { BdsSlider as BdsSliderElement } from "blip-ds/dist/components/bds-slider.js";
import { BdsStep as BdsStepElement } from "blip-ds/dist/components/bds-step.js";
import { BdsStepper as BdsStepperElement } from "blip-ds/dist/components/bds-stepper.js";
import { BdsSwitch as BdsSwitchElement } from "blip-ds/dist/components/bds-switch.js";
import { BdsTabGroup as BdsTabGroupElement } from "blip-ds/dist/components/bds-tab-group.js";
import { BdsTabItem as BdsTabItemElement } from "blip-ds/dist/components/bds-tab-item.js";
import { BdsTabPanel as BdsTabPanelElement } from "blip-ds/dist/components/bds-tab-panel.js";
import { BdsTab as BdsTabElement } from "blip-ds/dist/components/bds-tab.js";
import { BdsTableBody as BdsTableBodyElement } from "blip-ds/dist/components/bds-table-body.js";
import { BdsTableCell as BdsTableCellElement } from "blip-ds/dist/components/bds-table-cell.js";
import { BdsTableHeader as BdsTableHeaderElement } from "blip-ds/dist/components/bds-table-header.js";
import { BdsTableRow as BdsTableRowElement } from "blip-ds/dist/components/bds-table-row.js";
import { BdsTableTh as BdsTableThElement } from "blip-ds/dist/components/bds-table-th.js";
import { BdsTable as BdsTableElement } from "blip-ds/dist/components/bds-table.js";
import { BdsTabs as BdsTabsElement } from "blip-ds/dist/components/bds-tabs.js";
import { BdsTestComponent as BdsTestComponentElement } from "blip-ds/dist/components/bds-test-component.js";
import { BdsThemeProvider as BdsThemeProviderElement } from "blip-ds/dist/components/bds-theme-provider.js";
import { BdsToastContainer as BdsToastContainerElement } from "blip-ds/dist/components/bds-toast-container.js";
import { BdsToast as BdsToastElement } from "blip-ds/dist/components/bds-toast.js";
import { BdsTooltip as BdsTooltipElement } from "blip-ds/dist/components/bds-tooltip.js";
import { BdsTypo as BdsTypoElement } from "blip-ds/dist/components/bds-typo.js";
import { BdsUpload as BdsUploadElement } from "blip-ds/dist/components/bds-upload.js";
import { BdsWarning as BdsWarningElement } from "blip-ds/dist/components/bds-warning.js";
import { UaiAccordionBody as UaiAccordionBodyElement } from "blip-ds/dist/components/uai-accordion-body.js";
import { UaiAccordionGroup as UaiAccordionGroupElement } from "blip-ds/dist/components/uai-accordion-group.js";
import { UaiAccordionHeader as UaiAccordionHeaderElement } from "blip-ds/dist/components/uai-accordion-header.js";
import { UaiAccordion as UaiAccordionElement } from "blip-ds/dist/components/uai-accordion.js";
import { UaiActionBar as UaiActionBarElement } from "blip-ds/dist/components/uai-action-bar.js";
import { UaiAutocomplete as UaiAutocompleteElement } from "blip-ds/dist/components/uai-autocomplete.js";
import { UaiAvatarGroup as UaiAvatarGroupElement } from "blip-ds/dist/components/uai-avatar-group.js";
import { UaiAvatar as UaiAvatarElement } from "blip-ds/dist/components/uai-avatar.js";
import { UaiBadge as UaiBadgeElement } from "blip-ds/dist/components/uai-badge.js";
import { UaiBanner as UaiBannerElement } from "blip-ds/dist/components/uai-banner.js";
import { UaiBarChart as UaiBarChartElement } from "blip-ds/dist/components/uai-bar-chart.js";
import { UaiBreadcrumb as UaiBreadcrumbElement } from "blip-ds/dist/components/uai-breadcrumb.js";
import { UaiButtonGroup as UaiButtonGroupElement } from "blip-ds/dist/components/uai-button-group.js";
import { UaiButton as UaiButtonElement } from "blip-ds/dist/components/uai-button.js";
import { UaiCardBody as UaiCardBodyElement } from "blip-ds/dist/components/uai-card-body.js";
import { UaiCardFooter as UaiCardFooterElement } from "blip-ds/dist/components/uai-card-footer.js";
import { UaiCardHeader as UaiCardHeaderElement } from "blip-ds/dist/components/uai-card-header.js";
import { UaiCardSubtitle as UaiCardSubtitleElement } from "blip-ds/dist/components/uai-card-subtitle.js";
import { UaiCardTitle as UaiCardTitleElement } from "blip-ds/dist/components/uai-card-title.js";
import { UaiCard as UaiCardElement } from "blip-ds/dist/components/uai-card.js";
import { UaiCheckbox as UaiCheckboxElement } from "blip-ds/dist/components/uai-checkbox.js";
import { UaiChipTag as UaiChipTagElement } from "blip-ds/dist/components/uai-chip-tag.js";
import { UaiDatepicker as UaiDatepickerElement } from "blip-ds/dist/components/uai-datepicker.js";
import { UaiDialog as UaiDialogElement } from "blip-ds/dist/components/uai-dialog.js";
import { UaiDivider as UaiDividerElement } from "blip-ds/dist/components/uai-divider.js";
import { UaiDropdown as UaiDropdownElement } from "blip-ds/dist/components/uai-dropdown.js";
import { UaiEmoji as UaiEmojiElement } from "blip-ds/dist/components/uai-emoji.js";
import { UaiEmptyState as UaiEmptyStateElement } from "blip-ds/dist/components/uai-empty-state.js";
import { UaiFilterBar as UaiFilterBarElement } from "blip-ds/dist/components/uai-filter-bar.js";
import { UaiGrid as UaiGridElement } from "blip-ds/dist/components/uai-grid.js";
import { UaiIconBox as UaiIconBoxElement } from "blip-ds/dist/components/uai-icon-box.js";
import { UaiIconButton as UaiIconButtonElement } from "blip-ds/dist/components/uai-icon-button.js";
import { UaiIcon as UaiIconElement } from "blip-ds/dist/components/uai-icon.js";
import { UaiIllustration as UaiIllustrationElement } from "blip-ds/dist/components/uai-illustration.js";
import { UaiImage as UaiImageElement } from "blip-ds/dist/components/uai-image.js";
import { UaiInputChips as UaiInputChipsElement } from "blip-ds/dist/components/uai-input-chips.js";
import { UaiInputDate as UaiInputDateElement } from "blip-ds/dist/components/uai-input-date.js";
import { UaiInputEditable as UaiInputEditableElement } from "blip-ds/dist/components/uai-input-editable.js";
import { UaiInputPassword as UaiInputPasswordElement } from "blip-ds/dist/components/uai-input-password.js";
import { UaiInputPhone as UaiInputPhoneElement } from "blip-ds/dist/components/uai-input-phone.js";
import { UaiInputTime as UaiInputTimeElement } from "blip-ds/dist/components/uai-input-time.js";
import { UaiInput as UaiInputElement } from "blip-ds/dist/components/uai-input.js";
import { UaiLineChart as UaiLineChartElement } from "blip-ds/dist/components/uai-line-chart.js";
import { UaiListItemContent as UaiListItemContentElement } from "blip-ds/dist/components/uai-list-item-content.js";
import { UaiListItem as UaiListItemElement } from "blip-ds/dist/components/uai-list-item.js";
import { UaiList as UaiListElement } from "blip-ds/dist/components/uai-list.js";
import { UaiLogo as UaiLogoElement } from "blip-ds/dist/components/uai-logo.js";
import { UaiModalAction as UaiModalActionElement } from "blip-ds/dist/components/uai-modal-action.js";
import { UaiModalCloseButton as UaiModalCloseButtonElement } from "blip-ds/dist/components/uai-modal-close-button.js";
import { UaiModal as UaiModalElement } from "blip-ds/dist/components/uai-modal.js";
import { UaiNavTreeGroup as UaiNavTreeGroupElement } from "blip-ds/dist/components/uai-nav-tree-group.js";
import { UaiNavTreeItem as UaiNavTreeItemElement } from "blip-ds/dist/components/uai-nav-tree-item.js";
import { UaiNavTree as UaiNavTreeElement } from "blip-ds/dist/components/uai-nav-tree.js";
import { UaiNavbarContent as UaiNavbarContentElement } from "blip-ds/dist/components/uai-navbar-content.js";
import { UaiNavbar as UaiNavbarElement } from "blip-ds/dist/components/uai-navbar.js";
import { UaiPageHeader as UaiPageHeaderElement } from "blip-ds/dist/components/uai-page-header.js";
import { UaiPagination as UaiPaginationElement } from "blip-ds/dist/components/uai-pagination.js";
import { UaiPaper as UaiPaperElement } from "blip-ds/dist/components/uai-paper.js";
import { UaiProgressBar as UaiProgressBarElement } from "blip-ds/dist/components/uai-progress-bar.js";
import { UaiRadioGroup as UaiRadioGroupElement } from "blip-ds/dist/components/uai-radio-group.js";
import { UaiRadio as UaiRadioElement } from "blip-ds/dist/components/uai-radio.js";
import { UaiRichText as UaiRichTextElement } from "blip-ds/dist/components/uai-rich-text.js";
import { UaiSectionTitle as UaiSectionTitleElement } from "blip-ds/dist/components/uai-section-title.js";
import { UaiSelectChips as UaiSelectChipsElement } from "blip-ds/dist/components/uai-select-chips.js";
import { UaiSelectOption as UaiSelectOptionElement } from "blip-ds/dist/components/uai-select-option.js";
import { UaiSelect as UaiSelectElement } from "blip-ds/dist/components/uai-select.js";
import { UaiSkeleton as UaiSkeletonElement } from "blip-ds/dist/components/uai-skeleton.js";
import { UaiSlider as UaiSliderElement } from "blip-ds/dist/components/uai-slider.js";
import { UaiSparkline as UaiSparklineElement } from "blip-ds/dist/components/uai-sparkline.js";
import { UaiSpinner as UaiSpinnerElement } from "blip-ds/dist/components/uai-spinner.js";
import { UaiStep as UaiStepElement } from "blip-ds/dist/components/uai-step.js";
import { UaiStepper as UaiStepperElement } from "blip-ds/dist/components/uai-stepper.js";
import { UaiSwitch as UaiSwitchElement } from "blip-ds/dist/components/uai-switch.js";
import { UaiTabGroup as UaiTabGroupElement } from "blip-ds/dist/components/uai-tab-group.js";
import { UaiTabItem as UaiTabItemElement } from "blip-ds/dist/components/uai-tab-item.js";
import { UaiTableBody as UaiTableBodyElement } from "blip-ds/dist/components/uai-table-body.js";
import { UaiTableCell as UaiTableCellElement } from "blip-ds/dist/components/uai-table-cell.js";
import { UaiTableHeader as UaiTableHeaderElement } from "blip-ds/dist/components/uai-table-header.js";
import { UaiTableRow as UaiTableRowElement } from "blip-ds/dist/components/uai-table-row.js";
import { UaiTableTh as UaiTableThElement } from "blip-ds/dist/components/uai-table-th.js";
import { UaiTable as UaiTableElement } from "blip-ds/dist/components/uai-table.js";
import { UaiTextareaChat as UaiTextareaChatElement } from "blip-ds/dist/components/uai-textarea-chat.js";
import { UaiTextarea as UaiTextareaElement } from "blip-ds/dist/components/uai-textarea.js";
import { UaiThemeProvider as UaiThemeProviderElement } from "blip-ds/dist/components/uai-theme-provider.js";
import { UaiToastContainer as UaiToastContainerElement } from "blip-ds/dist/components/uai-toast-container.js";
import { UaiToast as UaiToastElement } from "blip-ds/dist/components/uai-toast.js";
import { UaiTooltip as UaiTooltipElement } from "blip-ds/dist/components/uai-tooltip.js";
import { UaiTypo as UaiTypoElement } from "blip-ds/dist/components/uai-typo.js";
import { UaiUpload as UaiUploadElement } from "blip-ds/dist/components/uai-upload.js";
export type BdsAccordionEvents = {
    onBdsToggle: EventName<BdsAccordionCustomEvent<{
        value: boolean;
    }>>;
    onBdsAccordionOpen: EventName<BdsAccordionCustomEvent<void>>;
    onBdsAccordionClose: EventName<BdsAccordionCustomEvent<void>>;
};
export declare const BdsAccordion: StencilReactComponent<BdsAccordionElement, BdsAccordionEvents, Components.BdsAccordion>;
export type BdsAccordionBodyEvents = NonNullable<unknown>;
export declare const BdsAccordionBody: StencilReactComponent<BdsAccordionBodyElement, BdsAccordionBodyEvents, Components.BdsAccordionBody>;
export type BdsAccordionGroupEvents = {
    onBdsAccordionCloseAll: EventName<BdsAccordionGroupCustomEvent<void>>;
    onBdsAccordionOpenAll: EventName<BdsAccordionGroupCustomEvent<void>>;
};
export declare const BdsAccordionGroup: StencilReactComponent<BdsAccordionGroupElement, BdsAccordionGroupEvents, Components.BdsAccordionGroup>;
export type BdsAccordionHeaderEvents = NonNullable<unknown>;
export declare const BdsAccordionHeader: StencilReactComponent<BdsAccordionHeaderElement, BdsAccordionHeaderEvents, Components.BdsAccordionHeader>;
export type BdsAlertEvents = {
    onBdsAlertChanged: EventName<BdsAlertCustomEvent<{
        alertStatus: string;
    }>>;
};
export declare const BdsAlert: StencilReactComponent<BdsAlertElement, BdsAlertEvents, Components.BdsAlert>;
export type BdsAlertActionsEvents = NonNullable<unknown>;
export declare const BdsAlertActions: StencilReactComponent<BdsAlertActionsElement, BdsAlertActionsEvents, Components.BdsAlertActions>;
export type BdsAlertBodyEvents = NonNullable<unknown>;
export declare const BdsAlertBody: StencilReactComponent<BdsAlertBodyElement, BdsAlertBodyEvents, Components.BdsAlertBody>;
export type BdsAlertHeaderEvents = NonNullable<unknown>;
export declare const BdsAlertHeader: StencilReactComponent<BdsAlertHeaderElement, BdsAlertHeaderEvents, Components.BdsAlertHeader>;
export type BdsAutocompleteEvents = {
    onBdsChange: EventName<BdsAutocompleteCustomEvent<AutocompleteChangeEventDetail>>;
    onBdsSelectedChange: EventName<BdsAutocompleteCustomEvent<AutocompleteSelectedChangeEventDetail>>;
    onBdsMultiselectedChange: EventName<BdsAutocompleteCustomEvent<AutocompleteMultiSelectedChangeEventDetail>>;
    onBdsInput: EventName<BdsAutocompleteCustomEvent<KeyboardEvent>>;
    onBdsCancel: EventName<BdsAutocompleteCustomEvent<AutocompleteChangeEventDetail>>;
    onBdsFocus: EventName<BdsAutocompleteCustomEvent<void>>;
    onBdsBlur: EventName<BdsAutocompleteCustomEvent<void>>;
};
export declare const BdsAutocomplete: StencilReactComponent<BdsAutocompleteElement, BdsAutocompleteEvents, Components.BdsAutocomplete>;
export type BdsAvatarEvents = {
    onBdsClickAvatar: EventName<BdsAvatarCustomEvent<PointerEvent>>;
    onBdsImageUpload: EventName<BdsAvatarCustomEvent<string>>;
};
export declare const BdsAvatar: StencilReactComponent<BdsAvatarElement, BdsAvatarEvents, Components.BdsAvatar>;
export type BdsAvatarGroupEvents = {
    onBdsClickAvatarGroup: EventName<BdsAvatarGroupCustomEvent<PointerEvent>>;
};
export declare const BdsAvatarGroup: StencilReactComponent<BdsAvatarGroupElement, BdsAvatarGroupEvents, Components.BdsAvatarGroup>;
export type BdsBadgeEvents = NonNullable<unknown>;
export declare const BdsBadge: StencilReactComponent<BdsBadgeElement, BdsBadgeEvents, Components.BdsBadge>;
export type BdsBannerEvents = {
    onBdsBannerClose: EventName<BdsBannerCustomEvent<void>>;
};
export declare const BdsBanner: StencilReactComponent<BdsBannerElement, BdsBannerEvents, Components.BdsBanner>;
export type BdsBannerLinkEvents = {
    onBdsBannerLink: EventName<BdsBannerLinkCustomEvent<HTMLBdsBannerElement>>;
};
export declare const BdsBannerLink: StencilReactComponent<BdsBannerLinkElement, BdsBannerLinkEvents, Components.BdsBannerLink>;
export type BdsBreadcrumbEvents = NonNullable<unknown>;
export declare const BdsBreadcrumb: StencilReactComponent<BdsBreadcrumbElement, BdsBreadcrumbEvents, Components.BdsBreadcrumb>;
export type BdsButtonEvents = {
    onBdsClick: EventName<BdsButtonCustomEvent<PointerEvent | KeyboardEvent>>;
};
export declare const BdsButton: StencilReactComponent<BdsButtonElement, BdsButtonEvents, Components.BdsButton>;
export type BdsButtonGroupEvents = {
    onButtonSelected: EventName<BdsButtonGroupCustomEvent<string>>;
};
export declare const BdsButtonGroup: StencilReactComponent<BdsButtonGroupElement, BdsButtonGroupEvents, Components.BdsButtonGroup>;
export type BdsButtonIconEvents = {
    onBdsClick: EventName<BdsButtonIconCustomEvent<PointerEvent>>;
};
export declare const BdsButtonIcon: StencilReactComponent<BdsButtonIconElement, BdsButtonIconEvents, Components.BdsButtonIcon>;
export type BdsCardEvents = {
    onBdsClick: EventName<BdsCardCustomEvent<PointerEvent | KeyboardEvent>>;
};
export declare const BdsCard: StencilReactComponent<BdsCardElement, BdsCardEvents, Components.BdsCard>;
export type BdsCardBodyEvents = NonNullable<unknown>;
export declare const BdsCardBody: StencilReactComponent<BdsCardBodyElement, BdsCardBodyEvents, Components.BdsCardBody>;
export type BdsCardColorEvents = NonNullable<unknown>;
export declare const BdsCardColor: StencilReactComponent<BdsCardColorElement, BdsCardColorEvents, Components.BdsCardColor, 'name' | 'variable'>;
export type BdsCardFooterEvents = NonNullable<unknown>;
export declare const BdsCardFooter: StencilReactComponent<BdsCardFooterElement, BdsCardFooterEvents, Components.BdsCardFooter>;
export type BdsCardHeaderEvents = NonNullable<unknown>;
export declare const BdsCardHeader: StencilReactComponent<BdsCardHeaderElement, BdsCardHeaderEvents, Components.BdsCardHeader>;
export type BdsCardSubtitleEvents = NonNullable<unknown>;
export declare const BdsCardSubtitle: StencilReactComponent<BdsCardSubtitleElement, BdsCardSubtitleEvents, Components.BdsCardSubtitle>;
export type BdsCardTitleEvents = NonNullable<unknown>;
export declare const BdsCardTitle: StencilReactComponent<BdsCardTitleElement, BdsCardTitleEvents, Components.BdsCardTitle>;
export type BdsCarouselEvents = {
    onBdsChangeCarousel: EventName<BdsCarouselCustomEvent<{
        value: Itens;
    }>>;
};
export declare const BdsCarousel: StencilReactComponent<BdsCarouselElement, BdsCarouselEvents, Components.BdsCarousel>;
export type BdsCarouselItemEvents = NonNullable<unknown>;
export declare const BdsCarouselItem: StencilReactComponent<BdsCarouselItemElement, BdsCarouselItemEvents, Components.BdsCarouselItem>;
export type BdsCheckboxEvents = {
    onBdsChange: EventName<BdsCheckboxCustomEvent<any>>;
    onBdsInput: EventName<BdsCheckboxCustomEvent<KeyboardEvent>>;
};
export declare const BdsCheckbox: StencilReactComponent<BdsCheckboxElement, BdsCheckboxEvents, Components.BdsCheckbox, 'refer' | 'label' | 'name'>;
export type BdsChipEvents = {
    onBdsDelete: EventName<BdsChipCustomEvent<{
        id: string;
    }>>;
};
export declare const BdsChip: StencilReactComponent<BdsChipElement, BdsChipEvents, Components.BdsChip>;
export type BdsChipClickableEvents = {
    onChipClickableClose: EventName<BdsChipClickableCustomEvent<{
        id: string;
    }>>;
    onChipClickableClick: EventName<BdsChipClickableCustomEvent<void>>;
};
export declare const BdsChipClickable: StencilReactComponent<BdsChipClickableElement, BdsChipClickableEvents, Components.BdsChipClickable>;
export type BdsChipSelectedEvents = {
    onChipClick: EventName<BdsChipSelectedCustomEvent<{
        selected: boolean;
    }>>;
};
export declare const BdsChipSelected: StencilReactComponent<BdsChipSelectedElement, BdsChipSelectedEvents, Components.BdsChipSelected>;
export type BdsChipTagEvents = NonNullable<unknown>;
export declare const BdsChipTag: StencilReactComponent<BdsChipTagElement, BdsChipTagEvents, Components.BdsChipTag>;
export type BdsCounterTextEvents = NonNullable<unknown>;
export declare const BdsCounterText: StencilReactComponent<BdsCounterTextElement, BdsCounterTextEvents, Components.BdsCounterText, 'length'>;
export type BdsDataTableEvents = {
    onBdsTableClick: EventName<BdsDataTableCustomEvent<{
        item: {
            [key: string]: any;
        };
        index: number;
        nameButton: string;
    }>>;
    onBdsTableDelete: EventName<BdsDataTableCustomEvent<{
        [key: string]: any;
    }>>;
    onBdsTableChange: EventName<BdsDataTableCustomEvent<{
        [key: string]: any;
    }[]>>;
};
export declare const BdsDataTable: StencilReactComponent<BdsDataTableElement, BdsDataTableEvents, Components.BdsDataTable>;
export type BdsDatepickerEvents = {
    onBdsStartDate: EventName<BdsDatepickerCustomEvent<{
        value: Date | null;
    }>>;
    onBdsEndDate: EventName<BdsDatepickerCustomEvent<{
        value: Date | null;
    }>>;
    onConcludeDatepicker: EventName<BdsDatepickerCustomEvent<{
        startDate: string;
        endDate?: string;
    } | {
        startDate: string;
    } | any>>;
    onEmptyConcludeDatepicker: EventName<BdsDatepickerCustomEvent<void>>;
};
export declare const BdsDatepicker: StencilReactComponent<BdsDatepickerElement, BdsDatepickerEvents, Components.BdsDatepicker>;
export type BdsDatepickerPeriodEvents = {
    onBdsStartDate: EventName<BdsDatepickerPeriodCustomEvent<{
        value: Date | null;
    }>>;
    onBdsEndDate: EventName<BdsDatepickerPeriodCustomEvent<{
        value: Date | null;
    }>>;
    onBdsClickDayButton: EventName<BdsDatepickerPeriodCustomEvent<{
        state?: stateSelect;
    }>>;
};
export declare const BdsDatepickerPeriod: StencilReactComponent<BdsDatepickerPeriodElement, BdsDatepickerPeriodEvents, Components.BdsDatepickerPeriod>;
export type BdsDatepickerSingleEvents = {
    onBdsDateSelected: EventName<BdsDatepickerSingleCustomEvent<{
        value: Date | null;
    }>>;
};
export declare const BdsDatepickerSingle: StencilReactComponent<BdsDatepickerSingleElement, BdsDatepickerSingleEvents, Components.BdsDatepickerSingle>;
export type BdsDividerEvents = NonNullable<unknown>;
export declare const BdsDivider: StencilReactComponent<BdsDividerElement, BdsDividerEvents, Components.BdsDivider>;
export type BdsDropdownEvents = {
    onBdsToggle: EventName<BdsDropdownCustomEvent<{
        value: boolean;
    }>>;
};
export declare const BdsDropdown: StencilReactComponent<BdsDropdownElement, BdsDropdownEvents, Components.BdsDropdown>;
export type BdsExpansionPanelEvents = NonNullable<unknown>;
export declare const BdsExpansionPanel: StencilReactComponent<BdsExpansionPanelElement, BdsExpansionPanelEvents, Components.BdsExpansionPanel>;
export type BdsExpansionPanelBodyEvents = NonNullable<unknown>;
export declare const BdsExpansionPanelBody: StencilReactComponent<BdsExpansionPanelBodyElement, BdsExpansionPanelBodyEvents, Components.BdsExpansionPanelBody>;
export type BdsExpansionPanelHeaderEvents = NonNullable<unknown>;
export declare const BdsExpansionPanelHeader: StencilReactComponent<BdsExpansionPanelHeaderElement, BdsExpansionPanelHeaderEvents, Components.BdsExpansionPanelHeader>;
export type BdsGridEvents = NonNullable<unknown>;
export declare const BdsGrid: StencilReactComponent<BdsGridElement, BdsGridEvents, Components.BdsGrid>;
export type BdsIconEvents = NonNullable<unknown>;
export declare const BdsIcon: StencilReactComponent<BdsIconElement, BdsIconEvents, Components.BdsIcon>;
export type BdsIllustrationEvents = NonNullable<unknown>;
export declare const BdsIllustration: StencilReactComponent<BdsIllustrationElement, BdsIllustrationEvents, Components.BdsIllustration>;
export type BdsImageEvents = NonNullable<unknown>;
export declare const BdsImage: StencilReactComponent<BdsImageElement, BdsImageEvents, Components.BdsImage>;
export type BdsInputEvents = {
    onBdsChange: EventName<BdsInputCustomEvent<{
        value: string;
    }>>;
    onBdsInput: EventName<BdsInputCustomEvent<InputEvent>>;
    onBdsOnBlur: EventName<BdsInputCustomEvent<void>>;
    onBdsFocus: EventName<BdsInputCustomEvent<void>>;
    onBdsSubmit: EventName<BdsInputCustomEvent<{
        event: KeyboardEvent;
        value: string;
    }>>;
    onBdsPatternValidation: EventName<BdsInputCustomEvent<boolean>>;
    onBdsKeyDownBackspace: EventName<BdsInputCustomEvent<{
        event: KeyboardEvent;
        value: string;
    }>>;
};
export declare const BdsInput: StencilReactComponent<BdsInputElement, BdsInputEvents, Components.BdsInput>;
export type BdsInputChipsEvents = {
    onBdsChange: EventName<BdsInputChipsCustomEvent<{
        data: string[];
        value: string;
    }>>;
    onBdsChangeChips: EventName<BdsInputChipsCustomEvent<{
        data: string[];
        value: string;
    }>>;
    onBdsInputChipsFocus: EventName<BdsInputChipsCustomEvent<void>>;
    onBdsBlur: EventName<BdsInputChipsCustomEvent<string[]>>;
    onBdsInputChipsInput: EventName<BdsInputChipsCustomEvent<InputEvent>>;
    onBdsExtendedQuantityInput: EventName<BdsInputChipsCustomEvent<{
        value: boolean;
    }>>;
    onBdsSubmit: EventName<BdsInputChipsCustomEvent<{
        value: string[];
    }>>;
};
export declare const BdsInputChips: StencilReactComponent<BdsInputChipsElement, BdsInputChipsEvents, Components.BdsInputChips>;
export type BdsInputEditableEvents = {
    onBdsInputEditableSave: EventName<BdsInputEditableCustomEvent<InputEditableEventDetail>>;
    onBdsChange: EventName<BdsInputEditableCustomEvent<InputEditableEventDetail>>;
    onBdsInput: EventName<BdsInputEditableCustomEvent<InputEvent>>;
    onBdsCancel: EventName<BdsInputEditableCustomEvent<void>>;
    onBdsFocus: EventName<BdsInputEditableCustomEvent<void>>;
    onBdsBlur: EventName<BdsInputEditableCustomEvent<void>>;
};
export declare const BdsInputEditable: StencilReactComponent<BdsInputEditableElement, BdsInputEditableEvents, Components.BdsInputEditable>;
export type BdsInputPasswordEvents = {
    onBdsInputPasswordChange: EventName<BdsInputPasswordCustomEvent<{
        value: string | null;
    }>>;
    onBdsInputPasswordInput: EventName<BdsInputPasswordCustomEvent<InputEvent>>;
    onBdsInputPasswordBlur: EventName<BdsInputPasswordCustomEvent<void>>;
    onBdsInputPasswordFocus: EventName<BdsInputPasswordCustomEvent<void>>;
    onBdsInputPasswordSubmit: EventName<BdsInputPasswordCustomEvent<{
        event: KeyboardEvent;
        value: string | null;
    } | void>>;
    onBdsKeyDownBackspace: EventName<BdsInputPasswordCustomEvent<{
        event: KeyboardEvent;
        value: string | null;
    }>>;
};
export declare const BdsInputPassword: StencilReactComponent<BdsInputPasswordElement, BdsInputPasswordEvents, Components.BdsInputPassword>;
export type BdsInputPhoneNumberEvents = {
    onBdsPhoneNumberChange: EventName<BdsInputPhoneNumberCustomEvent<{
        value: string | null;
        code: string | null;
        isoCode: string | null;
        country: string | null;
    }>>;
    onBdsInput: EventName<BdsInputPhoneNumberCustomEvent<InputEvent>>;
    onBdsCancel: EventName<BdsInputPhoneNumberCustomEvent<void>>;
    onBdsFocus: EventName<BdsInputPhoneNumberCustomEvent<void>>;
    onBdsBlur: EventName<BdsInputPhoneNumberCustomEvent<void>>;
};
export declare const BdsInputPhoneNumber: StencilReactComponent<BdsInputPhoneNumberElement, BdsInputPhoneNumberEvents, Components.BdsInputPhoneNumber>;
export type BdsListEvents = {
    onBdsListCheckboxChange: EventName<BdsListCustomEvent<{
        value: string | null;
        text: string | null;
        secondaryText: string | null;
        avatarName: string | null;
        avatarThumbnail: string | null;
        typeList: TypeList | null;
    }[]>>;
    onBdsListRadioChange: EventName<BdsListCustomEvent<{
        value: string | null;
        text: string | null;
        secondaryText: string | null;
        avatarName: string | null;
        avatarThumbnail: string | null;
        typeList: TypeList | null;
    }>>;
    onBdsListSwitchChange: EventName<BdsListCustomEvent<{
        value: string | null;
        text: string | null;
        secondaryText: string | null;
        avatarName: string | null;
        avatarThumbnail: string | null;
        typeList: TypeList | null;
    }[]>>;
    onBdsClickActionsButtons: EventName<BdsListCustomEvent<any>>;
};
export declare const BdsList: StencilReactComponent<BdsListElement, BdsListEvents, Components.BdsList>;
export type BdsListItemEvents = {
    onBdsChecked: EventName<BdsListItemCustomEvent<{
        value: string | null;
        text: string | null;
        secondaryText: string | null;
        typeList: TypeList | null;
        checked: boolean | null;
    }>>;
    onBdsClickActionButtom: EventName<BdsListItemCustomEvent<{
        value: string | null;
        icon: string;
        elementButton: EventTarget;
    }>>;
};
export declare const BdsListItem: StencilReactComponent<BdsListItemElement, BdsListItemEvents, Components.BdsListItem>;
export type BdsListItemContentEvents = NonNullable<unknown>;
export declare const BdsListItemContent: StencilReactComponent<BdsListItemContentElement, BdsListItemContentEvents, Components.BdsListItemContent>;
export type BdsLoadingBarEvents = NonNullable<unknown>;
export declare const BdsLoadingBar: StencilReactComponent<BdsLoadingBarElement, BdsLoadingBarEvents, Components.BdsLoadingBar>;
export type BdsLoadingPageEvents = NonNullable<unknown>;
export declare const BdsLoadingPage: StencilReactComponent<BdsLoadingPageElement, BdsLoadingPageEvents, Components.BdsLoadingPage>;
export type BdsLoadingSpinnerEvents = NonNullable<unknown>;
export declare const BdsLoadingSpinner: StencilReactComponent<BdsLoadingSpinnerElement, BdsLoadingSpinnerEvents, Components.BdsLoadingSpinner>;
export type BdsMenuEvents = {
    onBdsToggle: EventName<BdsMenuCustomEvent<{
        value?: boolean;
    }>>;
};
export declare const BdsMenu: StencilReactComponent<BdsMenuElement, BdsMenuEvents, Components.BdsMenu>;
export type BdsMenuActionEvents = NonNullable<unknown>;
export declare const BdsMenuAction: StencilReactComponent<BdsMenuActionElement, BdsMenuActionEvents, Components.BdsMenuAction>;
export type BdsMenuExibitionEvents = NonNullable<unknown>;
export declare const BdsMenuExibition: StencilReactComponent<BdsMenuExibitionElement, BdsMenuExibitionEvents, Components.BdsMenuExibition>;
export type BdsMenuListEvents = NonNullable<unknown>;
export declare const BdsMenuList: StencilReactComponent<BdsMenuListElement, BdsMenuListEvents, Components.BdsMenuList>;
export type BdsMenuListItemEvents = NonNullable<unknown>;
export declare const BdsMenuListItem: StencilReactComponent<BdsMenuListItemElement, BdsMenuListItemEvents, Components.BdsMenuListItem, 'icon'>;
export type BdsMenuSeparationEvents = NonNullable<unknown>;
export declare const BdsMenuSeparation: StencilReactComponent<BdsMenuSeparationElement, BdsMenuSeparationEvents, Components.BdsMenuSeparation>;
export type BdsModalEvents = {
    onBdsModalChanged: EventName<BdsModalCustomEvent<{
        modalStatus: 'opened' | 'closed';
    }>>;
};
export declare const BdsModal: StencilReactComponent<BdsModalElement, BdsModalEvents, Components.BdsModal>;
export type BdsModalActionEvents = NonNullable<unknown>;
export declare const BdsModalAction: StencilReactComponent<BdsModalActionElement, BdsModalActionEvents, Components.BdsModalAction>;
export type BdsModalCloseButtonEvents = NonNullable<unknown>;
export declare const BdsModalCloseButton: StencilReactComponent<BdsModalCloseButtonElement, BdsModalCloseButtonEvents, Components.BdsModalCloseButton>;
export type BdsNavTreeEvents = {
    onBdsToogleChange: EventName<BdsNavTreeCustomEvent<{
        value?: boolean;
        element: HTMLElement;
    }>>;
};
export declare const BdsNavTree: StencilReactComponent<BdsNavTreeElement, BdsNavTreeEvents, Components.BdsNavTree, 'text'>;
export type BdsNavTreeGroupEvents = {
    onBdsNavTreeGroupCloseAll: EventName<BdsNavTreeGroupCustomEvent<void>>;
    onBdsNavTreeGroupOpenAll: EventName<BdsNavTreeGroupCustomEvent<void>>;
};
export declare const BdsNavTreeGroup: StencilReactComponent<BdsNavTreeGroupElement, BdsNavTreeGroupEvents, Components.BdsNavTreeGroup>;
export type BdsNavTreeItemEvents = {
    onBdsToogleChange: EventName<BdsNavTreeItemCustomEvent<{
        value?: boolean;
        element: HTMLElement;
    }>>;
};
export declare const BdsNavTreeItem: StencilReactComponent<BdsNavTreeItemElement, BdsNavTreeItemEvents, Components.BdsNavTreeItem, 'text'>;
export type BdsNavbarEvents = NonNullable<unknown>;
export declare const BdsNavbar: StencilReactComponent<BdsNavbarElement, BdsNavbarEvents, Components.BdsNavbar>;
export type BdsNavbarContentEvents = NonNullable<unknown>;
export declare const BdsNavbarContent: StencilReactComponent<BdsNavbarContentElement, BdsNavbarContentEvents, Components.BdsNavbarContent>;
export type BdsPaginationEvents = {
    onBdsPaginationChange: EventName<BdsPaginationCustomEvent<number>>;
    onBdsItemsPerPageChange: EventName<BdsPaginationCustomEvent<number>>;
};
export declare const BdsPagination: StencilReactComponent<BdsPaginationElement, BdsPaginationEvents, Components.BdsPagination>;
export type BdsPaperEvents = NonNullable<unknown>;
export declare const BdsPaper: StencilReactComponent<BdsPaperElement, BdsPaperEvents, Components.BdsPaper>;
export type BdsProgressBarEvents = NonNullable<unknown>;
export declare const BdsProgressBar: StencilReactComponent<BdsProgressBarElement, BdsProgressBarEvents, Components.BdsProgressBar>;
export type BdsRadioEvents = {
    onBdsChange: EventName<BdsRadioCustomEvent<{
        checked: boolean;
    }>>;
    onBdsClickChange: EventName<BdsRadioCustomEvent<{
        checked: boolean;
    }>>;
};
export declare const BdsRadio: StencilReactComponent<BdsRadioElement, BdsRadioEvents, Components.BdsRadio, 'value'>;
export type BdsRadioGroupEvents = {
    onBdsRadioGroupChange: EventName<BdsRadioGroupCustomEvent<{
        value?: string;
    }>>;
};
export declare const BdsRadioGroup: StencilReactComponent<BdsRadioGroupElement, BdsRadioGroupEvents, Components.BdsRadioGroup>;
export type BdsRichTextEvents = {
    onBdsRichTextChange: EventName<BdsRichTextCustomEvent<{
        value: string;
    }>>;
    onBdsRichTextInput: EventName<BdsRichTextCustomEvent<InputEvent>>;
    onBdsBlur: EventName<BdsRichTextCustomEvent<void>>;
    onBdsFocus: EventName<BdsRichTextCustomEvent<void>>;
};
export declare const BdsRichText: StencilReactComponent<BdsRichTextElement, BdsRichTextEvents, Components.BdsRichText>;
export type BdsSelectEvents = {
    onBdsChange: EventName<BdsSelectCustomEvent<SelectChangeEventDetail>>;
    onBdsCancel: EventName<BdsSelectCustomEvent<void>>;
    onBdsFocus: EventName<BdsSelectCustomEvent<void>>;
    onBdsBlur: EventName<BdsSelectCustomEvent<void>>;
};
export declare const BdsSelect: StencilReactComponent<BdsSelectElement, BdsSelectEvents, Components.BdsSelect>;
export type BdsSelectChipsEvents = {
    onBdsChange: EventName<BdsSelectChipsCustomEvent<SelectChangeEvent>>;
    onBdsCancel: EventName<BdsSelectChipsCustomEvent<void>>;
    onBdsFocus: EventName<BdsSelectChipsCustomEvent<void>>;
    onBdsBlur: EventName<BdsSelectChipsCustomEvent<void>>;
    onBdsChangeChips: EventName<BdsSelectChipsCustomEvent<{
        data: string[];
        value: number;
    }>>;
    onBdsSelectChipsInput: EventName<BdsSelectChipsCustomEvent<InputEvent>>;
    onBdsSubmit: EventName<BdsSelectChipsCustomEvent<void>>;
};
export declare const BdsSelectChips: StencilReactComponent<BdsSelectChipsElement, BdsSelectChipsEvents, Components.BdsSelectChips>;
export type BdsSelectOptionEvents = {
    onOptionSelected: EventName<BdsSelectOptionCustomEvent<{
        value: any;
        label: string;
    }>>;
    onOptionChecked: EventName<BdsSelectOptionCustomEvent<{
        value: string;
        label: string;
        checked: boolean;
    }>>;
};
export declare const BdsSelectOption: StencilReactComponent<BdsSelectOptionElement, BdsSelectOptionEvents, Components.BdsSelectOption, 'value'>;
export type BdsSidebarEvents = {
    onBdsToggle: EventName<BdsSidebarCustomEvent<{
        value: boolean;
    }>>;
};
export declare const BdsSidebar: StencilReactComponent<BdsSidebarElement, BdsSidebarEvents, Components.BdsSidebar>;
export type BdsSkeletonEvents = NonNullable<unknown>;
export declare const BdsSkeleton: StencilReactComponent<BdsSkeletonElement, BdsSkeletonEvents, Components.BdsSkeleton>;
export type BdsSliderEvents = {
    onBdsChange: EventName<BdsSliderCustomEvent<any>>;
};
export declare const BdsSlider: StencilReactComponent<BdsSliderElement, BdsSliderEvents, Components.BdsSlider>;
export type BdsStepEvents = NonNullable<unknown>;
export declare const BdsStep: StencilReactComponent<BdsStepElement, BdsStepEvents, Components.BdsStep>;
export type BdsStepperEvents = NonNullable<unknown>;
export declare const BdsStepper: StencilReactComponent<BdsStepperElement, BdsStepperEvents, Components.BdsStepper>;
export type BdsSwitchEvents = {
    onBdsChange: EventName<BdsSwitchCustomEvent<{
        checked: boolean;
    }>>;
};
export declare const BdsSwitch: StencilReactComponent<BdsSwitchElement, BdsSwitchEvents, Components.BdsSwitch, 'refer' | 'name'>;
export type BdsTabEvents = {
    onBdsTabChange: EventName<BdsTabCustomEvent<string>>;
};
export declare const BdsTab: StencilReactComponent<BdsTabElement, BdsTabEvents, Components.BdsTab, 'group' | 'label'>;
export type BdsTabGroupEvents = {
    onBdsTabChange: EventName<BdsTabGroupCustomEvent<HTMLBdsTabItemElement>>;
    onBdsTabDisabled: EventName<BdsTabGroupCustomEvent<HTMLBdsTabItemElement>>;
};
export declare const BdsTabGroup: StencilReactComponent<BdsTabGroupElement, BdsTabGroupEvents, Components.BdsTabGroup>;
export type BdsTabItemEvents = {
    onTabDisabled: EventName<BdsTabItemCustomEvent<{
        item: number;
        disable: boolean;
    }>>;
};
export declare const BdsTabItem: StencilReactComponent<BdsTabItemElement, BdsTabItemEvents, Components.BdsTabItem>;
export type BdsTabPanelEvents = NonNullable<unknown>;
export declare const BdsTabPanel: StencilReactComponent<BdsTabPanelElement, BdsTabPanelEvents, Components.BdsTabPanel, 'group'>;
export type BdsTableEvents = NonNullable<unknown>;
export declare const BdsTable: StencilReactComponent<BdsTableElement, BdsTableEvents, Components.BdsTable>;
export type BdsTableBodyEvents = NonNullable<unknown>;
export declare const BdsTableBody: StencilReactComponent<BdsTableBodyElement, BdsTableBodyEvents, Components.BdsTableBody>;
export type BdsTableCellEvents = NonNullable<unknown>;
export declare const BdsTableCell: StencilReactComponent<BdsTableCellElement, BdsTableCellEvents, Components.BdsTableCell>;
export type BdsTableHeaderEvents = NonNullable<unknown>;
export declare const BdsTableHeader: StencilReactComponent<BdsTableHeaderElement, BdsTableHeaderEvents, Components.BdsTableHeader>;
export type BdsTableRowEvents = NonNullable<unknown>;
export declare const BdsTableRow: StencilReactComponent<BdsTableRowElement, BdsTableRowEvents, Components.BdsTableRow>;
export type BdsTableThEvents = NonNullable<unknown>;
export declare const BdsTableTh: StencilReactComponent<BdsTableThElement, BdsTableThEvents, Components.BdsTableTh>;
export type BdsTabsEvents = {
    onScrollButtonClick: EventName<BdsTabsCustomEvent<Overflow>>;
    onBdsTabInit: EventName<BdsTabsCustomEvent<string>>;
};
export declare const BdsTabs: StencilReactComponent<BdsTabsElement, BdsTabsEvents, Components.BdsTabs>;
export type BdsTestComponentEvents = NonNullable<unknown>;
export declare const BdsTestComponent: StencilReactComponent<BdsTestComponentElement, BdsTestComponentEvents, Components.BdsTestComponent>;
export type BdsThemeProviderEvents = NonNullable<unknown>;
export declare const BdsThemeProvider: StencilReactComponent<BdsThemeProviderElement, BdsThemeProviderEvents, Components.BdsThemeProvider>;
export type BdsToastEvents = {
    onToastButtonClick: EventName<BdsToastCustomEvent<HTMLBdsToastElement>>;
};
export declare const BdsToast: StencilReactComponent<BdsToastElement, BdsToastEvents, Components.BdsToast>;
export type BdsToastContainerEvents = NonNullable<unknown>;
export declare const BdsToastContainer: StencilReactComponent<BdsToastContainerElement, BdsToastContainerEvents, Components.BdsToastContainer>;
export type BdsTooltipEvents = NonNullable<unknown>;
export declare const BdsTooltip: StencilReactComponent<BdsTooltipElement, BdsTooltipEvents, Components.BdsTooltip>;
export type BdsTypoEvents = NonNullable<unknown>;
export declare const BdsTypo: StencilReactComponent<BdsTypoElement, BdsTypoEvents, Components.BdsTypo>;
export type BdsUploadEvents = {
    onBdsUploadDelete: EventName<BdsUploadCustomEvent<any>>;
    onBdsUploadChange: EventName<BdsUploadCustomEvent<any>>;
};
export declare const BdsUpload: StencilReactComponent<BdsUploadElement, BdsUploadEvents, Components.BdsUpload>;
export type BdsWarningEvents = NonNullable<unknown>;
export declare const BdsWarning: StencilReactComponent<BdsWarningElement, BdsWarningEvents, Components.BdsWarning>;
export type UaiAccordionEvents = {
    onUaiToggle: EventName<UaiAccordionCustomEvent<{
        value: boolean;
    }>>;
    onUaiAccordionOpen: EventName<UaiAccordionCustomEvent<void>>;
    onUaiAccordionClose: EventName<UaiAccordionCustomEvent<void>>;
};
export declare const UaiAccordion: StencilReactComponent<UaiAccordionElement, UaiAccordionEvents, Components.UaiAccordion>;
export type UaiAccordionBodyEvents = NonNullable<unknown>;
export declare const UaiAccordionBody: StencilReactComponent<UaiAccordionBodyElement, UaiAccordionBodyEvents, Components.UaiAccordionBody>;
export type UaiAccordionGroupEvents = {
    onUaiAccordionCloseAll: EventName<UaiAccordionGroupCustomEvent<void>>;
    onUaiAccordionOpenAll: EventName<UaiAccordionGroupCustomEvent<void>>;
};
export declare const UaiAccordionGroup: StencilReactComponent<UaiAccordionGroupElement, UaiAccordionGroupEvents, Components.UaiAccordionGroup>;
export type UaiAccordionHeaderEvents = NonNullable<unknown>;
export declare const UaiAccordionHeader: StencilReactComponent<UaiAccordionHeaderElement, UaiAccordionHeaderEvents, Components.UaiAccordionHeader>;
export type UaiActionBarEvents = {
    onUaiCancel: EventName<UaiActionBarCustomEvent<void>>;
    onUaiSecondaryAction: EventName<UaiActionBarCustomEvent<void>>;
    onUaiPrimaryAction: EventName<UaiActionBarCustomEvent<void>>;
};
export declare const UaiActionBar: StencilReactComponent<UaiActionBarElement, UaiActionBarEvents, Components.UaiActionBar>;
export type UaiAutocompleteEvents = {
    onUaiChange: EventName<UaiAutocompleteCustomEvent<UaiAutocompleteChange>>;
    onUaiSelectedChange: EventName<UaiAutocompleteCustomEvent<UaiAutocompleteSelectedChange>>;
    onUaiMultiselectedChange: EventName<UaiAutocompleteCustomEvent<UaiAutocompleteMultiselectedChange>>;
    onUaiInput: EventName<UaiAutocompleteCustomEvent<InputEvent>>;
    onUaiCancel: EventName<UaiAutocompleteCustomEvent<UaiAutocompleteChange>>;
    onUaiFocus: EventName<UaiAutocompleteCustomEvent<void>>;
    onUaiBlur: EventName<UaiAutocompleteCustomEvent<void>>;
};
export declare const UaiAutocomplete: StencilReactComponent<UaiAutocompleteElement, UaiAutocompleteEvents, Components.UaiAutocomplete>;
export type UaiAvatarEvents = {
    onUaiClickAvatar: EventName<UaiAvatarCustomEvent<PointerEvent | KeyboardEvent>>;
    onUaiImageUpload: EventName<UaiAvatarCustomEvent<string>>;
};
export declare const UaiAvatar: StencilReactComponent<UaiAvatarElement, UaiAvatarEvents, Components.UaiAvatar>;
export type UaiAvatarGroupEvents = {
    onUaiClickAvatarGroup: EventName<UaiAvatarGroupCustomEvent<PointerEvent | KeyboardEvent>>;
};
export declare const UaiAvatarGroup: StencilReactComponent<UaiAvatarGroupElement, UaiAvatarGroupEvents, Components.UaiAvatarGroup>;
export type UaiBadgeEvents = NonNullable<unknown>;
export declare const UaiBadge: StencilReactComponent<UaiBadgeElement, UaiBadgeEvents, Components.UaiBadge>;
export type UaiBannerEvents = {
    onUaiBannerClose: EventName<UaiBannerCustomEvent<void>>;
};
export declare const UaiBanner: StencilReactComponent<UaiBannerElement, UaiBannerEvents, Components.UaiBanner>;
export type UaiBarChartEvents = {
    onUaiBarHover: EventName<UaiBarChartCustomEvent<UaiBarChartItem | null>>;
    onUaiBarClick: EventName<UaiBarChartCustomEvent<UaiBarChartItem>>;
};
export declare const UaiBarChart: StencilReactComponent<UaiBarChartElement, UaiBarChartEvents, Components.UaiBarChart>;
export type UaiBreadcrumbEvents = {
    onUaiBreadcrumbItemClick: EventName<UaiBreadcrumbCustomEvent<UaiBreadcrumbItem>>;
    onUaiBreadcrumbItemEdit: EventName<UaiBreadcrumbCustomEvent<UaiBreadcrumbEditDetail>>;
};
export declare const UaiBreadcrumb: StencilReactComponent<UaiBreadcrumbElement, UaiBreadcrumbEvents, Components.UaiBreadcrumb>;
export type UaiButtonEvents = {
    onUaiClick: EventName<UaiButtonCustomEvent<MouseEvent>>;
};
export declare const UaiButton: StencilReactComponent<UaiButtonElement, UaiButtonEvents, Components.UaiButton>;
export type UaiButtonGroupEvents = {
    onUaiButtonSelected: EventName<UaiButtonGroupCustomEvent<UaiButtonGroupSelectedDetail>>;
};
export declare const UaiButtonGroup: StencilReactComponent<UaiButtonGroupElement, UaiButtonGroupEvents, Components.UaiButtonGroup>;
export type UaiCardEvents = {
    onUaiClick: EventName<UaiCardCustomEvent<void>>;
};
export declare const UaiCard: StencilReactComponent<UaiCardElement, UaiCardEvents, Components.UaiCard>;
export type UaiCardBodyEvents = NonNullable<unknown>;
export declare const UaiCardBody: StencilReactComponent<UaiCardBodyElement, UaiCardBodyEvents, Components.UaiCardBody>;
export type UaiCardFooterEvents = NonNullable<unknown>;
export declare const UaiCardFooter: StencilReactComponent<UaiCardFooterElement, UaiCardFooterEvents, Components.UaiCardFooter>;
export type UaiCardHeaderEvents = NonNullable<unknown>;
export declare const UaiCardHeader: StencilReactComponent<UaiCardHeaderElement, UaiCardHeaderEvents, Components.UaiCardHeader>;
export type UaiCardSubtitleEvents = NonNullable<unknown>;
export declare const UaiCardSubtitle: StencilReactComponent<UaiCardSubtitleElement, UaiCardSubtitleEvents, Components.UaiCardSubtitle>;
export type UaiCardTitleEvents = NonNullable<unknown>;
export declare const UaiCardTitle: StencilReactComponent<UaiCardTitleElement, UaiCardTitleEvents, Components.UaiCardTitle>;
export type UaiCheckboxEvents = {
    onUaiChange: EventName<UaiCheckboxCustomEvent<{
        checked: boolean;
        indeterminate: boolean;
    }>>;
    onUaiInput: EventName<UaiCheckboxCustomEvent<KeyboardEvent>>;
};
export declare const UaiCheckbox: StencilReactComponent<UaiCheckboxElement, UaiCheckboxEvents, Components.UaiCheckbox>;
export type UaiChipTagEvents = {
    onUaiClick: EventName<UaiChipTagCustomEvent<MouseEvent>>;
};
export declare const UaiChipTag: StencilReactComponent<UaiChipTagElement, UaiChipTagEvents, Components.UaiChipTag>;
export type UaiDatepickerEvents = {
    onUaiStartDate: EventName<UaiDatepickerCustomEvent<{
        value: string | null;
    }>>;
    onUaiEndDate: EventName<UaiDatepickerCustomEvent<{
        value: string | null;
    }>>;
    onUaiConcludeDatepicker: EventName<UaiDatepickerCustomEvent<UaiDatepickerConclude>>;
    onUaiEmptyConcludeDatepicker: EventName<UaiDatepickerCustomEvent<void>>;
};
export declare const UaiDatepicker: StencilReactComponent<UaiDatepickerElement, UaiDatepickerEvents, Components.UaiDatepicker>;
export type UaiDialogEvents = {
    onUaiDialogChanged: EventName<UaiDialogCustomEvent<{
        dialogStatus: 'opened' | 'closed';
    }>>;
};
export declare const UaiDialog: StencilReactComponent<UaiDialogElement, UaiDialogEvents, Components.UaiDialog>;
export type UaiDividerEvents = NonNullable<unknown>;
export declare const UaiDivider: StencilReactComponent<UaiDividerElement, UaiDividerEvents, Components.UaiDivider>;
export type UaiDropdownEvents = {
    onUaiToggle: EventName<UaiDropdownCustomEvent<{
        value: boolean;
    }>>;
};
export declare const UaiDropdown: StencilReactComponent<UaiDropdownElement, UaiDropdownEvents, Components.UaiDropdown>;
export type UaiEmojiEvents = NonNullable<unknown>;
export declare const UaiEmoji: StencilReactComponent<UaiEmojiElement, UaiEmojiEvents, Components.UaiEmoji>;
export type UaiEmptyStateEvents = NonNullable<unknown>;
export declare const UaiEmptyState: StencilReactComponent<UaiEmptyStateElement, UaiEmptyStateEvents, Components.UaiEmptyState>;
export type UaiFilterBarEvents = {
    onUaiPeriodChange: EventName<UaiFilterBarCustomEvent<{
        id: string;
        label: string;
    }>>;
    onUaiSearchChange: EventName<UaiFilterBarCustomEvent<{
        value: string;
    }>>;
    onUaiFilterChange: EventName<UaiFilterBarCustomEvent<{
        filters: UaiAppliedFilters;
    }>>;
    onUaiFilterOpenChange: EventName<UaiFilterBarCustomEvent<{
        open: boolean;
    }>>;
};
export declare const UaiFilterBar: StencilReactComponent<UaiFilterBarElement, UaiFilterBarEvents, Components.UaiFilterBar>;
export type UaiGridEvents = {
    onUaiAddClick: EventName<UaiGridCustomEvent<UaiGridAddDetail>>;
    onUaiReorder: EventName<UaiGridCustomEvent<UaiGridReorderDetail>>;
};
export declare const UaiGrid: StencilReactComponent<UaiGridElement, UaiGridEvents, Components.UaiGrid>;
export type UaiIconEvents = NonNullable<unknown>;
export declare const UaiIcon: StencilReactComponent<UaiIconElement, UaiIconEvents, Components.UaiIcon>;
export type UaiIconBoxEvents = NonNullable<unknown>;
export declare const UaiIconBox: StencilReactComponent<UaiIconBoxElement, UaiIconBoxEvents, Components.UaiIconBox>;
export type UaiIconButtonEvents = {
    onUaiClick: EventName<UaiIconButtonCustomEvent<MouseEvent>>;
};
export declare const UaiIconButton: StencilReactComponent<UaiIconButtonElement, UaiIconButtonEvents, Components.UaiIconButton>;
export type UaiIllustrationEvents = NonNullable<unknown>;
export declare const UaiIllustration: StencilReactComponent<UaiIllustrationElement, UaiIllustrationEvents, Components.UaiIllustration>;
export type UaiImageEvents = NonNullable<unknown>;
export declare const UaiImage: StencilReactComponent<UaiImageElement, UaiImageEvents, Components.UaiImage>;
export type UaiInputEvents = {
    onUaiChange: EventName<UaiInputCustomEvent<{
        value: string;
    }>>;
    onUaiInput: EventName<UaiInputCustomEvent<InputEvent>>;
    onUaiOnBlur: EventName<UaiInputCustomEvent<void>>;
    onUaiFocus: EventName<UaiInputCustomEvent<void>>;
    onUaiSubmit: EventName<UaiInputCustomEvent<{
        event: KeyboardEvent;
        value: string;
    }>>;
    onUaiPatternValidation: EventName<UaiInputCustomEvent<boolean>>;
    onUaiKeyDownBackspace: EventName<UaiInputCustomEvent<{
        event: KeyboardEvent;
        value: string;
    }>>;
};
export declare const UaiInput: StencilReactComponent<UaiInputElement, UaiInputEvents, Components.UaiInput>;
export type UaiInputChipsEvents = {
    onUaiChange: EventName<UaiInputChipsCustomEvent<UaiInputChipsChange>>;
    onUaiChangeChips: EventName<UaiInputChipsCustomEvent<UaiInputChipsChange>>;
    onUaiInputChipsFocus: EventName<UaiInputChipsCustomEvent<void>>;
    onUaiBlur: EventName<UaiInputChipsCustomEvent<string[]>>;
    onUaiInputChipsInput: EventName<UaiInputChipsCustomEvent<InputEvent>>;
    onUaiExtendedQuantityInput: EventName<UaiInputChipsCustomEvent<{
        value: boolean;
    }>>;
    onUaiSubmit: EventName<UaiInputChipsCustomEvent<{
        value: string[];
    }>>;
};
export declare const UaiInputChips: StencilReactComponent<UaiInputChipsElement, UaiInputChipsEvents, Components.UaiInputChips>;
export type UaiInputDateEvents = {
    onUaiChange: EventName<UaiInputDateCustomEvent<{
        value: string;
    }>>;
    onUaiInput: EventName<UaiInputDateCustomEvent<InputEvent>>;
    onUaiFocus: EventName<UaiInputDateCustomEvent<void>>;
    onUaiOnBlur: EventName<UaiInputDateCustomEvent<void>>;
};
export declare const UaiInputDate: StencilReactComponent<UaiInputDateElement, UaiInputDateEvents, Components.UaiInputDate>;
export type UaiInputEditableEvents = {
    onUaiInputEditableSave: EventName<UaiInputEditableCustomEvent<UaiInputEditableEventDetail>>;
    onUaiChange: EventName<UaiInputEditableCustomEvent<UaiInputEditableEventDetail>>;
    onUaiInput: EventName<UaiInputEditableCustomEvent<InputEvent>>;
    onUaiCancel: EventName<UaiInputEditableCustomEvent<void>>;
    onUaiFocus: EventName<UaiInputEditableCustomEvent<void>>;
    onUaiBlur: EventName<UaiInputEditableCustomEvent<void>>;
};
export declare const UaiInputEditable: StencilReactComponent<UaiInputEditableElement, UaiInputEditableEvents, Components.UaiInputEditable>;
export type UaiInputPasswordEvents = {
    onUaiInputPasswordChange: EventName<UaiInputPasswordCustomEvent<{
        value: string | null;
    }>>;
    onUaiInputPasswordInput: EventName<UaiInputPasswordCustomEvent<InputEvent>>;
    onUaiInputPasswordBlur: EventName<UaiInputPasswordCustomEvent<void>>;
    onUaiInputPasswordFocus: EventName<UaiInputPasswordCustomEvent<void>>;
    onUaiInputPasswordSubmit: EventName<UaiInputPasswordCustomEvent<{
        event: KeyboardEvent;
        value: string | null;
    }>>;
    onUaiKeyDownBackspace: EventName<UaiInputPasswordCustomEvent<{
        event: KeyboardEvent;
        value: string | null;
    }>>;
};
export declare const UaiInputPassword: StencilReactComponent<UaiInputPasswordElement, UaiInputPasswordEvents, Components.UaiInputPassword>;
export type UaiInputPhoneEvents = {
    onUaiPhoneNumberChange: EventName<UaiInputPhoneCustomEvent<UaiPhoneNumberChange>>;
    onUaiInput: EventName<UaiInputPhoneCustomEvent<InputEvent>>;
    onUaiCancel: EventName<UaiInputPhoneCustomEvent<void>>;
    onUaiFocus: EventName<UaiInputPhoneCustomEvent<void>>;
    onUaiBlur: EventName<UaiInputPhoneCustomEvent<void>>;
};
export declare const UaiInputPhone: StencilReactComponent<UaiInputPhoneElement, UaiInputPhoneEvents, Components.UaiInputPhone>;
export type UaiInputTimeEvents = {
    onUaiChange: EventName<UaiInputTimeCustomEvent<{
        value: string;
    }>>;
    onUaiInput: EventName<UaiInputTimeCustomEvent<InputEvent>>;
    onUaiFocus: EventName<UaiInputTimeCustomEvent<void>>;
    onUaiOnBlur: EventName<UaiInputTimeCustomEvent<void>>;
};
export declare const UaiInputTime: StencilReactComponent<UaiInputTimeElement, UaiInputTimeEvents, Components.UaiInputTime>;
export type UaiLineChartEvents = {
    onUaiPointHover: EventName<UaiLineChartCustomEvent<{
        index: number;
        datum: UaiLineChartDatum;
    } | null>>;
};
export declare const UaiLineChart: StencilReactComponent<UaiLineChartElement, UaiLineChartEvents, Components.UaiLineChart>;
export type UaiListEvents = {
    onUaiListCheckboxChange: EventName<UaiListCustomEvent<UaiListChangeDetail[]>>;
    onUaiListRadioChange: EventName<UaiListCustomEvent<UaiListChangeDetail>>;
    onUaiListSwitchChange: EventName<UaiListCustomEvent<UaiListChangeDetail[]>>;
    onUaiClickActionsButtons: EventName<UaiListCustomEvent<UaiListActionButtonDetail>>;
    onUaiClickActionsButton: EventName<UaiListCustomEvent<UaiListActionButtonDetail>>;
};
export declare const UaiList: StencilReactComponent<UaiListElement, UaiListEvents, Components.UaiList>;
export type UaiListItemEvents = {
    onUaiChecked: EventName<UaiListItemCustomEvent<UaiListItemCheckedDetail>>;
    onUaiClickActionButtom: EventName<UaiListItemCustomEvent<UaiListActionButtonDetail>>;
    onUaiClickActionButton: EventName<UaiListItemCustomEvent<UaiListActionButtonDetail>>;
};
export declare const UaiListItem: StencilReactComponent<UaiListItemElement, UaiListItemEvents, Components.UaiListItem>;
export type UaiListItemContentEvents = NonNullable<unknown>;
export declare const UaiListItemContent: StencilReactComponent<UaiListItemContentElement, UaiListItemContentEvents, Components.UaiListItemContent>;
export type UaiLogoEvents = NonNullable<unknown>;
export declare const UaiLogo: StencilReactComponent<UaiLogoElement, UaiLogoEvents, Components.UaiLogo>;
export type UaiModalEvents = {
    onUaiModalChanged: EventName<UaiModalCustomEvent<{
        modalStatus: 'opened' | 'closed';
    }>>;
};
export declare const UaiModal: StencilReactComponent<UaiModalElement, UaiModalEvents, Components.UaiModal>;
export type UaiModalActionEvents = NonNullable<unknown>;
export declare const UaiModalAction: StencilReactComponent<UaiModalActionElement, UaiModalActionEvents, Components.UaiModalAction>;
export type UaiModalCloseButtonEvents = NonNullable<unknown>;
export declare const UaiModalCloseButton: StencilReactComponent<UaiModalCloseButtonElement, UaiModalCloseButtonEvents, Components.UaiModalCloseButton>;
export type UaiNavTreeEvents = {
    onUaiToogleChange: EventName<UaiNavTreeCustomEvent<{
        value?: boolean;
        element: HTMLElement;
    }>>;
};
export declare const UaiNavTree: StencilReactComponent<UaiNavTreeElement, UaiNavTreeEvents, Components.UaiNavTree, 'text'>;
export type UaiNavTreeGroupEvents = {
    onUaiNavTreeGroupCloseAll: EventName<UaiNavTreeGroupCustomEvent<void>>;
    onUaiNavTreeGroupOpenAll: EventName<UaiNavTreeGroupCustomEvent<void>>;
};
export declare const UaiNavTreeGroup: StencilReactComponent<UaiNavTreeGroupElement, UaiNavTreeGroupEvents, Components.UaiNavTreeGroup>;
export type UaiNavTreeItemEvents = {
    onUaiToogleChange: EventName<UaiNavTreeItemCustomEvent<{
        value?: boolean;
        element: HTMLElement;
    }>>;
};
export declare const UaiNavTreeItem: StencilReactComponent<UaiNavTreeItemElement, UaiNavTreeItemEvents, Components.UaiNavTreeItem, 'text'>;
export type UaiNavbarEvents = NonNullable<unknown>;
export declare const UaiNavbar: StencilReactComponent<UaiNavbarElement, UaiNavbarEvents, Components.UaiNavbar>;
export type UaiNavbarContentEvents = NonNullable<unknown>;
export declare const UaiNavbarContent: StencilReactComponent<UaiNavbarContentElement, UaiNavbarContentEvents, Components.UaiNavbarContent>;
export type UaiPageHeaderEvents = {
    onUaiBreadcrumbItemClick: EventName<UaiPageHeaderCustomEvent<UaiBreadcrumbItem>>;
    onUaiBreadcrumbItemEdit: EventName<UaiPageHeaderCustomEvent<UaiBreadcrumbEditDetail>>;
};
export declare const UaiPageHeader: StencilReactComponent<UaiPageHeaderElement, UaiPageHeaderEvents, Components.UaiPageHeader>;
export type UaiPaginationEvents = {
    onUaiPaginationChange: EventName<UaiPaginationCustomEvent<number>>;
    onUaiPageSizeChange: EventName<UaiPaginationCustomEvent<number>>;
};
export declare const UaiPagination: StencilReactComponent<UaiPaginationElement, UaiPaginationEvents, Components.UaiPagination>;
export type UaiPaperEvents = NonNullable<unknown>;
export declare const UaiPaper: StencilReactComponent<UaiPaperElement, UaiPaperEvents, Components.UaiPaper>;
export type UaiProgressBarEvents = NonNullable<unknown>;
export declare const UaiProgressBar: StencilReactComponent<UaiProgressBarElement, UaiProgressBarEvents, Components.UaiProgressBar>;
export type UaiRadioEvents = {
    onUaiChange: EventName<UaiRadioCustomEvent<{
        checked: boolean;
    }>>;
    onUaiClickChange: EventName<UaiRadioCustomEvent<{
        checked: boolean;
    }>>;
};
export declare const UaiRadio: StencilReactComponent<UaiRadioElement, UaiRadioEvents, Components.UaiRadio, 'value'>;
export type UaiRadioGroupEvents = {
    onUaiRadioGroupChange: EventName<UaiRadioGroupCustomEvent<{
        value?: string;
    }>>;
};
export declare const UaiRadioGroup: StencilReactComponent<UaiRadioGroupElement, UaiRadioGroupEvents, Components.UaiRadioGroup>;
export type UaiRichTextEvents = {
    onUaiInput: EventName<UaiRichTextCustomEvent<{
        value: string;
    }>>;
    onUaiChange: EventName<UaiRichTextCustomEvent<{
        value: string;
    }>>;
    onUaiFocus: EventName<UaiRichTextCustomEvent<void>>;
    onUaiBlur: EventName<UaiRichTextCustomEvent<void>>;
};
export declare const UaiRichText: StencilReactComponent<UaiRichTextElement, UaiRichTextEvents, Components.UaiRichText>;
export type UaiSectionTitleEvents = NonNullable<unknown>;
export declare const UaiSectionTitle: StencilReactComponent<UaiSectionTitleElement, UaiSectionTitleEvents, Components.UaiSectionTitle>;
export type UaiSelectEvents = {
    onUaiChange: EventName<UaiSelectCustomEvent<UaiSelectChange>>;
    onUaiCancel: EventName<UaiSelectCustomEvent<void>>;
    onUaiFocus: EventName<UaiSelectCustomEvent<void>>;
    onUaiBlur: EventName<UaiSelectCustomEvent<void>>;
};
export declare const UaiSelect: StencilReactComponent<UaiSelectElement, UaiSelectEvents, Components.UaiSelect>;
export type UaiSelectChipsEvents = {
    onUaiChange: EventName<UaiSelectChipsCustomEvent<UaiSelectChipsChange>>;
    onUaiChangeChips: EventName<UaiSelectChipsCustomEvent<UaiSelectChipsChipsChange>>;
    onUaiCancel: EventName<UaiSelectChipsCustomEvent<void>>;
    onUaiFocus: EventName<UaiSelectChipsCustomEvent<void>>;
    onUaiBlur: EventName<UaiSelectChipsCustomEvent<void>>;
    onUaiSelectChipsInput: EventName<UaiSelectChipsCustomEvent<InputEvent>>;
    onUaiSubmit: EventName<UaiSelectChipsCustomEvent<void>>;
};
export declare const UaiSelectChips: StencilReactComponent<UaiSelectChipsElement, UaiSelectChipsEvents, Components.UaiSelectChips>;
export type UaiSelectOptionEvents = NonNullable<unknown>;
export declare const UaiSelectOption: StencilReactComponent<UaiSelectOptionElement, UaiSelectOptionEvents, Components.UaiSelectOption, 'value'>;
export type UaiSkeletonEvents = NonNullable<unknown>;
export declare const UaiSkeleton: StencilReactComponent<UaiSkeletonElement, UaiSkeletonEvents, Components.UaiSkeleton>;
export type UaiSliderEvents = {
    onUaiChange: EventName<UaiSliderCustomEvent<UaiSliderChangeDetail>>;
};
export declare const UaiSlider: StencilReactComponent<UaiSliderElement, UaiSliderEvents, Components.UaiSlider>;
export type UaiSparklineEvents = NonNullable<unknown>;
export declare const UaiSparkline: StencilReactComponent<UaiSparklineElement, UaiSparklineEvents, Components.UaiSparkline>;
export type UaiSpinnerEvents = NonNullable<unknown>;
export declare const UaiSpinner: StencilReactComponent<UaiSpinnerElement, UaiSpinnerEvents, Components.UaiSpinner>;
export type UaiStepEvents = {
    onUaiStepSelect: EventName<UaiStepCustomEvent<number>>;
};
export declare const UaiStep: StencilReactComponent<UaiStepElement, UaiStepEvents, Components.UaiStep>;
export type UaiStepperEvents = {
    onUaiStepChange: EventName<UaiStepperCustomEvent<{
        index: number;
        previousIndex: number;
    }>>;
};
export declare const UaiStepper: StencilReactComponent<UaiStepperElement, UaiStepperEvents, Components.UaiStepper>;
export type UaiSwitchEvents = {
    onUaiChange: EventName<UaiSwitchCustomEvent<{
        checked: boolean;
    }>>;
};
export declare const UaiSwitch: StencilReactComponent<UaiSwitchElement, UaiSwitchEvents, Components.UaiSwitch>;
export type UaiTabGroupEvents = {
    onUaiTabChange: EventName<UaiTabGroupCustomEvent<HTMLUaiTabItemElement>>;
    onUaiTabDisabled: EventName<UaiTabGroupCustomEvent<HTMLUaiTabItemElement>>;
};
export declare const UaiTabGroup: StencilReactComponent<UaiTabGroupElement, UaiTabGroupEvents, Components.UaiTabGroup>;
export type UaiTabItemEvents = {
    onUaiDisabled: EventName<UaiTabItemCustomEvent<{
        item: number;
        disable: boolean;
    }>>;
};
export declare const UaiTabItem: StencilReactComponent<UaiTabItemElement, UaiTabItemEvents, Components.UaiTabItem>;
export type UaiTableEvents = NonNullable<unknown>;
export declare const UaiTable: StencilReactComponent<UaiTableElement, UaiTableEvents, Components.UaiTable>;
export type UaiTableBodyEvents = NonNullable<unknown>;
export declare const UaiTableBody: StencilReactComponent<UaiTableBodyElement, UaiTableBodyEvents, Components.UaiTableBody>;
export type UaiTableCellEvents = NonNullable<unknown>;
export declare const UaiTableCell: StencilReactComponent<UaiTableCellElement, UaiTableCellEvents, Components.UaiTableCell>;
export type UaiTableHeaderEvents = NonNullable<unknown>;
export declare const UaiTableHeader: StencilReactComponent<UaiTableHeaderElement, UaiTableHeaderEvents, Components.UaiTableHeader>;
export type UaiTableRowEvents = {
    onUaiRowClick: EventName<UaiTableRowCustomEvent<void>>;
};
export declare const UaiTableRow: StencilReactComponent<UaiTableRowElement, UaiTableRowEvents, Components.UaiTableRow>;
export type UaiTableThEvents = {
    onUaiTableSort: EventName<UaiTableThCustomEvent<UaiTableSortDirection>>;
};
export declare const UaiTableTh: StencilReactComponent<UaiTableThElement, UaiTableThEvents, Components.UaiTableTh>;
export type UaiTextareaEvents = {
    onUaiChange: EventName<UaiTextareaCustomEvent<{
        value: string;
    }>>;
    onUaiInput: EventName<UaiTextareaCustomEvent<InputEvent>>;
    onUaiOnBlur: EventName<UaiTextareaCustomEvent<void>>;
    onUaiFocus: EventName<UaiTextareaCustomEvent<void>>;
    onUaiSubmit: EventName<UaiTextareaCustomEvent<{
        event: KeyboardEvent;
        value: string;
    }>>;
    onUaiPatternValidation: EventName<UaiTextareaCustomEvent<boolean>>;
    onUaiKeyDownBackspace: EventName<UaiTextareaCustomEvent<{
        event: KeyboardEvent;
        value: string;
    }>>;
};
export declare const UaiTextarea: StencilReactComponent<UaiTextareaElement, UaiTextareaEvents, Components.UaiTextarea>;
export type UaiTextareaChatEvents = {
    onUaiInput: EventName<UaiTextareaChatCustomEvent<{
        value: string;
    }>>;
    onUaiSubmit: EventName<UaiTextareaChatCustomEvent<{
        value: string;
    }>>;
};
export declare const UaiTextareaChat: StencilReactComponent<UaiTextareaChatElement, UaiTextareaChatEvents, Components.UaiTextareaChat>;
export type UaiThemeProviderEvents = NonNullable<unknown>;
export declare const UaiThemeProvider: StencilReactComponent<UaiThemeProviderElement, UaiThemeProviderEvents, Components.UaiThemeProvider>;
export type UaiToastEvents = {
    onUaiToastOpen: EventName<UaiToastCustomEvent<void>>;
    onUaiToastClose: EventName<UaiToastCustomEvent<{
        reason: UaiToastCloseReason;
    }>>;
    onUaiToastAction: EventName<UaiToastCustomEvent<void>>;
};
export declare const UaiToast: StencilReactComponent<UaiToastElement, UaiToastEvents, Components.UaiToast>;
export type UaiToastContainerEvents = NonNullable<unknown>;
export declare const UaiToastContainer: StencilReactComponent<UaiToastContainerElement, UaiToastContainerEvents, Components.UaiToastContainer>;
export type UaiTooltipEvents = NonNullable<unknown>;
export declare const UaiTooltip: StencilReactComponent<UaiTooltipElement, UaiTooltipEvents, Components.UaiTooltip>;
export type UaiTypoEvents = NonNullable<unknown>;
export declare const UaiTypo: StencilReactComponent<UaiTypoElement, UaiTypoEvents, Components.UaiTypo>;
export type UaiUploadEvents = {
    onUaiUploadChange: EventName<UaiUploadCustomEvent<UaiUploadEventDetail>>;
    onUaiUploadDelete: EventName<UaiUploadCustomEvent<UaiUploadEventDetail>>;
};
export declare const UaiUpload: StencilReactComponent<UaiUploadElement, UaiUploadEvents, Components.UaiUpload>;

'use client';
import { createComponent } from '@stencil/react-output-target/runtime';
import React from 'react';
import { transformTag } from './tag-transformer.js';
import { BdsAccordionBody as BdsAccordionBodyElement, defineCustomElement as defineBdsAccordionBody } from "blip-ds/dist/components/bds-accordion-body.js";
import { BdsAccordionGroup as BdsAccordionGroupElement, defineCustomElement as defineBdsAccordionGroup } from "blip-ds/dist/components/bds-accordion-group.js";
import { BdsAccordionHeader as BdsAccordionHeaderElement, defineCustomElement as defineBdsAccordionHeader } from "blip-ds/dist/components/bds-accordion-header.js";
import { BdsAccordion as BdsAccordionElement, defineCustomElement as defineBdsAccordion } from "blip-ds/dist/components/bds-accordion.js";
import { BdsAlertActions as BdsAlertActionsElement, defineCustomElement as defineBdsAlertActions } from "blip-ds/dist/components/bds-alert-actions.js";
import { BdsAlertBody as BdsAlertBodyElement, defineCustomElement as defineBdsAlertBody } from "blip-ds/dist/components/bds-alert-body.js";
import { BdsAlertHeader as BdsAlertHeaderElement, defineCustomElement as defineBdsAlertHeader } from "blip-ds/dist/components/bds-alert-header.js";
import { BdsAlert as BdsAlertElement, defineCustomElement as defineBdsAlert } from "blip-ds/dist/components/bds-alert.js";
import { BdsAutocomplete as BdsAutocompleteElement, defineCustomElement as defineBdsAutocomplete } from "blip-ds/dist/components/bds-autocomplete.js";
import { BdsAvatarGroup as BdsAvatarGroupElement, defineCustomElement as defineBdsAvatarGroup } from "blip-ds/dist/components/bds-avatar-group.js";
import { BdsAvatar as BdsAvatarElement, defineCustomElement as defineBdsAvatar } from "blip-ds/dist/components/bds-avatar.js";
import { BdsBadge as BdsBadgeElement, defineCustomElement as defineBdsBadge } from "blip-ds/dist/components/bds-badge.js";
import { BdsBannerLink as BdsBannerLinkElement, defineCustomElement as defineBdsBannerLink } from "blip-ds/dist/components/bds-banner-link.js";
import { BdsBanner as BdsBannerElement, defineCustomElement as defineBdsBanner } from "blip-ds/dist/components/bds-banner.js";
import { BdsBreadcrumb as BdsBreadcrumbElement, defineCustomElement as defineBdsBreadcrumb } from "blip-ds/dist/components/bds-breadcrumb.js";
import { BdsButtonGroup as BdsButtonGroupElement, defineCustomElement as defineBdsButtonGroup } from "blip-ds/dist/components/bds-button-group.js";
import { BdsButtonIcon as BdsButtonIconElement, defineCustomElement as defineBdsButtonIcon } from "blip-ds/dist/components/bds-button-icon.js";
import { BdsButton as BdsButtonElement, defineCustomElement as defineBdsButton } from "blip-ds/dist/components/bds-button.js";
import { BdsCardBody as BdsCardBodyElement, defineCustomElement as defineBdsCardBody } from "blip-ds/dist/components/bds-card-body.js";
import { BdsCardColor as BdsCardColorElement, defineCustomElement as defineBdsCardColor } from "blip-ds/dist/components/bds-card-color.js";
import { BdsCardFooter as BdsCardFooterElement, defineCustomElement as defineBdsCardFooter } from "blip-ds/dist/components/bds-card-footer.js";
import { BdsCardHeader as BdsCardHeaderElement, defineCustomElement as defineBdsCardHeader } from "blip-ds/dist/components/bds-card-header.js";
import { BdsCardSubtitle as BdsCardSubtitleElement, defineCustomElement as defineBdsCardSubtitle } from "blip-ds/dist/components/bds-card-subtitle.js";
import { BdsCardTitle as BdsCardTitleElement, defineCustomElement as defineBdsCardTitle } from "blip-ds/dist/components/bds-card-title.js";
import { BdsCard as BdsCardElement, defineCustomElement as defineBdsCard } from "blip-ds/dist/components/bds-card.js";
import { BdsCarouselItem as BdsCarouselItemElement, defineCustomElement as defineBdsCarouselItem } from "blip-ds/dist/components/bds-carousel-item.js";
import { BdsCarousel as BdsCarouselElement, defineCustomElement as defineBdsCarousel } from "blip-ds/dist/components/bds-carousel.js";
import { BdsCheckbox as BdsCheckboxElement, defineCustomElement as defineBdsCheckbox } from "blip-ds/dist/components/bds-checkbox.js";
import { BdsChipClickable as BdsChipClickableElement, defineCustomElement as defineBdsChipClickable } from "blip-ds/dist/components/bds-chip-clickable.js";
import { BdsChipSelected as BdsChipSelectedElement, defineCustomElement as defineBdsChipSelected } from "blip-ds/dist/components/bds-chip-selected.js";
import { BdsChipTag as BdsChipTagElement, defineCustomElement as defineBdsChipTag } from "blip-ds/dist/components/bds-chip-tag.js";
import { BdsChip as BdsChipElement, defineCustomElement as defineBdsChip } from "blip-ds/dist/components/bds-chip.js";
import { BdsCounterText as BdsCounterTextElement, defineCustomElement as defineBdsCounterText } from "blip-ds/dist/components/bds-counter-text.js";
import { BdsDataTable as BdsDataTableElement, defineCustomElement as defineBdsDataTable } from "blip-ds/dist/components/bds-data-table.js";
import { BdsDatepickerPeriod as BdsDatepickerPeriodElement, defineCustomElement as defineBdsDatepickerPeriod } from "blip-ds/dist/components/bds-datepicker-period.js";
import { BdsDatepickerSingle as BdsDatepickerSingleElement, defineCustomElement as defineBdsDatepickerSingle } from "blip-ds/dist/components/bds-datepicker-single.js";
import { BdsDatepicker as BdsDatepickerElement, defineCustomElement as defineBdsDatepicker } from "blip-ds/dist/components/bds-datepicker.js";
import { BdsDivider as BdsDividerElement, defineCustomElement as defineBdsDivider } from "blip-ds/dist/components/bds-divider.js";
import { BdsDropdown as BdsDropdownElement, defineCustomElement as defineBdsDropdown } from "blip-ds/dist/components/bds-dropdown.js";
import { BdsExpansionPanelBody as BdsExpansionPanelBodyElement, defineCustomElement as defineBdsExpansionPanelBody } from "blip-ds/dist/components/bds-expansion-panel-body.js";
import { BdsExpansionPanelHeader as BdsExpansionPanelHeaderElement, defineCustomElement as defineBdsExpansionPanelHeader } from "blip-ds/dist/components/bds-expansion-panel-header.js";
import { BdsExpansionPanel as BdsExpansionPanelElement, defineCustomElement as defineBdsExpansionPanel } from "blip-ds/dist/components/bds-expansion-panel.js";
import { BdsGrid as BdsGridElement, defineCustomElement as defineBdsGrid } from "blip-ds/dist/components/bds-grid.js";
import { BdsIcon as BdsIconElement, defineCustomElement as defineBdsIcon } from "blip-ds/dist/components/bds-icon.js";
import { BdsIllustration as BdsIllustrationElement, defineCustomElement as defineBdsIllustration } from "blip-ds/dist/components/bds-illustration.js";
import { BdsImage as BdsImageElement, defineCustomElement as defineBdsImage } from "blip-ds/dist/components/bds-image.js";
import { BdsInputChips as BdsInputChipsElement, defineCustomElement as defineBdsInputChips } from "blip-ds/dist/components/bds-input-chips.js";
import { BdsInputEditable as BdsInputEditableElement, defineCustomElement as defineBdsInputEditable } from "blip-ds/dist/components/bds-input-editable.js";
import { BdsInputPassword as BdsInputPasswordElement, defineCustomElement as defineBdsInputPassword } from "blip-ds/dist/components/bds-input-password.js";
import { BdsInputPhoneNumber as BdsInputPhoneNumberElement, defineCustomElement as defineBdsInputPhoneNumber } from "blip-ds/dist/components/bds-input-phone-number.js";
import { BdsInput as BdsInputElement, defineCustomElement as defineBdsInput } from "blip-ds/dist/components/bds-input.js";
import { BdsListItemContent as BdsListItemContentElement, defineCustomElement as defineBdsListItemContent } from "blip-ds/dist/components/bds-list-item-content.js";
import { BdsListItem as BdsListItemElement, defineCustomElement as defineBdsListItem } from "blip-ds/dist/components/bds-list-item.js";
import { BdsList as BdsListElement, defineCustomElement as defineBdsList } from "blip-ds/dist/components/bds-list.js";
import { BdsLoadingBar as BdsLoadingBarElement, defineCustomElement as defineBdsLoadingBar } from "blip-ds/dist/components/bds-loading-bar.js";
import { BdsLoadingPage as BdsLoadingPageElement, defineCustomElement as defineBdsLoadingPage } from "blip-ds/dist/components/bds-loading-page.js";
import { BdsLoadingSpinner as BdsLoadingSpinnerElement, defineCustomElement as defineBdsLoadingSpinner } from "blip-ds/dist/components/bds-loading-spinner.js";
import { BdsMenuAction as BdsMenuActionElement, defineCustomElement as defineBdsMenuAction } from "blip-ds/dist/components/bds-menu-action.js";
import { BdsMenuExibition as BdsMenuExibitionElement, defineCustomElement as defineBdsMenuExibition } from "blip-ds/dist/components/bds-menu-exibition.js";
import { BdsMenuListItem as BdsMenuListItemElement, defineCustomElement as defineBdsMenuListItem } from "blip-ds/dist/components/bds-menu-list-item.js";
import { BdsMenuList as BdsMenuListElement, defineCustomElement as defineBdsMenuList } from "blip-ds/dist/components/bds-menu-list.js";
import { BdsMenuSeparation as BdsMenuSeparationElement, defineCustomElement as defineBdsMenuSeparation } from "blip-ds/dist/components/bds-menu-separation.js";
import { BdsMenu as BdsMenuElement, defineCustomElement as defineBdsMenu } from "blip-ds/dist/components/bds-menu.js";
import { BdsModalAction as BdsModalActionElement, defineCustomElement as defineBdsModalAction } from "blip-ds/dist/components/bds-modal-action.js";
import { BdsModalCloseButton as BdsModalCloseButtonElement, defineCustomElement as defineBdsModalCloseButton } from "blip-ds/dist/components/bds-modal-close-button.js";
import { BdsModal as BdsModalElement, defineCustomElement as defineBdsModal } from "blip-ds/dist/components/bds-modal.js";
import { BdsNavTreeGroup as BdsNavTreeGroupElement, defineCustomElement as defineBdsNavTreeGroup } from "blip-ds/dist/components/bds-nav-tree-group.js";
import { BdsNavTreeItem as BdsNavTreeItemElement, defineCustomElement as defineBdsNavTreeItem } from "blip-ds/dist/components/bds-nav-tree-item.js";
import { BdsNavTree as BdsNavTreeElement, defineCustomElement as defineBdsNavTree } from "blip-ds/dist/components/bds-nav-tree.js";
import { BdsNavbarContent as BdsNavbarContentElement, defineCustomElement as defineBdsNavbarContent } from "blip-ds/dist/components/bds-navbar-content.js";
import { BdsNavbar as BdsNavbarElement, defineCustomElement as defineBdsNavbar } from "blip-ds/dist/components/bds-navbar.js";
import { BdsPagination as BdsPaginationElement, defineCustomElement as defineBdsPagination } from "blip-ds/dist/components/bds-pagination.js";
import { BdsPaper as BdsPaperElement, defineCustomElement as defineBdsPaper } from "blip-ds/dist/components/bds-paper.js";
import { BdsProgressBar as BdsProgressBarElement, defineCustomElement as defineBdsProgressBar } from "blip-ds/dist/components/bds-progress-bar.js";
import { BdsRadioGroup as BdsRadioGroupElement, defineCustomElement as defineBdsRadioGroup } from "blip-ds/dist/components/bds-radio-group.js";
import { BdsRadio as BdsRadioElement, defineCustomElement as defineBdsRadio } from "blip-ds/dist/components/bds-radio.js";
import { BdsRichText as BdsRichTextElement, defineCustomElement as defineBdsRichText } from "blip-ds/dist/components/bds-rich-text.js";
import { BdsSelectChips as BdsSelectChipsElement, defineCustomElement as defineBdsSelectChips } from "blip-ds/dist/components/bds-select-chips.js";
import { BdsSelectOption as BdsSelectOptionElement, defineCustomElement as defineBdsSelectOption } from "blip-ds/dist/components/bds-select-option.js";
import { BdsSelect as BdsSelectElement, defineCustomElement as defineBdsSelect } from "blip-ds/dist/components/bds-select.js";
import { BdsSidebar as BdsSidebarElement, defineCustomElement as defineBdsSidebar } from "blip-ds/dist/components/bds-sidebar.js";
import { BdsSkeleton as BdsSkeletonElement, defineCustomElement as defineBdsSkeleton } from "blip-ds/dist/components/bds-skeleton.js";
import { BdsSlider as BdsSliderElement, defineCustomElement as defineBdsSlider } from "blip-ds/dist/components/bds-slider.js";
import { BdsStep as BdsStepElement, defineCustomElement as defineBdsStep } from "blip-ds/dist/components/bds-step.js";
import { BdsStepper as BdsStepperElement, defineCustomElement as defineBdsStepper } from "blip-ds/dist/components/bds-stepper.js";
import { BdsSwitch as BdsSwitchElement, defineCustomElement as defineBdsSwitch } from "blip-ds/dist/components/bds-switch.js";
import { BdsTabGroup as BdsTabGroupElement, defineCustomElement as defineBdsTabGroup } from "blip-ds/dist/components/bds-tab-group.js";
import { BdsTabItem as BdsTabItemElement, defineCustomElement as defineBdsTabItem } from "blip-ds/dist/components/bds-tab-item.js";
import { BdsTabPanel as BdsTabPanelElement, defineCustomElement as defineBdsTabPanel } from "blip-ds/dist/components/bds-tab-panel.js";
import { BdsTab as BdsTabElement, defineCustomElement as defineBdsTab } from "blip-ds/dist/components/bds-tab.js";
import { BdsTableBody as BdsTableBodyElement, defineCustomElement as defineBdsTableBody } from "blip-ds/dist/components/bds-table-body.js";
import { BdsTableCell as BdsTableCellElement, defineCustomElement as defineBdsTableCell } from "blip-ds/dist/components/bds-table-cell.js";
import { BdsTableHeader as BdsTableHeaderElement, defineCustomElement as defineBdsTableHeader } from "blip-ds/dist/components/bds-table-header.js";
import { BdsTableRow as BdsTableRowElement, defineCustomElement as defineBdsTableRow } from "blip-ds/dist/components/bds-table-row.js";
import { BdsTableTh as BdsTableThElement, defineCustomElement as defineBdsTableTh } from "blip-ds/dist/components/bds-table-th.js";
import { BdsTable as BdsTableElement, defineCustomElement as defineBdsTable } from "blip-ds/dist/components/bds-table.js";
import { BdsTabs as BdsTabsElement, defineCustomElement as defineBdsTabs } from "blip-ds/dist/components/bds-tabs.js";
import { BdsTestComponent as BdsTestComponentElement, defineCustomElement as defineBdsTestComponent } from "blip-ds/dist/components/bds-test-component.js";
import { BdsThemeProvider as BdsThemeProviderElement, defineCustomElement as defineBdsThemeProvider } from "blip-ds/dist/components/bds-theme-provider.js";
import { BdsToastContainer as BdsToastContainerElement, defineCustomElement as defineBdsToastContainer } from "blip-ds/dist/components/bds-toast-container.js";
import { BdsToast as BdsToastElement, defineCustomElement as defineBdsToast } from "blip-ds/dist/components/bds-toast.js";
import { BdsTooltip as BdsTooltipElement, defineCustomElement as defineBdsTooltip } from "blip-ds/dist/components/bds-tooltip.js";
import { BdsTypo as BdsTypoElement, defineCustomElement as defineBdsTypo } from "blip-ds/dist/components/bds-typo.js";
import { BdsUpload as BdsUploadElement, defineCustomElement as defineBdsUpload } from "blip-ds/dist/components/bds-upload.js";
import { BdsWarning as BdsWarningElement, defineCustomElement as defineBdsWarning } from "blip-ds/dist/components/bds-warning.js";
import { UaiAccordionBody as UaiAccordionBodyElement, defineCustomElement as defineUaiAccordionBody } from "blip-ds/dist/components/uai-accordion-body.js";
import { UaiAccordionGroup as UaiAccordionGroupElement, defineCustomElement as defineUaiAccordionGroup } from "blip-ds/dist/components/uai-accordion-group.js";
import { UaiAccordionHeader as UaiAccordionHeaderElement, defineCustomElement as defineUaiAccordionHeader } from "blip-ds/dist/components/uai-accordion-header.js";
import { UaiAccordion as UaiAccordionElement, defineCustomElement as defineUaiAccordion } from "blip-ds/dist/components/uai-accordion.js";
import { UaiActionBar as UaiActionBarElement, defineCustomElement as defineUaiActionBar } from "blip-ds/dist/components/uai-action-bar.js";
import { UaiAutocomplete as UaiAutocompleteElement, defineCustomElement as defineUaiAutocomplete } from "blip-ds/dist/components/uai-autocomplete.js";
import { UaiAvatarGroup as UaiAvatarGroupElement, defineCustomElement as defineUaiAvatarGroup } from "blip-ds/dist/components/uai-avatar-group.js";
import { UaiAvatar as UaiAvatarElement, defineCustomElement as defineUaiAvatar } from "blip-ds/dist/components/uai-avatar.js";
import { UaiBadge as UaiBadgeElement, defineCustomElement as defineUaiBadge } from "blip-ds/dist/components/uai-badge.js";
import { UaiBanner as UaiBannerElement, defineCustomElement as defineUaiBanner } from "blip-ds/dist/components/uai-banner.js";
import { UaiBarChart as UaiBarChartElement, defineCustomElement as defineUaiBarChart } from "blip-ds/dist/components/uai-bar-chart.js";
import { UaiBreadcrumb as UaiBreadcrumbElement, defineCustomElement as defineUaiBreadcrumb } from "blip-ds/dist/components/uai-breadcrumb.js";
import { UaiButtonGroup as UaiButtonGroupElement, defineCustomElement as defineUaiButtonGroup } from "blip-ds/dist/components/uai-button-group.js";
import { UaiButton as UaiButtonElement, defineCustomElement as defineUaiButton } from "blip-ds/dist/components/uai-button.js";
import { UaiCardBody as UaiCardBodyElement, defineCustomElement as defineUaiCardBody } from "blip-ds/dist/components/uai-card-body.js";
import { UaiCardFooter as UaiCardFooterElement, defineCustomElement as defineUaiCardFooter } from "blip-ds/dist/components/uai-card-footer.js";
import { UaiCardHeader as UaiCardHeaderElement, defineCustomElement as defineUaiCardHeader } from "blip-ds/dist/components/uai-card-header.js";
import { UaiCardSubtitle as UaiCardSubtitleElement, defineCustomElement as defineUaiCardSubtitle } from "blip-ds/dist/components/uai-card-subtitle.js";
import { UaiCardTitle as UaiCardTitleElement, defineCustomElement as defineUaiCardTitle } from "blip-ds/dist/components/uai-card-title.js";
import { UaiCard as UaiCardElement, defineCustomElement as defineUaiCard } from "blip-ds/dist/components/uai-card.js";
import { UaiCheckbox as UaiCheckboxElement, defineCustomElement as defineUaiCheckbox } from "blip-ds/dist/components/uai-checkbox.js";
import { UaiChipTag as UaiChipTagElement, defineCustomElement as defineUaiChipTag } from "blip-ds/dist/components/uai-chip-tag.js";
import { UaiDatepicker as UaiDatepickerElement, defineCustomElement as defineUaiDatepicker } from "blip-ds/dist/components/uai-datepicker.js";
import { UaiDialog as UaiDialogElement, defineCustomElement as defineUaiDialog } from "blip-ds/dist/components/uai-dialog.js";
import { UaiDivider as UaiDividerElement, defineCustomElement as defineUaiDivider } from "blip-ds/dist/components/uai-divider.js";
import { UaiDropdown as UaiDropdownElement, defineCustomElement as defineUaiDropdown } from "blip-ds/dist/components/uai-dropdown.js";
import { UaiEmoji as UaiEmojiElement, defineCustomElement as defineUaiEmoji } from "blip-ds/dist/components/uai-emoji.js";
import { UaiEmptyState as UaiEmptyStateElement, defineCustomElement as defineUaiEmptyState } from "blip-ds/dist/components/uai-empty-state.js";
import { UaiFilterBar as UaiFilterBarElement, defineCustomElement as defineUaiFilterBar } from "blip-ds/dist/components/uai-filter-bar.js";
import { UaiGrid as UaiGridElement, defineCustomElement as defineUaiGrid } from "blip-ds/dist/components/uai-grid.js";
import { UaiIconBox as UaiIconBoxElement, defineCustomElement as defineUaiIconBox } from "blip-ds/dist/components/uai-icon-box.js";
import { UaiIconButton as UaiIconButtonElement, defineCustomElement as defineUaiIconButton } from "blip-ds/dist/components/uai-icon-button.js";
import { UaiIcon as UaiIconElement, defineCustomElement as defineUaiIcon } from "blip-ds/dist/components/uai-icon.js";
import { UaiIllustration as UaiIllustrationElement, defineCustomElement as defineUaiIllustration } from "blip-ds/dist/components/uai-illustration.js";
import { UaiImage as UaiImageElement, defineCustomElement as defineUaiImage } from "blip-ds/dist/components/uai-image.js";
import { UaiInputChips as UaiInputChipsElement, defineCustomElement as defineUaiInputChips } from "blip-ds/dist/components/uai-input-chips.js";
import { UaiInputDate as UaiInputDateElement, defineCustomElement as defineUaiInputDate } from "blip-ds/dist/components/uai-input-date.js";
import { UaiInputEditable as UaiInputEditableElement, defineCustomElement as defineUaiInputEditable } from "blip-ds/dist/components/uai-input-editable.js";
import { UaiInputPassword as UaiInputPasswordElement, defineCustomElement as defineUaiInputPassword } from "blip-ds/dist/components/uai-input-password.js";
import { UaiInputPhone as UaiInputPhoneElement, defineCustomElement as defineUaiInputPhone } from "blip-ds/dist/components/uai-input-phone.js";
import { UaiInputTime as UaiInputTimeElement, defineCustomElement as defineUaiInputTime } from "blip-ds/dist/components/uai-input-time.js";
import { UaiInput as UaiInputElement, defineCustomElement as defineUaiInput } from "blip-ds/dist/components/uai-input.js";
import { UaiLineChart as UaiLineChartElement, defineCustomElement as defineUaiLineChart } from "blip-ds/dist/components/uai-line-chart.js";
import { UaiListItemContent as UaiListItemContentElement, defineCustomElement as defineUaiListItemContent } from "blip-ds/dist/components/uai-list-item-content.js";
import { UaiListItem as UaiListItemElement, defineCustomElement as defineUaiListItem } from "blip-ds/dist/components/uai-list-item.js";
import { UaiList as UaiListElement, defineCustomElement as defineUaiList } from "blip-ds/dist/components/uai-list.js";
import { UaiLogo as UaiLogoElement, defineCustomElement as defineUaiLogo } from "blip-ds/dist/components/uai-logo.js";
import { UaiModalAction as UaiModalActionElement, defineCustomElement as defineUaiModalAction } from "blip-ds/dist/components/uai-modal-action.js";
import { UaiModalCloseButton as UaiModalCloseButtonElement, defineCustomElement as defineUaiModalCloseButton } from "blip-ds/dist/components/uai-modal-close-button.js";
import { UaiModal as UaiModalElement, defineCustomElement as defineUaiModal } from "blip-ds/dist/components/uai-modal.js";
import { UaiNavTreeGroup as UaiNavTreeGroupElement, defineCustomElement as defineUaiNavTreeGroup } from "blip-ds/dist/components/uai-nav-tree-group.js";
import { UaiNavTreeItem as UaiNavTreeItemElement, defineCustomElement as defineUaiNavTreeItem } from "blip-ds/dist/components/uai-nav-tree-item.js";
import { UaiNavTree as UaiNavTreeElement, defineCustomElement as defineUaiNavTree } from "blip-ds/dist/components/uai-nav-tree.js";
import { UaiNavbarContent as UaiNavbarContentElement, defineCustomElement as defineUaiNavbarContent } from "blip-ds/dist/components/uai-navbar-content.js";
import { UaiNavbar as UaiNavbarElement, defineCustomElement as defineUaiNavbar } from "blip-ds/dist/components/uai-navbar.js";
import { UaiPageHeader as UaiPageHeaderElement, defineCustomElement as defineUaiPageHeader } from "blip-ds/dist/components/uai-page-header.js";
import { UaiPagination as UaiPaginationElement, defineCustomElement as defineUaiPagination } from "blip-ds/dist/components/uai-pagination.js";
import { UaiPaper as UaiPaperElement, defineCustomElement as defineUaiPaper } from "blip-ds/dist/components/uai-paper.js";
import { UaiProgressBar as UaiProgressBarElement, defineCustomElement as defineUaiProgressBar } from "blip-ds/dist/components/uai-progress-bar.js";
import { UaiRadioGroup as UaiRadioGroupElement, defineCustomElement as defineUaiRadioGroup } from "blip-ds/dist/components/uai-radio-group.js";
import { UaiRadio as UaiRadioElement, defineCustomElement as defineUaiRadio } from "blip-ds/dist/components/uai-radio.js";
import { UaiRichText as UaiRichTextElement, defineCustomElement as defineUaiRichText } from "blip-ds/dist/components/uai-rich-text.js";
import { UaiSectionTitle as UaiSectionTitleElement, defineCustomElement as defineUaiSectionTitle } from "blip-ds/dist/components/uai-section-title.js";
import { UaiSelectChips as UaiSelectChipsElement, defineCustomElement as defineUaiSelectChips } from "blip-ds/dist/components/uai-select-chips.js";
import { UaiSelectOption as UaiSelectOptionElement, defineCustomElement as defineUaiSelectOption } from "blip-ds/dist/components/uai-select-option.js";
import { UaiSelect as UaiSelectElement, defineCustomElement as defineUaiSelect } from "blip-ds/dist/components/uai-select.js";
import { UaiSkeleton as UaiSkeletonElement, defineCustomElement as defineUaiSkeleton } from "blip-ds/dist/components/uai-skeleton.js";
import { UaiSlider as UaiSliderElement, defineCustomElement as defineUaiSlider } from "blip-ds/dist/components/uai-slider.js";
import { UaiSparkline as UaiSparklineElement, defineCustomElement as defineUaiSparkline } from "blip-ds/dist/components/uai-sparkline.js";
import { UaiSpinner as UaiSpinnerElement, defineCustomElement as defineUaiSpinner } from "blip-ds/dist/components/uai-spinner.js";
import { UaiStep as UaiStepElement, defineCustomElement as defineUaiStep } from "blip-ds/dist/components/uai-step.js";
import { UaiStepper as UaiStepperElement, defineCustomElement as defineUaiStepper } from "blip-ds/dist/components/uai-stepper.js";
import { UaiSwitch as UaiSwitchElement, defineCustomElement as defineUaiSwitch } from "blip-ds/dist/components/uai-switch.js";
import { UaiTabGroup as UaiTabGroupElement, defineCustomElement as defineUaiTabGroup } from "blip-ds/dist/components/uai-tab-group.js";
import { UaiTabItem as UaiTabItemElement, defineCustomElement as defineUaiTabItem } from "blip-ds/dist/components/uai-tab-item.js";
import { UaiTableBody as UaiTableBodyElement, defineCustomElement as defineUaiTableBody } from "blip-ds/dist/components/uai-table-body.js";
import { UaiTableCell as UaiTableCellElement, defineCustomElement as defineUaiTableCell } from "blip-ds/dist/components/uai-table-cell.js";
import { UaiTableHeader as UaiTableHeaderElement, defineCustomElement as defineUaiTableHeader } from "blip-ds/dist/components/uai-table-header.js";
import { UaiTableRow as UaiTableRowElement, defineCustomElement as defineUaiTableRow } from "blip-ds/dist/components/uai-table-row.js";
import { UaiTableTh as UaiTableThElement, defineCustomElement as defineUaiTableTh } from "blip-ds/dist/components/uai-table-th.js";
import { UaiTable as UaiTableElement, defineCustomElement as defineUaiTable } from "blip-ds/dist/components/uai-table.js";
import { UaiTextareaChat as UaiTextareaChatElement, defineCustomElement as defineUaiTextareaChat } from "blip-ds/dist/components/uai-textarea-chat.js";
import { UaiTextarea as UaiTextareaElement, defineCustomElement as defineUaiTextarea } from "blip-ds/dist/components/uai-textarea.js";
import { UaiThemeProvider as UaiThemeProviderElement, defineCustomElement as defineUaiThemeProvider } from "blip-ds/dist/components/uai-theme-provider.js";
import { UaiToastContainer as UaiToastContainerElement, defineCustomElement as defineUaiToastContainer } from "blip-ds/dist/components/uai-toast-container.js";
import { UaiToast as UaiToastElement, defineCustomElement as defineUaiToast } from "blip-ds/dist/components/uai-toast.js";
import { UaiTooltip as UaiTooltipElement, defineCustomElement as defineUaiTooltip } from "blip-ds/dist/components/uai-tooltip.js";
import { UaiTypo as UaiTypoElement, defineCustomElement as defineUaiTypo } from "blip-ds/dist/components/uai-typo.js";
import { UaiUpload as UaiUploadElement, defineCustomElement as defineUaiUpload } from "blip-ds/dist/components/uai-upload.js";
export const BdsAccordion = createComponent({
    tagName: 'bds-accordion',
    elementClass: BdsAccordionElement,
    react: React,
    events: {
        onBdsToggle: 'bdsToggle',
        onBdsAccordionOpen: 'bdsAccordionOpen',
        onBdsAccordionClose: 'bdsAccordionClose'
    },
    defineCustomElement: defineBdsAccordion,
    transformTag
});
export const BdsAccordionBody = createComponent({
    tagName: 'bds-accordion-body',
    elementClass: BdsAccordionBodyElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsAccordionBody,
    transformTag
});
export const BdsAccordionGroup = createComponent({
    tagName: 'bds-accordion-group',
    elementClass: BdsAccordionGroupElement,
    react: React,
    events: {
        onBdsAccordionCloseAll: 'bdsAccordionCloseAll',
        onBdsAccordionOpenAll: 'bdsAccordionOpenAll'
    },
    defineCustomElement: defineBdsAccordionGroup,
    transformTag
});
export const BdsAccordionHeader = createComponent({
    tagName: 'bds-accordion-header',
    elementClass: BdsAccordionHeaderElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsAccordionHeader,
    transformTag
});
export const BdsAlert = createComponent({
    tagName: 'bds-alert',
    elementClass: BdsAlertElement,
    react: React,
    events: { onBdsAlertChanged: 'bdsAlertChanged' },
    defineCustomElement: defineBdsAlert,
    transformTag
});
export const BdsAlertActions = createComponent({
    tagName: 'bds-alert-actions',
    elementClass: BdsAlertActionsElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsAlertActions,
    transformTag
});
export const BdsAlertBody = createComponent({
    tagName: 'bds-alert-body',
    elementClass: BdsAlertBodyElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsAlertBody,
    transformTag
});
export const BdsAlertHeader = createComponent({
    tagName: 'bds-alert-header',
    elementClass: BdsAlertHeaderElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsAlertHeader,
    transformTag
});
export const BdsAutocomplete = createComponent({
    tagName: 'bds-autocomplete',
    elementClass: BdsAutocompleteElement,
    react: React,
    events: {
        onBdsChange: 'bdsChange',
        onBdsSelectedChange: 'bdsSelectedChange',
        onBdsMultiselectedChange: 'bdsMultiselectedChange',
        onBdsInput: 'bdsInput',
        onBdsCancel: 'bdsCancel',
        onBdsFocus: 'bdsFocus',
        onBdsBlur: 'bdsBlur'
    },
    defineCustomElement: defineBdsAutocomplete,
    transformTag
});
export const BdsAvatar = createComponent({
    tagName: 'bds-avatar',
    elementClass: BdsAvatarElement,
    react: React,
    events: {
        onBdsClickAvatar: 'bdsClickAvatar',
        onBdsImageUpload: 'bdsImageUpload'
    },
    defineCustomElement: defineBdsAvatar,
    transformTag
});
export const BdsAvatarGroup = createComponent({
    tagName: 'bds-avatar-group',
    elementClass: BdsAvatarGroupElement,
    react: React,
    events: { onBdsClickAvatarGroup: 'bdsClickAvatarGroup' },
    defineCustomElement: defineBdsAvatarGroup,
    transformTag
});
export const BdsBadge = createComponent({
    tagName: 'bds-badge',
    elementClass: BdsBadgeElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsBadge,
    transformTag
});
export const BdsBanner = createComponent({
    tagName: 'bds-banner',
    elementClass: BdsBannerElement,
    react: React,
    events: { onBdsBannerClose: 'bdsBannerClose' },
    defineCustomElement: defineBdsBanner,
    transformTag
});
export const BdsBannerLink = createComponent({
    tagName: 'bds-banner-link',
    elementClass: BdsBannerLinkElement,
    react: React,
    events: { onBdsBannerLink: 'bdsBannerLink' },
    defineCustomElement: defineBdsBannerLink,
    transformTag
});
export const BdsBreadcrumb = createComponent({
    tagName: 'bds-breadcrumb',
    elementClass: BdsBreadcrumbElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsBreadcrumb,
    transformTag
});
export const BdsButton = createComponent({
    tagName: 'bds-button',
    elementClass: BdsButtonElement,
    react: React,
    events: { onBdsClick: 'bdsClick' },
    defineCustomElement: defineBdsButton,
    transformTag
});
export const BdsButtonGroup = createComponent({
    tagName: 'bds-button-group',
    elementClass: BdsButtonGroupElement,
    react: React,
    events: { onButtonSelected: 'buttonSelected' },
    defineCustomElement: defineBdsButtonGroup,
    transformTag
});
export const BdsButtonIcon = createComponent({
    tagName: 'bds-button-icon',
    elementClass: BdsButtonIconElement,
    react: React,
    events: { onBdsClick: 'bdsClick' },
    defineCustomElement: defineBdsButtonIcon,
    transformTag
});
export const BdsCard = createComponent({
    tagName: 'bds-card',
    elementClass: BdsCardElement,
    react: React,
    events: { onBdsClick: 'bdsClick' },
    defineCustomElement: defineBdsCard,
    transformTag
});
export const BdsCardBody = createComponent({
    tagName: 'bds-card-body',
    elementClass: BdsCardBodyElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsCardBody,
    transformTag
});
export const BdsCardColor = createComponent({
    tagName: 'bds-card-color',
    elementClass: BdsCardColorElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsCardColor,
    transformTag
});
export const BdsCardFooter = createComponent({
    tagName: 'bds-card-footer',
    elementClass: BdsCardFooterElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsCardFooter,
    transformTag
});
export const BdsCardHeader = createComponent({
    tagName: 'bds-card-header',
    elementClass: BdsCardHeaderElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsCardHeader,
    transformTag
});
export const BdsCardSubtitle = createComponent({
    tagName: 'bds-card-subtitle',
    elementClass: BdsCardSubtitleElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsCardSubtitle,
    transformTag
});
export const BdsCardTitle = createComponent({
    tagName: 'bds-card-title',
    elementClass: BdsCardTitleElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsCardTitle,
    transformTag
});
export const BdsCarousel = createComponent({
    tagName: 'bds-carousel',
    elementClass: BdsCarouselElement,
    react: React,
    events: { onBdsChangeCarousel: 'bdsChangeCarousel' },
    defineCustomElement: defineBdsCarousel,
    transformTag
});
export const BdsCarouselItem = createComponent({
    tagName: 'bds-carousel-item',
    elementClass: BdsCarouselItemElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsCarouselItem,
    transformTag
});
export const BdsCheckbox = createComponent({
    tagName: 'bds-checkbox',
    elementClass: BdsCheckboxElement,
    react: React,
    events: {
        onBdsChange: 'bdsChange',
        onBdsInput: 'bdsInput'
    },
    defineCustomElement: defineBdsCheckbox,
    transformTag
});
export const BdsChip = createComponent({
    tagName: 'bds-chip',
    elementClass: BdsChipElement,
    react: React,
    events: { onBdsDelete: 'bdsDelete' },
    defineCustomElement: defineBdsChip,
    transformTag
});
export const BdsChipClickable = createComponent({
    tagName: 'bds-chip-clickable',
    elementClass: BdsChipClickableElement,
    react: React,
    events: {
        onChipClickableClose: 'chipClickableClose',
        onChipClickableClick: 'chipClickableClick'
    },
    defineCustomElement: defineBdsChipClickable,
    transformTag
});
export const BdsChipSelected = createComponent({
    tagName: 'bds-chip-selected',
    elementClass: BdsChipSelectedElement,
    react: React,
    events: { onChipClick: 'chipClick' },
    defineCustomElement: defineBdsChipSelected,
    transformTag
});
export const BdsChipTag = createComponent({
    tagName: 'bds-chip-tag',
    elementClass: BdsChipTagElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsChipTag,
    transformTag
});
export const BdsCounterText = createComponent({
    tagName: 'bds-counter-text',
    elementClass: BdsCounterTextElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsCounterText,
    transformTag
});
export const BdsDataTable = createComponent({
    tagName: 'bds-data-table',
    elementClass: BdsDataTableElement,
    react: React,
    events: {
        onBdsTableClick: 'bdsTableClick',
        onBdsTableDelete: 'bdsTableDelete',
        onBdsTableChange: 'bdsTableChange'
    },
    defineCustomElement: defineBdsDataTable,
    transformTag
});
export const BdsDatepicker = createComponent({
    tagName: 'bds-datepicker',
    elementClass: BdsDatepickerElement,
    react: React,
    events: {
        onBdsStartDate: 'bdsStartDate',
        onBdsEndDate: 'bdsEndDate',
        onConcludeDatepicker: 'concludeDatepicker',
        onEmptyConcludeDatepicker: 'emptyConcludeDatepicker'
    },
    defineCustomElement: defineBdsDatepicker,
    transformTag
});
export const BdsDatepickerPeriod = createComponent({
    tagName: 'bds-datepicker-period',
    elementClass: BdsDatepickerPeriodElement,
    react: React,
    events: {
        onBdsStartDate: 'bdsStartDate',
        onBdsEndDate: 'bdsEndDate',
        onBdsClickDayButton: 'bdsClickDayButton'
    },
    defineCustomElement: defineBdsDatepickerPeriod,
    transformTag
});
export const BdsDatepickerSingle = createComponent({
    tagName: 'bds-datepicker-single',
    elementClass: BdsDatepickerSingleElement,
    react: React,
    events: { onBdsDateSelected: 'bdsDateSelected' },
    defineCustomElement: defineBdsDatepickerSingle,
    transformTag
});
export const BdsDivider = createComponent({
    tagName: 'bds-divider',
    elementClass: BdsDividerElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsDivider,
    transformTag
});
export const BdsDropdown = createComponent({
    tagName: 'bds-dropdown',
    elementClass: BdsDropdownElement,
    react: React,
    events: { onBdsToggle: 'bdsToggle' },
    defineCustomElement: defineBdsDropdown,
    transformTag
});
export const BdsExpansionPanel = createComponent({
    tagName: 'bds-expansion-panel',
    elementClass: BdsExpansionPanelElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsExpansionPanel,
    transformTag
});
export const BdsExpansionPanelBody = createComponent({
    tagName: 'bds-expansion-panel-body',
    elementClass: BdsExpansionPanelBodyElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsExpansionPanelBody,
    transformTag
});
export const BdsExpansionPanelHeader = createComponent({
    tagName: 'bds-expansion-panel-header',
    elementClass: BdsExpansionPanelHeaderElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsExpansionPanelHeader,
    transformTag
});
export const BdsGrid = createComponent({
    tagName: 'bds-grid',
    elementClass: BdsGridElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsGrid,
    transformTag
});
export const BdsIcon = createComponent({
    tagName: 'bds-icon',
    elementClass: BdsIconElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsIcon,
    transformTag
});
export const BdsIllustration = createComponent({
    tagName: 'bds-illustration',
    elementClass: BdsIllustrationElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsIllustration,
    transformTag
});
export const BdsImage = createComponent({
    tagName: 'bds-image',
    elementClass: BdsImageElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsImage,
    transformTag
});
export const BdsInput = createComponent({
    tagName: 'bds-input',
    elementClass: BdsInputElement,
    react: React,
    events: {
        onBdsChange: 'bdsChange',
        onBdsInput: 'bdsInput',
        onBdsOnBlur: 'bdsOnBlur',
        onBdsFocus: 'bdsFocus',
        onBdsSubmit: 'bdsSubmit',
        onBdsPatternValidation: 'bdsPatternValidation',
        onBdsKeyDownBackspace: 'bdsKeyDownBackspace'
    },
    defineCustomElement: defineBdsInput,
    transformTag
});
export const BdsInputChips = createComponent({
    tagName: 'bds-input-chips',
    elementClass: BdsInputChipsElement,
    react: React,
    events: {
        onBdsChange: 'bdsChange',
        onBdsChangeChips: 'bdsChangeChips',
        onBdsInputChipsFocus: 'bdsInputChipsFocus',
        onBdsBlur: 'bdsBlur',
        onBdsInputChipsInput: 'bdsInputChipsInput',
        onBdsExtendedQuantityInput: 'bdsExtendedQuantityInput',
        onBdsSubmit: 'bdsSubmit'
    },
    defineCustomElement: defineBdsInputChips,
    transformTag
});
export const BdsInputEditable = createComponent({
    tagName: 'bds-input-editable',
    elementClass: BdsInputEditableElement,
    react: React,
    events: {
        onBdsInputEditableSave: 'bdsInputEditableSave',
        onBdsChange: 'bdsChange',
        onBdsInput: 'bdsInput',
        onBdsCancel: 'bdsCancel',
        onBdsFocus: 'bdsFocus',
        onBdsBlur: 'bdsBlur'
    },
    defineCustomElement: defineBdsInputEditable,
    transformTag
});
export const BdsInputPassword = createComponent({
    tagName: 'bds-input-password',
    elementClass: BdsInputPasswordElement,
    react: React,
    events: {
        onBdsInputPasswordChange: 'bdsInputPasswordChange',
        onBdsInputPasswordInput: 'bdsInputPasswordInput',
        onBdsInputPasswordBlur: 'bdsInputPasswordBlur',
        onBdsInputPasswordFocus: 'bdsInputPasswordFocus',
        onBdsInputPasswordSubmit: 'bdsInputPasswordSubmit',
        onBdsKeyDownBackspace: 'bdsKeyDownBackspace'
    },
    defineCustomElement: defineBdsInputPassword,
    transformTag
});
export const BdsInputPhoneNumber = createComponent({
    tagName: 'bds-input-phone-number',
    elementClass: BdsInputPhoneNumberElement,
    react: React,
    events: {
        onBdsPhoneNumberChange: 'bdsPhoneNumberChange',
        onBdsInput: 'bdsInput',
        onBdsCancel: 'bdsCancel',
        onBdsFocus: 'bdsFocus',
        onBdsBlur: 'bdsBlur'
    },
    defineCustomElement: defineBdsInputPhoneNumber,
    transformTag
});
export const BdsList = createComponent({
    tagName: 'bds-list',
    elementClass: BdsListElement,
    react: React,
    events: {
        onBdsListCheckboxChange: 'bdsListCheckboxChange',
        onBdsListRadioChange: 'bdsListRadioChange',
        onBdsListSwitchChange: 'bdsListSwitchChange',
        onBdsClickActionsButtons: 'bdsClickActionsButtons'
    },
    defineCustomElement: defineBdsList,
    transformTag
});
export const BdsListItem = createComponent({
    tagName: 'bds-list-item',
    elementClass: BdsListItemElement,
    react: React,
    events: {
        onBdsChecked: 'bdsChecked',
        onBdsClickActionButtom: 'bdsClickActionButtom'
    },
    defineCustomElement: defineBdsListItem,
    transformTag
});
export const BdsListItemContent = createComponent({
    tagName: 'bds-list-item-content',
    elementClass: BdsListItemContentElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsListItemContent,
    transformTag
});
export const BdsLoadingBar = createComponent({
    tagName: 'bds-loading-bar',
    elementClass: BdsLoadingBarElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsLoadingBar,
    transformTag
});
export const BdsLoadingPage = createComponent({
    tagName: 'bds-loading-page',
    elementClass: BdsLoadingPageElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsLoadingPage,
    transformTag
});
export const BdsLoadingSpinner = createComponent({
    tagName: 'bds-loading-spinner',
    elementClass: BdsLoadingSpinnerElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsLoadingSpinner,
    transformTag
});
export const BdsMenu = createComponent({
    tagName: 'bds-menu',
    elementClass: BdsMenuElement,
    react: React,
    events: { onBdsToggle: 'bdsToggle' },
    defineCustomElement: defineBdsMenu,
    transformTag
});
export const BdsMenuAction = createComponent({
    tagName: 'bds-menu-action',
    elementClass: BdsMenuActionElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsMenuAction,
    transformTag
});
export const BdsMenuExibition = createComponent({
    tagName: 'bds-menu-exibition',
    elementClass: BdsMenuExibitionElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsMenuExibition,
    transformTag
});
export const BdsMenuList = createComponent({
    tagName: 'bds-menu-list',
    elementClass: BdsMenuListElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsMenuList,
    transformTag
});
export const BdsMenuListItem = createComponent({
    tagName: 'bds-menu-list-item',
    elementClass: BdsMenuListItemElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsMenuListItem,
    transformTag
});
export const BdsMenuSeparation = createComponent({
    tagName: 'bds-menu-separation',
    elementClass: BdsMenuSeparationElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsMenuSeparation,
    transformTag
});
export const BdsModal = createComponent({
    tagName: 'bds-modal',
    elementClass: BdsModalElement,
    react: React,
    events: { onBdsModalChanged: 'bdsModalChanged' },
    defineCustomElement: defineBdsModal,
    transformTag
});
export const BdsModalAction = createComponent({
    tagName: 'bds-modal-action',
    elementClass: BdsModalActionElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsModalAction,
    transformTag
});
export const BdsModalCloseButton = createComponent({
    tagName: 'bds-modal-close-button',
    elementClass: BdsModalCloseButtonElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsModalCloseButton,
    transformTag
});
export const BdsNavTree = createComponent({
    tagName: 'bds-nav-tree',
    elementClass: BdsNavTreeElement,
    react: React,
    events: { onBdsToogleChange: 'bdsToogleChange' },
    defineCustomElement: defineBdsNavTree,
    transformTag
});
export const BdsNavTreeGroup = createComponent({
    tagName: 'bds-nav-tree-group',
    elementClass: BdsNavTreeGroupElement,
    react: React,
    events: {
        onBdsNavTreeGroupCloseAll: 'bdsNavTreeGroupCloseAll',
        onBdsNavTreeGroupOpenAll: 'bdsNavTreeGroupOpenAll'
    },
    defineCustomElement: defineBdsNavTreeGroup,
    transformTag
});
export const BdsNavTreeItem = createComponent({
    tagName: 'bds-nav-tree-item',
    elementClass: BdsNavTreeItemElement,
    react: React,
    events: { onBdsToogleChange: 'bdsToogleChange' },
    defineCustomElement: defineBdsNavTreeItem,
    transformTag
});
export const BdsNavbar = createComponent({
    tagName: 'bds-navbar',
    elementClass: BdsNavbarElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsNavbar,
    transformTag
});
export const BdsNavbarContent = createComponent({
    tagName: 'bds-navbar-content',
    elementClass: BdsNavbarContentElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsNavbarContent,
    transformTag
});
export const BdsPagination = createComponent({
    tagName: 'bds-pagination',
    elementClass: BdsPaginationElement,
    react: React,
    events: {
        onBdsPaginationChange: 'bdsPaginationChange',
        onBdsItemsPerPageChange: 'bdsItemsPerPageChange'
    },
    defineCustomElement: defineBdsPagination,
    transformTag
});
export const BdsPaper = createComponent({
    tagName: 'bds-paper',
    elementClass: BdsPaperElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsPaper,
    transformTag
});
export const BdsProgressBar = createComponent({
    tagName: 'bds-progress-bar',
    elementClass: BdsProgressBarElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsProgressBar,
    transformTag
});
export const BdsRadio = createComponent({
    tagName: 'bds-radio',
    elementClass: BdsRadioElement,
    react: React,
    events: {
        onBdsChange: 'bdsChange',
        onBdsClickChange: 'bdsClickChange'
    },
    defineCustomElement: defineBdsRadio,
    transformTag
});
export const BdsRadioGroup = createComponent({
    tagName: 'bds-radio-group',
    elementClass: BdsRadioGroupElement,
    react: React,
    events: { onBdsRadioGroupChange: 'bdsRadioGroupChange' },
    defineCustomElement: defineBdsRadioGroup,
    transformTag
});
export const BdsRichText = createComponent({
    tagName: 'bds-rich-text',
    elementClass: BdsRichTextElement,
    react: React,
    events: {
        onBdsRichTextChange: 'bdsRichTextChange',
        onBdsRichTextInput: 'bdsRichTextInput',
        onBdsBlur: 'bdsBlur',
        onBdsFocus: 'bdsFocus'
    },
    defineCustomElement: defineBdsRichText,
    transformTag
});
export const BdsSelect = createComponent({
    tagName: 'bds-select',
    elementClass: BdsSelectElement,
    react: React,
    events: {
        onBdsChange: 'bdsChange',
        onBdsCancel: 'bdsCancel',
        onBdsFocus: 'bdsFocus',
        onBdsBlur: 'bdsBlur'
    },
    defineCustomElement: defineBdsSelect,
    transformTag
});
export const BdsSelectChips = createComponent({
    tagName: 'bds-select-chips',
    elementClass: BdsSelectChipsElement,
    react: React,
    events: {
        onBdsChange: 'bdsChange',
        onBdsCancel: 'bdsCancel',
        onBdsFocus: 'bdsFocus',
        onBdsBlur: 'bdsBlur',
        onBdsChangeChips: 'bdsChangeChips',
        onBdsSelectChipsInput: 'bdsSelectChipsInput',
        onBdsSubmit: 'bdsSubmit'
    },
    defineCustomElement: defineBdsSelectChips,
    transformTag
});
export const BdsSelectOption = createComponent({
    tagName: 'bds-select-option',
    elementClass: BdsSelectOptionElement,
    react: React,
    events: {
        onOptionSelected: 'optionSelected',
        onOptionChecked: 'optionChecked'
    },
    defineCustomElement: defineBdsSelectOption,
    transformTag
});
export const BdsSidebar = createComponent({
    tagName: 'bds-sidebar',
    elementClass: BdsSidebarElement,
    react: React,
    events: { onBdsToggle: 'bdsToggle' },
    defineCustomElement: defineBdsSidebar,
    transformTag
});
export const BdsSkeleton = createComponent({
    tagName: 'bds-skeleton',
    elementClass: BdsSkeletonElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsSkeleton,
    transformTag
});
export const BdsSlider = createComponent({
    tagName: 'bds-slider',
    elementClass: BdsSliderElement,
    react: React,
    events: { onBdsChange: 'bdsChange' },
    defineCustomElement: defineBdsSlider,
    transformTag
});
export const BdsStep = createComponent({
    tagName: 'bds-step',
    elementClass: BdsStepElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsStep,
    transformTag
});
export const BdsStepper = createComponent({
    tagName: 'bds-stepper',
    elementClass: BdsStepperElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsStepper,
    transformTag
});
export const BdsSwitch = createComponent({
    tagName: 'bds-switch',
    elementClass: BdsSwitchElement,
    react: React,
    events: { onBdsChange: 'bdsChange' },
    defineCustomElement: defineBdsSwitch,
    transformTag
});
export const BdsTab = createComponent({
    tagName: 'bds-tab',
    elementClass: BdsTabElement,
    react: React,
    events: { onBdsTabChange: 'bdsTabChange' },
    defineCustomElement: defineBdsTab,
    transformTag
});
export const BdsTabGroup = createComponent({
    tagName: 'bds-tab-group',
    elementClass: BdsTabGroupElement,
    react: React,
    events: {
        onBdsTabChange: 'bdsTabChange',
        onBdsTabDisabled: 'bdsTabDisabled'
    },
    defineCustomElement: defineBdsTabGroup,
    transformTag
});
export const BdsTabItem = createComponent({
    tagName: 'bds-tab-item',
    elementClass: BdsTabItemElement,
    react: React,
    events: { onTabDisabled: 'tabDisabled' },
    defineCustomElement: defineBdsTabItem,
    transformTag
});
export const BdsTabPanel = createComponent({
    tagName: 'bds-tab-panel',
    elementClass: BdsTabPanelElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTabPanel,
    transformTag
});
export const BdsTable = createComponent({
    tagName: 'bds-table',
    elementClass: BdsTableElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTable,
    transformTag
});
export const BdsTableBody = createComponent({
    tagName: 'bds-table-body',
    elementClass: BdsTableBodyElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTableBody,
    transformTag
});
export const BdsTableCell = createComponent({
    tagName: 'bds-table-cell',
    elementClass: BdsTableCellElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTableCell,
    transformTag
});
export const BdsTableHeader = createComponent({
    tagName: 'bds-table-header',
    elementClass: BdsTableHeaderElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTableHeader,
    transformTag
});
export const BdsTableRow = createComponent({
    tagName: 'bds-table-row',
    elementClass: BdsTableRowElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTableRow,
    transformTag
});
export const BdsTableTh = createComponent({
    tagName: 'bds-table-th',
    elementClass: BdsTableThElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTableTh,
    transformTag
});
export const BdsTabs = createComponent({
    tagName: 'bds-tabs',
    elementClass: BdsTabsElement,
    react: React,
    events: {
        onScrollButtonClick: 'scrollButtonClick',
        onBdsTabInit: 'bdsTabInit'
    },
    defineCustomElement: defineBdsTabs,
    transformTag
});
export const BdsTestComponent = createComponent({
    tagName: 'bds-test-component',
    elementClass: BdsTestComponentElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTestComponent,
    transformTag
});
export const BdsThemeProvider = createComponent({
    tagName: 'bds-theme-provider',
    elementClass: BdsThemeProviderElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsThemeProvider,
    transformTag
});
export const BdsToast = createComponent({
    tagName: 'bds-toast',
    elementClass: BdsToastElement,
    react: React,
    events: { onToastButtonClick: 'toastButtonClick' },
    defineCustomElement: defineBdsToast,
    transformTag
});
export const BdsToastContainer = createComponent({
    tagName: 'bds-toast-container',
    elementClass: BdsToastContainerElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsToastContainer,
    transformTag
});
export const BdsTooltip = createComponent({
    tagName: 'bds-tooltip',
    elementClass: BdsTooltipElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTooltip,
    transformTag
});
export const BdsTypo = createComponent({
    tagName: 'bds-typo',
    elementClass: BdsTypoElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsTypo,
    transformTag
});
export const BdsUpload = createComponent({
    tagName: 'bds-upload',
    elementClass: BdsUploadElement,
    react: React,
    events: {
        onBdsUploadDelete: 'bdsUploadDelete',
        onBdsUploadChange: 'bdsUploadChange'
    },
    defineCustomElement: defineBdsUpload,
    transformTag
});
export const BdsWarning = createComponent({
    tagName: 'bds-warning',
    elementClass: BdsWarningElement,
    react: React,
    events: {},
    defineCustomElement: defineBdsWarning,
    transformTag
});
export const UaiAccordion = createComponent({
    tagName: 'uai-accordion',
    elementClass: UaiAccordionElement,
    react: React,
    events: {
        onUaiToggle: 'uaiToggle',
        onUaiAccordionOpen: 'uaiAccordionOpen',
        onUaiAccordionClose: 'uaiAccordionClose'
    },
    defineCustomElement: defineUaiAccordion,
    transformTag
});
export const UaiAccordionBody = createComponent({
    tagName: 'uai-accordion-body',
    elementClass: UaiAccordionBodyElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiAccordionBody,
    transformTag
});
export const UaiAccordionGroup = createComponent({
    tagName: 'uai-accordion-group',
    elementClass: UaiAccordionGroupElement,
    react: React,
    events: {
        onUaiAccordionCloseAll: 'uaiAccordionCloseAll',
        onUaiAccordionOpenAll: 'uaiAccordionOpenAll'
    },
    defineCustomElement: defineUaiAccordionGroup,
    transformTag
});
export const UaiAccordionHeader = createComponent({
    tagName: 'uai-accordion-header',
    elementClass: UaiAccordionHeaderElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiAccordionHeader,
    transformTag
});
export const UaiActionBar = createComponent({
    tagName: 'uai-action-bar',
    elementClass: UaiActionBarElement,
    react: React,
    events: {
        onUaiCancel: 'uaiCancel',
        onUaiSecondaryAction: 'uaiSecondaryAction',
        onUaiPrimaryAction: 'uaiPrimaryAction'
    },
    defineCustomElement: defineUaiActionBar,
    transformTag
});
export const UaiAutocomplete = createComponent({
    tagName: 'uai-autocomplete',
    elementClass: UaiAutocompleteElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiSelectedChange: 'uaiSelectedChange',
        onUaiMultiselectedChange: 'uaiMultiselectedChange',
        onUaiInput: 'uaiInput',
        onUaiCancel: 'uaiCancel',
        onUaiFocus: 'uaiFocus',
        onUaiBlur: 'uaiBlur'
    },
    defineCustomElement: defineUaiAutocomplete,
    transformTag
});
export const UaiAvatar = createComponent({
    tagName: 'uai-avatar',
    elementClass: UaiAvatarElement,
    react: React,
    events: {
        onUaiClickAvatar: 'uaiClickAvatar',
        onUaiImageUpload: 'uaiImageUpload'
    },
    defineCustomElement: defineUaiAvatar,
    transformTag
});
export const UaiAvatarGroup = createComponent({
    tagName: 'uai-avatar-group',
    elementClass: UaiAvatarGroupElement,
    react: React,
    events: { onUaiClickAvatarGroup: 'uaiClickAvatarGroup' },
    defineCustomElement: defineUaiAvatarGroup,
    transformTag
});
export const UaiBadge = createComponent({
    tagName: 'uai-badge',
    elementClass: UaiBadgeElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiBadge,
    transformTag
});
export const UaiBanner = createComponent({
    tagName: 'uai-banner',
    elementClass: UaiBannerElement,
    react: React,
    events: { onUaiBannerClose: 'uaiBannerClose' },
    defineCustomElement: defineUaiBanner,
    transformTag
});
export const UaiBarChart = createComponent({
    tagName: 'uai-bar-chart',
    elementClass: UaiBarChartElement,
    react: React,
    events: {
        onUaiBarHover: 'uaiBarHover',
        onUaiBarClick: 'uaiBarClick'
    },
    defineCustomElement: defineUaiBarChart,
    transformTag
});
export const UaiBreadcrumb = createComponent({
    tagName: 'uai-breadcrumb',
    elementClass: UaiBreadcrumbElement,
    react: React,
    events: {
        onUaiBreadcrumbItemClick: 'uaiBreadcrumbItemClick',
        onUaiBreadcrumbItemEdit: 'uaiBreadcrumbItemEdit'
    },
    defineCustomElement: defineUaiBreadcrumb,
    transformTag
});
export const UaiButton = createComponent({
    tagName: 'uai-button',
    elementClass: UaiButtonElement,
    react: React,
    events: { onUaiClick: 'uaiClick' },
    defineCustomElement: defineUaiButton,
    transformTag
});
export const UaiButtonGroup = createComponent({
    tagName: 'uai-button-group',
    elementClass: UaiButtonGroupElement,
    react: React,
    events: { onUaiButtonSelected: 'uaiButtonSelected' },
    defineCustomElement: defineUaiButtonGroup,
    transformTag
});
export const UaiCard = createComponent({
    tagName: 'uai-card',
    elementClass: UaiCardElement,
    react: React,
    events: { onUaiClick: 'uaiClick' },
    defineCustomElement: defineUaiCard,
    transformTag
});
export const UaiCardBody = createComponent({
    tagName: 'uai-card-body',
    elementClass: UaiCardBodyElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiCardBody,
    transformTag
});
export const UaiCardFooter = createComponent({
    tagName: 'uai-card-footer',
    elementClass: UaiCardFooterElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiCardFooter,
    transformTag
});
export const UaiCardHeader = createComponent({
    tagName: 'uai-card-header',
    elementClass: UaiCardHeaderElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiCardHeader,
    transformTag
});
export const UaiCardSubtitle = createComponent({
    tagName: 'uai-card-subtitle',
    elementClass: UaiCardSubtitleElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiCardSubtitle,
    transformTag
});
export const UaiCardTitle = createComponent({
    tagName: 'uai-card-title',
    elementClass: UaiCardTitleElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiCardTitle,
    transformTag
});
export const UaiCheckbox = createComponent({
    tagName: 'uai-checkbox',
    elementClass: UaiCheckboxElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiInput: 'uaiInput'
    },
    defineCustomElement: defineUaiCheckbox,
    transformTag
});
export const UaiChipTag = createComponent({
    tagName: 'uai-chip-tag',
    elementClass: UaiChipTagElement,
    react: React,
    events: { onUaiClick: 'uaiClick' },
    defineCustomElement: defineUaiChipTag,
    transformTag
});
export const UaiDatepicker = createComponent({
    tagName: 'uai-datepicker',
    elementClass: UaiDatepickerElement,
    react: React,
    events: {
        onUaiStartDate: 'uaiStartDate',
        onUaiEndDate: 'uaiEndDate',
        onUaiConcludeDatepicker: 'uaiConcludeDatepicker',
        onUaiEmptyConcludeDatepicker: 'uaiEmptyConcludeDatepicker'
    },
    defineCustomElement: defineUaiDatepicker,
    transformTag
});
export const UaiDialog = createComponent({
    tagName: 'uai-dialog',
    elementClass: UaiDialogElement,
    react: React,
    events: { onUaiDialogChanged: 'uaiDialogChanged' },
    defineCustomElement: defineUaiDialog,
    transformTag
});
export const UaiDivider = createComponent({
    tagName: 'uai-divider',
    elementClass: UaiDividerElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiDivider,
    transformTag
});
export const UaiDropdown = createComponent({
    tagName: 'uai-dropdown',
    elementClass: UaiDropdownElement,
    react: React,
    events: { onUaiToggle: 'uaiToggle' },
    defineCustomElement: defineUaiDropdown,
    transformTag
});
export const UaiEmoji = createComponent({
    tagName: 'uai-emoji',
    elementClass: UaiEmojiElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiEmoji,
    transformTag
});
export const UaiEmptyState = createComponent({
    tagName: 'uai-empty-state',
    elementClass: UaiEmptyStateElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiEmptyState,
    transformTag
});
export const UaiFilterBar = createComponent({
    tagName: 'uai-filter-bar',
    elementClass: UaiFilterBarElement,
    react: React,
    events: {
        onUaiPeriodChange: 'uaiPeriodChange',
        onUaiSearchChange: 'uaiSearchChange',
        onUaiFilterChange: 'uaiFilterChange',
        onUaiFilterOpenChange: 'uaiFilterOpenChange'
    },
    defineCustomElement: defineUaiFilterBar,
    transformTag
});
export const UaiGrid = createComponent({
    tagName: 'uai-grid',
    elementClass: UaiGridElement,
    react: React,
    events: {
        onUaiAddClick: 'uaiAddClick',
        onUaiReorder: 'uaiReorder'
    },
    defineCustomElement: defineUaiGrid,
    transformTag
});
export const UaiIcon = createComponent({
    tagName: 'uai-icon',
    elementClass: UaiIconElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiIcon,
    transformTag
});
export const UaiIconBox = createComponent({
    tagName: 'uai-icon-box',
    elementClass: UaiIconBoxElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiIconBox,
    transformTag
});
export const UaiIconButton = createComponent({
    tagName: 'uai-icon-button',
    elementClass: UaiIconButtonElement,
    react: React,
    events: { onUaiClick: 'uaiClick' },
    defineCustomElement: defineUaiIconButton,
    transformTag
});
export const UaiIllustration = createComponent({
    tagName: 'uai-illustration',
    elementClass: UaiIllustrationElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiIllustration,
    transformTag
});
export const UaiImage = createComponent({
    tagName: 'uai-image',
    elementClass: UaiImageElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiImage,
    transformTag
});
export const UaiInput = createComponent({
    tagName: 'uai-input',
    elementClass: UaiInputElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiInput: 'uaiInput',
        onUaiOnBlur: 'uaiOnBlur',
        onUaiFocus: 'uaiFocus',
        onUaiSubmit: 'uaiSubmit',
        onUaiPatternValidation: 'uaiPatternValidation',
        onUaiKeyDownBackspace: 'uaiKeyDownBackspace'
    },
    defineCustomElement: defineUaiInput,
    transformTag
});
export const UaiInputChips = createComponent({
    tagName: 'uai-input-chips',
    elementClass: UaiInputChipsElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiChangeChips: 'uaiChangeChips',
        onUaiInputChipsFocus: 'uaiInputChipsFocus',
        onUaiBlur: 'uaiBlur',
        onUaiInputChipsInput: 'uaiInputChipsInput',
        onUaiExtendedQuantityInput: 'uaiExtendedQuantityInput',
        onUaiSubmit: 'uaiSubmit'
    },
    defineCustomElement: defineUaiInputChips,
    transformTag
});
export const UaiInputDate = createComponent({
    tagName: 'uai-input-date',
    elementClass: UaiInputDateElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiInput: 'uaiInput',
        onUaiFocus: 'uaiFocus',
        onUaiOnBlur: 'uaiOnBlur'
    },
    defineCustomElement: defineUaiInputDate,
    transformTag
});
export const UaiInputEditable = createComponent({
    tagName: 'uai-input-editable',
    elementClass: UaiInputEditableElement,
    react: React,
    events: {
        onUaiInputEditableSave: 'uaiInputEditableSave',
        onUaiChange: 'uaiChange',
        onUaiInput: 'uaiInput',
        onUaiCancel: 'uaiCancel',
        onUaiFocus: 'uaiFocus',
        onUaiBlur: 'uaiBlur'
    },
    defineCustomElement: defineUaiInputEditable,
    transformTag
});
export const UaiInputPassword = createComponent({
    tagName: 'uai-input-password',
    elementClass: UaiInputPasswordElement,
    react: React,
    events: {
        onUaiInputPasswordChange: 'uaiInputPasswordChange',
        onUaiInputPasswordInput: 'uaiInputPasswordInput',
        onUaiInputPasswordBlur: 'uaiInputPasswordBlur',
        onUaiInputPasswordFocus: 'uaiInputPasswordFocus',
        onUaiInputPasswordSubmit: 'uaiInputPasswordSubmit',
        onUaiKeyDownBackspace: 'uaiKeyDownBackspace'
    },
    defineCustomElement: defineUaiInputPassword,
    transformTag
});
export const UaiInputPhone = createComponent({
    tagName: 'uai-input-phone',
    elementClass: UaiInputPhoneElement,
    react: React,
    events: {
        onUaiPhoneNumberChange: 'uaiPhoneNumberChange',
        onUaiInput: 'uaiInput',
        onUaiCancel: 'uaiCancel',
        onUaiFocus: 'uaiFocus',
        onUaiBlur: 'uaiBlur'
    },
    defineCustomElement: defineUaiInputPhone,
    transformTag
});
export const UaiInputTime = createComponent({
    tagName: 'uai-input-time',
    elementClass: UaiInputTimeElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiInput: 'uaiInput',
        onUaiFocus: 'uaiFocus',
        onUaiOnBlur: 'uaiOnBlur'
    },
    defineCustomElement: defineUaiInputTime,
    transformTag
});
export const UaiLineChart = createComponent({
    tagName: 'uai-line-chart',
    elementClass: UaiLineChartElement,
    react: React,
    events: { onUaiPointHover: 'uaiPointHover' },
    defineCustomElement: defineUaiLineChart,
    transformTag
});
export const UaiList = createComponent({
    tagName: 'uai-list',
    elementClass: UaiListElement,
    react: React,
    events: {
        onUaiListCheckboxChange: 'uaiListCheckboxChange',
        onUaiListRadioChange: 'uaiListRadioChange',
        onUaiListSwitchChange: 'uaiListSwitchChange',
        onUaiClickActionsButtons: 'uaiClickActionsButtons',
        onUaiClickActionsButton: 'uaiClickActionsButton'
    },
    defineCustomElement: defineUaiList,
    transformTag
});
export const UaiListItem = createComponent({
    tagName: 'uai-list-item',
    elementClass: UaiListItemElement,
    react: React,
    events: {
        onUaiChecked: 'uaiChecked',
        onUaiClickActionButtom: 'uaiClickActionButtom',
        onUaiClickActionButton: 'uaiClickActionButton'
    },
    defineCustomElement: defineUaiListItem,
    transformTag
});
export const UaiListItemContent = createComponent({
    tagName: 'uai-list-item-content',
    elementClass: UaiListItemContentElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiListItemContent,
    transformTag
});
export const UaiLogo = createComponent({
    tagName: 'uai-logo',
    elementClass: UaiLogoElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiLogo,
    transformTag
});
export const UaiModal = createComponent({
    tagName: 'uai-modal',
    elementClass: UaiModalElement,
    react: React,
    events: { onUaiModalChanged: 'uaiModalChanged' },
    defineCustomElement: defineUaiModal,
    transformTag
});
export const UaiModalAction = createComponent({
    tagName: 'uai-modal-action',
    elementClass: UaiModalActionElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiModalAction,
    transformTag
});
export const UaiModalCloseButton = createComponent({
    tagName: 'uai-modal-close-button',
    elementClass: UaiModalCloseButtonElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiModalCloseButton,
    transformTag
});
export const UaiNavTree = createComponent({
    tagName: 'uai-nav-tree',
    elementClass: UaiNavTreeElement,
    react: React,
    events: { onUaiToogleChange: 'uaiToogleChange' },
    defineCustomElement: defineUaiNavTree,
    transformTag
});
export const UaiNavTreeGroup = createComponent({
    tagName: 'uai-nav-tree-group',
    elementClass: UaiNavTreeGroupElement,
    react: React,
    events: {
        onUaiNavTreeGroupCloseAll: 'uaiNavTreeGroupCloseAll',
        onUaiNavTreeGroupOpenAll: 'uaiNavTreeGroupOpenAll'
    },
    defineCustomElement: defineUaiNavTreeGroup,
    transformTag
});
export const UaiNavTreeItem = createComponent({
    tagName: 'uai-nav-tree-item',
    elementClass: UaiNavTreeItemElement,
    react: React,
    events: { onUaiToogleChange: 'uaiToogleChange' },
    defineCustomElement: defineUaiNavTreeItem,
    transformTag
});
export const UaiNavbar = createComponent({
    tagName: 'uai-navbar',
    elementClass: UaiNavbarElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiNavbar,
    transformTag
});
export const UaiNavbarContent = createComponent({
    tagName: 'uai-navbar-content',
    elementClass: UaiNavbarContentElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiNavbarContent,
    transformTag
});
export const UaiPageHeader = createComponent({
    tagName: 'uai-page-header',
    elementClass: UaiPageHeaderElement,
    react: React,
    events: {
        onUaiBreadcrumbItemClick: 'uaiBreadcrumbItemClick',
        onUaiBreadcrumbItemEdit: 'uaiBreadcrumbItemEdit'
    },
    defineCustomElement: defineUaiPageHeader,
    transformTag
});
export const UaiPagination = createComponent({
    tagName: 'uai-pagination',
    elementClass: UaiPaginationElement,
    react: React,
    events: {
        onUaiPaginationChange: 'uaiPaginationChange',
        onUaiPageSizeChange: 'uaiPageSizeChange'
    },
    defineCustomElement: defineUaiPagination,
    transformTag
});
export const UaiPaper = createComponent({
    tagName: 'uai-paper',
    elementClass: UaiPaperElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiPaper,
    transformTag
});
export const UaiProgressBar = createComponent({
    tagName: 'uai-progress-bar',
    elementClass: UaiProgressBarElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiProgressBar,
    transformTag
});
export const UaiRadio = createComponent({
    tagName: 'uai-radio',
    elementClass: UaiRadioElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiClickChange: 'uaiClickChange'
    },
    defineCustomElement: defineUaiRadio,
    transformTag
});
export const UaiRadioGroup = createComponent({
    tagName: 'uai-radio-group',
    elementClass: UaiRadioGroupElement,
    react: React,
    events: { onUaiRadioGroupChange: 'uaiRadioGroupChange' },
    defineCustomElement: defineUaiRadioGroup,
    transformTag
});
export const UaiRichText = createComponent({
    tagName: 'uai-rich-text',
    elementClass: UaiRichTextElement,
    react: React,
    events: {
        onUaiInput: 'uaiInput',
        onUaiChange: 'uaiChange',
        onUaiFocus: 'uaiFocus',
        onUaiBlur: 'uaiBlur'
    },
    defineCustomElement: defineUaiRichText,
    transformTag
});
export const UaiSectionTitle = createComponent({
    tagName: 'uai-section-title',
    elementClass: UaiSectionTitleElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiSectionTitle,
    transformTag
});
export const UaiSelect = createComponent({
    tagName: 'uai-select',
    elementClass: UaiSelectElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiCancel: 'uaiCancel',
        onUaiFocus: 'uaiFocus',
        onUaiBlur: 'uaiBlur'
    },
    defineCustomElement: defineUaiSelect,
    transformTag
});
export const UaiSelectChips = createComponent({
    tagName: 'uai-select-chips',
    elementClass: UaiSelectChipsElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiChangeChips: 'uaiChangeChips',
        onUaiCancel: 'uaiCancel',
        onUaiFocus: 'uaiFocus',
        onUaiBlur: 'uaiBlur',
        onUaiSelectChipsInput: 'uaiSelectChipsInput',
        onUaiSubmit: 'uaiSubmit'
    },
    defineCustomElement: defineUaiSelectChips,
    transformTag
});
export const UaiSelectOption = createComponent({
    tagName: 'uai-select-option',
    elementClass: UaiSelectOptionElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiSelectOption,
    transformTag
});
export const UaiSkeleton = createComponent({
    tagName: 'uai-skeleton',
    elementClass: UaiSkeletonElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiSkeleton,
    transformTag
});
export const UaiSlider = createComponent({
    tagName: 'uai-slider',
    elementClass: UaiSliderElement,
    react: React,
    events: { onUaiChange: 'uaiChange' },
    defineCustomElement: defineUaiSlider,
    transformTag
});
export const UaiSparkline = createComponent({
    tagName: 'uai-sparkline',
    elementClass: UaiSparklineElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiSparkline,
    transformTag
});
export const UaiSpinner = createComponent({
    tagName: 'uai-spinner',
    elementClass: UaiSpinnerElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiSpinner,
    transformTag
});
export const UaiStep = createComponent({
    tagName: 'uai-step',
    elementClass: UaiStepElement,
    react: React,
    events: { onUaiStepSelect: 'uaiStepSelect' },
    defineCustomElement: defineUaiStep,
    transformTag
});
export const UaiStepper = createComponent({
    tagName: 'uai-stepper',
    elementClass: UaiStepperElement,
    react: React,
    events: { onUaiStepChange: 'uaiStepChange' },
    defineCustomElement: defineUaiStepper,
    transformTag
});
export const UaiSwitch = createComponent({
    tagName: 'uai-switch',
    elementClass: UaiSwitchElement,
    react: React,
    events: { onUaiChange: 'uaiChange' },
    defineCustomElement: defineUaiSwitch,
    transformTag
});
export const UaiTabGroup = createComponent({
    tagName: 'uai-tab-group',
    elementClass: UaiTabGroupElement,
    react: React,
    events: {
        onUaiTabChange: 'uaiTabChange',
        onUaiTabDisabled: 'uaiTabDisabled'
    },
    defineCustomElement: defineUaiTabGroup,
    transformTag
});
export const UaiTabItem = createComponent({
    tagName: 'uai-tab-item',
    elementClass: UaiTabItemElement,
    react: React,
    events: { onUaiDisabled: 'uaiDisabled' },
    defineCustomElement: defineUaiTabItem,
    transformTag
});
export const UaiTable = createComponent({
    tagName: 'uai-table',
    elementClass: UaiTableElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiTable,
    transformTag
});
export const UaiTableBody = createComponent({
    tagName: 'uai-table-body',
    elementClass: UaiTableBodyElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiTableBody,
    transformTag
});
export const UaiTableCell = createComponent({
    tagName: 'uai-table-cell',
    elementClass: UaiTableCellElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiTableCell,
    transformTag
});
export const UaiTableHeader = createComponent({
    tagName: 'uai-table-header',
    elementClass: UaiTableHeaderElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiTableHeader,
    transformTag
});
export const UaiTableRow = createComponent({
    tagName: 'uai-table-row',
    elementClass: UaiTableRowElement,
    react: React,
    events: { onUaiRowClick: 'uaiRowClick' },
    defineCustomElement: defineUaiTableRow,
    transformTag
});
export const UaiTableTh = createComponent({
    tagName: 'uai-table-th',
    elementClass: UaiTableThElement,
    react: React,
    events: { onUaiTableSort: 'uaiTableSort' },
    defineCustomElement: defineUaiTableTh,
    transformTag
});
export const UaiTextarea = createComponent({
    tagName: 'uai-textarea',
    elementClass: UaiTextareaElement,
    react: React,
    events: {
        onUaiChange: 'uaiChange',
        onUaiInput: 'uaiInput',
        onUaiOnBlur: 'uaiOnBlur',
        onUaiFocus: 'uaiFocus',
        onUaiSubmit: 'uaiSubmit',
        onUaiPatternValidation: 'uaiPatternValidation',
        onUaiKeyDownBackspace: 'uaiKeyDownBackspace'
    },
    defineCustomElement: defineUaiTextarea,
    transformTag
});
export const UaiTextareaChat = createComponent({
    tagName: 'uai-textarea-chat',
    elementClass: UaiTextareaChatElement,
    react: React,
    events: {
        onUaiInput: 'uaiInput',
        onUaiSubmit: 'uaiSubmit'
    },
    defineCustomElement: defineUaiTextareaChat,
    transformTag
});
export const UaiThemeProvider = createComponent({
    tagName: 'uai-theme-provider',
    elementClass: UaiThemeProviderElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiThemeProvider,
    transformTag
});
export const UaiToast = createComponent({
    tagName: 'uai-toast',
    elementClass: UaiToastElement,
    react: React,
    events: {
        onUaiToastOpen: 'uaiToastOpen',
        onUaiToastClose: 'uaiToastClose',
        onUaiToastAction: 'uaiToastAction'
    },
    defineCustomElement: defineUaiToast,
    transformTag
});
export const UaiToastContainer = createComponent({
    tagName: 'uai-toast-container',
    elementClass: UaiToastContainerElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiToastContainer,
    transformTag
});
export const UaiTooltip = createComponent({
    tagName: 'uai-tooltip',
    elementClass: UaiTooltipElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiTooltip,
    transformTag
});
export const UaiTypo = createComponent({
    tagName: 'uai-typo',
    elementClass: UaiTypoElement,
    react: React,
    events: {},
    defineCustomElement: defineUaiTypo,
    transformTag
});
export const UaiUpload = createComponent({
    tagName: 'uai-upload',
    elementClass: UaiUploadElement,
    react: React,
    events: {
        onUaiUploadChange: 'uaiUploadChange',
        onUaiUploadDelete: 'uaiUploadDelete'
    },
    defineCustomElement: defineUaiUpload,
    transformTag
});
//# sourceMappingURL=components.js.map
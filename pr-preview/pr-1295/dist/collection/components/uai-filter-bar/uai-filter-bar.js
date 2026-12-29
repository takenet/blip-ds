import { Host, h } from "@stencil/core";
import { UaiOverlay } from "../../utils/uai-overlay";
import { warnLegacyValue } from "../../utils/deprecation";
const FILTER_I18N = {
    pt_BR: {
        periodGroupLabel: 'Período',
        searchPlaceholder: 'Buscar',
        filterButton: 'Filtrar',
        panelTitle: 'Filtrar',
        backLabel: 'Voltar para categorias',
        clearAll: 'Limpar tudo',
        clearCategory: 'Limpar',
        apply: 'Aplicar',
        emptyOptions: 'Nenhuma opção encontrada',
        editChip: (label) => `Editar filtro ${label}`,
        removeChip: (label) => `Remover filtro ${label}`,
        periods: [
            { id: 'custom', label: 'Personalizado', icon: 'calendar' },
            { id: 'yesterday', label: 'Ontem' },
            { id: 'today', label: 'Hoje' },
            { id: '7d', label: '7 dias' },
            { id: '15d', label: '15 dias' },
            { id: '30d', label: '30 dias' },
        ],
    },
    en_US: {
        periodGroupLabel: 'Period',
        searchPlaceholder: 'Search',
        filterButton: 'Filter',
        panelTitle: 'Filter',
        backLabel: 'Back to categories',
        clearAll: 'Clear all',
        clearCategory: 'Clear',
        apply: 'Apply',
        emptyOptions: 'No options found',
        editChip: (label) => `Edit filter ${label}`,
        removeChip: (label) => `Remove filter ${label}`,
        periods: [
            { id: 'custom', label: 'Custom', icon: 'calendar' },
            { id: 'yesterday', label: 'Yesterday' },
            { id: 'today', label: 'Today' },
            { id: '7d', label: '7 days' },
            { id: '15d', label: '15 days' },
            { id: '30d', label: '30 days' },
        ],
    },
    es_ES: {
        periodGroupLabel: 'Período',
        searchPlaceholder: 'Buscar',
        filterButton: 'Filtrar',
        panelTitle: 'Filtrar',
        backLabel: 'Volver a categorías',
        clearAll: 'Limpiar todo',
        clearCategory: 'Limpiar',
        apply: 'Aplicar',
        emptyOptions: 'No se encontraron opciones',
        editChip: (label) => `Editar filtro ${label}`,
        removeChip: (label) => `Quitar filtro ${label}`,
        periods: [
            { id: 'custom', label: 'Personalizado', icon: 'calendar' },
            { id: 'yesterday', label: 'Ayer' },
            { id: 'today', label: 'Hoy' },
            { id: '7d', label: '7 días' },
            { id: '15d', label: '15 días' },
            { id: '30d', label: '30 días' },
        ],
    },
};
function parseJsonOrValue(raw, fallback) {
    if (raw === undefined || raw === null)
        return fallback;
    if (typeof raw !== 'string')
        return raw;
    if (!raw.trim())
        return fallback;
    try {
        return JSON.parse(raw);
    }
    catch (_a) {
        return fallback;
    }
}
function normalizeOption(opt) {
    return typeof opt === 'string' ? { value: opt, label: opt } : opt;
}
/**
 * Composite analytical filter toolbar combining period presets, quick search, active filter chips, and a two-level category popover.
 * Use at the top of analytical pages and dashboards; pair with `UaiCard`, `UaiLineChart`, and `UaiBarChart`;
 * avoid embedding backend requests directly inside the toolbar.
 *
 * @slot period - Optional custom period selector replacing the default segmented presets.
 * @slot search - Optional custom search control replacing the built-in `uai-input`.
 * @slot chips - Optional additional chips displayed next to applied category chips.
 * @slot actions - Optional trailing controls displayed after the filter trigger.
 * @part bar - The main filter toolbar surface.
 * @part periods - The segmented period preset group.
 * @part search - The search control container.
 * @part panel - The floating two-level filter popover panel.
 */
export class UaiFilterBar {
    constructor() {
        this.isOpen = false;
        this.activeCategoryId = null;
        this.optionQuery = '';
        this.pendingValues = [];
        this.internalFilters = {};
        /**
         * Shows or hides the segmented period preset group.
         * Use `false` when the page has no temporal dimension; pair with `periods`; avoid hiding both periods, search, and filters simultaneously.
         */
        this.showPeriods = true;
        /**
         * Identifier of the currently selected period preset.
         * Use in controlled or uncontrolled mode; pair with `onUaiPeriodChange`; avoid ids absent from `periods`.
         */
        this.selectedPeriod = '7d';
        /**
         * Shows or hides the built-in quick search input.
         * Use `true` to filter metrics or items by text; pair with `searchValue` and `onUaiSearchChange`; avoid duplicating another page-level search right below.
         */
        this.showSearch = true;
        /**
         * Current text value of the quick search input.
         * Use in controlled flows; pair with `onUaiSearchChange`; avoid mutating without updating consumer state.
         */
        this.searchValue = '';
        /**
         * Placeholder override for the quick search input.
         * Use to specify what can be searched (for example campaigns or flows); pair with `language`; avoid long instructions.
         */
        this.searchPlaceholder = '';
        /**
         * Filter categories and options displayed in the two-level popover, as an array or JSON string.
         * Use to let people filter by dimensions such as channel or campaign; pair with `appliedFilters` and `onUaiFilterChange`; avoid empty option lists.
         */
        this.categories = [];
        /**
         * Map of category ids to selected option values, as an object or JSON string.
         * Use to control or seed active filters; pair with `categories` and `onUaiFilterChange`; avoid unknown category keys.
         */
        this.appliedFilters = {};
        /**
         * Shows or hides the trailing filter button.
         * Use `false` when only period and search are needed; pair with `categories`; avoid hiding when `categories` are provided.
         */
        this.showFilterButton = true;
        /**
         * Label override for the filter trigger button.
         * Use concise verbs; pair with `language`; avoid icon-only triggers when space allows text.
         */
        this.filterButtonLabel = '';
        /**
         * Locale for built-in labels and default period presets (`pt_BR`, `en_US`, `es_ES`).
         * Use to match the application language; pair with label override props when needed; avoid mixing locales.
         */
        this.language = 'pt_BR';
        /**
         * Automation selector applied to the toolbar container.
         * Use in automated tests; pair with semantic role queries; avoid styling by this attribute.
         */
        this.dataTest = null;
        this.pendingFocus = null;
        this.goBackToCategories = () => {
            const previousId = this.activeCategoryId;
            this.activeCategoryId = null;
            this.optionQuery = '';
            if (previousId) {
                this.pendingFocus = { type: 'category-row', categoryId: previousId };
            }
        };
        // uaiChange is composed: without this it would reach the listeners of the filter bar, which only reports
        // uaiFilterChange when the selection is applied.
        this.onOptionChange = (value) => (event) => {
            event.stopPropagation();
            this.togglePendingOption(value);
        };
        // The whole row is a target, not only the checkbox and its label. Clicks on the checkbox come through uaiChange.
        this.onOptionRowClick = (value) => (event) => {
            if (event.target === event.currentTarget)
                this.togglePendingOption(value);
        };
        this.applyActiveCategory = () => {
            var _a;
            if (!this.activeCategoryId)
                return;
            const next = Object.assign({}, this.internalFilters);
            if (this.pendingValues.length > 0) {
                next[this.activeCategoryId] = [...this.pendingValues];
            }
            else {
                delete next[this.activeCategoryId];
            }
            this.internalFilters = next;
            this.uaiFilterChange.emit({ filters: Object.assign({}, next) });
            (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.close('api');
            this.focusAnchor();
        };
        this.clearActiveCategoryPending = () => {
            this.pendingValues = [];
        };
        this.clearAllFilters = () => {
            var _a;
            this.internalFilters = {};
            this.pendingValues = [];
            this.uaiFilterChange.emit({ filters: {} });
            (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.close('api');
            this.focusAnchor();
        };
        this.handleSearchInput = (event) => {
            var _a;
            const customDetail = event.detail;
            const targetValue = (_a = event.target) === null || _a === void 0 ? void 0 : _a.value;
            const nextValue = (customDetail === null || customDetail === void 0 ? void 0 : customDetail.value) !== undefined ? customDetail.value : targetValue !== null && targetValue !== void 0 ? targetValue : '';
            this.searchValue = nextValue;
            this.uaiSearchChange.emit({ value: nextValue });
        };
    }
    onAppliedFiltersChange() {
        this.syncInternalFilters();
    }
    onShowFilterButtonChange() {
        if (this.overlay && this.overlayTriggerEl && !this.overlayTriggerEl.isConnected) {
            this.overlay.destroy();
            this.overlay = undefined;
            this.overlayTriggerEl = undefined;
        }
    }
    componentWillLoad() {
        this.syncInternalFilters();
    }
    componentDidLoad() {
        this.setupOverlay();
    }
    componentDidRender() {
        var _a;
        if (this.isOpen) {
            (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.update();
        }
        this.flushPendingFocus();
    }
    disconnectedCallback() {
        var _a;
        (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.destroy();
        this.overlay = undefined;
        this.overlayTriggerEl = undefined;
    }
    /** Opens the filter category popover anchored to the filter trigger. Use for programmatic focus flows; pair with `close()`; avoid opening when `categories` is empty. */
    async open() {
        this.openPopover(null, this.resolveOverlayAnchor());
    }
    /** Closes the filter category popover if open. Use to dismiss programmatically; pair with `open()`; avoid skipping focus restoration on keyboard flows. */
    async close() {
        var _a;
        (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.close('api');
    }
    resolveLanguage() {
        if (this.language === 'pt_BR' || this.language === 'en_US' || this.language === 'es_ES') {
            return this.language;
        }
        warnLegacyValue('uai-filter-bar', 'language', this.language, 'pt_BR');
        return 'pt_BR';
    }
    syncInternalFilters() {
        const parsed = parseJsonOrValue(this.appliedFilters, {});
        const next = {};
        if (parsed && typeof parsed === 'object') {
            Object.entries(parsed).forEach(([key, values]) => {
                if (Array.isArray(values) && values.length > 0) {
                    next[key] = [...values];
                }
            });
        }
        this.internalFilters = next;
    }
    get parsedCategories() {
        const list = parseJsonOrValue(this.categories, []);
        return Array.isArray(list) ? list : [];
    }
    get resolvedPeriods() {
        const i18n = FILTER_I18N[this.resolveLanguage()];
        if (this.periods === undefined || this.periods === null)
            return i18n.periods;
        const parsed = parseJsonOrValue(this.periods, i18n.periods);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : i18n.periods;
    }
    resolveOverlayAnchor(preferred) {
        if (preferred && preferred.isConnected)
            return preferred;
        if (this.triggerWrapRef && this.triggerWrapRef.isConnected)
            return this.triggerWrapRef;
        return this.barRef;
    }
    setupOverlay(anchor) {
        const trigger = this.resolveOverlayAnchor(anchor);
        if (!trigger || !this.panelRef)
            return;
        if (this.overlay && this.overlayTriggerEl === trigger)
            return;
        if (this.overlay) {
            this.overlay.destroy();
            this.overlay = undefined;
        }
        this.overlayTriggerEl = trigger;
        this.overlay = new UaiOverlay({
            trigger,
            panel: this.panelRef,
            onClose: (reason) => {
                this.isOpen = false;
                this.activeCategoryId = null;
                this.optionQuery = '';
                this.pendingValues = [];
                this.uaiFilterOpenChange.emit({ open: false });
                if (reason === 'escape') {
                    this.focusAnchor();
                }
            },
        });
    }
    focusAnchor() {
        var _a, _b, _c, _d, _e, _f;
        if (this.activeAnchorEl && this.activeAnchorEl.isConnected && this.activeAnchorEl !== this.triggerWrapRef && this.activeAnchorEl !== this.barRef) {
            (_b = (_a = this.activeAnchorEl).focus) === null || _b === void 0 ? void 0 : _b.call(_a, { preventScroll: true });
            return;
        }
        if (this.filterButtonRef && this.filterButtonRef.isConnected) {
            if (typeof this.filterButtonRef.setFocus === 'function') {
                void this.filterButtonRef.setFocus();
            }
            else {
                const innerBtn = (_c = this.filterButtonRef.shadowRoot) === null || _c === void 0 ? void 0 : _c.querySelector('button, a');
                (_d = innerBtn === null || innerBtn === void 0 ? void 0 : innerBtn.focus) === null || _d === void 0 ? void 0 : _d.call(innerBtn, { preventScroll: true });
            }
            return;
        }
        const fallback = (_e = this.el.shadowRoot) === null || _e === void 0 ? void 0 : _e.querySelector('.filter-bar__chip-edit, .filter-bar__period-btn');
        (_f = fallback === null || fallback === void 0 ? void 0 : fallback.focus) === null || _f === void 0 ? void 0 : _f.call(fallback, { preventScroll: true });
    }
    flushPendingFocus() {
        var _a, _b;
        if (!this.pendingFocus)
            return;
        const intent = this.pendingFocus;
        this.pendingFocus = null;
        const root = this.el.shadowRoot;
        if (!root)
            return;
        if (intent.type === 'category-options') {
            const target = root.querySelector('.filter-panel__search-input') ||
                root.querySelector('.filter-panel__checkbox') ||
                root.querySelector('.filter-panel__back');
            (_a = target === null || target === void 0 ? void 0 : target.focus) === null || _a === void 0 ? void 0 : _a.call(target, { preventScroll: true });
            return;
        }
        if (intent.type === 'category-row') {
            const rows = Array.from(root.querySelectorAll('.filter-panel__category-row'));
            const match = rows.find((row) => row.dataset.categoryId === intent.categoryId) || rows[0];
            (_b = match === null || match === void 0 ? void 0 : match.focus) === null || _b === void 0 ? void 0 : _b.call(match, { preventScroll: true });
            return;
        }
        if (intent.type === 'chip-after-remove') {
            if (intent.nextCategoryId) {
                const chips = Array.from(root.querySelectorAll('.filter-bar__chip-edit'));
                const nextChip = chips.find((chip) => chip.dataset.categoryId === intent.nextCategoryId);
                if (nextChip) {
                    nextChip.focus({ preventScroll: true });
                    return;
                }
            }
            this.focusAnchor();
        }
    }
    openPopover(categoryId, anchor) {
        var _a;
        const categories = this.parsedCategories;
        if (!categories.length)
            return;
        const resolvedAnchor = this.resolveOverlayAnchor(anchor);
        if (this.isOpen && categoryId === null && this.activeAnchorEl === resolvedAnchor) {
            (_a = this.overlay) === null || _a === void 0 ? void 0 : _a.close('api');
            return;
        }
        this.setupOverlay(resolvedAnchor);
        if (!this.overlay)
            return;
        this.activeAnchorEl = resolvedAnchor;
        if (categoryId) {
            this.activeCategoryId = categoryId;
            this.pendingValues = [...(this.internalFilters[categoryId] || [])];
            this.optionQuery = '';
            this.pendingFocus = { type: 'category-options' };
        }
        else {
            this.activeCategoryId = null;
            this.pendingValues = [];
            this.optionQuery = '';
        }
        if (!this.isOpen) {
            this.isOpen = true;
            this.overlay.open();
            this.uaiFilterOpenChange.emit({ open: true });
        }
    }
    selectCategory(categoryId) {
        this.activeCategoryId = categoryId;
        this.pendingValues = [...(this.internalFilters[categoryId] || [])];
        this.optionQuery = '';
        this.pendingFocus = { type: 'category-options' };
    }
    togglePendingOption(value) {
        if (this.pendingValues.includes(value)) {
            this.pendingValues = this.pendingValues.filter((item) => item !== value);
        }
        else {
            this.pendingValues = [...this.pendingValues, value];
        }
    }
    removeCategoryChip(categoryId, event) {
        var _a, _b;
        event.stopPropagation();
        const appliedIds = this.parsedCategories
            .filter((cat) => (this.internalFilters[cat.id] || []).length > 0)
            .map((cat) => cat.id);
        const removedIdx = appliedIds.indexOf(categoryId);
        const nextCategoryId = (_a = appliedIds[removedIdx + 1]) !== null && _a !== void 0 ? _a : appliedIds[removedIdx - 1];
        const next = Object.assign({}, this.internalFilters);
        delete next[categoryId];
        this.internalFilters = next;
        this.pendingFocus = { type: 'chip-after-remove', nextCategoryId };
        this.uaiFilterChange.emit({ filters: Object.assign({}, next) });
        if (this.isOpen && this.activeCategoryId === categoryId) {
            (_b = this.overlay) === null || _b === void 0 ? void 0 : _b.close('api');
        }
    }
    handlePeriodSelect(period) {
        this.selectedPeriod = period.id;
        this.uaiPeriodChange.emit({ id: period.id, label: period.label });
    }
    render() {
        var _a, _b;
        const lang = this.resolveLanguage();
        const i18n = FILTER_I18N[lang];
        const periods = this.resolvedPeriods;
        const categories = this.parsedCategories;
        const activeCategory = categories.find((cat) => cat.id === this.activeCategoryId) || null;
        const appliedCategoryEntries = categories.filter((cat) => (this.internalFilters[cat.id] || []).length > 0);
        const hasAnyApplied = Object.keys(this.internalFilters).length > 0;
        const resolvedSearchPlaceholder = ((_a = this.searchPlaceholder) === null || _a === void 0 ? void 0 : _a.trim()) || i18n.searchPlaceholder;
        const resolvedFilterLabel = ((_b = this.filterButtonLabel) === null || _b === void 0 ? void 0 : _b.trim()) || i18n.filterButton;
        const normalizedOptions = activeCategory
            ? activeCategory.options
                .map(normalizeOption)
                .filter((opt) => this.optionQuery.trim()
                ? opt.label.toLowerCase().includes(this.optionQuery.trim().toLowerCase())
                : true)
            : [];
        return (h(Host, { key: '998df3d0ea325589863051bcd489dc9d68b38420' }, h("div", { key: 'c6dfc72e1547836e99e3732f70c5693b82af71e4', class: "filter-bar", part: "bar", "data-test": this.dataTest, ref: (el) => (this.barRef = el) }, this.showPeriods !== false && (h("slot", { key: '6d22bb3e52ddf631a4b0815d2e5b0ab929744774', name: "period" }, h("div", { key: 'f5781df1cc43182c354f88d141dc7909be63eea3', class: "filter-bar__periods", part: "periods", role: "group", "aria-label": i18n.periodGroupLabel }, periods.map((period) => {
            const selected = this.selectedPeriod === period.id;
            return (h("button", { key: period.id, type: "button", "aria-pressed": String(selected), onClick: () => this.handlePeriodSelect(period), class: {
                    'filter-bar__period-btn': true,
                    'filter-bar__period-btn--selected': selected,
                } }, period.icon && h("uai-icon", { name: period.icon, size: "medium" }), h("span", null, period.label)));
        })))), this.showSearch !== false && (h("div", { key: '844ec29d15e75bbb7f3a26a25c1b6eea0217bbe6', class: "filter-bar__search", part: "search" }, h("slot", { key: '17c041938778d0aeaf153b0d18e37fa545a9943a', name: "search" }, h("uai-input", { key: 'e4a4fe6d27229cb757718041681d81f3cb34491b', size: "medium", icon: "search", value: this.searchValue, placeholder: resolvedSearchPlaceholder, "aria-label": resolvedSearchPlaceholder, onUaiInput: this.handleSearchInput })))), h("div", { key: '527806e562aee70d08617e8879a455f6d2e3f1be', class: "filter-bar__chips", "aria-live": "polite" }, appliedCategoryEntries.map((cat) => {
            const selectedVals = this.internalFilters[cat.id] || [];
            return (h("div", { key: cat.id, class: "filter-bar__chip" }, h("button", { type: "button", class: "filter-bar__chip-edit", "data-category-id": cat.id, "aria-label": i18n.editChip(cat.label), "aria-expanded": String(this.isOpen && this.activeCategoryId === cat.id), onClick: (ev) => this.openPopover(cat.id, ev.currentTarget) }, h("span", { class: "filter-bar__chip-count" }, selectedVals.length), h("span", { class: "filter-bar__chip-label" }, cat.label)), h("button", { type: "button", class: "filter-bar__chip-remove", "aria-label": i18n.removeChip(cat.label), onClick: (ev) => this.removeCategoryChip(cat.id, ev) }, h("uai-icon", { name: "close", size: "x-small" }))));
        }), h("slot", { key: 'de2fd3fccc4801f4c01c5113e411e699c67b8acd', name: "chips" })), this.showFilterButton !== false && (h("div", { key: 'ca3ff7c42daa58eee942988bd95821b075767b9a', class: "filter-bar__trigger", ref: (el) => (this.triggerWrapRef = el) }, h("uai-button", { key: '5cf3e8bb34a6fc69a39525456a618b9f5877d4d8', ref: (el) => (this.filterButtonRef = el), variant: "outline", color: "content", size: "medium", iconLeft: "filter", "aria-haspopup": categories.length > 0 ? 'dialog' : undefined, "aria-expanded": categories.length > 0 ? String(this.isOpen) : undefined, onUaiClick: () => this.openPopover(null, this.triggerWrapRef) }, resolvedFilterLabel))), h("slot", { key: 'f567cc3305350de7013266b84a3e82d97659ca7b', name: "actions" })), h("div", { key: '7aa220fbb28fd55c26d107eb9702cbb2bcc5968e', ref: (el) => (this.panelRef = el), part: "panel", role: "dialog", "aria-label": activeCategory ? activeCategory.label : i18n.panelTitle, class: "filter-panel" }, h("div", { key: 'bd6a9620d5d43bb117863003fa2af77e26e773c8', class: "filter-panel__surface" }, h("div", { key: 'c2f1d803bbb70d2f17bc4133f46ab50adbf0b536', class: "filter-panel__header" }, activeCategory && (h("button", { key: 'fea132249f19382215854cf581cbc09858991121', type: "button", class: "filter-panel__back", "aria-label": i18n.backLabel, onClick: this.goBackToCategories }, h("uai-icon", { key: '38283dab8d3f93fcfde5694d24224957ba6f36cc', name: "arrow-left", size: "small" }))), h("span", { key: '882e7917afd0c2787688b2a7d665b924ccbc7156', class: "filter-panel__title" }, activeCategory ? activeCategory.label : i18n.panelTitle)), !activeCategory ? (h("div", { class: "filter-panel__categories" }, categories.map((cat) => {
            const count = (this.internalFilters[cat.id] || []).length;
            return (h("button", { key: cat.id, type: "button", class: "filter-panel__category-row", "data-category-id": cat.id, onClick: () => this.selectCategory(cat.id) }, h("span", { class: "filter-panel__category-name" }, cat.label), h("span", { class: "filter-panel__category-meta" }, count > 0 && h("span", { class: "filter-bar__chip-count" }, count), h("uai-icon", { name: "arrow-right", size: "x-small" }))));
        }))) : (h("div", { class: "filter-panel__options-wrap" }, activeCategory.search && (h("div", { class: "filter-panel__search" }, h("input", { type: "search", class: "filter-panel__search-input", value: this.optionQuery, placeholder: activeCategory.searchPlaceholder || i18n.searchPlaceholder, "aria-label": activeCategory.searchPlaceholder || i18n.searchPlaceholder, onInput: (ev) => (this.optionQuery = ev.target.value) }))), h("div", { class: "filter-panel__options", role: "group", "aria-label": activeCategory.label }, normalizedOptions.length === 0 ? (h("p", { class: "filter-panel__empty" }, i18n.emptyOptions)) : (normalizedOptions.map((opt) => {
            const checked = this.pendingValues.includes(opt.value);
            return (h("div", { key: opt.value, class: "filter-panel__option", onClick: this.onOptionRowClick(opt.value) }, h("uai-checkbox", { class: "filter-panel__checkbox", label: opt.label, checked: checked, onUaiChange: this.onOptionChange(opt.value) })));
        }))))), h("div", { key: '77e043e7d8754f78ad61b203a81e5b50fe055196', class: "filter-panel__footer" }, !activeCategory ? (h("button", { type: "button", class: "filter-panel__action filter-panel__action--secondary", disabled: !hasAnyApplied, onClick: this.clearAllFilters }, i18n.clearAll)) : (h("div", { class: "filter-panel__footer-actions" }, h("button", { type: "button", class: "filter-panel__action filter-panel__action--secondary", disabled: this.pendingValues.length === 0, onClick: this.clearActiveCategoryPending }, i18n.clearCategory), h("button", { type: "button", class: "filter-panel__action filter-panel__action--primary", onClick: this.applyActiveCategory }, i18n.apply))))))));
    }
    static get is() { return "uai-filter-bar"; }
    static get encapsulation() { return "shadow"; }
    static get originalStyleUrls() {
        return {
            "$": ["uai-filter-bar.scss"]
        };
    }
    static get styleUrls() {
        return {
            "$": ["uai-filter-bar.css"]
        };
    }
    static get properties() {
        return {
            "periods": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiFilterPeriodPreset[] | string",
                    "resolved": "UaiFilterPeriodPreset[] | string",
                    "references": {
                        "UaiFilterPeriodPreset": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-filter-bar/uai-filter-bar.tsx",
                            "id": "src/components/uai-filter-bar/uai-filter-bar.tsx::UaiFilterPeriodPreset"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Preset periods rendered in the segmented group, as an array or JSON string.\nUse when customizing available date ranges; pair with `selectedPeriod` and `onUaiPeriodChange`; avoid more than seven presets in one bar."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "periods"
            },
            "showPeriods": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Shows or hides the segmented period preset group.\nUse `false` when the page has no temporal dimension; pair with `periods`; avoid hiding both periods, search, and filters simultaneously."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-periods",
                "defaultValue": "true"
            },
            "selectedPeriod": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Identifier of the currently selected period preset.\nUse in controlled or uncontrolled mode; pair with `onUaiPeriodChange`; avoid ids absent from `periods`."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "selected-period",
                "defaultValue": "'7d'"
            },
            "showSearch": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Shows or hides the built-in quick search input.\nUse `true` to filter metrics or items by text; pair with `searchValue` and `onUaiSearchChange`; avoid duplicating another page-level search right below."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-search",
                "defaultValue": "true"
            },
            "searchValue": {
                "type": "string",
                "mutable": true,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Current text value of the quick search input.\nUse in controlled flows; pair with `onUaiSearchChange`; avoid mutating without updating consumer state."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "search-value",
                "defaultValue": "''"
            },
            "searchPlaceholder": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Placeholder override for the quick search input.\nUse to specify what can be searched (for example campaigns or flows); pair with `language`; avoid long instructions."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "search-placeholder",
                "defaultValue": "''"
            },
            "categories": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiFilterCategory[] | string",
                    "resolved": "UaiFilterCategory[] | string",
                    "references": {
                        "UaiFilterCategory": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-filter-bar/uai-filter-bar.tsx",
                            "id": "src/components/uai-filter-bar/uai-filter-bar.tsx::UaiFilterCategory"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Filter categories and options displayed in the two-level popover, as an array or JSON string.\nUse to let people filter by dimensions such as channel or campaign; pair with `appliedFilters` and `onUaiFilterChange`; avoid empty option lists."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "categories",
                "defaultValue": "[]"
            },
            "appliedFilters": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiAppliedFilters | string",
                    "resolved": "string | { [x: string]: string[]; }",
                    "references": {
                        "UaiAppliedFilters": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-filter-bar/uai-filter-bar.tsx",
                            "id": "src/components/uai-filter-bar/uai-filter-bar.tsx::UaiAppliedFilters"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Map of category ids to selected option values, as an object or JSON string.\nUse to control or seed active filters; pair with `categories` and `onUaiFilterChange`; avoid unknown category keys."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "applied-filters",
                "defaultValue": "{}"
            },
            "showFilterButton": {
                "type": "boolean",
                "mutable": false,
                "complexType": {
                    "original": "boolean",
                    "resolved": "boolean",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Shows or hides the trailing filter button.\nUse `false` when only period and search are needed; pair with `categories`; avoid hiding when `categories` are provided."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "show-filter-button",
                "defaultValue": "true"
            },
            "filterButtonLabel": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Label override for the filter trigger button.\nUse concise verbs; pair with `language`; avoid icon-only triggers when space allows text."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "filter-button-label",
                "defaultValue": "''"
            },
            "language": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "UaiFilterBarLanguage",
                    "resolved": "\"en_US\" | \"es_ES\" | \"pt_BR\"",
                    "references": {
                        "UaiFilterBarLanguage": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-filter-bar/uai-filter-bar.tsx",
                            "id": "src/components/uai-filter-bar/uai-filter-bar.tsx::UaiFilterBarLanguage"
                        }
                    }
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Locale for built-in labels and default period presets (`pt_BR`, `en_US`, `es_ES`).\nUse to match the application language; pair with label override props when needed; avoid mixing locales."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "language",
                "defaultValue": "'pt_BR'"
            },
            "dataTest": {
                "type": "string",
                "mutable": false,
                "complexType": {
                    "original": "string",
                    "resolved": "string",
                    "references": {}
                },
                "required": false,
                "optional": true,
                "docs": {
                    "tags": [],
                    "text": "Automation selector applied to the toolbar container.\nUse in automated tests; pair with semantic role queries; avoid styling by this attribute."
                },
                "getter": false,
                "setter": false,
                "reflect": false,
                "attribute": "data-test",
                "defaultValue": "null"
            }
        };
    }
    static get states() {
        return {
            "isOpen": {},
            "activeCategoryId": {},
            "optionQuery": {},
            "pendingValues": {},
            "internalFilters": {}
        };
    }
    static get events() {
        return [{
                "method": "uaiPeriodChange",
                "name": "uaiPeriodChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the user selects a period preset.\nUse to update analytical queries; pair with `selectedPeriod`; avoid firing network calls on already-selected presets."
                },
                "complexType": {
                    "original": "{ id: string; label: string }",
                    "resolved": "{ id: string; label: string; }",
                    "references": {}
                }
            }, {
                "method": "uaiSearchChange",
                "name": "uaiSearchChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the quick search value changes.\nUse to filter visible items or metrics; pair with `searchValue`; avoid blocking typing with synchronous heavy work."
                },
                "complexType": {
                    "original": "{ value: string }",
                    "resolved": "{ value: string; }",
                    "references": {}
                }
            }, {
                "method": "uaiFilterChange",
                "name": "uaiFilterChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when category filters are applied, cleared, or removed via chip.\nUse to refresh analytical cards and charts; pair with `appliedFilters`; avoid mutating the emitted detail object in place."
                },
                "complexType": {
                    "original": "{ filters: UaiAppliedFilters }",
                    "resolved": "{ filters: UaiAppliedFilters; }",
                    "references": {
                        "UaiAppliedFilters": {
                            "location": "local",
                            "path": "/home/runner/work/blip-ds/blip-ds/src/components/uai-filter-bar/uai-filter-bar.tsx",
                            "id": "src/components/uai-filter-bar/uai-filter-bar.tsx::UaiAppliedFilters"
                        }
                    }
                }
            }, {
                "method": "uaiFilterOpenChange",
                "name": "uaiFilterOpenChange",
                "bubbles": true,
                "cancelable": true,
                "composed": true,
                "docs": {
                    "tags": [],
                    "text": "Emitted when the filter popover opens or closes.\nUse for analytics or coordinating external UI; pair with `open()` and `close()`; avoid preventing Escape closure."
                },
                "complexType": {
                    "original": "{ open: boolean }",
                    "resolved": "{ open: boolean; }",
                    "references": {}
                }
            }];
    }
    static get methods() {
        return {
            "open": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Opens the filter category popover anchored to the filter trigger. Use for programmatic focus flows; pair with `close()`; avoid opening when `categories` is empty.",
                    "tags": []
                }
            },
            "close": {
                "complexType": {
                    "signature": "() => Promise<void>",
                    "parameters": [],
                    "references": {
                        "Promise": {
                            "location": "global",
                            "id": "global::Promise"
                        }
                    },
                    "return": "Promise<void>"
                },
                "docs": {
                    "text": "Closes the filter category popover if open. Use to dismiss programmatically; pair with `open()`; avoid skipping focus restoration on keyboard flows.",
                    "tags": []
                }
            }
        };
    }
    static get elementRef() { return "el"; }
    static get watchers() {
        return [{
                "propName": "appliedFilters",
                "methodName": "onAppliedFiltersChange"
            }, {
                "propName": "showFilterButton",
                "methodName": "onShowFilterButtonChange"
            }];
    }
}

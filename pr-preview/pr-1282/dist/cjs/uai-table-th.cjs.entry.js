'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-sR0KZkQo.js');

const uaiTableThCss = () => `:host{display:-ms-flexbox;display:flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:start;justify-content:flex-start;-webkit-box-sizing:border-box;box-sizing:border-box;height:100%;min-width:0;padding:0 var(--uai-spacing-md, 1rem);overflow:hidden;white-space:nowrap}:host([sticky=left]){position:-webkit-sticky;position:sticky;left:0;z-index:1;overflow:visible;background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay, transparent)), to(var(--uai-table-row-overlay, transparent)));background-image:linear-gradient(var(--uai-table-row-overlay, transparent), var(--uai-table-row-overlay, transparent))}:host([sticky=right]){position:-webkit-sticky;position:sticky;right:0;z-index:1;overflow:visible;background-color:var(--uai-surface-paper, #ffffff);background-image:-webkit-gradient(linear, left top, left bottom, from(var(--uai-table-row-overlay, transparent)), to(var(--uai-table-row-overlay, transparent)));background-image:linear-gradient(var(--uai-table-row-overlay, transparent), var(--uai-table-row-overlay, transparent))}:host([justify-content=center]){-ms-flex-pack:center;justify-content:center}:host([justify-content=right]){-ms-flex-pack:end;justify-content:flex-end}:host([justify-content=right]) .th__button{-ms-flex-direction:row-reverse;flex-direction:row-reverse}.th__button{display:-ms-inline-flexbox;display:inline-flex;gap:var(--uai-spacing-xs, 0.5rem);-ms-flex-align:center;align-items:center;max-width:100%;margin:0;padding:0 var(--uai-spacing-2xs, 0.25rem);border:0;border-radius:var(--uai-radius-sm, 0.25rem);background:transparent;color:inherit;font:inherit;cursor:pointer}.th__button:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.th__icon{display:-ms-inline-flexbox;display:inline-flex;-ms-flex:none;flex:none;opacity:0;-webkit-transform:rotate(0deg);transform:rotate(0deg);-webkit-transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:opacity var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), -webkit-transform var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.th__icon{-webkit-transition:none;transition:none}}.th__icon--active{opacity:1}.th__icon--descending{-webkit-transform:rotate(180deg);transform:rotate(180deg)}.th__button:hover .th__icon,.th__button:focus-visible .th__icon{opacity:1}`;

const DIRECTIONS = ['none', 'ascending', 'descending'];
const JUSTIFY = ['left', 'center', 'right'];
const NEXT = {
    none: 'ascending',
    ascending: 'descending',
    descending: 'ascending',
};
const UaiTableTh = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiTableSort = index.createEvent(this, "uaiTableSort");
        /** Turns the title into a button that asks for sorting. Use only when the consumer sorts on uaiTableSort; pair with sortDirection; avoid it without a handler. */
        this.sortable = false;
        /** Current sort of the column, sets aria-sort. Use none, ascending or descending; pair with sortable; avoid setting it on several columns. */
        this.sortDirection = 'none';
        /** Horizontal alignment of the title. Use right for numbers and center for controls; avoid mixing alignments in one column. */
        this.justifyContent = 'left';
        /** Pins the header cell to the left or right edge during horizontal scroll. Use left for the select-all checkbox and right for the actions column. */
        this.sticky = null;
        /** Accessible name of the sort button when the title is not enough. Use a short action; pair with sortable; avoid repeating the direction. */
        this.sortLabel = null;
        this.onSort = () => {
            const current = DIRECTIONS.find((candidate) => candidate === this.sortDirection) || 'none';
            this.uaiTableSort.emit(NEXT[current]);
        };
    }
    render() {
        const direction = DIRECTIONS.find((candidate) => candidate === this.sortDirection) || 'none';
        if (direction !== this.sortDirection)
            deprecation.warnLegacyValue('uai-table-th', 'sortDirection', this.sortDirection, direction);
        const justify = JUSTIFY.find((candidate) => candidate === this.justifyContent) || 'left';
        if (justify !== this.justifyContent)
            deprecation.warnLegacyValue('uai-table-th', 'justifyContent', this.justifyContent, justify);
        const title = (index.h("uai-typo", { key: '4edd1fc79c8b7d985d4ee49df47346458bb79025', tag: "span", variant: "body-lg", bold: "semibold", margin: false }, index.h("slot", { key: '233ab4e5716f5392922c4cfa99ea4e0a905d322d' })));
        return (index.h(index.Host, { key: '66716fab6e6fd811271ddd491b077d93f5366432', role: "columnheader", "aria-sort": this.sortable ? direction : undefined }, this.sortable ? (index.h("button", { type: "button", class: "th__button", "aria-label": this.sortLabel, onClick: this.onSort }, title, index.h("uai-icon", { class: {
                th__icon: true,
                'th__icon--active': direction !== 'none',
                'th__icon--descending': direction === 'descending',
            }, name: "arrow-down", size: "small", color: direction === 'none' ? 'content-secondary' : 'content-primary' }))) : (title)));
    }
};
UaiTableTh.style = uaiTableThCss();

exports.uai_table_th = UaiTableTh;

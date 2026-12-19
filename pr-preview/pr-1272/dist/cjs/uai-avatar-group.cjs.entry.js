'use strict';

var index = require('./index-JW9Yq-qX.js');
var deprecation = require('./deprecation-CJdMzX8k.js');

const uaiAvatarGroupCss = () => `:host{display:-ms-inline-flexbox;display:inline-flex;vertical-align:middle}.avatar-group{--avatar-group-overlap:calc(-1 * var(--uai-spacing-md, 1rem));--avatar-group-ring:var(--uai-border-width-thick, 2px);display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;border-radius:var(--uai-radius-full, 624.9375rem)}.avatar-group--clickable{cursor:pointer}.avatar-group--clickable:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.avatar-group--size-micro{--avatar-group-overlap:calc(-1 * var(--uai-spacing-2xs, 0.25rem))}.avatar-group--size-extra-small,.avatar-group--size-small{--avatar-group-overlap:calc(-1 * var(--uai-spacing-xs, 0.5rem))}.avatar-group--size-standard,.avatar-group--size-large,.avatar-group--size-extra-large{--avatar-group-overlap:calc(-1 * var(--uai-spacing-md, 1rem))}.avatar-group>*,.avatar-group ::slotted(${index.transformTag("uai-avatar")}){position:relative;-ms-flex-negative:0;flex-shrink:0}.avatar-group>*+*,.avatar-group ::slotted(${index.transformTag("uai-avatar")}:not(:first-child)){margin-left:var(--avatar-group-overlap)}.avatar-group__item{border-radius:var(--uai-radius-full, 624.9375rem);-webkit-box-shadow:0 0 0 var(--avatar-group-ring) var(--uai-surface-paper, #ffffff);box-shadow:0 0 0 var(--avatar-group-ring) var(--uai-surface-paper, #ffffff)}.avatar-group__overflow{-webkit-box-sizing:border-box;box-sizing:border-box;display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;-ms-flex-negative:0;flex-shrink:0;border-radius:var(--uai-radius-full, 624.9375rem);background-color:var(--uai-surface-inverse, #242729);color:var(--uai-content-inverse, #ffffff);-webkit-box-shadow:0 0 0 var(--avatar-group-ring) var(--uai-surface-paper, #ffffff);box-shadow:0 0 0 var(--avatar-group-ring) var(--uai-surface-paper, #ffffff);font-family:var(--uai-font-family-sans, Figtree), sans-serif;font-weight:var(--uai-font-weight-regular, 400);white-space:nowrap}.avatar-group__overflow--size-micro{min-width:var(--uai-sizing-lg, 1.5rem);height:var(--uai-sizing-lg, 1.5rem);padding:0 var(--uai-spacing-2xs, 0.25rem);font-size:var(--uai-body-sm-font-size, 0.75rem);line-height:var(--uai-body-sm-line-height, 1.25rem)}.avatar-group__overflow--size-extra-small{min-width:var(--uai-sizing-xl, 2rem);height:var(--uai-sizing-xl, 2rem);padding:0 var(--uai-spacing-xs, 0.5rem);font-size:var(--uai-body-base-font-size, 0.875rem);line-height:var(--uai-body-base-line-height, 1.375rem)}.avatar-group__overflow--size-small{min-width:var(--uai-sizing-2xl, 2.5rem);height:var(--uai-sizing-2xl, 2.5rem);padding:0 var(--uai-spacing-xs, 0.5rem);font-size:var(--uai-body-lg-font-size, 1rem);line-height:var(--uai-body-lg-line-height, 1.5rem)}.avatar-group__overflow--size-standard{min-width:var(--uai-sizing-3xl, 3rem);height:var(--uai-sizing-3xl, 3rem);padding:0 var(--uai-spacing-sm, 0.75rem);font-size:var(--uai-heading-md-font-size, 1.25rem);line-height:var(--uai-heading-md-line-height, 1.75rem)}.avatar-group__overflow--size-large{min-width:var(--uai-sizing-4xl, 4rem);height:var(--uai-sizing-4xl, 4rem);padding:0 var(--uai-spacing-md, 1rem);font-size:var(--uai-heading-lg-font-size, 1.5rem);line-height:var(--uai-heading-lg-line-height, 2rem)}.avatar-group__overflow--size-extra-large{min-width:var(--uai-sizing-5xl, 4.5rem);height:var(--uai-sizing-5xl, 4.5rem);padding:0 var(--uai-spacing-md, 1rem);font-size:var(--uai-heading-xl-font-size, 2rem);line-height:var(--uai-heading-xl-line-height, 2.5rem)}@media (forced-colors: active){.avatar-group__item,.avatar-group__overflow{outline:var(--uai-border-width-default, 1px) solid CanvasText}}`;

const TAG = 'uai-avatar-group';
const SIZES = ['micro', 'extra-small', 'small', 'standard', 'large', 'extra-large'];
const LANGUAGES = ['pt_BR', 'en_US', 'es_MX'];
const MAX_VISIBLE = 5;
const FALLBACK_COLORS = ['system', 'success', 'warning', 'error', 'info'];
const TEXTS = {
    pt_BR: {
        groupLabel: 'Grupo de avatares',
        overflowLabel: (count) => (count === 1 ? '+1 pessoa' : `+${count} pessoas`),
    },
    en_US: {
        groupLabel: 'Avatar group',
        overflowLabel: (count) => (count === 1 ? '+1 person' : `+${count} people`),
    },
    es_MX: {
        groupLabel: 'Grupo de avatares',
        overflowLabel: (count) => (count === 1 ? '+1 persona' : `+${count} personas`),
    },
};
const UaiAvatarGroup = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiClickAvatarGroup = index.createEvent(this, "uaiClickAvatarGroup");
        this.parsedUsers = [];
        /** Avatar size: micro, extra-small, small, standard (default), large or extra-large. */
        this.size = 'standard';
        /** Enables interactive button semantics (role="button", keyboard Enter/Space, pointer cursor). */
        this.canClick = false;
        /** Accessible label for the group when interactive or standalone. Recommended for contextual descriptions. */
        this.ariaLabel = null;
        /** Language used for default accessible labels: pt_BR (default), en_US or es_MX. */
        this.language = 'pt_BR';
        /** Test selector applied to the group container. */
        this.dataTest = null;
        this.handleClick = (event) => {
            if (!this.canClick)
                return;
            event.preventDefault();
            this.uaiClickAvatarGroup.emit(event);
        };
        this.handleKeyDown = (event) => {
            if (!this.canClick || (event.key !== 'Enter' && event.key !== ' '))
                return;
            event.preventDefault();
            this.uaiClickAvatarGroup.emit(event);
        };
    }
    usersChanged() {
        this.parsedUsers = this.parseUsers(this.users);
    }
    componentWillLoad() {
        this.parsedUsers = this.parseUsers(this.users);
    }
    parseUsers(raw) {
        if (!raw)
            return [];
        if (Array.isArray(raw))
            return raw;
        try {
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        }
        catch (_a) {
            return [];
        }
    }
    get resolvedSize() {
        if (SIZES.includes(this.size))
            return this.size;
        deprecation.warnLegacyValue(TAG, 'size', this.size, 'standard');
        return 'standard';
    }
    get resolvedLanguage() {
        if (LANGUAGES.includes(this.language))
            return this.language;
        return 'pt_BR';
    }
    render() {
        const size = this.resolvedSize;
        const texts = TEXTS[this.resolvedLanguage];
        const hasUsers = this.users !== undefined && this.users !== null;
        const visibleUsers = this.parsedUsers.slice(0, MAX_VISIBLE);
        const overflowCount = Math.max(0, this.parsedUsers.length - MAX_VISIBLE);
        return (index.h(index.Host, { key: '87ca5b9b6d2acc8e7057eb28f5e443b8645ac3c4' }, index.h("div", { key: '6cd718732acd567ab7e7fd330d894185ba54908a', part: "group", class: {
                'avatar-group': true,
                [`avatar-group--size-${size}`]: true,
                'avatar-group--clickable': !!this.canClick,
            }, role: this.canClick ? 'button' : 'group', tabindex: this.canClick ? '0' : undefined, "aria-label": this.ariaLabel || texts.groupLabel, "data-test": this.dataTest, onClick: this.handleClick, onKeyDown: this.handleKeyDown }, hasUsers ? ([
            ...visibleUsers.map((user, index$1) => (index.h("uai-avatar", { key: user.id || `${index$1}-${user.name || ''}`, class: "avatar-group__item", name: user.name, thumbnail: user.thumbnail, color: FALLBACK_COLORS[index$1 % FALLBACK_COLORS.length], size: size }))),
            overflowCount > 0 && (index.h("span", { key: "overflow", part: "overflow", class: {
                    'avatar-group__overflow': true,
                    [`avatar-group__overflow--size-${size}`]: true,
                }, "aria-label": texts.overflowLabel(overflowCount) }, `+${overflowCount}`)),
        ]) : (index.h("slot", null)))));
    }
    static get watchers() { return {
        "users": [{
                "usersChanged": 0
            }]
    }; }
};
UaiAvatarGroup.style = uaiAvatarGroupCss();

exports.uai_avatar_group = UaiAvatarGroup;

System.register(["./p-DuRf6Kv_.system.js"],(function(i){"use strict";var e,n,r,t;return{setters:[function(i){e=i.r;n=i.h;r=i.H;t=i.g}],execute:function(){var a=function(){return":host{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-negative:0;flex-shrink:0;vertical-align:middle}.icon-box{--icon-box-glyph-size:var(--uai-sizing-lg, 1.5rem);display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;-webkit-box-sizing:border-box;box-sizing:border-box;padding:var(--uai-spacing-xs, 0.5rem);border-radius:var(--uai-radius-md, 0.5rem);background-color:var(--uai-surface-background, #f2f3f3);color:var(--uai-content-primary, #242729)}.icon-box--size-sm{--icon-box-glyph-size:var(--uai-sizing-md, 1.25rem)}.icon-box--size-md{--icon-box-glyph-size:var(--uai-sizing-lg, 1.5rem)}.icon-box--size-lg{--icon-box-glyph-size:var(--uai-sizing-xl, 2rem)}.icon-box__icon{--uai-icon-size:var(--icon-box-glyph-size);color:inherit}::slotted(*){width:var(--icon-box-glyph-size);height:var(--icon-box-glyph-size);color:inherit}"};var o=["sm","md","lg"];var s=["outline","solid"];var l={sm:"small",md:"medium",lg:"medium"};var u=i("uai_icon_box",/** @class */function(){function i(i){e(this,i);
/**
                     * Name of the glyph from the UAI icon font. When omitted, renders the default slot content.
                     * Use a valid glyph name from `blip-tokens`; pair with `iconTheme`; avoid combining `icon` with slotted SVG children.
                     */this.icon=null;
/**
                     * Style of the UAI icon glyph (`outline` or `solid`).
                     * Use `outline` for standard analytical headers and `solid` for emphasized indicators; pair with `icon`; avoid mixing themes in the same card group.
                     */this.iconTheme="outline";
/**
                     * Scale of the icon container (`sm`, `md`, or `lg`).
                     * Use `sm` in compact rows, `md` in card headers, and `lg` in empty states; pair with `uai-card`; avoid custom pixel sizes.
                     */this.size="md";
/**
                     * Accessible label when the icon box communicates standalone meaning; otherwise the box is decorative.
                     * Use only when no visible text describes the icon; pair with concise noun phrases; avoid repeating adjacent headings.
                     */this.ariaLabel=null;
/**
                     * Selector attribute applied to the box container for automated tests.
                     * Use in automated test suites; pair with semantic queries; avoid styling by this attribute.
                     */this.dataTest=null}i.prototype.resolveSize=function(){var i;var e=String((i=this.size)!==null&&i!==void 0?i:"md");if(o.includes(e)){return e}return"md"};i.prototype.resolveTheme=function(){var i;var e=String((i=this.iconTheme)!==null&&i!==void 0?i:"outline");if(s.includes(e)){return e}return"outline"};i.prototype.render=function(){var i;var e=this.resolveSize();var t=this.resolveTheme();var a=(this.ariaLabel||this.el.getAttribute("aria-label")||"").trim();return n(r,{key:"98d97a5be7aed70fcf4e8b362cb76d7f9f2cfb30",role:a?"img":undefined,"aria-label":a||undefined,"aria-hidden":a?undefined:"true"},n("div",{key:"52643f73a65a2db37a7d53df21a4d5547779d12d",class:(i={"icon-box":true},i["icon-box--size-".concat(e)]=true,i),part:"box","data-test":this.dataTest},this.icon?n("uai-icon",{class:"icon-box__icon",name:this.icon,theme:t,size:l[e],"aria-hidden":"true"}):n("slot",null)))};Object.defineProperty(i.prototype,"el",{get:function(){return t(this)},enumerable:false,configurable:true});return i}());u.style=a()}}}));
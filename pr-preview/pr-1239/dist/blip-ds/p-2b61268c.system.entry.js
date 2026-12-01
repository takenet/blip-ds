System.register(["./p-DuRf6Kv_.system.js"],(function(i){"use strict";var e,n,r,t;return{setters:[function(i){e=i.r;n=i.h;r=i.H;t=i.g}],execute:function(){var o=function(){return":host{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-negative:0;flex-shrink:0;vertical-align:middle}.icon-box{--icon-box-glyph-size:var(--uai-sizing-lg, 1.5rem);display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;-webkit-box-sizing:border-box;box-sizing:border-box;padding:var(--uai-spacing-xs, 0.5rem);border-radius:var(--uai-radius-md, 0.5rem);background-color:var(--uai-surface-background, #f2f3f3);color:var(--uai-content-primary, #242729)}.icon-box--size-sm{--icon-box-glyph-size:var(--uai-sizing-md, 1.25rem)}.icon-box--size-md{--icon-box-glyph-size:var(--uai-sizing-lg, 1.5rem)}.icon-box--size-lg{--icon-box-glyph-size:var(--uai-sizing-xl, 2rem)}.icon-box__icon{--uai-icon-size:var(--icon-box-glyph-size);color:inherit}::slotted(*){width:var(--icon-box-glyph-size);height:var(--icon-box-glyph-size);color:inherit}"};var a=["sm","md","lg"];var s=["outline","solid"];var l={sm:"small",md:"medium",lg:"medium"};var u=i("uai_icon_box",/** @class */function(){function i(i){e(this,i);
/**
                     * Name of the glyph from the UAI icon font. When omitted, renders the default slot content.
                     */this.icon=null;
/**
                     * Style of the UAI icon glyph (`outline` or `solid`).
                     */this.iconTheme="outline";
/**
                     * Scale of the icon container (`sm`, `md`, or `lg`).
                     */this.size="md";
/**
                     * Accessible label when the icon box communicates standalone meaning; otherwise the box is decorative.
                     */this.ariaLabel=null;
/**
                     * Selector attribute applied to the box container for automated tests.
                     */this.dataTest=null}i.prototype.resolveSize=function(){var i;var e=String((i=this.size)!==null&&i!==void 0?i:"md");if(a.includes(e)){return e}return"md"};i.prototype.resolveTheme=function(){var i;var e=String((i=this.iconTheme)!==null&&i!==void 0?i:"outline");if(s.includes(e)){return e}return"outline"};i.prototype.render=function(){var i;var e=this.resolveSize();var t=this.resolveTheme();var o=(this.ariaLabel||this.el.getAttribute("aria-label")||"").trim();return n(r,{key:"6edd1907104e0c38c5bde22a6f67c63b0203faf6",role:o?"img":undefined,"aria-label":o||undefined,"aria-hidden":o?undefined:"true"},n("div",{key:"dd81b04b8b9c4980343cc63c2a1b48b4738a8b45",class:(i={"icon-box":true},i["icon-box--size-".concat(e)]=true,i),part:"box","data-test":this.dataTest},this.icon?n("uai-icon",{class:"icon-box__icon",name:this.icon,theme:t,size:l[e],"aria-hidden":"true"}):n("slot",null)))};Object.defineProperty(i.prototype,"el",{get:function(){return t(this)},enumerable:false,configurable:true});return i}());u.style=o()}}}));
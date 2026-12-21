var __awaiter=this&&this.__awaiter||function(t,n,i,e){function r(t){return t instanceof i?t:new i((function(n){n(t)}))}return new(i||(i=Promise))((function(i,o){function a(t){try{s(e.next(t))}catch(t){o(t)}}function u(t){try{s(e["throw"](t))}catch(t){o(t)}}function s(t){t.done?i(t.value):r(t.value).then(a,u)}s((e=e.apply(t,n||[])).next())}))};var __generator=this&&this.__generator||function(t,n){var i={label:0,sent:function(){if(o[0]&1)throw o[1];return o[1]},trys:[],ops:[]},e,r,o,a=Object.create((typeof Iterator==="function"?Iterator:Object).prototype);return a.next=u(0),a["throw"]=u(1),a["return"]=u(2),typeof Symbol==="function"&&(a[Symbol.iterator]=function(){return this}),a;function u(t){return function(n){return s([t,n])}}function s(u){if(e)throw new TypeError("Generator is already executing.");while(a&&(a=0,u[0]&&(i=0)),i)try{if(e=1,r&&(o=u[0]&2?r["return"]:u[0]?r["throw"]||((o=r["return"])&&o.call(r),0):r.next)&&!(o=o.call(r,u[1])).done)return o;if(r=0,o)u=[u[0]&2,o.value];switch(u[0]){case 0:case 1:o=u;break;case 4:i.label++;return{value:u[1],done:false};case 5:i.label++;r=u[1];u=[0];continue;case 7:u=i.ops.pop();i.trys.pop();continue;default:if(!(o=i.trys,o=o.length>0&&o[o.length-1])&&(u[0]===6||u[0]===2)){i=0;continue}if(u[0]===3&&(!o||u[1]>o[0]&&u[1]<o[3])){i.label=u[1];break}if(u[0]===6&&i.label<o[1]){i.label=o[1];o=u;break}if(o&&i.label<o[2]){i.label=o[2];i.ops.push(u);break}if(o[2])i.ops.pop();i.trys.pop();continue}u=n.call(t,i)}catch(t){u=[6,t];r=0}finally{e=o=0}if(u[0]&5)throw u[1];return{value:u[0]?u[1]:void 0,done:true}}};import{r as registerInstance,c as createEvent,t as transformTag,h,H as Host,g as getElement}from"./index-DUwG7Zwx.js";import{i as isUaiIcon}from"./uai-icons-CpfEyjiZ.js";import{w as warnOnce}from"./deprecation-B4L0JRQZ.js";import{l as linkRel}from"./link-rel-BLeiWaTr.js";var uaiButtonCss=function(){return':host{display:-ms-inline-flexbox;display:inline-flex;position:relative;width:-webkit-fit-content;width:-moz-fit-content;width:fit-content;max-width:100%;vertical-align:middle}:host(.uai-button--block){display:-ms-flexbox;display:flex;width:100%}:host(.uai-button--group){width:auto}.button{--button-height:var(--uai-control-height-medium, 2.5rem);--button-padding-x:var(--uai-spacing-sm, 0.75rem);--button-radius:var(--uai-radius-lg, 0.75rem);--button-icon-size:var(--uai-sizing-lg, 1.5rem);--button-bg:transparent;--button-bg-hover:var(--button-bg);--button-bg-pressed:var(--button-bg);--button-fg:var(--uai-content-primary, #242729);--button-border:transparent;--button-overlay-hover:transparent;--button-overlay-pressed:transparent;position:relative;display:-ms-inline-flexbox;display:inline-flex;-ms-flex:1 1 auto;flex:1 1 auto;-ms-flex-align:center;align-items:center;-ms-flex-pack:center;justify-content:center;gap:var(--uai-spacing-xs, 0.5rem);-webkit-box-sizing:border-box;box-sizing:border-box;min-width:0;min-height:var(--button-height);margin:0;padding:0 var(--button-padding-x);border:var(--uai-border-width-default, 1px) solid var(--button-border);border-radius:var(--button-radius);background-color:var(--button-bg);color:var(--button-fg);white-space:nowrap;text-decoration:none;cursor:pointer;-webkit-appearance:none;-moz-appearance:none;appearance:none;outline:none;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), border-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1)), color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.button{-webkit-transition:none;transition:none}}.button::after{content:"";position:absolute;inset:calc(-1 * var(--uai-border-width-default, 1px));border-radius:inherit;background-color:transparent;pointer-events:none;-webkit-transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1));transition:background-color var(--uai-duration-fast, 150ms) var(--uai-easing-standard, cubic-bezier(0.25, 0.1, 0.25, 1))}@media (prefers-reduced-motion: reduce){.button::after{-webkit-transition:none;transition:none}}.button:hover{background-color:var(--button-bg-hover)}.button:hover::after{background-color:var(--button-overlay-hover)}.button:active,.button.button--active{background-color:var(--button-bg-pressed)}.button:active::after,.button.button--active::after{background-color:var(--button-overlay-pressed)}.button:focus-visible{outline:var(--uai-border-width-thick, 2px) solid var(--uai-border-ring, #242729);outline-offset:var(--uai-spacing-3xs, 0.125rem)}.button:disabled,.button.button--disabled{opacity:var(--uai-opacity-disabled, 0.5);cursor:not-allowed}.button:disabled,.button.button--disabled,.button.button--loading{background-color:var(--button-bg)}.button:disabled::after,.button.button--disabled::after,.button.button--loading::after{background-color:transparent}.button.button--loading{cursor:progress}.button--size-compact{--button-height:var(--uai-control-height-compact, 1.5rem);--button-padding-x:var(--uai-spacing-xs, 0.5rem);--button-radius:var(--uai-radius-md, 0.5rem);--button-icon-size:var(--uai-sizing-sm, 1rem)}.button--size-short{--button-height:var(--uai-control-height-short, 2rem);--button-icon-size:var(--uai-sizing-md, 1.25rem)}.button--size-large{--button-height:var(--uai-control-height-large, 3.5rem);--button-padding-x:var(--uai-spacing-md, 1rem)}.button--icon-only{min-width:var(--button-height);padding:0}.button--solid.button--color-primary{--button-bg:var(--uai-action-primary-default, #242729);--button-bg-hover:var(--uai-action-primary-hover, #181a1b);--button-bg-pressed:var(--uai-action-primary-pressed, #0a0a0a);--button-fg:var(--uai-action-primary-foreground, #ffffff)}.button--solid.button--color-content,.button--solid.button--color-positive,.button--solid.button--color-negative{--button-overlay-hover:var(--uai-overlay-hover, rgba(0, 0, 0, 0.08));--button-overlay-pressed:var(--uai-overlay-pressed, rgba(0, 0, 0, 0.16))}.button--solid.button--color-content{--button-bg:var(--uai-content-primary, #242729);--button-fg:var(--uai-surface-background, #f2f3f3)}.button--solid.button--color-positive{--button-bg:var(--uai-action-positive, #047857);--button-fg:var(--uai-action-positive-foreground, #ffffff)}.button--solid.button--color-negative{--button-bg:var(--uai-action-destructive, #cf0022);--button-fg:var(--uai-action-destructive-foreground, #ffffff)}.button--outline,.button--text{--button-bg:transparent;--button-bg-hover:var(--uai-action-outline-hover, #f2f3f3);--button-bg-pressed:var(--uai-action-outline-pressed, #e4e6e7)}.button--outline.button--color-primary,.button--text.button--color-primary{--button-fg:var(--uai-action-primary-default, #242729)}.button--outline.button--color-content,.button--text.button--color-content{--button-fg:var(--uai-content-primary, #242729)}.button--outline.button--color-positive,.button--text.button--color-positive{--button-fg:var(--uai-feedback-success, #047857)}.button--outline.button--color-negative,.button--text.button--color-negative{--button-fg:var(--uai-action-destructive, #cf0022)}.button--outline.button--color-primary,.button--outline.button--color-positive,.button--outline.button--color-negative{--button-border:var(--button-fg)}.button--outline.button--color-content{--button-border:var(--uai-border-input, #adb4b8)}.button--outline.button--color-content:hover:not(:disabled):not(.button--disabled):not(.button--loading),.button--outline.button--color-content:active:not(:disabled):not(.button--disabled):not(.button--loading){--button-border:var(--uai-content-secondary, #5f676d)}.button--outline.button--color-content:disabled,.button--outline.button--color-content.button--disabled{--button-border:var(--uai-border-default, #e4e6e7)}.button--justify-space-between{-ms-flex-pack:justify;justify-content:space-between}.button--position-row-first{border-top-right-radius:0;border-bottom-right-radius:0}.button--position-row-middle,.button--position-column-middle{border-radius:0}.button--position-row-last{border-top-left-radius:0;border-bottom-left-radius:0}.button--position-column-first{border-bottom-left-radius:0;border-bottom-right-radius:0}.button--position-column-last{border-top-left-radius:0;border-top-right-radius:0}.button__typo{--uai-typo-color:currentColor}.button__label{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;min-width:0}.button__label--hidden{display:none}.button__group{display:-ms-inline-flexbox;display:inline-flex;-ms-flex-align:center;align-items:center;gap:var(--uai-spacing-xs, 0.5rem)}.button__icon,.button__spinner{-ms-flex-negative:0;flex-shrink:0;pointer-events:none}.button__icon{--uai-icon-size:var(--button-icon-size);color:inherit}.button__spinner{--uai-spinner-size:var(--button-icon-size)}:host(.uai-button--group) .button{--button-border:transparent;border-radius:0}:host(.uai-button--group) .button:focus-visible{outline-offset:calc(-1 * var(--uai-spacing-3xs, 0.125rem))}'};var VARIANTS=["solid","outline","text"];var COLORS$1=["primary","content","negative","positive"];var SIZES$1=["compact","short","medium","large"];var JUSTIFY=["center","space-between"];var ICON_SIZE={compact:"x-small",short:"small",medium:"medium",large:"medium"};var supported=function(t,n,i,e){if(i.includes(n))return n;return e};var hasThemeRoot=function(t){var n=t;while(n){if(n.nodeType===Node.ELEMENT_NODE&&n.hasAttribute("data-uai-theme"))return true;n=n.parentNode||n.host||null}return false};var UaiButton=/** @class */function(){function t(t){var n=this;registerInstance(this,t);this.uaiClick=createEvent(this,"uaiClick");this.direction="row";this.hasLabel=true;
/**
         * If true, the button takes the full width of its container.
         */this.block=false;
/**
         * If true, the button takes the full width of its container with centered content.
         */this.fullWidth=false;
/**
         * Horizontal alignment of the button content. Can be one of:
         * 'center' (default), 'space-between' (left content to the left, right content to the right).
         */this.justifyContent="center";
/**
         * If true, the button is disabled.
         */this.disabled=false;
/**
         * Color of the button. Can be one of:
         * 'primary', 'content', 'negative', 'positive'.
         */this.color="primary";
/**
         * Size of the button. Can be one of:
         * 'compact' (`control-height/compact`), 'short' (`control-height/short`), 'medium' (`control-height/medium`), 'large' (`control-height/large`).
         */this.size="medium";
/**
         * Visual style of the button. Can be one of:
         * 'solid', 'outline', 'text'.
         */this.variant="solid";
/**
         * Icon rendered before the label. Uses the bds-icon component. Takes precedence over iconLeft.
         */this.icon=null;
/**
         * Icon rendered before the label. Uses the bds-icon component.
         */this.iconLeft=null;
/**
         * Icon rendered after the label. Uses the bds-icon component.
         */this.iconRight=null;
/**
         * If true, renders an 'arrow-right' icon after the label.
         */this.arrow=false;
/**
         * Address the button leads to. With it, the button renders a link (an `a` element) with the same look: it opens in another
         * tab with the browser's own gestures (right click, Ctrl+click, the middle button). Use for navigation; keep the button for
         * actions. uaiClick still fires with the native click, so an app router can call `preventDefault()` on a plain click and
         * navigate itself. Disabled or loading, the link has no address.
         */this.href=null;
/**
         * Where the link opens, such as `_blank` for another tab. Only with href.
         */this.target=null;
/**
         * Relationship of the link to the page it leads to. Only with href; `noopener` is added for `_blank`.
         */this.rel=null;
/**
         * Type of the button. Can be one of:
         * 'button', 'submit', 'reset'. 'submit' and 'reset' act on the enclosing form.
         */this.type="button";
/**
         * Theme of the icons. Can be one of:
         * 'outline', 'solid'.
         */this.iconTheme="outline";
/**
         * Type of the icons. Can be one of:
         * 'icon', 'logo', 'emoji'.
         */this.typeIcon="icon";
/**
         * If true, shows a loading spinner and blocks uaiClick.
         */this.loading=false;
/**
         * Accessible name of the button. Required when the button has no visible label.
         */this.ariaLabel=null;
/**
         * Expansion state of a controlled panel. Use on disclosure actions; pair with an overlay; avoid on unrelated buttons.
         */this.ariaExpanded=null;
/**
         * Type of popup the button opens. Use on activators of menus, listboxes and dialogs, such as uai-dropdown; pair with
         * aria-expanded; avoid on buttons that do not open a popup.
         */this.ariaHaspopup=null;
/**
         * Ids of the elements the button controls, separated by spaces, such as the uai-datepicker it opens. Use on
         * activators of a panel; pair with aria-expanded; avoid on buttons that do not control another element. The ids are
         * looked up in the button's document or shadow root.
         */this.ariaControls=null;
/**
         * Data test is the prop to specifically test the component action object.
         */this.dataTest=null;this.updateHasLabel=function(){n.hasLabel=Array.from(n.el.childNodes).some((function(t){return t.nodeType===Node.ELEMENT_NODE?true:t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!==""}))};this.handleClick=function(t){if(n.disabled||n.loading){t.preventDefault();t.stopPropagation();return}n.uaiClick.emit(t);if(!n.href)n.actOnForm()}}
/**
     * Focuses the native button (or link). Use to restore keyboard focus; pair with overlays; avoid accessing the button Shadow DOM.
     */t.prototype.setFocus=function(){return __awaiter(this,void 0,void 0,(function(){var t,n;return __generator(this,(function(i){(n=(t=this.el.shadowRoot)===null||t===void 0?void 0:t.querySelector(".button"))===null||n===void 0?void 0:n.focus();return[2/*return*/]}))}))};
/**
     * Sets the active (pressed) state of the button.
     */t.prototype.isActive=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.active=t;return[2/*return*/]}))}))};
/**
     * Sets the position of the button inside a group.
     */t.prototype.setPosition=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.position=t;return[2/*return*/]}))}))};
/**
     * Sets the direction of the group the button belongs to.
     */t.prototype.setDirection=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.direction=t;return[2/*return*/]}))}))};
/**
     * Sets the size of the button.
     */t.prototype.setSize=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.size=t;return[2/*return*/]}))}))};
/**
     * Sets the color of the button.
     */t.prototype.setColor=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.color=t;return[2/*return*/]}))}))};
/**
     * Sets the variant of the button.
     */t.prototype.setVariant=function(t){return __awaiter(this,void 0,void 0,(function(){return __generator(this,(function(n){this.variant=t;return[2/*return*/]}))}))};t.prototype.warnDeprecated=function(){};t.prototype.componentWillLoad=function(){this.warnDeprecated();this.updateHasLabel()};t.prototype.componentDidLoad=function(){if(!hasThemeRoot(this.el)){warnOnce("uai-button","theme-root","No [data-uai-theme] ancestor found. Wrap UAI components in <uai-theme-provider>.")}};t.prototype.componentDidRender=function(){this.linkControls()};
/**
     * aria-controls on the native button, inside the shadow root, cannot name ids of the page, so the controlled elements
     * are linked by element reference (ARIA element reflection), which may point to elements of an ancestor tree.
     */t.prototype.linkControls=function(){var t;var n=(t=this.el.shadowRoot)===null||t===void 0?void 0:t.querySelector(".button");if(!n||!("ariaControlsElements"in n))return;var i=this.el.getRootNode();var e=(this.ariaControls||"").split(" ").filter(Boolean).map((function(t){var n;return(n=i.getElementById)===null||n===void 0?void 0:n.call(i,t)})).filter(Boolean);n.ariaControlsElements=e.length?e:null};
// The native button lives in the shadow root, outside the light-DOM form, so a temporary native button
// inside the form performs the submit or reset (keeping validation and the submit event).
t.prototype.actOnForm=function(){if(this.type==="button")return;var t=this.el.closest("form");if(!t)return;var n=document.createElement(transformTag("button"));n.type=this.type;n.style.display="none";t.appendChild(n);n.click();n.remove()};t.prototype.renderIcon=function(t,n,i){var e;var r=this.iconTheme==="solid"?"solid":"outline";var o=(e={button__icon:true},e["button__icon--".concat(i)]=true,e);if(this.typeIcon==="icon"&&isUaiIcon(r,t)){return h("uai-icon",{class:o,name:t,theme:r,"aria-hidden":"true"})}warnOnce("uai-button","icon:".concat(r,":").concat(this.typeIcon,":").concat(t),'"'.concat(t,'" is not in the UAI icon set (theme "').concat(r,'", type "').concat(this.typeIcon,'"). Falling back to the legacy bds-icon, which is deprecated here.'));return h("bds-icon",{class:o,name:t,theme:this.iconTheme,type:this.typeIcon,color:"inherit",size:ICON_SIZE[n],"aria-hidden":"true"})};t.prototype.render=function(){var t;var n=supported("variant",this.variant,VARIANTS,"solid");var i=supported("color",this.color,COLORS$1,"primary");var e=supported("size",this.size,SIZES$1,"medium");var r=supported("justifyContent",this.justifyContent,JUSTIFY,"center");var o=this.icon||this.iconLeft;var a=this.arrow?"arrow-right":this.iconRight;var u=!this.hasLabel&&!!(o||a);if(u&&!this.ariaLabel){warnOnce("uai-button","icon-only-accessible-name","Icon-only buttons require an aria-label.")}var s=this.loading?h("uai-spinner",{class:"button__spinner",shape:"ring",color:"current",size:"extra-small",decorative:true}):o?this.renderIcon(o,e,"left"):null;var c=a&&!(u&&this.loading)?this.renderIcon(a,e,"right"):null;var l=h("span",{class:{button__label:true,"button__label--hidden":!this.hasLabel}},h("uai-typo",{class:"button__typo",tag:"span",variant:e==="compact"?"caption":"body-base",bold:"medium",margin:false,noWrap:true},h("slot",{onSlotchange:this.updateHasLabel})));var d=this.groupIcon&&r==="space-between"&&s;var b=(t={button:true},t["button--".concat(n)]=true,t["button--color-".concat(i)]=true,t["button--size-".concat(e)]=true,t["button--justify-".concat(r)]=true,t["button--position-".concat(this.direction,"-").concat(this.position)]=!!this.position,t["button--icon-only"]=u,t["button--active"]=!!this.active,t["button--loading"]=this.loading,t);var f=[d?h("span",{class:"button__group"},s,l):[s,l],c];var p={"uai-button--block":this.block||this.fullWidth,"uai-button--group":!!this.position};if(this.href){
// A link: no address while disabled or loading (it does not navigate, and says so).
var v=this.disabled||this.loading;var g=linkRel(this.target,this.rel);return h(Host,{class:p},h("a",{class:Object.assign(Object.assign({},b),{"button--disabled":this.disabled}),part:"button",href:v?undefined:this.href,target:v?undefined:this.target||undefined,rel:v?undefined:g,role:v?"link":undefined,"aria-disabled":v?"true":undefined,"aria-busy":this.loading?"true":undefined,"aria-label":this.ariaLabel||undefined,"data-test":this.dataTest,onClick:this.handleClick},f))}return h(Host,{class:p},h("button",{class:b,part:"button",type:"button",disabled:this.disabled,"aria-disabled":this.loading?"true":undefined,"aria-busy":this.loading?"true":undefined,"aria-label":this.ariaLabel||undefined,"aria-expanded":this.ariaExpanded,"aria-haspopup":this.ariaHaspopup||undefined,"aria-pressed":this.active===undefined?undefined:String(this.active),"data-test":this.dataTest,onClick:this.handleClick},f))};Object.defineProperty(t.prototype,"el",{get:function(){return getElement(this)},enumerable:false,configurable:true});Object.defineProperty(t,"watchers",{get:function(){return{groupIcon:[{warnDeprecated:0}],bdsLoadingVariant:[{warnDeprecated:0}],bdsLoadingColor:[{warnDeprecated:0}]}},enumerable:false,configurable:true});return t}();UaiButton.style=uaiButtonCss();var uaiSpinnerCss=function(){return":host{--spinner-size:var(--uai-sizing-4xl, 4rem);--spinner-stroke:calc(var(--uai-border-width-thick, 2px) * 2);--spinner-color:var(--uai-content-primary, #242729);display:-ms-inline-flexbox;display:inline-flex;-ms-flex-negative:0;flex-shrink:0;vertical-align:middle;color:var(--spinner-color)}:host(.uai-spinner--extra-small){--spinner-size:var(--uai-sizing-sm, 1rem);--spinner-stroke:var(--uai-border-width-thick, 2px)}:host(.uai-spinner--small){--spinner-size:var(--uai-sizing-xl, 2rem);--spinner-stroke:calc(var(--uai-border-width-thick, 2px) * 1.5)}:host(.uai-spinner--color-light){--spinner-color:var(--uai-action-primary-foreground, #ffffff)}:host(.uai-spinner--color-content){--spinner-color:var(--uai-content-inverse, #ffffff)}:host(.uai-spinner--color-positive){--spinner-color:var(--uai-feedback-success, #047857)}:host(.uai-spinner--color-negative){--spinner-color:var(--uai-feedback-error, #b91c1c)}:host(.uai-spinner--color-current){--spinner-color:currentColor}.spinner{display:-ms-inline-flexbox;display:inline-flex;position:relative}.spinner__drawing{display:block;width:var(--uai-spinner-size, var(--spinner-size));height:var(--uai-spinner-size, var(--spinner-size));fill:none;stroke:currentColor;stroke-width:var(--spinner-stroke);stroke-linecap:round;-webkit-animation:uai-spinner-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite;animation:uai-spinner-spin var(--uai-duration-loop, 800ms) var(--uai-easing-linear, cubic-bezier(0, 0, 1, 1)) infinite}@media (prefers-reduced-motion: reduce){.spinner__drawing{-webkit-animation-duration:calc(var(--uai-duration-loop, 800ms) * 4);animation-duration:calc(var(--uai-duration-loop, 800ms) * 4)}}.spinner__line{stroke-width:2}.spinner__track,.spinner__arc{vector-effect:non-scaling-stroke}.spinner__track{stroke:var(--uai-spinner-track, transparent)}.spinner__arc{stroke-dasharray:75 100}.spinner__label{position:absolute;width:var(--uai-sizing-2xs, 0.5rem);height:var(--uai-sizing-2xs, 0.5rem);margin:0;padding:0;overflow:hidden;-webkit-clip-path:inset(50%);clip-path:inset(50%);white-space:nowrap;border:0}@media (forced-colors: active){:host{--spinner-color:CanvasText}:host(.uai-spinner--color-current){--spinner-color:currentColor}}@-webkit-keyframes uai-spinner-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}@keyframes uai-spinner-spin{to{-webkit-transform:rotate(360deg);transform:rotate(360deg)}}"};var SIZES=["extra-small","small","standard"];var COLORS=["main","light","content","positive","negative","current"];var SHAPES=["lines","ring"];var LABELS={pt_BR:"Carregando",en_US:"Loading",es_ES:"Cargando"};var LANGUAGES=Object.keys(LABELS);
// Eight strokes around the center of a 24-unit box, from radius 5 to radius 10, every 45 degrees.
var LINES=[[12,7,12,2],[15.54,8.46,19.07,4.93],[17,12,22,12],[15.54,15.54,19.07,19.07],[12,17,12,22],[8.46,15.54,4.93,19.07],[7,12,2,12],[8.46,8.46,4.93,4.93]];var pick=function(t,n,i,e){if(i.includes(n))return n;return e};var UaiSpinner=/** @class */function(){function t(t){registerInstance(this,t);
/**
         * @deprecated Kept from bds-loading-spinner, where it never changed the drawing. Use color.
         */this.variant="primary";
/**
         * Size: 'extra-small' (sizing/sm), 'small' (sizing/xl) or 'standard' (sizing/4xl, default, as in
         * bds-loading-spinner). Use 'extra-small' inline with text and in controls, 'standard' for an area that is loading;
         * pair with --uai-spinner-size to follow the size of an icon; avoid other values, which fall back to 'standard'.
         */this.size="standard";
/**
         * Color: 'main' (content/primary, default), 'light' (action/primary/foreground, on a primary action), 'content'
         * (content/inverse, on surface/inverse), 'positive' (feedback/success), 'negative' (feedback/error) or 'current'
         * (the text color around it). Use 'current' inside buttons, badges and links; pair the others with the surface
         * they name; avoid status colors without a text that says the status.
         */this.color="main";
/**
         * Drawing: 'lines' (default, eight strokes) or 'ring' (an arc, the bds-loading-spinner look). Use 'ring' inside
         * buttons and where a component already shows rings; pair 'ring' with --uai-spinner-track to show the full circle;
         * avoid mixing both drawings on the same screen.
         */this.shape="lines";
/**
         * Language of the default label: 'pt_BR' (default), 'en_US' or 'es_ES'. Use the language of the interface; pair
         * with label to change the text; avoid other values, which fall back to 'pt_BR'.
         */this.language="pt_BR";
/**
         * If true, the spinner is hidden from screen readers (no status role and no label). Use it when the parent
         * already says it is loading, such as a button with aria-busy or a visible "Salvando" text; avoid it when the
         * spinner is the only sign of the wait.
         */this.decorative=false;
/**
         * Value of the data-test attribute of the status element. Use in automated tests; avoid styling by it.
         */this.dataTest=null;this.announce=false}t.prototype.cancelAnnouncement=function(){if(this.frame!==undefined)cancelAnimationFrame(this.frame);this.frame=undefined;this.announce=false};t.prototype.onDecorativeChange=function(){this.cancelAnnouncement()};t.prototype.disconnectedCallback=function(){this.cancelAnnouncement()};t.prototype.connectedCallback=function(){var t;if((t=this.el.shadowRoot)===null||t===void 0?void 0:t.querySelector('[role="status"]'))this.scheduleAnnouncement()};t.prototype.componentDidRender=function(){this.scheduleAnnouncement()};t.prototype.scheduleAnnouncement=function(){var t=this;if(this.decorative||this.announce||this.frame!==undefined||typeof requestAnimationFrame==="undefined")return;
// Let the empty status reach the accessibility tree before changing its contents.
this.frame=requestAnimationFrame((function(){t.frame=requestAnimationFrame((function(){t.frame=undefined;t.announce=true}))}))};t.prototype.componentWillLoad=function(){};Object.defineProperty(t.prototype,"labelText",{get:function(){if(this.label)return this.label;return LABELS[pick("language",this.language,LANGUAGES,"pt_BR")]},enumerable:false,configurable:true});t.prototype.renderDrawing=function(t){return h("svg",{class:"spinner__drawing",viewBox:"0 0 24 24","aria-hidden":"true",focusable:"false"},t==="ring"?[h("circle",{class:"spinner__track",cx:"12",cy:"12",r:"10.5"}),h("circle",{class:"spinner__arc",cx:"12",cy:"12",r:"10.5",pathLength:"100"})]:LINES.map((function(t){var n=t[0],i=t[1],e=t[2],r=t[3];return h("line",{class:"spinner__line",x1:n,y1:i,x2:e,y2:r})})))};t.prototype.render=function(){var t;var n=pick("size",this.size,SIZES,"standard");var i=pick("color",this.color,COLORS,"main");var e=pick("shape",this.shape,SHAPES,"lines");return h(Host,{key:"f946f5ac843ccefaa2f8297e130afa9086d02b5d",class:(t={},t["uai-spinner--".concat(n)]=true,t["uai-spinner--color-".concat(i)]=true,t["uai-spinner--".concat(e)]=true,t),"aria-hidden":this.decorative?"true":null},h("span",{key:"c11e69863621137073448fdcaf184d7142489634",class:"spinner",part:"spinner",role:this.decorative?null:"status","data-test":this.dataTest},this.renderDrawing(e),!this.decorative&&h("span",{key:"4f777c02a81976f8adc63572e7937919892316eb",class:"spinner__label"},this.announce?this.labelText:"")))};Object.defineProperty(t.prototype,"el",{get:function(){return getElement(this)},enumerable:false,configurable:true});Object.defineProperty(t,"watchers",{get:function(){return{decorative:[{onDecorativeChange:0}]}},enumerable:false,configurable:true});return t}();UaiSpinner.style=uaiSpinnerCss();export{UaiButton as uai_button,UaiSpinner as uai_spinner};
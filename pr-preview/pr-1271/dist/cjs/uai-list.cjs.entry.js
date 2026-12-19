'use strict';

var index = require('./index-JW9Yq-qX.js');

const uaiListCss = () => `:host{display:block;width:100%}`;

const UaiList = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.uaiListCheckboxChange = index.createEvent(this, "uaiListCheckboxChange");
        this.uaiListRadioChange = index.createEvent(this, "uaiListRadioChange");
        this.uaiListSwitchChange = index.createEvent(this, "uaiListSwitchChange");
        this.uaiClickActionsButtons = index.createEvent(this, "uaiClickActionsButtons");
        this.uaiClickActionsButton = index.createEvent(this, "uaiClickActionsButton");
        this.itemListElement = null;
        /** Control of every row: checkbox, radio, switch or default. Use to make the whole list selectable; pair with the change events. When null, each row keeps its own typeList. */
        this.typeList = null;
        this.changedOptions = (event) => {
            const { detail } = event;
            if (detail.typeList == 'radio' && detail.checked == true) {
                // SOLFAC-117 (b, bug 1): value keeps the value string of the selected row, not the event detail.
                this.value = detail.value;
                this.syncRadios();
                const selected = this.items('radio').find((item) => item.value == detail.value);
                if (selected)
                    this.uaiListRadioChange.emit(this.summary(selected));
            }
            if (detail.typeList == 'checkbox') {
                this.uaiListCheckboxChange.emit(this.items('checkbox').filter((item) => item.checked).map((item) => this.summary(item)));
            }
            if (detail.typeList == 'switch') {
                this.uaiListSwitchChange.emit(this.items('switch').filter((item) => item.checked).map((item) => this.summary(item)));
            }
        };
        this.onClickActionsButtons = (event) => {
            const { detail } = event;
            this.uaiClickActionsButtons.emit(detail);
            // SOLFAC-117 (c): corrected spelling, emitted with the same detail.
            this.uaiClickActionsButton.emit(detail);
        };
    }
    componentWillLoad() {
        if (this.data)
            this.dataChanged();
    }
    componentWillRender() {
        if (this.data)
            this.updateData();
        if (!this.data) {
            this.setItemListElement();
        }
    }
    componentDidRender() {
        if (this.data) {
            this.internalDataChanged();
        }
    }
    componentDidLoad() {
        this.syncRadios();
    }
    dataChanged() {
        this.updateData();
    }
    valueChanged() {
        this.syncRadios();
    }
    internalDataChanged() {
        this.itemListElement = this.element.shadowRoot.querySelectorAll(`${index.transformTag("uai-list-item")}`);
    }
    get itemRole() {
        return this.typeList == 'radio' ? 'none' : 'listitem';
    }
    setItemListElement() {
        // getElementsByTagName is not rewritten by the compiler like querySelector, so it takes the registered name.
        this.itemListElement = this.element.getElementsByTagName(index.transformTag('uai-list-item'));
        for (let i = 0; i < this.itemListElement.length; i++) {
            const item = this.itemListElement[i];
            // SOLFAC-117 (b, bug 2): only a list with a typeList overrides the typeList of its rows.
            if (this.typeList)
                item.typeList = this.typeList;
            item.setAttribute('role', this.itemRole);
            item.addEventListener('uaiChecked', this.changedOptions);
        }
    }
    updateData() {
        if (this.data) {
            if (typeof this.data === 'string') {
                // Keep the current data if AngularJS has not interpolated the attribute yet; @Watch('data') reloads it.
                try {
                    this.internalData = JSON.parse(this.data);
                }
                catch (_a) {
                    // Not valid JSON yet.
                }
            }
            else {
                this.internalData = this.data;
            }
        }
    }
    items(type) {
        return Array.from(this.itemListElement || []).filter((item) => item.typeList == type);
    }
    summary(item) {
        return {
            value: item.value,
            text: item === null || item === void 0 ? void 0 : item.text,
            secondaryText: item === null || item === void 0 ? void 0 : item.secondaryText,
            avatarName: item === null || item === void 0 ? void 0 : item.avatarName,
            avatarThumbnail: item === null || item === void 0 ? void 0 : item.avatarThumbnail,
            typeList: item === null || item === void 0 ? void 0 : item.typeList,
        };
    }
    // SOLFAC-117 (b, bugs 1 and 4): a value set from outside selects the matching radio; the other radios are
    // cleared silently (uaiChecked is only for user interaction).
    syncRadios() {
        if (this.value === undefined || this.value === null || this.value === '')
            return;
        for (const radio of this.items('radio')) {
            radio.checked = radio.value == this.value;
        }
    }
    render() {
        return (index.h(index.Host, { key: '076c2629475d6ba71035021a6a72265ac2c9efa3', role: this.typeList == 'radio' ? 'radiogroup' : 'list' }, index.h("div", { key: '7aed1d6cfbf35af426fc31054a505350cb1f82df', class: "list" }, this.internalData ? (this.internalData.map((item, idx) => (index.h("uai-list-item", { key: idx, role: this.itemRole, value: item.value, text: item.text, typeList: this.typeList ? this.typeList : item.typeList, secondaryText: item.secondaryText, avatarName: item.avatarName, avatarThumbnail: item.avatarThumbnail, checked: item.checked, icon: item.icon, chips: item.chips, actionsButtons: item.actionsButtons, onUaiChecked: this.changedOptions, onUaiClickActionButtom: this.onClickActionsButtons, dataTest: item.dataTest })))) : (index.h("slot", null)))));
    }
    get element() { return index.getElement(this); }
    static get watchers() { return {
        "data": [{
                "dataChanged": 0
            }],
        "value": [{
                "valueChanged": 0
            }],
        "internalData": [{
                "internalDataChanged": 0
            }]
    }; }
};
UaiList.style = uaiListCss();

exports.uai_list = UaiList;

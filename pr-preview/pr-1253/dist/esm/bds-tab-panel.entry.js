import { r as registerInstance, h, H as Host } from './index-B3G05Lxx.js';

const tabPanelCss = () => `.bds-tab-panel{display:none;font-family:"Nunito Sans", "Carbona", "Tahoma", "Helvetica", "Arial", sans-serif;font-size:1rem;font-style:normal;font-weight:normal}.bds-tab-panel--selected{display:block}`;

const TabPanel = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        /**
         * State to control if a tab panel is current active
         */
        this.isActive = false;
    }
    handleTabChange(event) {
        this.isActive = event.detail == this.group;
    }
    render() {
        return (h(Host, { key: 'd7fc37cc024dc4ac01aecc84127967f3941021c7', class: {
                'bds-tab-panel': true,
                ['bds-tab-panel--selected']: this.isActive,
            } }, h("slot", { key: 'fa33a7b05def9c7461fbcd3f0a6053211551dbf2' })));
    }
};
TabPanel.style = tabPanelCss();

export { TabPanel as bds_tab_panel };

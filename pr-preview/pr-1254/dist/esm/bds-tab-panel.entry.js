import { r as registerInstance, h, H as Host } from './index-DUwG7Zwx.js';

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
        return (h(Host, { key: '01f4577a5c28fded52b44b9f68ef37da9e535cb4', class: {
                'bds-tab-panel': true,
                ['bds-tab-panel--selected']: this.isActive,
            } }, h("slot", { key: 'a43beb0c718d55cd74bc7381f96b5e2714e9c20d' })));
    }
};
TabPanel.style = tabPanelCss();

export { TabPanel as bds_tab_panel };

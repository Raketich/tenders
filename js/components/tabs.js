(function() {
    'use strict';

    class TabsManager {
        constructor(tabsContainer) {
            this.tabsContainer = tabsContainer;
            this.tabs = Array.from(tabsContainer.querySelectorAll('.tab'));
            this.currentTab = 'all';

            this.init();
        }

        init() {
            this.tabs.forEach(tab => {
                tab.addEventListener('click', (e) => this.handleTabClick(e));
            });

            const activeTab = this.tabs.find(tab => tab.classList.contains('active'));
            if (activeTab) {
                this.currentTab = activeTab.getAttribute('data-tab');
            }
        }

        handleTabClick(e) {
            const clickedTab = e.currentTarget;
            const tabValue = clickedTab.getAttribute('data-tab');

            if (tabValue === this.currentTab) {
                return;
            }

            this.switchTab(tabValue);
        }

        switchTab(tabValue) {
            this.tabs.forEach(tab => {
                if (tab.getAttribute('data-tab') === tabValue) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });

            this.currentTab = tabValue;
            this.filterContent(tabValue);

            console.log('Tab switched to:', tabValue);
        }

        filterContent(tabValue) {
            const cards = document.querySelectorAll('.tender-card');

            cards.forEach(card => {
                const cardStatus = card.getAttribute('data-status');

                if (tabValue === 'all') {
                    card.classList.remove('hidden');
                } else if (cardStatus === tabValue) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTabs);
    } else {
        initTabs();
    }

    function initTabs() {
        const tabsContainer = document.querySelector('.tabs');
        if (tabsContainer) {
            window.tabsManager = new TabsManager(tabsContainer);
        }
    }

})();

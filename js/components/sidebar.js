(function() {
    'use strict';

    function initSidebar() {
        const toggle = document.getElementById('mobileMenuToggle');

        if (toggle) {
            toggle.addEventListener('click', function() {
                console.log('Mobile menu toggle clicked');
            });
        }

        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();
                const navText = this.querySelector('.nav-text').textContent;
                console.log('Navigation clicked:', navText);
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSidebar);
    } else {
        initSidebar();
    }

})();

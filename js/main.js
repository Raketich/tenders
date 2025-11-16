(function() {
    'use strict';

    function init() {
        console.log('Tender Platform initialized');

        const favoritesBtn = document.querySelector('.btn-favorites');
        if (favoritesBtn) {
            favoritesBtn.addEventListener('click', function() {
                console.log('Favorites button clicked');
            });
        }

        const submitButtons = document.querySelectorAll('.btn-primary');
        submitButtons.forEach(button => {
            button.addEventListener('click', function() {
                console.log('Submit application button clicked');
            });
        });

        const tenderButtons = document.querySelectorAll('.btn-secondary');
        tenderButtons.forEach(button => {
            button.addEventListener('click', function() {
                console.log('Go to tender button clicked');
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();

(function() {
    'use strict';

    function initBookmarks() {
        const bookmarkButtons = document.querySelectorAll('.btn-bookmark');

        bookmarkButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();

                const card = this.closest('.tender-card');
                const cardTitle = card.querySelector('.card-title').textContent;

                console.log('Bookmark button clicked for:', cardTitle);
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBookmarks);
    } else {
        initBookmarks();
    }

})();

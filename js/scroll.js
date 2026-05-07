document.addEventListener('DOMContentLoaded', function () {
    const menu = document.querySelector('.menu');
    const menuToggle = document.querySelector('.menu-toggle');
    const menuLinks = document.querySelectorAll('#main-menu a');
    const items = document.querySelectorAll('.scroll-item');

    if (menu && menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('menu-open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Đóng menu' : 'Mở menu');
        });

        menuLinks.forEach((link) => {
            link.addEventListener('click', () => {
                menu.classList.remove('menu-open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Mở menu');
            });
        });
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.remove('visible');
                }
            });
        },
        {
            root: null,
            rootMargin: '0px',
            threshold: 0.2,
        }
    );

    items.forEach((item) => observer.observe(item));
});

document.addEventListener('DOMContentLoaded', () => {
    // Wait for React to render the components
    setTimeout(() => {
        const menuToggle = document.querySelector('.menu-toggle');
        const header = document.querySelector('header');
        let lastScrollTop = 0;
        let ticking = false;

        // Hide scrollbar functionality
        function hideScrollbar() {
            // Hide scrollbar for webkit browsers (Chrome, Safari)
            const style = document.createElement('style');
            style.innerHTML = `
                ::-webkit-scrollbar {
                    width: 0px;
                    background: transparent;
                }
                ::-webkit-scrollbar-thumb {
                    background: transparent;
                }
                /* For Firefox */
                html {
                    scrollbar-width: none;
                }
                /* For Internet Explorer and Edge */
                body {
                    -ms-overflow-style: none;
                }
            `;
            document.head.appendChild(style);
        }

        // Initialize scrollbar hiding
        hideScrollbar();

        if (menuToggle) {
            menuToggle.addEventListener('click', () => {
                const expanded = menuToggle.getAttribute('aria-expanded') === 'true' || false;
                menuToggle.setAttribute('aria-expanded', !expanded);
                menuToggle.classList.toggle('open');
            });
        }

        function onScroll() {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > lastScrollTop && scrollTop > 50) {
                // Scrolling down - hide header
                if (header && !header.classList.contains('hide-header')) {
                    header.classList.add('hide-header');
                }
            } else if (scrollTop === 0) {
                // At top - show header
                if (header && header.classList.contains('hide-header')) {
                    header.classList.remove('hide-header');
                }
            }
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(onScroll);
                ticking = true;
            }
        });

        // Add current year to footer
        const currentYearElement = document.getElementById('current-year');
        if (currentYearElement) {
            currentYearElement.textContent = new Date().getFullYear();
        }

        // Simple add to cart simulation
        const cart = [];
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        addToCartButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const productName = btn.parentElement.querySelector('h3').textContent;
                const productPrice = btn.parentElement.querySelector('p').textContent;
                cart.push({ name: productName, price: productPrice });
                alert(productName + ' added to cart!');
            });
        });

    }, 100); // Small delay to ensure React has rendered
});

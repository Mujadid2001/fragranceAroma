document.addEventListener('DOMContentLoaded', () => {
    // Wait for React to render the components
    setTimeout(() => {
        const slides = document.querySelectorAll('.carousel-slide');
        const prevButton = document.querySelector('.carousel-button.prev');
        const nextButton = document.querySelector('.carousel-button.next');
        let currentIndex = 0;
        let slideInterval;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
        }

        function startSlideShow() {
            slideInterval = setInterval(nextSlide, 4000);
        }

        function stopSlideShow() {
            clearInterval(slideInterval);
        }

        if (prevButton && nextButton && slides.length > 0) {
            prevButton.addEventListener('click', () => {
                stopSlideShow();
                prevSlide();
                startSlideShow();
            });

            nextButton.addEventListener('click', () => {
                stopSlideShow();
                nextSlide();
                startSlideShow();
            });

            // Initialize
            showSlide(currentIndex);
            startSlideShow();
        }
    }, 100); // Small delay to ensure React has rendered
});

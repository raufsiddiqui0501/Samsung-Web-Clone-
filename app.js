document.addEventListener('DOMContentLoaded', function() {
    var currentPosition = 0;
    var slider = document.getElementById('slider');
    var prevBtn = document.getElementById('prevBtn');
    var nextBtn = document.getElementById('nextBtn');
    var progressFill = document.getElementById('progressFill');
    var cardWidth = 280;
    var cards = document.querySelectorAll('.card');
    
    var containerWidth = document.querySelector('.slider-container').offsetWidth;
    var visibleCards = Math.floor(containerWidth / cardWidth);
 
    var maxSlides = cards.length - visibleCards;
    var maxScroll = -maxSlides * cardWidth;
    
    var currentSlide = 0;
    slider.style.transform = 'translateX(0px)';
    function updateProgress() {
        var progress = (currentSlide / maxSlides) * 100;
        progressFill.style.width = progress + '%';
    }

    function updateButtons() {
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide >= maxSlides;
    }

    function slideLeft() {
        if (currentSlide > 0) {
            currentSlide--;
            currentPosition += cardWidth;
            slider.style.transform = 'translateX(' + currentPosition + 'px)';
            updateButtons();
            updateProgress();
        }
    }

    function slideRight() {
        if (currentSlide < maxSlides) {
            currentSlide++;
            currentPosition -= cardWidth;
            slider.style.transform = 'translateX(' + currentPosition + 'px)';
            updateButtons();
            updateProgress();
        }
    }
    prevBtn.addEventListener('click', slideLeft);
    nextBtn.addEventListener('click', slideRight);

    updateButtons();
    updateProgress();
});
document.addEventListener('DOMContentLoaded', function() {
    var currentPosition = 0;
    var slider = document.getElementById('featureSlider');
    var prevBtn = document.getElementById('prevBtn2');
    var nextBtn = document.getElementById('nextBtn2');
    var progressFill = document.getElementById('progressFill2');
    var cardWidth = 330;
    var cards = document.querySelectorAll('.feature-card');
    

    console.log('Slider:', slider);
    console.log('Cards found:', cards.length);
    console.log('Prev button:', prevBtn);
    console.log('Next button:', nextBtn);
    
    var containerWidth = document.querySelector('.slider-container').offsetWidth;
    var visibleCards = Math.floor(containerWidth / cardWidth);
    
    var maxSlides = cards.length - visibleCards;
    if (maxSlides < 0) maxSlides = 0;
    var maxScroll = -maxSlides * cardWidth;
    
    var currentSlide = 0;
    slider.style.transform = 'translateX(0px)';
    function updateProgress() {
        if (maxSlides > 0) {
            var progress = (currentSlide / maxSlides) * 100;
            progressFill.style.width = progress + '%';
        }
    }
    function updateButtons() {
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide >= maxSlides;
    }
    function slideLeft() {
        console.log('Slide Left clicked, currentSlide:', currentSlide);
        if (currentSlide > 0) {
            currentSlide--;
            currentPosition += cardWidth;
            slider.style.transform = 'translateX(' + currentPosition + 'px)';
            console.log('New position:', currentPosition);
            updateButtons();
            updateProgress();
        }
    }

    function slideRight() {
        console.log('Slide Right clicked, currentSlide:', currentSlide, 'maxSlides:', maxSlides);
        if (currentSlide < maxSlides) {
            currentSlide++;
            currentPosition -= cardWidth;
            slider.style.transform = 'translateX(' + currentPosition + 'px)';
            console.log('New position:', currentPosition);
            updateButtons();
            updateProgress();
        }
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', slideLeft);
        nextBtn.addEventListener('click', slideRight);
        console.log('Event listeners added');
    }
    updateButtons();
    updateProgress();
    
    console.log('Initialization complete. MaxSlides:', maxSlides);
});
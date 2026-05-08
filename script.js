const animatedCards = document.querySelectorAll('.feature-box, .platform-card, .mini-box, .info-card');

animatedCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px) scale(1.01)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

window.addEventListener('scroll', () => {
    const header = document.querySelector('header');

    if (window.scrollY > 50) {
        header.style.background = 'rgba(7,11,20,.95)';
    }

    else {
        header.style.background = 'rgba(7,11,20,.6)';
    }
});
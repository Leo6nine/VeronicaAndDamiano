document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       STICKY NAVIGATION & MOBILE MENU
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');

    // Sticky Navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        // Handle navbar color when menu is open at top
        if (window.scrollY <= 50) {
            const logo = document.querySelector('.nav-logo');
            if (hamburger.classList.contains('active')) {
                logo.style.color = 'var(--color-dark)';
                document.querySelectorAll('.bar').forEach(bar => bar.style.backgroundColor = 'var(--color-purple)');
            } else {
                logo.style.color = '';
                document.querySelectorAll('.bar').forEach(bar => bar.style.backgroundColor = '');
            }
        }
    });

    // Close Mobile Menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            if (window.scrollY <= 50) {
                document.querySelector('.nav-logo').style.color = '';
                document.querySelectorAll('.bar').forEach(bar => bar.style.backgroundColor = '');
            }
        });
    });


    /* ==========================================================================
       SCROLL REVEAL ANIMATION
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load


    /* ==========================================================================
       COUNTDOWN TIMER (June 27, 2026, 10:00 AM Africa/Lagos)
       ========================================================================== */
    // Lagos is UTC/GMT +1
    const weddingDate = new Date('2026-06-27T10:00:00+01:00').getTime();

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const countdownGrid = document.getElementById('countdown-timer');
    const celebrationMessage = document.getElementById('celebration-message');

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance <= 0) {
            clearInterval(countdownInterval);
            countdownGrid.classList.add('hidden');
            celebrationMessage.classList.remove('hidden');
            // Add a small bounce animation to the celebration message
            celebrationMessage.animate([
                { transform: 'scale(0.9)', opacity: 0 },
                { transform: 'scale(1.05)', opacity: 1 },
                { transform: 'scale(1)', opacity: 1 }
            ], { duration: 800, easing: 'ease-out' });
            return;
        }

        // Time calculations
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Animation logic: only animate if value changes
        updateNumber(daysEl, days);
        updateNumber(hoursEl, hours);
        updateNumber(minutesEl, minutes);
        updateNumber(secondsEl, seconds);
    };

    const updateNumber = (element, newValue) => {
        const formattedValue = newValue < 10 ? '0' + newValue : newValue;
        if (element.innerText !== formattedValue.toString()) {
            // Apply flip/fade effect
            element.animate([
                { opacity: 0.5, transform: 'translateY(-10px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ], { duration: 300, easing: 'ease-out' });
            element.innerText = formattedValue;
        }
    };

    // Initial call and set interval
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);


    /* ==========================================================================
       GALLERY LIGHTBOX
       ========================================================================== */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');
    const galleryItems = document.querySelectorAll('.gallery-item img');

    galleryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            lightbox.style.display = 'block';
            lightboxImg.src = e.target.src;
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    const closeLightboxFunc = () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    };

    closeLightbox.addEventListener('click', closeLightboxFunc);

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            closeLightboxFunc();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            closeLightboxFunc();
        }
    });

});

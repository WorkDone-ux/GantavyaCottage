
// ========================================
// Page Preloader
// ========================================
const preloader = document.getElementById('preloader');

if (preloader) {
    const minimumDuration = 1000;
    const startTime = performance.now();

    const hidePreloader = () => {
        const elapsedTime = performance.now() - startTime;
        const remainingTime = Math.max(0, minimumDuration - elapsedTime);

        setTimeout(() => {
            preloader.classList.add('is-hidden');
        }, remainingTime);
    };

    if (document.readyState === 'complete') {
        hidePreloader();
    } else {
        window.addEventListener('load', hidePreloader, { once: true });
    }

    // Fallback for slow-loading resources
    setTimeout(hidePreloader, 1000);
}

// ========================================
// Sticky Navigation
// ========================================
const header = document.getElementById('siteHeader');
const backToTop = document.getElementById('backToTop');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

function updateHeader() {
    const menuOpen = mobileMenu && !mobileMenu.classList.contains('hidden');

    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 30 || menuOpen);
    }

    if (backToTop) {
        backToTop.classList.toggle('visible', window.scrollY > 350);
    }
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// ========================================
// Mobile Navigation
// ========================================
if (menuToggle && mobileMenu) {
    const menuIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', () => {
        const open = !mobileMenu.classList.toggle('hidden');

        menuToggle.setAttribute('aria-expanded', String(open));

        if (menuIcon) {
            menuIcon.className = open
                ? 'fa-solid fa-xmark'
                : 'fa-solid fa-bars';
        }

        updateHeader();
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuToggle.setAttribute('aria-expanded', 'false');

            if (menuIcon) {
                menuIcon.className = 'fa-solid fa-bars';
            }

            updateHeader();
        });
    });
}

// ========================================
// Back to Top
// ========================================
if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'instant'
                : 'smooth'
        });
    });
}

// ========================================
// Date Pickers
// ========================================
const checkIn = document.getElementById('checkIn');
const checkOut = document.getElementById('checkOut');

if (checkIn && checkOut && typeof flatpickr !== 'undefined') {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const checkout = flatpickr(checkOut, {
        dateFormat: 'Y-m-d',
        altInput: true,
        altFormat: 'd M, Y',
        minDate: tomorrow,
        defaultDate: tomorrow,
        disableMobile: true
    });

    flatpickr(checkIn, {
        dateFormat: 'Y-m-d',
        altInput: true,
        altFormat: 'd M, Y',
        minDate: 'today',
        defaultDate: 'today',
        disableMobile: true,

        onChange: function (dates) {
            if (!dates.length) return;

            const nextDay = new Date(dates[0]);
            nextDay.setDate(nextDay.getDate() + 1);

            checkout.set('minDate', nextDay);

            if (
                !checkout.selectedDates.length ||
                checkout.selectedDates[0] < nextDay
            ) {
                checkout.setDate(nextDay);
            }
        }
    });
}

// ========================================
// AOS Animation
// ========================================
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 600,
        once: true,
        offset: 50,
        easing: 'ease-out',
        disable: () => window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches
    });
}

// ========================================
// Copyright Year
// ========================================
const currentYear = document.getElementById('currentYear');

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

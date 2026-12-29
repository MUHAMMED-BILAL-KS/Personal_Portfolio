// ===================================
// Navigation Menu Drawer Toggle
// ===================================
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const navClose = document.getElementById('navClose');
const navBackdrop = document.getElementById('navBackdrop');

function openMenu() {
    if (!navMenu) return;
    navMenu.classList.add('show-menu');
    navBackdrop?.classList.add('is-open');
    document.body.classList.add('nav-open');
    navToggle?.setAttribute('aria-expanded', 'true');
    navBackdrop?.setAttribute('aria-hidden', 'false');
}

function closeMenu() {
    if (!navMenu) return;
    navMenu.classList.remove('show-menu');
    navBackdrop?.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navBackdrop?.setAttribute('aria-hidden', 'true');
}

if (navToggle) {
    navToggle.addEventListener('click', () => {
        if (navMenu?.classList.contains('show-menu')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

navClose?.addEventListener('click', closeMenu);
navBackdrop?.addEventListener('click', closeMenu);

document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navMenu?.classList.contains('show-menu')) {
        closeMenu();
        navToggle?.focus();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && navMenu?.classList.contains('show-menu')) {
        closeMenu();
    }
});

// ===================================
// Active Link on Scroll
// ===================================
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 120;
        const sectionId = current.getAttribute('id');
        const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);

        if (!link) return;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            link.classList.add('active-link');
        } else {
            link.classList.remove('active-link');
        }
    });
}

window.addEventListener('scroll', scrollActive, { passive: true });
scrollActive();

// ===================================
// About Tabs
// ===================================
const tabButtons = document.querySelectorAll('.tab__button');
const tabContents = document.querySelectorAll('.tab__content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const targetTab = button.getAttribute('data-tab');
        const targetEl = targetTab ? document.getElementById(targetTab) : null;
        if (!targetEl) return;

        tabButtons.forEach(btn => btn.classList.remove('tab__button--active'));
        tabContents.forEach(content => content.classList.remove('tab__content--active'));

        button.classList.add('tab__button--active');
        targetEl.classList.add('tab__content--active');
    });
});

// ===================================
// Contact Form Submission (Email)
// ===================================
const form = document.getElementById('contactForm');
const msg = document.getElementById('msg');

if (form && msg) {
    form.addEventListener('submit', e => {
        e.preventDefault();

        const name = form.querySelector('input[name="name"]').value.trim();
        const email = form.querySelector('input[name="email"]').value.trim();
        const message = form.querySelector('textarea[name="message"]').value.trim();

        const subject = `Portfolio Contact from ${name}`;
        const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;

        window.location.href = `mailto:Muhammedbilal367@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

        msg.textContent = 'Opening your email client...';
        msg.style.display = 'block';

        setTimeout(() => {
            msg.textContent = '';
            msg.style.display = 'none';
            form.reset();
        }, 3000);
    });
}

// ===================================
// Scroll Reveal Animation
// ===================================
const revealTargets = document.querySelectorAll('.project__card, .experience__card, .contact__container');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08 }
    );
    revealTargets.forEach(el => observer.observe(el));
} else {
    revealTargets.forEach(el => el.classList.add('fade-in-up'));
}

// ===================================
// Header Shadow on Scroll
// ===================================
const header = document.getElementById('header');

function scrollHeader() {
    if (!header) return;
    if (window.scrollY >= 40) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}

window.addEventListener('scroll', scrollHeader, { passive: true });
scrollHeader();

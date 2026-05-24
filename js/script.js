// ===================================
// Mobile Menu Toggle
// ===================================

function toggleMenu() {
    const menu = document.getElementById('navMenu');
    menu.classList.toggle('active');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    const menu = document.getElementById('navMenu');
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    
    if (!nav.contains(event.target) && menu.classList.contains('active')) {
        menu.classList.remove('active');
    }
});

// ===================================
// Section snap navigation
// ===================================

const SNAP_SECTIONS = Array.from(document.querySelectorAll('section[id]'));
let activeSectionIndex = 0;

function scrollToSection(index, behavior = 'smooth') {
    if (index < 0 || index >= SNAP_SECTIONS.length) return;
    activeSectionIndex = index;
    SNAP_SECTIONS[index].scrollIntoView({ behavior, block: 'start' });
}

function setActiveSection(id) {
    document.querySelectorAll('nav a').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });

    document.querySelectorAll('.snap-dot').forEach(dot => {
        dot.classList.toggle('active', dot.dataset.section === id);
    });

    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.style.opacity = id === 'home' ? '1' : '0';
    }
}

function buildSnapDots() {
    const container = document.getElementById('snapDots');
    if (!container) return;

    SNAP_SECTIONS.forEach((section) => {
        const id = section.getAttribute('id');
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'snap-dot';
        dot.dataset.section = id;
        dot.setAttribute('aria-label', `Go to ${id} section`);
        dot.addEventListener('click', () => {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            document.getElementById('navMenu').classList.remove('active');
        });
        container.appendChild(dot);
    });
}

buildSnapDots();

// Smooth scrolling via nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            document.getElementById('navMenu').classList.remove('active');
        }
    });
});

// Active section tracking (scroll snap)
const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
                const id = entry.target.getAttribute('id');
                activeSectionIndex = SNAP_SECTIONS.findIndex((s) => s.id === id);
                setActiveSection(id);
            }
        });
    },
    { threshold: [0.45, 0.6], rootMargin: '-35% 0px -35% 0px' }
);

SNAP_SECTIONS.forEach((section) => sectionObserver.observe(section));

// Swipe up/down between sections (touch + trackpad-friendly)
let touchStartY = 0;
let touchStartX = 0;
let isScrollingSection = false;

document.addEventListener(
    'touchstart',
    (e) => {
        touchStartY = e.changedTouches[0].screenY;
        touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
);

document.addEventListener(
    'touchend',
    (e) => {
        const deltaY = touchStartY - e.changedTouches[0].screenY;
        const deltaX = Math.abs(touchStartX - e.changedTouches[0].screenX);

        if (Math.abs(deltaY) < 60 || deltaX > Math.abs(deltaY)) return;

        const currentSection = SNAP_SECTIONS[activeSectionIndex];
        const atTop = window.scrollY <= currentSection.offsetTop + 5;
        const atBottom =
            window.scrollY + window.innerHeight >=
            currentSection.offsetTop + currentSection.offsetHeight - 5;

        if (deltaY > 0 && atBottom) {
            scrollToSection(activeSectionIndex + 1);
        } else if (deltaY < 0 && atTop) {
            scrollToSection(activeSectionIndex - 1);
        }
    },
    { passive: true }
);

let wheelCooldown = false;
document.addEventListener(
    'wheel',
    (e) => {
        if (wheelCooldown || Math.abs(e.deltaY) < 30) return;

        const currentSection = SNAP_SECTIONS[activeSectionIndex];
        const atTop = window.scrollY <= currentSection.offsetTop + 5;
        const atBottom =
            window.scrollY + window.innerHeight >=
            currentSection.offsetTop + currentSection.offsetHeight - 5;

        if (e.deltaY > 0 && atBottom) {
            e.preventDefault();
            wheelCooldown = true;
            scrollToSection(activeSectionIndex + 1);
            setTimeout(() => { wheelCooldown = false; }, 700);
        } else if (e.deltaY < 0 && atTop) {
            e.preventDefault();
            wheelCooldown = true;
            scrollToSection(activeSectionIndex - 1);
            setTimeout(() => { wheelCooldown = false; }, 700);
        }
    },
    { passive: false }
);

// ===================================
// Contact Form Submission
// ===================================

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Here you can add your form submission logic
    // For now, we'll just show an alert
    alert(`Thank you, ${name}! Your message has been received. I'll get back to you soon at ${email}.`);
    
    // Reset form
    this.reset();
    
    // Optional: Send to email service like EmailJS, Formspree, etc.
    // Example with mailto (opens email client):
    // window.location.href = `mailto:ezekielbalogun56@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
});

// ===================================
// Scroll Animations (Fade In on Scroll)
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and items for animation
document.addEventListener('DOMContentLoaded', function() {
    const elementsToAnimate = document.querySelectorAll(
        '.skill-card, .experience-item, .project-card'
    );
    
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===================================
// Navbar Background on Scroll
// ===================================

window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
    } else {
        nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    }
});

// Initial active section
if (SNAP_SECTIONS.length) {
    setActiveSection(SNAP_SECTIONS[0].id);
}

// ===================================
// Add Current Year to Footer
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    const footer = document.querySelector('footer p');
    if (footer) {
        const currentYear = new Date().getFullYear();
        footer.textContent = footer.textContent.replace('2025', currentYear);
    }
});

// ===================================
// Performance: Debounce Scroll Events
// ===================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to scroll event (optional optimization)
const debouncedScroll = debounce(function() {
    // Any additional scroll logic can go here
}, 10);

window.addEventListener('scroll', debouncedScroll);

// ===================================
// Console Message
// ===================================

console.log('%c👋 Hi there!', 'font-size: 20px; color: #2dd4bf; font-weight: bold;');
console.log('%cInterested in working together? Reach out at ezekielbalogun56@gmail.com', 'font-size: 14px; color: #5eead4;');

// ===================================
// Prevent Right Click (Optional - Remove if not needed)
// ===================================

// Uncomment below if you want to disable right-click
// document.addEventListener('contextmenu', event => event.preventDefault());

// ===================================
// Loading Animation
// ===================================

window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(function() {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

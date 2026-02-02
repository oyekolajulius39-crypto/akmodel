// AKMODEL GROUP - Interactive JavaScript

// ===== Mobile Menu Toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const body = document.body;

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = mobileToggle.querySelectorAll('span');
        if (mobileToggle.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(8px, -8px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
            const spans = mobileToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        });
    });
}

// ===== Sticky Navigation =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== AOS (Animate On Scroll) Implementation =====
class AOS {
    constructor() {
        this.elements = document.querySelectorAll('[data-aos]');
        this.options = {
            offset: 100,
            duration: 800,
            delay: 0
        };
        this.init();
    }

    init() {
        if (this.elements.length === 0) return;

        // Initial check
        this.checkElements();

        // Check on scroll
        let scrolling = false;
        window.addEventListener('scroll', () => {
            scrolling = true;
        });

        setInterval(() => {
            if (scrolling) {
                scrolling = false;
                this.checkElements();
            }
        }, 100);

        // Check on resize
        window.addEventListener('resize', () => {
            this.checkElements();
        });
    }

    checkElements() {
        const windowHeight = window.innerHeight;
        const scrollTop = window.pageYOffset;

        this.elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top + scrollTop;
            const elementHeight = element.offsetHeight;
            const offset = this.options.offset;

            // Check if element is in viewport
            if (scrollTop + windowHeight >= elementTop + offset && 
                scrollTop <= elementTop + elementHeight) {
                
                // Get delay if specified
                const delay = element.getAttribute('data-aos-delay') || 0;
                
                setTimeout(() => {
                    element.classList.add('aos-animate');
                }, delay);
            }
        });
    }
}

// Initialize AOS
document.addEventListener('DOMContentLoaded', () => {
    new AOS();
});

// ===== Property Search Form =====
const searchForm = document.querySelector('.search-form');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const location = document.getElementById('location').value;
        const propertyType = document.getElementById('property-type').value;
        const priceRange = document.getElementById('price-range').value;
        
        // Build query string
        const params = new URLSearchParams();
        if (location) params.append('location', location);
        if (propertyType) params.append('type', propertyType);
        if (priceRange) params.append('price', priceRange);
        
        // Redirect to properties page with filters
        window.location.href = `properties.html?${params.toString()}`;
    });
}

// ===== Counter Animation =====
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Animation speed

    counters.forEach(counter => {
        const animate = () => {
            const value = +counter.getAttribute('data-target') || +counter.innerText.replace(/\D/g, '');
            const data = +counter.innerText.replace(/\D/g, '') || 0;
            
            const time = value / speed;
            
            if (data < value) {
                counter.innerText = Math.ceil(data + time) + '+';
                setTimeout(animate, 1);
            } else {
                counter.innerText = value + '+';
            }
        };
        
        // Store original value
        const originalValue = counter.innerText.replace(/\D/g, '');
        counter.setAttribute('data-target', originalValue);
        counter.innerText = '0+';
        
        // Check if element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
};

// Initialize counter animation
document.addEventListener('DOMContentLoaded', animateCounters);

// ===== Property Card Hover Effect =====
const propertyCards = document.querySelectorAll('.property-card');
propertyCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// ===== Parallax Effect on Hero =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-image');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===== Form Validation Helper =====
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

const validatePhone = (phone) => {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
};

// ===== WhatsApp Float Button Interaction =====
const whatsappFloat = document.querySelector('.whatsapp-float');
if (whatsappFloat) {
    // Add ripple effect on click
    whatsappFloat.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255,255,255,0.6);
            width: 100px;
            height: 100px;
            margin-top: -50px;
            margin-left: -50px;
            animation: ripple 0.6s;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        from {
            opacity: 1;
            transform: scale(0);
        }
        to {
            opacity: 0;
            transform: scale(2);
        }
    }
`;
document.head.appendChild(style);

// ===== Active Page Highlighting =====
const setActivePage = () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a:not(.nav-cta)');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
};

document.addEventListener('DOMContentLoaded', setActivePage);

// ===== Loading Animation =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ===== Prevent FOUC (Flash of Unstyled Content) =====
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '1';
});

// ===== Console Welcome Message =====
console.log('%c👋 Welcome to Akmodel Group', 'color: #dc2626; font-size: 20px; font-weight: bold;');
console.log('%cMaking Property and Real Estate Investment Easy', 'color: #0f172a; font-size: 14px;');
console.log('%c🌐 Visit: www.akmodelgroup.com', 'color: #334155; font-size: 12px;');

// ===== Performance Monitoring =====
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            if (perfData) {
                console.log(`⚡ Page loaded in ${(perfData.loadEventEnd - perfData.loadEventStart).toFixed(2)}ms`);
            }
        }, 0);
    });
}

// ===== Export utilities for other pages =====
window.AkmodelUtils = {
    validateEmail,
    validatePhone,
    animateCounters
};

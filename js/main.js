// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        const expanded = navMenu.classList.contains('active');
        hamburger.setAttribute('aria-expanded', expanded);
        hamburger.setAttribute('aria-label', expanded ? 'Close navigation menu' : 'Open navigation menu');
    });

    // Keyboard support for hamburger
    hamburger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            hamburger.click();
        }
    });

    // Close menu when clicking on a nav link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handler and validation
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        const fullname = document.getElementById('fullname');
        const email = document.getElementById('email');

        // Reset previous error states
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });

        let isValid = true;

        // Validate full name
        if (!fullname.value.trim()) {
            showFieldError(fullname, 'Full name is required');
            isValid = false;
        } else if (fullname.value.trim().length < 2) {
            showFieldError(fullname, 'Please enter your full name');
            isValid = false;
        }

        // Validate phone
        const phone = document.getElementById('phone');
        if (phone) {
            const phonePattern = /^[+\d\s\-()]{7,15}$/;
            if (!phone.value.trim()) {
                showFieldError(phone, 'Phone number is required');
                isValid = false;
            } else if (!phonePattern.test(phone.value.trim())) {
                showFieldError(phone, 'Please enter a valid phone number');
                isValid = false;
            }
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            showFieldError(email, 'Email address is required');
            isValid = false;
        } else if (!emailPattern.test(email.value.trim())) {
            showFieldError(email, 'Please enter a valid email address');
            isValid = false;
        }

        if (!isValid) {
            e.preventDefault();
            // Scroll to first error
            const firstError = document.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return false;
        }
        // Netlify handles success redirect to /success.html
    });
}

function showFieldError(field, message) {
    const formGroup = field.closest('.form-group');
    formGroup.classList.add('error');

    // Remove existing error message
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ff4444';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';
    formGroup.appendChild(errorDiv);
}

function showSuccessMessage() {
    // Create success overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;

    const message = document.createElement('div');
    message.style.cssText = `
        background: #242424;
        padding: 2rem;
        border-radius: 10px;
        text-align: center;
        max-width: 400px;
        margin: 0 20px;
        border: 2px solid #ff4444;
    `;

    message.innerHTML = `
        <h3 style="color: #ff4444; margin-bottom: 1rem;">Thank You!</h3>
        <p style="color: #cccccc; margin-bottom: 0.8rem;">Your inquiry has been submitted successfully. We'll get back to you shortly.</p>
        <p style="color: #888; font-size: 0.9rem; margin-bottom: 1.5rem;">You can also reach us directly:<br>
        <a href="tel:+919840496746" style="color:#ff4444;">+91 98404 96746</a> &nbsp;|&nbsp;
        <a href="mailto:info@stealthgear.in" style="color:#ff4444;">info@stealthgear.in</a></p>
        <button onclick="this.closest('.success-overlay').remove()" style="
            background: #ff4444;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 1rem;
        ">Close</button>
    `;

    overlay.className = 'success-overlay';
    overlay.appendChild(message);
    document.body.appendChild(overlay);
}

// Subtle reveal-on-scroll: adds a class (never hides content if JS is slow,
// blocked, or a tool captures the page without scrolling).
const revealObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObserver.unobserve(entry.target);
        }
    });
}, revealObserverOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('section:not(.hero)').forEach(section => {
        section.classList.add('reveal');
        revealObserver.observe(section);
    });
});

// Add active state to navigation based on scroll position
let isScrolling = false;
window.addEventListener('scroll', () => {
    if (!isScrolling) {
        window.requestAnimationFrame(() => {
            updateActiveNavigation();
            isScrolling = false;
        });
        isScrolling = true;
    }
});

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 150; // Offset for navbar

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = sectionId;
        }
    });

    // Update navigation active states
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Navbar background opacity on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = 'rgba(26, 26, 26, 0.98)';
    } else {
        navbar.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
    }
});

// Enhance form interactions
document.addEventListener('DOMContentLoaded', () => {
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea, .form-group select');

    formInputs.forEach(input => {
        // Add focus/blur animations
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });

        // Remove error state on input
        input.addEventListener('input', () => {
            const formGroup = input.closest('.form-group');
            if (formGroup.classList.contains('error')) {
                formGroup.classList.remove('error');
                const errorMessage = formGroup.querySelector('.error-message');
                if (errorMessage) {
                    errorMessage.remove();
                }
            }
        });
    });
});

// Add loading states to buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    if (button.type === 'submit') {
        button.addEventListener('click', function() {
            if (this.form && this.form.checkValidity()) {
                this.style.opacity = '0.8';
                this.textContent = 'Submitting...';
            }
        });
    }
});

// Add hover effects to service cards
document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Preload images for better performance
function preloadImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        const imagePreload = new Image();
        imagePreload.src = img.src;
    });
}

// Call preload after DOM is loaded
document.addEventListener('DOMContentLoaded', preloadImages);

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        const navMenu = document.getElementById('navMenu');
        const hamburger = document.getElementById('hamburger');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }

        // Close success overlay if open
        const successOverlay = document.querySelector('.success-overlay');
        if (successOverlay) {
            successOverlay.remove();
        }
    }
});

// Performance monitoring
window.addEventListener('load', () => {
    // Log page load time for optimization purposes
    const loadTime = performance.now();
    console.log(`StealthGear website loaded in ${Math.round(loadTime)}ms`);
});
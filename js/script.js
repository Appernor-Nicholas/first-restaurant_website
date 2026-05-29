/* =====================================================
   LUMIÈRE - RESTAURANT WEBSITE JAVASCRIPT
   Interactive Features: Navigation, Forms, Filtering
   ===================================================== */

// ================== DOM ELEMENTS ==================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');
const reservationForm = document.getElementById('reservationForm');
const successMessage = document.getElementById('successMessage');

// ================== HAMBURGER MENU TOGGLE ==================
/**
 * Toggles the mobile hamburger menu
 * Adds/removes active class to show/hide menu
 */
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

/**
 * Closes menu when a navigation link is clicked
 */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/**
 * Close menu when clicking outside
 */
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    }
});

// ================== NAVIGATION ACTIVE STATE ==================
/**
 * Updates active navigation link based on current page
 */
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (href === 'index.html' && currentPage === '')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Run on page load
document.addEventListener('DOMContentLoaded', setActiveNavLink);

// ================== MENU FILTERING ==================
/**
 * Filters menu items based on selected category
 * Shows/hides menu cards with smooth animation
 */
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const selectedFilter = button.getAttribute('data-filter');
        
        // Filter menu items
        menuCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            
            if (selectedFilter === 'all' || cardCategory === selectedFilter) {
                // Show card with fade-in animation
                card.classList.remove('fade-out');
                card.classList.add('fade-in');
                card.style.display = 'block';
            } else {
                // Hide card with fade-out animation
                card.classList.remove('fade-in');
                card.classList.add('fade-out');
                
                // Remove from DOM after animation
                setTimeout(() => {
                    if (card.classList.contains('fade-out')) {
                        card.style.display = 'none';
                    }
                }, 300);
            }
        });
    });
});

// ================== FORM VALIDATION ==================
/**
 * Validation rules for form fields
 */
const validationRules = {
    name: {
        validate: (value) => value.trim().length >= 2,
        error: 'Please enter a valid name (minimum 2 characters)'
    },
    email: {
        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        error: 'Please enter a valid email address'
    },
    phone: {
        validate: (value) => /^[\d\s\-\+\(\)]{10,}$/.test(value.replace(/\s/g, '')),
        error: 'Please enter a valid phone number'
    },
    date: {
        validate: (value) => {
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return selectedDate >= today;
        },
        error: 'Please select a future date'
    },
    time: {
        validate: (value) => /^([0-1]\d|2[0-3]):[0-5]\d$/.test(value),
        error: 'Please select a valid time'
    },
    guests: {
        validate: (value) => value !== '',
        error: 'Please select number of guests'
    },
    terms: {
        validate: (value) => document.getElementById('terms').checked,
        error: 'Please accept the terms and conditions'
    }
};

/**
 * Validates a single field
 * @param {string} fieldName - Name of the field to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateField(fieldName) {
    const field = document.getElementById(fieldName);
    const errorElement = document.getElementById(fieldName + 'Error');
    const rule = validationRules[fieldName];
    
    if (!field || !rule) return true;
    
    const isValid = rule.validate(field.value);
    
    if (!isValid && errorElement) {
        errorElement.textContent = rule.error;
        field.classList.add('input-error');
        return false;
    } else if (errorElement) {
        errorElement.textContent = '';
        field.classList.remove('input-error');
    }
    
    return true;
}

/**
 * Validates all form fields
 * @returns {boolean} - True if all fields valid, false otherwise
 */
function validateForm() {
    let isValid = true;
    
    Object.keys(validationRules).forEach(fieldName => {
        if (!validateField(fieldName)) {
            isValid = false;
        }
    });
    
    return isValid;
}

/**
 * Real-time field validation on blur
 */
Object.keys(validationRules).forEach(fieldName => {
    const field = document.getElementById(fieldName);
    if (field) {
        field.addEventListener('blur', () => validateField(fieldName));
        // Clear error on input
        field.addEventListener('input', () => {
            const errorElement = document.getElementById(fieldName + 'Error');
            if (errorElement) {
                errorElement.textContent = '';
                field.classList.remove('input-error');
            }
        });
    }
});

// ================== FORM SUBMISSION ==================
/**
 * Handles reservation form submission
 * Validates form, shows success message, resets form
 */
reservationForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    if (!validateForm()) {
        console.log('Form validation failed');
        return;
    }
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        date: document.getElementById('date').value,
        time: document.getElementById('time').value,
        guests: document.getElementById('guests').value,
        occasion: document.getElementById('occasion').value,
        message: document.getElementById('message').value
    };
    
    console.log('Reservation data:', formData);
    
    // Show success message
    if (successMessage) {
        successMessage.style.display = 'block';
        successMessage.classList.add('fade-in');
    }
    
    // Hide form temporarily
    reservationForm.style.display = 'none';
    
    // Reset form
    reservationForm.reset();
    
    // In a real application, you would send this data to a server
    // Example: fetch('/api/reservations', { method: 'POST', body: JSON.stringify(formData) })
    
    // Restore form after 3 seconds
    setTimeout(() => {
        reservationForm.style.display = 'block';
        successMessage.style.display = 'none';
    }, 3000);
});

// ================== SCROLL ANIMATIONS ==================
/**
 * Adds animation to elements when they come into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards on page load
document.addEventListener('DOMContentLoaded', () => {
    const elementsToObserve = document.querySelectorAll(
        '.feature-card, .gallery-item, .testimonial-card, .menu-card, .about-card, .value-item'
    );
    
    elementsToObserve.forEach(element => {
        element.classList.add('fade-out');
        observer.observe(element);
    });
});

// ================== SMOOTH SCROLL ==================
/**
 * Smooth scrolling for anchor links
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ================== PARALLAX EFFECT ==================
/**
 * Creates subtle parallax effect on hero section
 */
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `0px ${scrollPosition * 0.5}px`;
    }
});

// ================== DYNAMIC DATE INPUT ==================
/**
 * Sets minimum date to today for date input
 */
const dateInput = document.getElementById('date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ================== UTILITY FUNCTIONS ==================

/**
 * Debounce function to limit execution frequency
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Throttle function to limit execution frequency
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
function throttle(func, limit) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ================== ACCESSIBILITY IMPROVEMENTS ==================
/**
 * Handle keyboard navigation
 */
document.addEventListener('keydown', (e) => {
    // Close menu on Escape
    if (e.key === 'Escape') {
        hamburger?.classList.remove('active');
        navMenu?.classList.remove('active');
    }
    
    // Tab navigation for menu
    if (e.key === 'Tab') {
        const activeElement = document.activeElement;
        if (activeElement?.classList.contains('nav-link')) {
            activeElement.classList.add('active');
        }
    }
});

// ================== LAZY LOADING IMAGES ==================
/**
 * Lazy load images for better performance
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ================== CONSOLE WELCOME MESSAGE ==================
console.log('%c✨ Welcome to Lumière ✨', 'font-size: 20px; color: #d4af37; font-weight: bold;');
console.log('%cWhere Elegance Meets Culinary Excellence', 'font-size: 14px; color: #b0b0b0;');
console.log('%cDesigned and crafted with passion', 'font-size: 12px; color: #888;');

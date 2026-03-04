/**
 * Subscription Page JavaScript
 * Handles interactive elements on the Subscription page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Load header and footer
    loadHeaderFooter();
    
    // Initialize components
    initBillingToggle();
    initDatePicker();
    initFAQAccordion();
    initTestimonialSlider();
    setupBackToTopButton();
    setupFormValidation();
    setupPlanSelection();
    
    // Add animation classes when elements come into view
    setupScrollAnimations();
    
    // Add smooth scrolling for anchor links
    setupSmoothScrolling();
});

/**
 * Load header and footer using JavaScript
 */
function loadHeaderFooter() {
    // Load header
    fetch('partials/header.html')
        .then(response => response.text())
        .then(html => {
            document.getElementById('header-placeholder').innerHTML = html;
            setActiveNavLink('subscription');
            initMobileMenu();
        })
        .catch(error => {
            console.error('Error loading header:', error);
        });
    
    // Load footer
    fetch('partials/footer.html')
        .then(response => response.text())
        .then(html => {
            document.getElementById('footer-placeholder').innerHTML = html;
        })
        .catch(error => {
            console.error('Error loading footer:', error);
        });
}

/**
 * Set active navigation link
 * @param {string} page - The current page identifier
 */
function setActiveNavLink(page) {
    // Small delay to ensure DOM is updated
    setTimeout(() => {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            if (link.getAttribute('href').includes(page) || 
                link.getAttribute('data-page') === page) {
                link.classList.add('active');
                
                // Also activate parent menu item if it's a dropdown
                const parentItem = link.closest('.has-dropdown');
                if (parentItem) {
                    parentItem.classList.add('active');
                }
            } else {
                link.classList.remove('active');
            }
        });
    }, 100);
}

/**
 * Initialize mobile menu functionality
 */
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    
    // Toggle mobile menu
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 991) {
                mobileMenuToggle.classList.remove('active');
                mainNav.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    });
    
    // Handle dropdown toggles on mobile
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            if (window.innerWidth <= 991) {
                e.preventDefault();
                const dropdown = this.nextElementSibling;
                const isOpen = this.classList.toggle('active');
                
                if (isOpen) {
                    dropdown.style.maxHeight = dropdown.scrollHeight + 'px';
                } else {
                    dropdown.style.maxHeight = '0';
                }
            }
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.has-dropdown') && window.innerWidth <= 991) {
            dropdownToggles.forEach(toggle => {
                toggle.classList.remove('active');
                const dropdown = toggle.nextElementSibling;
                dropdown.style.maxHeight = '0';
            });
        }
    });
}

/**
 * Initialize billing toggle (monthly/yearly)
 */
function initBillingToggle() {
    const billingToggle = document.getElementById('billingToggle');
    const monthlyPrices = document.querySelectorAll('.price');
    const yearlyPrices = document.querySelectorAll('.yearly-price');
    
    if (billingToggle) {
        billingToggle.addEventListener('change', function() {
            if (this.checked) {
                // Show yearly prices
                monthlyPrices.forEach(price => {
                    price.style.display = 'none';
                });
                yearlyPrices.forEach(price => {
                    price.style.display = 'block';
                });
            } else {
                // Show monthly prices
                monthlyPrices.forEach(price => {
                    price.style.display = 'flex';
                });
                yearlyPrices.forEach(price => {
                    price.style.display = 'none';
                });
            }
        });
    }
}

/**
 * Initialize date picker
 */
function initDatePicker() {
    // Set minimum date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    // Initialize flatpickr
    if (typeof flatpickr !== 'undefined') {
        flatpickr(".date-picker", {
            minDate: tomorrow,
            dateFormat: "Y-m-d",
            defaultDate: tomorrow,
            disable: [
                function(date) {
                    // Disable Sundays
                    return (date.getDay() === 0);
                }
            ],
            locale: {
                firstDayOfWeek: 1 // Start week on Monday
            }
        });
    }
}

/**
 * Initialize FAQ accordion
 */
function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.toggle-icon i');
        
        question.addEventListener('click', function() {
            const isOpen = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(faq => {
                if (faq !== item) {
                    faq.classList.remove('active');
                    const otherAnswer = faq.querySelector('.faq-answer');
                    const otherIcon = faq.querySelector('.toggle-icon i');
                    
                    otherAnswer.style.maxHeight = '0';
                    otherIcon.className = 'fas fa-plus';
                }
            });
            
            // Toggle current item
            if (isOpen) {
                item.classList.remove('active');
                answer.style.maxHeight = '0';
                icon.className = 'fas fa-plus';
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.className = 'fas fa-times';
            }
        });
    });
}

/**
 * Initialize testimonial slider
 */
function initTestimonialSlider() {
    if (typeof jQuery !== 'undefined' && jQuery().slick) {
        jQuery('.testimonial-slider').slick({
            dots: true,
            arrows: false,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 5000,
            pauseOnHover: true,
            fade: true,
            cssEase: 'ease-in-out'
        });
    } else {
        console.warn('Slick slider not loaded. Testimonials will be displayed in a grid.');
        document.querySelector('.testimonial-slider').classList.add('grid-view');
    }
}

/**
 * Set up back to top button
 */
function setupBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        // Show/hide button on scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        // Smooth scroll to top
        backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Set up form validation
 */
function setupFormValidation() {
    const form = document.getElementById('subscriptionForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });
            
            // Email validation
            const emailField = form.querySelector('input[type="email"]');
            if (emailField && !isValidEmail(emailField.value)) {
                isValid = false;
                emailField.classList.add('error');
            }
            
            // Phone validation
            const phoneField = form.querySelector('input[type="tel"]');
            if (phoneField && !isValidPhone(phoneField.value)) {
                isValid = false;
                phoneField.classList.add('error');
            }
            
            if (isValid) {
                // Form is valid, you can submit it here
                showNotification('Your subscription has been submitted successfully!', 'success');
                form.reset();
                
                // Scroll to top
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                showNotification('Please fill in all required fields correctly.', 'error');
            }
        });
        
        // Remove error class when user starts typing
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                this.classList.remove('error');
            });
        });
    }
}

/**
 * Set up plan selection
 */
function setupPlanSelection() {
    const planButtons = document.querySelectorAll('.plan-footer .btn');
    const planSelect = document.getElementById('plan');
    
    if (planButtons.length && planSelect) {
        planButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get the plan name from the card
                const card = this.closest('.plan-card');
                let planName = '';
                
                if (card.classList.contains('featured')) {
                    planName = 'standard';
                } else {
                    planName = card.querySelector('h3').textContent.toLowerCase();
                }
                
                // Set the select value
                planSelect.value = planName;
                
                // Scroll to form
                document.getElementById('subscription-form').scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Highlight the form section
                const formSection = document.querySelector('.subscription-form-section');
                formSection.style.animation = 'highlight 2s';
                
                // Remove animation after it completes
                setTimeout(() => {
                    formSection.style.animation = '';
                }, 2000);
            });
        });
    }
}

/**
 * Set up scroll animations
 */
function setupScrollAnimations() {
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.plan-card, .step, .benefit-item, .faq-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    };
    
    // Run once on page load
    animateOnScroll();
    
    // Run on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Set up Intersection Observer for more performant scroll animations
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        });
        
        document.querySelectorAll('.plan-card, .step, .benefit-item, .faq-item').forEach(el => {
            observer.observe(el);
        });
    }
}

/**
 * Set up smooth scrolling for anchor links
 */
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only handle anchor links that point to elements on the same page
            if (href !== '#' && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    // Calculate the header height to offset the scroll position
                    const header = document.querySelector('header');
                    const headerHeight = header ? header.offsetHeight : 0;
                    const offset = 20; // Additional offset
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Update URL without jumping
                    if (history.pushState) {
                        history.pushState(null, null, href);
                    } else {
                        location.hash = href;
                    }
                }
            }
        });
    });
}

/**
 * Validate email address
 * @param {string} email - The email to validate
 * @returns {boolean} - True if email is valid
 */
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

/**
 * Validate phone number (Indian format)
 * @param {string} phone - The phone number to validate
 * @returns {boolean} - True if phone is valid
 */
function isValidPhone(phone) {
    const re = /^[6-9]\d{9}$/;
    return re.test(String(phone).replace(/\D/g, ''));
}

/**
 * Show notification
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, info, warning)
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.classList.remove('show');
        
        // Remove from DOM after animation completes
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
    
    // Close on click
    notification.addEventListener('click', function() {
        this.classList.remove('show');
        
        // Remove from DOM after animation completes
        setTimeout(() => {
            this.remove();
        }, 300);
    });
}

// Add styles for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes highlight {
        0% { box-shadow: 0 0 0 0 rgba(74, 144, 226, 0.7); }
        70% { box-shadow: 0 0 0 15px rgba(74, 144, 226, 0); }
        100% { box-shadow: 0 0 0 0 rgba(74, 144, 226, 0); }
    }
    
    .notification {
        position: fixed;
        bottom: 30px;
        right: 30px;
        padding: 15px 25px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        transform: translateY(20px);
        opacity: 0;
        transition: all 0.3s ease;
        z-index: 1000;
        cursor: pointer;
        max-width: 350px;
    }
    
    .notification.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    .notification.success {
        background-color: #52c41a;
    }
    
    .notification.error {
        background-color: #ff4d4f;
    }
    
    .notification.info {
        background-color: #1890ff;
    }
    
    .notification.warning {
        background-color: #faad14;
        color: #333;
    }
    
    /* Form error state */
    input.error,
    select.error,
    textarea.error {
        border-color: #ff4d4f !important;
        background-color: #fff1f0 !important;
    }
`;

document.head.appendChild(notificationStyles);

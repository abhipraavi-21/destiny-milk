/**
 * About Page JavaScript
 * Handles interactive elements on the About Us page
 */

document.addEventListener('DOMContentLoaded', function() {
    // Load header and footer
    loadHeaderFooter();
    
    // Initialize testimonial slider if Slick is available
    initTestimonialSlider();
    
    // Add animation classes when elements come into view
    setupScrollAnimations();
    
    // Back to top button functionality
    setupBackToTopButton();
    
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
            setActiveNavLink('about');
            
            // Initialize mobile menu after header is loaded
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
 * Initialize testimonial slider using Slick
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
 * Set up scroll animations using Intersection Observer
 */
function setupScrollAnimations() {
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.process-step, .value-card, .team-member, .feature-item');
        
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
        
        document.querySelectorAll('.process-step, .value-card, .team-member, .feature-item').forEach(el => {
            observer.observe(el);
        });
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
 * Debounce function to limit the rate at which a function can fire
 * @param {Function} func - The function to debounce
 * @param {number} wait - The time to wait in milliseconds
 * @returns {Function} - The debounced function
 */
function debounce(func, wait) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(context, args);
        }, wait);
    };
}

// Add a small delay before initializing to ensure all elements are loaded
setTimeout(() => {
    // Re-initialize any elements that might have been loaded after the DOMContentLoaded event
    if (typeof jQuery !== 'undefined' && jQuery().slick && !jQuery('.testimonial-slider').hasClass('slick-initialized')) {
        initTestimonialSlider();
    }
}, 500);

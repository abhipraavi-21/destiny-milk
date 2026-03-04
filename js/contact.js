/**
 * Contact Page JavaScript
 * Handles interactive elements on the Contact page
 */

// Wait for DOM and all resources to be fully loaded
window.addEventListener('load', function() {
    // Initialize map
    initMap();
    
    // Initialize FAQ accordion
    initFAQAccordion();
    
    // Set up form validation
    setupFormValidation();
    
    // Set up back to top button
    setupBackToTopButton();
    
    // Add animation classes when elements come into view
    setupScrollAnimations();
    
    // Add smooth scrolling for anchor links
    setupSmoothScrolling();
    
    // Initialize mobile menu if it exists
    if (document.querySelector('.mobile-menu-toggle')) {
        initMobileMenu();
    }
});

/**
 * Initialize mobile menu functionality
 */
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');
    
    if (!mobileMenuToggle) return;
    
    // Toggle mobile menu
    mobileMenuToggle.addEventListener('click', function(e) {
        e.preventDefault();
        this.classList.toggle('active');
        if (mainNav) {
            mainNav.classList.toggle('active');
        }
        document.body.classList.toggle('menu-open');
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 991) {
                mobileMenuToggle.classList.remove('active');
                if (mainNav) {
                    mainNav.classList.remove('active');
                }
                document.body.classList.remove('menu-open');
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.main-nav') && !e.target.closest('.mobile-menu-toggle')) {
            mobileMenuToggle.classList.remove('active');
            if (mainNav) {
                mainNav.classList.remove('active');
            }
            document.body.classList.remove('menu-open');
        }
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
 * Initialize map using Leaflet
 */
function initMap() {
    // Check if map container exists
    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;
    
    // Coordinates for the map center (example: Pune, India)
    const map = L.map('map').setView([18.5204, 73.8567], 13);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="[https://www.openstreetmap.org/copyright">OpenStreetMap</a](https://www.openstreetmap.org/copyright">OpenStreetMap</a)> contributors'
    }).addTo(map);
    
    // Add a marker
    const marker = L.marker([18.5204, 73.8567]).addTo(map);
    marker.bindPopup("<b>Renuka Milk Farm</b><br>123 Dairy Farm Road, Pimpri, Pune").openPopup();
    
    // Add a circle around the marker
    L.circle([18.5204, 73.8567], {
        color: '#4a90e2',
        fillColor: '#4a90e2',
        fillOpacity: 0.1,
        radius: 500 // 500 meters
    }).addTo(map);
    
    // Handle window resize
    window.addEventListener('resize', function() {
        map.invalidateSize();
    });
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
                icon.className = 'fas fa-minus';
            }
        });
    });
}

/**
 * Set up form validation for the contact form
 */
function setupFormValidation() {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const formData = {};
        const requiredFields = form.querySelectorAll('[required]');
        
        // Reset error messages
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.style.display = 'none');
        
        // Validate required fields
        requiredFields.forEach(field => {
            const fieldContainer = field.closest('.form-group');
            const errorMsg = fieldContainer ? fieldContainer.querySelector('.error-message') : null;
            
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('error');
                if (errorMsg) {
                    errorMsg.textContent = 'This field is required';
                    errorMsg.style.display = 'block';
                }
            } else {
                field.classList.remove('error');
                
                // Email validation
                if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
                    isValid = false;
                    field.classList.add('error');
                    if (errorMsg) {
                        errorMsg.textContent = 'Please enter a valid email address';
                        errorMsg.style.display = 'block';
                    }
                }
                
                // Phone validation (basic)
                if (field.type === 'tel' && !/^[0-9\-\+\(\)\s]{10,20}$/.test(field.value)) {
                    isValid = false;
                    field.classList.add('error');
                    if (errorMsg) {
                        errorMsg.textContent = 'Please enter a valid phone number';
                        errorMsg.style.display = 'block';
                    }
                }
                
                // Store form data
                if (field.name) {
                    formData[field.name] = field.value.trim();
                }
            }
        });
        
        // If form is valid, you can submit it or show success message
        if (isValid) {
            // Here you would typically send the form data to a server
            console.log('Form data:', formData);
            
            // Show success message
            const successMsg = form.querySelector('.form-success');
            if (successMsg) {
                successMsg.style.display = 'block';
                form.reset();
                
                // Scroll to success message
                successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMsg.style.display = 'none';
                }, 5000);
            }
        } else {
            // Scroll to first error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
    
    // Add input event listeners to clear error on type
    const inputs = form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            this.classList.remove('error');
            const errorMsg = this.closest('.form-group')?.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.style.display = 'none';
            }
        });
    });
}

/**
 * Set up back to top button
 */
function setupBackToTopButton() {
    const backToTop = document.querySelector('.back-to-top');
    if (!backToTop) return;
    
    // Show/hide button on scroll
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    // Scroll to top when clicked
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/**
 * Set up scroll animations for elements with 'fade-in' class
 */
function setupScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Unobserve after animation
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        fadeElements.forEach(element => {
            observer.observe(element);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        fadeElements.forEach(element => {
            element.classList.add('visible');
        });
    }
}

/**
 * Set up smooth scrolling for anchor links
 */
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Skip if it's a different kind of anchor (e.g., #tab1, #accordion1, etc.)
            if (targetId.length > 1 && !targetId.includes('tab') && !targetId.includes('accordion')) {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerOffset = 100; // Adjust based on your header height
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}
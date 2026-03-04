/**
 * Product Page JavaScript
 * Handles product gallery, tabs, quantity selector, and other interactive elements
 */

document.addEventListener('DOMContentLoaded', function() {
    // Product Gallery
    const mainImage = document.querySelector('.product-main-image img');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    // Change main image when thumbnail is clicked
    if (thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                // Remove active class from all thumbnails
                thumbnails.forEach(t => t.classList.remove('active'));
                // Add active class to clicked thumbnail
                this.classList.add('active');
                // Update main image source
                const newSrc = this.querySelector('img').src.replace('-thumb', '');
                mainImage.src = newSrc;
                
                // Add fade effect
                mainImage.style.opacity = '0';
                setTimeout(() => {
                    mainImage.style.opacity = '1';
                }, 150);
            });
        });
    }
    
    // Initialize first thumbnail as active
    if (thumbnails.length > 0) {
        thumbnails[0].classList.add('active');
    }
    
    // Tabs functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    if (tabBtns.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const target = this.getAttribute('data-tab');
                
                // Remove active class from all buttons and panes
                tabBtns.forEach(b => b.classList.remove('active'));
                tabPanes.forEach(p => p.classList.remove('active'));
                
                // Add active class to clicked button and corresponding pane
                this.classList.add('active');
                document.getElementById(target).classList.add('active');
            });
        });
        
        // Activate first tab by default
        if (tabBtns.length > 0) {
            const firstTabId = tabBtns[0].getAttribute('data-tab');
            tabBtns[0].classList.add('active');
            document.getElementById(firstTabId).classList.add('active');
        }
    }
    
    // Quantity Selector
    const minusBtn = document.querySelector('.quantity-btn.minus');
    const plusBtn = document.querySelector('.quantity-btn.plus');
    const quantityInput = document.querySelector('.quantity-input');
    
    if (minusBtn && plusBtn && quantityInput) {
        // Decrease quantity
        minusBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value) || 1;
            if (value > 1) {
                value--;
                quantityInput.value = value;
            }
        });
        
        // Increase quantity
        plusBtn.addEventListener('click', function() {
            let value = parseInt(quantityInput.value) || 1;
            value++;
            quantityInput.value = value;
        });
        
        // Validate input
        quantityInput.addEventListener('change', function() {
            let value = parseInt(this.value) || 1;
            if (value < 1) value = 1;
            this.value = value;
        });
    }
    
    // Size and Frequency Selection
    const sizeOptions = document.querySelectorAll('.variation-option.size-option');
    const frequencyOptions = document.querySelectorAll('.variation-option.frequency-option');
    
    function handleOptionSelection(options, type) {
        options.forEach(option => {
            const input = option.querySelector('input[type="radio"]');
            const box = option.querySelector('.option-box');
            
            if (input && box) {
                // Click on the option box
                box.addEventListener('click', function() {
                    input.checked = true;
                    
                    // Update active state
                    options.forEach(opt => {
                        opt.querySelector('.option-box').classList.remove('active');
                    });
                    this.classList.add('active');
                    
                    // Update price if needed (you can add price calculation logic here)
                    updatePrice();
                });
                
                // Initialize first option as selected
                if (input.checked) {
                    box.classList.add('active');
                }
            }
        });
    }
    
    if (sizeOptions.length > 0) {
        handleOptionSelection(sizeOptions, 'size');
    }
    
    if (frequencyOptions.length > 0) {
        handleOptionSelection(frequencyOptions, 'frequency');
    }
    
    // Price update function
    function updatePrice() {
        // Get selected size and frequency
        const selectedSize = document.querySelector('.size-option input[type="radio"]:checked');
        const selectedFrequency = document.querySelector('.frequency-option input[type="radio"]:checked');
        
        // Base price (you can get this from a data attribute)
        const basePrice = 49.99; // Example base price
        let finalPrice = basePrice;
        
        // Apply size adjustment (example logic)
        if (selectedSize) {
            const sizeValue = selectedSize.value;
            // Example price adjustments based on size
            if (sizeValue === '500ml') finalPrice += 0;
            else if (sizeValue === '1l') finalPrice += 5;
            else if (sizeValue === '2l') finalPrice += 8;
        }
        
        // Apply frequency discount (example: 10% off for weekly)
        if (selectedFrequency && selectedFrequency.value === 'weekly') {
            finalPrice *= 0.9; // 10% discount
        }
        
        // Update the displayed price
        const priceElement = document.querySelector('.current-price');
        if (priceElement) {
            priceElement.textContent = `$${finalPrice.toFixed(2)}`;
        }
    }
    
    // Add to Cart functionality
    const addToCartBtn = document.querySelector('.add-to-cart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productId = this.getAttribute('data-product-id');
            const quantity = parseInt(quantityInput.value) || 1;
            const selectedSize = document.querySelector('.size-option input[type="radio"]:checked');
            const selectedFrequency = document.querySelector('.frequency-option input[type="radio"]:checked');
            
            // Create cart item object
            const cartItem = {
                id: productId,
                name: document.querySelector('.product-title').textContent,
                price: parseFloat(document.querySelector('.current-price').textContent.replace('$', '')),
                quantity: quantity,
                size: selectedSize ? selectedSize.value : null,
                frequency: selectedFrequency ? selectedFrequency.value : 'one-time',
                image: mainImage ? mainImage.src : ''
            };
            
            // Here you would typically add the item to the cart
            // For now, we'll just show a success message
            showNotification('Item added to cart!', 'success');
            
            // Update cart count in header (if cart count element exists)
            updateCartCount(1);
        });
    }
    
    // Add to Wishlist functionality
    const addToWishlistBtn = document.querySelector('.add-to-wishlist');
    if (addToWishlistBtn) {
        addToWishlistBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Toggle wishlist state
            const isInWishlist = this.classList.toggle('in-wishlist');
            
            // Update icon and text
            const icon = this.querySelector('i');
            if (icon) {
                if (isInWishlist) {
                    icon.className = 'fas fa-heart';
                    this.querySelector('span').textContent = 'In Wishlist';
                    showNotification('Added to wishlist!', 'success');
                } else {
                    icon.className = 'far fa-heart';
                    this.querySelector('span').textContent = 'Add to Wishlist';
                    showNotification('Removed from wishlist', 'info');
                }
            }
        });
    }
    
    // Review Form Toggle
    const writeReviewBtn = document.querySelector('.write-review-btn');
    const reviewForm = document.querySelector('.review-form');
    
    if (writeReviewBtn && reviewForm) {
        writeReviewBtn.addEventListener('click', function(e) {
            e.preventDefault();
            reviewForm.style.display = reviewForm.style.display === 'none' ? 'block' : 'none';
            this.textContent = reviewForm.style.display === 'none' ? 'Write a Review' : 'Cancel';
        });
    }
    
    // Star Rating for Reviews
    const ratingStars = document.querySelectorAll('.rating-star');
    if (ratingStars.length > 0) {
        ratingStars.forEach(star => {
            star.addEventListener('click', function() {
                const rating = parseInt(this.getAttribute('data-rating'));
                const ratingInput = document.querySelector('input[name="rating"]');
                
                if (ratingInput) {
                    ratingInput.value = rating;
                }
                
                // Update star display
                ratingStars.forEach((s, index) => {
                    if (index < rating) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
            });
        });
    }
    
    // Related Products Carousel (using Slick or similar)
    function initRelatedProductsCarousel() {
        const relatedProducts = document.querySelector('.related-products-grid');
        
        if (relatedProducts && typeof jQuery !== 'undefined' && jQuery().slick) {
            jQuery('.related-products-grid').slick({
                dots: true,
                arrows: true,
                infinite: true,
                speed: 300,
                slidesToShow: 4,
                slidesToScroll: 1,
                responsive: [
                    {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 3,
                            slidesToScroll: 1,
                            infinite: true,
                            dots: true
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1
                        }
                    },
                    {
                        breakpoint: 480,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1
                        }
                    }
                ]
            });
        }
    }
    
    // Initialize carousel when document is ready
    if (document.readyState === 'complete') {
        initRelatedProductsCarousel();
    } else {
        window.addEventListener('load', initRelatedProductsCarousel);
    }
    
    // Helper function to show notifications
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }, 3000);
        }, 100);
    }
    
    // Helper function to update cart count
    function updateCartCount(change = 0) {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const currentCount = parseInt(cartCount.textContent) || 0;
            const newCount = Math.max(0, currentCount + change);
            cartCount.textContent = newCount;
            
            // Toggle visibility based on count
            if (newCount > 0) {
                cartCount.style.display = 'flex';
            } else {
                cartCount.style.display = 'none';
            }
        }
    }
});

// Add some basic styles for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 4px;
        color: white;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateX(120%);
        transition: transform 0.3s ease-in-out;
        z-index: 1000;
        max-width: 300px;
    }
    
    .notification.show {
        transform: translateX(0);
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
    }
`;

document.head.appendChild(notificationStyles);

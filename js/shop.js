document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            document.body.classList.toggle('mobile-menu-open');
        });
    }

    // Initialize filter toggles
    const filterToggles = document.querySelectorAll('.filter-toggle');
    filterToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const filterContent = this.nextElementSibling;
            if (filterContent) {
                this.classList.toggle('active');
                filterContent.style.display = filterContent.style.display === 'block' ? 'none' : 'block';
            }
        });
    });

    // Initialize price range slider
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    
    if (priceRange && priceValue) {
        priceValue.textContent = '₹' + priceRange.value;
        
        priceRange.addEventListener('input', function() {
            priceValue.textContent = '₹' + this.value;
        });
    }

    // Initialize product grid
    const productGrid = document.querySelector('.product-grid');
    
    // Sample product data (in a real app, this would come from an API)
    const products = [
        {
            id: 1,
            name: 'Fresh Cow Milk',
            price: '60',
            originalPrice: '70',
            image: 'images/products/milk.jpg',
            category: 'milk',
            fat: 'full-cream',
            rating: 4.5,
            reviews: 128
        },
        // Add more products as needed
    ];

    // Function to render products
    function renderProducts(productsToRender) {
        if (!productGrid) return;
        
        productGrid.innerHTML = productsToRender.map(product => `
            <div class="product-card">
                <div class="product-badge">New</div>
                <div class="product-thumb">
                    <a href="product.html?id=${product.id}">
                        <img src="${product.image}" alt="${product.name}">
                    </a>
                    <div class="product-actions">
                        <button class="btn-quick-view" data-id="${product.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-add-to-wishlist" data-id="${product.id}">
                            <i class="far fa-heart"></i>
                        </button>
                        <button class="btn-add-to-cart" data-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                    </div>
                </div>
                <div class="product-details">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-title">
                        <a href="product.html?id=${product.id}">${product.name}</a>
                    </h3>
                    <div class="product-rating">
                        ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
                        ${product.rating % 1 > 0 ? '<i class="fas fa-star-half-alt"></i>' : ''}
                        <span class="rating-count">(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        <span class="current-price">₹${product.price}</span>
                        ${product.originalPrice ? `<span class="old-price">₹${product.originalPrice}</span>` : ''}
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Initial render
    renderProducts(products);

    // Handle filter changes
    const filterForm = document.getElementById('shopFilters');
    if (filterForm) {
        filterForm.addEventListener('change', function(e) {
            // In a real app, you would filter products based on the selected filters
            // For now, we'll just log the form data
            const formData = new FormData(filterForm);
            const filters = Object.fromEntries(formData.entries());
            console.log('Filters:', filters);
            
            // Here you would filter the products array based on the selected filters
            // and then call renderProducts() with the filtered array
        });
    }

    // Handle sorting
    const sortSelect = document.getElementById('sortProducts');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortBy = this.value;
            console.log('Sort by:', sortBy);
            
            // In a real app, you would sort the products array based on the selected option
            // and then call renderProducts() with the sorted array
        });
    }

    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

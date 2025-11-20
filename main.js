// ===== Products Data =====
const products = [
    {
        id: 1,
        name: 'قميص رجالي كلاسيكي',
        price: 299,
        oldPrice: 399,
        category: 'men',
        image: 'https://via.placeholder.com/300x300/34495e/ffffff?text=قميص+رجالي',
        badge: 'خصم 25%',
        colors: ['أزرق', 'أبيض', 'أسود'],
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'قميص رجالي أنيق مصنوع من أجود أنواع القطن'
    },
    {
        id: 2,
        name: 'فستان سهرة أنيق',
        price: 799,
        oldPrice: 999,
        category: 'women',
        image: 'https://via.placeholder.com/300x300/e74c3c/ffffff?text=فستان+سهرة',
        badge: 'جديد',
        colors: ['أحمر', 'أسود', 'أزرق'],
        sizes: ['S', 'M', 'L'],
        description: 'فستان سهرة فاخر مثالي للمناسبات الخاصة'
    },
    {
        id: 3,
        name: 'طقم أطفال مريح',
        price: 199,
        oldPrice: null,
        category: 'kids',
        image: 'https://via.placeholder.com/300x300/9b59b6/ffffff?text=ملابس+أطفال',
        badge: 'الأكثر مبيعاً',
        colors: ['وردي', 'أزرق', 'أصفر'],
        sizes: ['2-3 سنة', '4-5 سنة', '6-7 سنة'],
        description: 'طقم أطفال مريح ومصنوع من قماش ناعم'
    },
    {
        id: 4,
        name: 'حقيبة يد فاخرة',
        price: 499,
        oldPrice: 599,
        category: 'accessories',
        image: 'https://via.placeholder.com/300x300/d35400/ffffff?text=حقيبة+يد',
        badge: 'خصم',
        colors: ['بني', 'أسود', 'بيج'],
        sizes: ['مقاس واحد'],
        description: 'حقيبة يد عصرية مصنوعة من الجلد الطبيعي'
    },
    {
        id: 5,
        name: 'بنطلون جينز رجالي',
        price: 349,
        oldPrice: null,
        category: 'men',
        image: 'https://via.placeholder.com/300x300/2c3e50/ffffff?text=جينز+رجالي',
        badge: null,
        colors: ['أزرق غامق', 'أزرق فاتح', 'أسود'],
        sizes: ['30', '32', '34', '36'],
        description: 'بنطلون جينز عصري بقصة مريحة'
    },
    {
        id: 6,
        name: 'بلوزة نسائية عصرية',
        price: 249,
        oldPrice: 349,
        category: 'women',
        image: 'https://via.placeholder.com/300x300/e84393/ffffff?text=بلوزة+نسائية',
        badge: 'خصم 30%',
        colors: ['وردي', 'أبيض', 'بيج'],
        sizes: ['S', 'M', 'L', 'XL'],
        description: 'بلوزة نسائية أنيقة مناسبة لجميع المناسبات'
    },
    {
        id: 7,
        name: 'حذاء رياضي للأطفال',
        price: 179,
        oldPrice: null,
        category: 'kids',
        image: 'https://via.placeholder.com/300x300/27ae60/ffffff?text=حذاء+أطفال',
        badge: 'جديد',
        colors: ['أزرق', 'أحمر', 'أخضر'],
        sizes: ['28', '30', '32', '34'],
        description: 'حذاء رياضي مريح للأطفال النشطين'
    },
    {
        id: 8,
        name: 'ساعة يد كلاسيكية',
        price: 899,
        oldPrice: null,
        category: 'accessories',
        image: 'https://via.placeholder.com/300x300/f39c12/ffffff?text=ساعة+يد',
        badge: 'فاخر',
        colors: ['ذهبي', 'فضي', 'أسود'],
        sizes: ['مقاس واحد'],
        description: 'ساعة يد فاخرة بتصميم كلاسيكي أنيق'
    }
];

// ===== Cart Management =====
let cart = [];

// Load cart from storage on page load
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

// Save cart to storage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count badge
function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartBadge = document.getElementById('cartCount');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
    }
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    showNotification('تم إضافة المنتج إلى السلة بنجاح!', 'success');
}

// Show notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===== Load Products on Home Page =====
function loadProducts() {
    const container = document.getElementById('productsContainer');
    if (!container) return;
    
    // Show first 8 products on home page
    const featuredProducts = products.slice(0, 8);
    
    container.innerHTML = featuredProducts.map(product => `
        <div class="col-md-6 col-lg-3">
            <div class="card product-card">
                <div class="product-img">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-body">
                    <h5 class="product-title">${product.name}</h5>
                    <div class="product-price">
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ج.م</span>` : ''}
                        ${product.price} ج.م
                    </div>
                    <button class="btn btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart ms-2"></i>
                        أضف إلى السلة
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== Filter by Category =====
function filterCategory(category) {
    // Save selected category to storage and redirect to shop page
    localStorage.setItem('selectedCategory', category);
    window.location.href = 'shop.html';
}

// ===== Search Functionality =====
function searchProducts(query) {
    if (!query) return products;
    
    query = query.toLowerCase();
    return products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
}

// ===== Filter Products by Price =====
function filterByPrice(products, minPrice, maxPrice) {
    return products.filter(product => 
        product.price >= minPrice && product.price <= maxPrice
    );
}

// ===== Filter Products by Color =====
function filterByColor(products, color) {
    if (!color) return products;
    return products.filter(product => 
        product.colors && product.colors.includes(color)
    );
}

// ===== Sort Products =====
function sortProducts(products, sortBy) {
    const sorted = [...products];
    
    switch(sortBy) {
        case 'price-low':
            return sorted.sort((a, b) => a.price - b.price);
        case 'price-high':
            return sorted.sort((a, b) => b.price - a.price);
        case 'name':
            return sorted.sort((a, b) => a.name.localeCompare(b.name));
        default:
            return sorted;
    }
}

// ===== View Product Details =====
function viewProduct(productId) {
    localStorage.setItem('selectedProduct', productId);
    window.location.href = 'product-details.html';
}

// ===== Form Validation =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[0-9]{11}$/;
    return re.test(phone);
}

// ===== Initialize on Page Load =====
document.addEventListener('DOMContentLoaded', function() {
    // Load cart
    loadCart();
    
    // Load products if on home page
    if (document.getElementById('productsContainer')) {
        loadProducts();
    }
    
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ===== Export for use in other pages =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        products,
        cart,
        addToCart,
        loadCart,
        saveCart,
        updateCartCount,
        searchProducts,
        filterByPrice,
        filterByColor,
        sortProducts
    };
}
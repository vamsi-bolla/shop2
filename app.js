// Product Data
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 89.99,
    category: "Electronics",
    rating: 4.5,
    image: "https://cdn.thewirecutter.com/wp-content/media/2023/07/bluetoothheadphones-2048px-6132.jpg?auto=webp&quality=75&width=1024",
    description: "Premium wireless headphones with noise cancellation"
  },
  {
    id: 2,
    name: "Cotton Casual T-Shirt",
    price: 24.99,
    category: "Clothing",
    rating: 4.2,
    image: "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/6589036ebb25355f20442077/wander-final.jpg",
    description: "Comfortable cotton t-shirt in various colors"
  },
  {
    id: 3,
    name: "Smart Home Security Camera",
    price: 149.99,
    category: "Electronics",
    rating: 4.7,
    image: "https://static.toiimg.com/thumb/msid-101854427,width-1070,height-580,imgsize-6482,resizemode-75,overlay-toi_sw,pt-32,y_pad-40/photo.jpg",
    description: "1080p security camera with app control"
  },
  {
    id: 4,
    name: "Indoor Plant Pot Set",
    price: 35.99,
    category: "Home & Garden",
    rating: 4.3,
    image: "https://www.urbanplant.in/cdn/shop/products/Primary1copy_927aeb98-a0b4-4a06-99ec-53272aa4ca10.webp?v=1690889899",
    description: "Set of 3 ceramic pots for indoor plants"
  },
  {
    id: 5,
    name: "Stylish Mens Cap",
    price: 49.99,
    category: "Books",
    rating: 4.8,
    image: "https://images-cdn.ubuy.co.in/637571472e5ea94ba66c1e35-lekani-stylish-baseball-cap-with-a.jpg",
    description: "Complete guide to modern JavaScript development"
  },
  {
    id: 6,
    name: "Yoga Mat Premium",
    price: 39.99,
    category: "Sports",
    rating: 4.4,
    image: "https://assetscdn1.paytm.com/images/catalog/product/S/SP/SPOXPEED-6-MM-YCRIC28714819DE0B1/1562049514833_0..jpg",
    description: "Non-slip yoga mat with carrying strap"
  },
  {
    id: 7,
    name: "Smartphone 128GB",
    price: 299.99,
    category: "Electronics",
    rating: 4.6,
    image: "https://www.jiomart.com/images/product/original/rvfx0rotcg/vivo-y100-5g-8gb-ram-128gb-rom-pacific-blue-smartphone-product-images-orvfx0rotcg-p601235620-4-202305070141.jpg?im=Resize=(420,420)",
    description: "Latest smartphone with advanced camera"
  },
  {
    id: 8,
    name: "Denim Jeans Classic",
    price: 69.99,
    category: "Clothing",
    rating: 4.1,
    image: "https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/AK8731s.jpg?im=Resize,width=750",
    description: "Classic fit denim jeans in multiple sizes"
  },
  {
    id: 9,
    name: "LED Desk Lamp",
    price: 55.99,
    category: "Home & Garden",
    rating: 4.5,
    image: "https://homafy.com/wp-content/uploads/2024/02/LED-Desk-Lamp-with-Touch-Control.jpeg",
    description: "Adjustable LED desk lamp with USB charging"
  },
  {
    id: 10,
    name: "laptop",
    price: 32.99,
    category: "Books",
    rating: 4.3,
    image: "https://m.media-amazon.com/images/I/31bnvQSzp1L._SR290,290_.jpg",
    description: "Comprehensive web development reference"
  },
  {
    id: 11,
    name: "Running Shoes",
    price: 129.99,
    category: "Sports",
    rating: 4.7,
    image: "https://static.nike.com/a/images/c_limit,w_592,f_auto/t_product_v1/6deeaf52-3288-43b2-a125-fdc1800ee2ee/NIKE+PEGASUS+PREMIUM.png",
    description: "Lightweight running shoes with comfort technology"
  },
  {
    id: 12,
    name: "Wireless Charging Pad",
    price: 29.99,
    category: "Electronics",
    rating: 4.2,
    image: "https://muvit.in/cdn/shop/files/wirelesschargingpad14_13_11zon.webp?v=1744273666",
    description: "Fast wireless charging pad for smartphones"
  },
  {
    id: 13,
    name: "Summer Dress",
    price: 45.99,
    category: "Clothing",
    rating: 4.4,
    image: "https://img.thecdn.in/346979/SKU-3586_0-1717325559340.jpg?width=600&format=webp",
    description: "Elegant summer dress in floral pattern"
  },
  {
    id: 14,
    name: "Garden Tool Set",
    price: 78.99,
    category: "Home & Garden",
    rating: 4.6,
    image: "https://www.gardengatemagazine.com/review/wp-content/uploads/2022/10/Gardening-Tool-Set.jpg",
    description: "Complete 5-piece garden tool set"
  },
  {
    id: 15,
    name: "door curtans",
    price: 28.99,
    category: "Books",
    rating: 4.5,
    image: "https://assetscdn1.paytm.com/images/catalog/product/H/HO/HOMCORTINA-POLYCORT299388A09BA5D/1563079549798_0..jpg?imwidth=540&impolicy=hq",
    description: "200+ delicious recipes for home cooking"
  },
  {
    id: 16,
    name: "Basketball",
    price: 24.99,
    category: "Sports",
    rating: 4.3,
    image: "https://www.shutterstock.com/image-photo/basketball-ball-isolated-on-white-600nw-2592787407.jpg",
    description: "Official size basketball for indoor/outdoor play"
  },
  {
    id: 17,
    name: "mobile case",
    price: 199.99,
    category: "Electronics",
    rating: 4.4,
    image: "https://culltique.in/cdn/shop/files/case-website-mockup-2-2-60_cbd08315-8f7d-4b40-85c7-baebde6c904f.jpg?v=1719742847&width=533",
    description: "10-inch tablet with HD display and long battery"
  },
  {
    id: 18,
    name: "Winter Jacket",
    price: 119.99,
    category: "Clothing",
    rating: 4.8,
    image: "https://xdogtrekking.com/wp-content/uploads/2023/06/New-Project-1-1.jpg",
    description: "Warm winter jacket with waterproof material"
  },
  {
    id: 19,
    name: "Coffee Maker",
    price: 89.99,
    category: "Home & Garden",
    rating: 4.2,
    image: "https://shaze.in/cdn/shop/files/caffeinator-gold_750x.png?v=1737527077",
    description: "12-cup programmable coffee maker"
  },
  {
    id: 20,
    name: "puma jacket",
    price: 19.99,
    category: "Books",
    rating: 4.1,
    image: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/373308/01/sv01/fnd/IND/fmt/png/RS-X%C2%B3-WH-Sneakers",
    description: "Complete fitness and nutrition guide"
  }
];

const categories = ["Electronics", "Clothing", "Home & Garden", "Books", "Sports"];
const priceRanges = [
  { label: "Under $50", min: 0, max: 50 },
  { label: "$50-$100", min: 50, max: 100 },
  { label: "$100-$200", min: 100, max: 200 },
  { label: "Over $200", min: 200, max: 9999 }
];

// Shopping Cart Class
class ShoppingCart {
  constructor() {
    this.items = [];
    this.updateCartUI();
  }

  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        ...product,
        quantity: quantity
      });
    }
    
    this.updateCartUI();
    this.showCartNotification('Item added to cart!');
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.updateCartUI();
  }

  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
        this.updateCartUI();
      }
    }
  }

  getTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  getItemCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  }

  updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartEmpty = document.getElementById('cartEmpty');

    // Update cart count
    if (cartCount) {
      cartCount.textContent = this.getItemCount();
    }
    
    // Update cart total
    if (cartTotal) {
      cartTotal.textContent = this.getTotal().toFixed(2);
    }

    // Update cart items
    if (cartItems && cartEmpty) {
      if (this.items.length === 0) {
        cartEmpty.classList.remove('hidden');
        cartItems.innerHTML = '';
      } else {
        cartEmpty.classList.add('hidden');
        cartItems.innerHTML = this.items.map(item => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-price">$${item.price.toFixed(2)}</div>
              <div class="cart-item-controls">
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
              </div>
            </div>
          </div>
        `).join('');
      }
    }
  }

  showCartNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: #10b981;
      color: white;
      padding: 1rem 2rem;
      border-radius: 8px;
      z-index: 9999;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 2000);
  }
}

// Global cart instance
let cart;

// Product Display Functions
function createProductCard(product, isDealsCard = false) {
  const stars = generateStars(product.rating);
  const cardClass = isDealsCard ? 'product-card deal-card' : 'product-card';
  
  return `
    <div class="${cardClass}" data-id="${product.id}">
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-rating">
          <div class="stars">${stars}</div>
          <span class="rating-text">(${product.rating})</span>
        </div>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="add-to-cart" onclick="addToCart(${product.id})">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}

function generateStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '<span class="star">★</span>';
  }
  
  if (hasHalfStar) {
    stars += '<span class="star">☆</span>';
  }
  
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<span class="star" style="color: #e2e8f0;">★</span>';
  }
  
  return stars;
}

// Global functions for HTML onclick handlers
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (product && cart) {
    cart.addItem(product);
  }
}

function updateCartQuantity(productId, quantity) {
  if (cart) {
    cart.updateQuantity(productId, quantity);
  }
}

function removeFromCart(productId) {
  if (cart) {
    cart.removeItem(productId);
  }
}

function openCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  if (cartSidebar) {
    cartSidebar.classList.remove('hidden');
  }
}

function closeCart() {
  const cartSidebar = document.getElementById('cartSidebar');
  if (cartSidebar) {
    cartSidebar.classList.add('hidden');
  }
}

function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.classList.add('hidden');
  });
  
  // Show selected page
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.remove('hidden');
  }
  
  // Update active nav links
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    link.classList.remove('active');
  });
  
  // Add active class to current page links
  const pageLinks = document.querySelectorAll(`[onclick="showPage('${pageId}')"]`);
  pageLinks.forEach(link => {
    link.classList.add('active');
  });
  
  // Close mobile menu if open
  const mobileNav = document.getElementById('mobileNav');
  const hamburger = document.getElementById('hamburger');
  if (mobileNav) mobileNav.classList.add('hidden');
  if (hamburger) hamburger.classList.remove('active');
}

function handleSearch(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    executeSearch();
  }
}

function executeSearch() {
  // Switch to products page if not already there
  showPage('productsPage');
  // Apply filters which will include search
  filterProducts();
}

// Filter Functions
function filterProducts() {
  const categoryFilter = document.getElementById('categoryFilter');
  const priceFilter = document.getElementById('priceFilter');
  const ratingFilter = document.getElementById('ratingFilter');
  const searchInput = document.querySelector('.search-input');
  
  if (!categoryFilter || !priceFilter || !ratingFilter || !searchInput) {
    return;
  }
  
  const category = categoryFilter.value;
  const priceRange = priceFilter.value;
  const rating = ratingFilter.value;
  const searchTerm = searchInput.value.toLowerCase();
  
  let filtered = products;
  
  // Filter by category
  if (category) {
    filtered = filtered.filter(product => product.category === category);
  }
  
  // Filter by price range
  if (priceRange) {
    const range = priceRanges.find(r => r.label === priceRange);
    if (range) {
      filtered = filtered.filter(product => 
        product.price >= range.min && product.price <= range.max
      );
    }
  }
  
  // Filter by rating
  if (rating) {
    const minRating = parseFloat(rating);
    filtered = filtered.filter(product => product.rating >= minRating);
  }
  
  // Filter by search term
  if (searchTerm) {
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm)
    );
  }
  
  displayProducts(filtered, 'allProducts');
  
  // Show/hide no results message
  const noResults = document.getElementById('noResults');
  if (noResults) {
    if (filtered.length === 0) {
      noResults.classList.remove('hidden');
    } else {
      noResults.classList.add('hidden');
    }
  }
}

function clearAllFilters() {
  const categoryFilter = document.getElementById('categoryFilter');
  const priceFilter = document.getElementById('priceFilter');
  const ratingFilter = document.getElementById('ratingFilter');
  const searchInput = document.querySelector('.search-input');
  
  if (categoryFilter) categoryFilter.value = '';
  if (priceFilter) priceFilter.value = '';
  if (ratingFilter) ratingFilter.value = '';
  if (searchInput) searchInput.value = '';
  
  filterProducts();
}

function displayProducts(productList, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = productList.map(product => createProductCard(product)).join('');
  
  // Add fade-in animation
  container.querySelectorAll('.product-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
    card.classList.add('fade-in');
  });
}

// Countdown Timer
function startCountdown() {
  let hours = 23;
  let minutes = 45;
  let seconds = 30;
  
  const countdown = setInterval(() => {
    // Update display
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (hoursEl) hoursEl.textContent = hours.toString().padStart(2, '0');
    if (minutesEl) minutesEl.textContent = minutes.toString().padStart(2, '0');
    if (secondsEl) secondsEl.textContent = seconds.toString().padStart(2, '0');
    
    // Decrease time
    seconds--;
    
    if (seconds < 0) {
      seconds = 59;
      minutes--;
      
      if (minutes < 0) {
        minutes = 59;
        hours--;
        
        if (hours < 0) {
          // Reset countdown when it reaches 0
          hours = 23;
          minutes = 59;
          seconds = 59;
        }
      }
    }
  }, 1000);
}

// Initialize filters
function initializeFilters() {
  const categoryFilter = document.getElementById('categoryFilter');
  const priceFilter = document.getElementById('priceFilter');
  
  if (!categoryFilter || !priceFilter) return;
  
  // Populate category filter
  categories.forEach(category => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
  
  // Populate price filter
  priceRanges.forEach(range => {
    const option = document.createElement('option');
    option.value = range.label;
    option.textContent = range.label;
    priceFilter.appendChild(option);
  });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
  // Initialize shopping cart
  cart = new ShoppingCart();
  
  // Initialize filters
  initializeFilters();
  
  // Start countdown timer
  startCountdown();
  
  // Display initial products
  displayProducts(products.slice(0, 8), 'featuredProducts');
  displayProducts(products.slice(0, 4), 'dealsGrid');
  displayProducts(products, 'allProducts');
  
  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      mobileNav.classList.toggle('hidden');
      hamburger.classList.toggle('active');
    });
  }
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e) {
    const mobileNav = document.getElementById('mobileNav');
    const hamburger = document.getElementById('hamburger');
    
    if (mobileNav && hamburger && !hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      mobileNav.classList.add('hidden');
      hamburger.classList.remove('active');
    }
  });
  
  // Add keyboard navigation for accessibility
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      const cartSidebar = document.getElementById('cartSidebar');
      const mobileNav = document.getElementById('mobileNav');
      const hamburger = document.getElementById('hamburger');
      
      if (cartSidebar) cartSidebar.classList.add('hidden');
      if (mobileNav) mobileNav.classList.add('hidden');
      if (hamburger) hamburger.classList.remove('active');
    }
  });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
  .product-card {
    opacity: 0;
    transform: translateY(20px);
  }
  
  .product-card.fade-in {
    animation: fadeInUp 0.5s ease forwards;
  }
  
  @keyframes fadeInUp {
    from { 
      opacity: 0; 
      transform: translateY(20px); 
    }
    to { 
      opacity: 1; 
      transform: translateY(0); 
    }
  }
  
  .nav-link.active {
    color: var(--primary-color) !important;
    font-weight: 600;
  }
  
  .mobile-nav-link.active {
    color: var(--primary-color) !important;
    font-weight: 600;
  }
  
  /* Loading state */
  .products-grid {
    transition: opacity 0.3s ease;
  }
  
  /* Enhanced hover effects */
  .product-card:hover .add-to-cart {
    transform: translateY(-2px);
  }
  
  .btn:hover {
    transform: translateY(-1px);
  }
  
  /* Touch improvements for mobile */
  @media (max-width: 768px) {
    .add-to-cart, .btn {
      padding: 0.75rem 1.5rem;
      font-size: 1rem;
      min-height: 44px;
    }
    
    .quantity-btn {
      width: 40px;
      height: 40px;
      font-size: 1.2rem;
    }
  }
`;
document.head.appendChild(style);
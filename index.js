// Product data
const products = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    description:
      "Latest flagship smartphone with A17 Pro chip and titanium design",
    price: 1199,
    category: "smartphones",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
    badge: "New",
  },
  {
    id: 2,
    name: 'MacBook Pro 16"',
    description: "Powerful laptop with M3 Max chip for professionals",
    price: 2499,
    category: "laptops",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    badge: "Pro",
  },
  {
    id: 3,
    name: "Samsung Galaxy S24",
    description: "Android flagship with advanced AI features",
    price: 899,
    category: "smartphones",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",
    badge: "Popular",
  },
  {
    id: 4,
    name: "AirPods Pro 2",
    description: "Premium wireless earbuds with active noise cancellation",
    price: 249,
    category: "audio",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=300&fit=crop",
    badge: "Bestseller",
  },
  {
    id: 5,
    name: "Dell XPS 13",
    description: "Ultra-portable laptop with stunning display",
    price: 1299,
    category: "laptops",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    name: 'iPad Pro 12.9"',
    description: "Professional tablet with M2 chip and Liquid Retina display",
    price: 1099,
    category: "accessories",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
    badge: "Pro",
  },
  {
    id: 7,
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling headphones",
    price: 399,
    category: "audio",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    badge: "Award Winner",
  },
  {
    id: 8,
    name: "Google Pixel 8",
    description: "AI-powered photography and pure Android experience",
    price: 699,
    category: "smartphones",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=300&fit=crop",
  },
  {
    id: 9,
    name: "Magic Keyboard",
    description: "Wireless keyboard with premium typing experience",
    price: 179,
    category: "accessories",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",
  },
];

// Cart functionality
let cart = [];
let currentCategory = "all";
let currentPrice = "all";

// DOM elements
const productGrid = document.getElementById("productGrid");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartToggle = document.getElementById("cartToggle");
const closeCart = document.getElementById("closeCart");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const totalAmount = document.getElementById("totalAmount");
const loadingSpinner = document.getElementById("loadingSpinner");
const addToCartModal = new bootstrap.Modal(
  document.getElementById("addToCartModal")
);
const zoomOverlay = document.getElementById("zoomOverlay");
const zoomImage = document.getElementById("zoomImage");

// Initialize
document.addEventListener("DOMContentLoaded", function () {
  showLoading();
  setTimeout(() => {
    renderProducts();
    hideLoading();
  }, 1000);

  setupEventListeners();
});

function showLoading() {
  loadingSpinner.style.display = "block";
  productGrid.style.display = "none";
}

function hideLoading() {
  loadingSpinner.style.display = "none";
  productGrid.style.display = "flex";
}

function setupEventListeners() {
  // Cart toggle
  cartToggle.addEventListener("click", toggleCart);
  closeCart.addEventListener("click", toggleCart);
  cartOverlay.addEventListener("click", toggleCart);

  // Category filters
  document.querySelectorAll(".category-filter").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll(".category-filter")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      currentCategory = this.dataset.category;
      renderProducts();
    });
  });

  // Price filters
  document.querySelectorAll(".price-filter").forEach((btn) => {
    btn.addEventListener("click", function () {
      document
        .querySelectorAll(".price-filter")
        .forEach((b) => b.classList.remove("active"));
      this.classList.add("active");
      currentPrice = this.dataset.price;
      renderProducts();
    });
  });

  // View cart from modal
  document.getElementById("viewCart").addEventListener("click", toggleCart);

  // Zoom overlay close
  zoomOverlay.addEventListener("click", closeZoom);
}

function renderProducts() {
  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      currentCategory === "all" || product.category === currentCategory;
    let priceMatch = true;

    if (currentPrice !== "all") {
      if (currentPrice === "0-500") {
        priceMatch = product.price < 500;
      } else if (currentPrice === "500-1000") {
        priceMatch = product.price >= 500 && product.price <= 1000;
      } else if (currentPrice === "1000+") {
        priceMatch = product.price > 1000;
      }
    }

    return categoryMatch && priceMatch;
  });

  productGrid.innerHTML = filteredProducts
    .map(
      (product) => `
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="card product-card">
                        <div class="product-image-container">
                            <img src="${product.image}" alt="${
        product.name
      }" class="product-image" onclick="openZoom('${product.image}', '${
        product.name
      }')">
                            ${
                              product.badge
                                ? `<div class="product-badge">${product.badge}</div>`
                                : ""
                            }
                        </div>
                        <div class="product-info">
                            <h5 class="product-title">${product.name}</h5>
                            <p class="product-description">${
                              product.description
                            }</p>
                            <div class="product-price">₹${product.price.toLocaleString()}</div>
                            <div class="product-rating">
                                ${generateStars(product.rating)}
                                <span class="text-muted ms-2">(${
                                  product.rating
                                }/5)</span>
                            </div>
                            <button class="btn btn-primary btn-add-cart" onclick="addToCart(${
                              product.id
                            })">
                                <i class="fas fa-cart-plus"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `
    )
    .join("");
}

function generateStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<i class="fas fa-star star"></i>';
    } else {
      stars += '<i class="fas fa-star star empty"></i>';
    }
  }
  return stars;
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
  showAddToCartModal(product);
}

function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartUI();
}

function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartUI();
    }
  }
}

function updateCartUI() {
  // Update cart count
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  cartCount.style.display = totalItems > 0 ? "inline" : "none";

  // Update cart items
  if (cart.length === 0) {
    cartItems.innerHTML = `
                    <div class="text-center text-muted">
                        <i class="fas fa-shopping-cart fa-3x mb-3"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
    cartTotal.style.display = "none";
  } else {
    cartItems.innerHTML = cart
      .map(
        (item) => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${
          item.name
        }" class="cart-item-image">
                        <div class="cart-item-info">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                        </div>
                        <div class="d-flex align-items-center">
                            <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${
                              item.id
                            }, -1)">-</button>
                            <span class="mx-2">${item.quantity}</span>
                            <button class="btn btn-sm btn-outline-secondary" onclick="updateQuantity(${
                              item.id
                            }, 1)">+</button>
                            <button class="btn btn-sm btn-outline-danger ms-2" onclick="removeFromCart(${
                              item.id
                            })">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `
      )
      .join("");

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    totalAmount.textContent = `₹${total.toLocaleString()}`;
    cartTotal.style.display = "block";
  }
}

function showAddToCartModal(product) {
  document.getElementById("modalProductImage").src = product.image;
  document.getElementById("modalProductName").textContent = product.name;
  addToCartModal.show();
}

function toggleCart() {
  cartSidebar.classList.toggle("open");
  cartOverlay.classList.toggle("active");
}

function openZoom(imageSrc, altText) {
  zoomImage.src = imageSrc;
  zoomImage.alt = altText;
  zoomOverlay.style.display = "flex";
}

function closeZoom() {
  zoomOverlay.style.display = "none";
}

// Close zoom with Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    closeZoom();
  }
});

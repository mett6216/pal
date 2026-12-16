// ============================================================
// Product Data
// ============================================================

const products = [
  // Phones
  {
    id: 1,
    name: 'Samsung Galaxy S24',
    category: 'Phones',
    price: 74999,
    rating: 4.5,
    image: '📱',
    description:
      'The Galaxy S24 features a 6.2-inch Dynamic AMOLED display and the powerful Snapdragon 8 Gen 3 chipset. It offers a pro-grade 50 MP camera system and all-day battery life.'
  },
  {
    id: 2,
    name: 'Apple iPhone 15',
    category: 'Phones',
    price: 79999,
    rating: 4.7,
    image: '📱',
    description:
      'iPhone 15 brings the Dynamic Island and USB-C connectivity to the standard lineup. Its A16 Bionic chip and advanced 48 MP main camera deliver flagship-level performance.'
  },
  {
    id: 3,
    name: 'OnePlus 12',
    category: 'Phones',
    price: 64999,
    rating: 4.4,
    image: '📱',
    description:
      'OnePlus 12 packs a Snapdragon 8 Gen 3 processor with 100 W SUPERVOOC fast charging that fills the battery in under 30 minutes. The Hasselblad-tuned triple camera system ensures stunning photos in any light.'
  },

  // Laptops
  {
    id: 4,
    name: 'Dell XPS 15',
    category: 'Laptops',
    price: 149999,
    rating: 4.6,
    image: '💻',
    description:
      'The Dell XPS 15 sports a stunning 15.6-inch OLED display with a 13th-gen Intel Core i7 processor and NVIDIA RTX 4060 GPU. Its premium aluminium build makes it ideal for creative professionals.'
  },
  {
    id: 5,
    name: 'MacBook Air M2',
    category: 'Laptops',
    price: 114900,
    rating: 4.8,
    image: '💻',
    description:
      'The MacBook Air M2 delivers exceptional performance in a fanless, all-day-battery design. Its Liquid Retina display and Apple M2 chip make every task feel effortless.'
  },
  {
    id: 6,
    name: 'Lenovo ThinkPad X1 Carbon',
    category: 'Laptops',
    price: 139999,
    rating: 4.5,
    image: '💻',
    description:
      'The ThinkPad X1 Carbon is a business ultrabook weighing under 1.1 kg with a 14-inch IPS display and Intel vPro platform. MIL-SPEC durability ensures it performs reliably in demanding conditions.'
  },

  // TVs
  {
    id: 7,
    name: 'Sony Bravia 55"',
    category: 'TVs',
    price: 89990,
    rating: 4.6,
    image: '📺',
    description:
      'The Sony Bravia 55-inch 4K TV uses the Cognitive Processor XR to deliver natural colours and deep contrast. Google TV integration gives instant access to all your favourite streaming apps.'
  },
  {
    id: 8,
    name: 'LG OLED 65"',
    category: 'TVs',
    price: 199990,
    rating: 4.9,
    image: '📺',
    description:
      'LG\'s 65-inch OLED evo panel produces perfect blacks and over a billion colours for a cinema-quality experience at home. The α9 AI Processor Gen6 optimises picture and sound in real time.'
  },
  {
    id: 9,
    name: 'Samsung QLED 50"',
    category: 'TVs',
    price: 74990,
    rating: 4.4,
    image: '📺',
    description:
      'Samsung\'s 50-inch QLED TV uses Quantum Dot technology to achieve 100% colour volume for vibrant, accurate hues at any brightness. The Tizen OS smart platform keeps all your entertainment in one place.'
  },

  // Cameras
  {
    id: 10,
    name: 'Canon EOS R50',
    category: 'Cameras',
    price: 69990,
    rating: 4.5,
    image: '📷',
    description:
      'The Canon EOS R50 is a compact mirrorless camera featuring a 24.2 MP APS-C sensor and Dual Pixel CMOS AF II for fast, reliable autofocus. It shoots 4K video and is perfect for content creators stepping up from a smartphone.'
  },
  {
    id: 11,
    name: 'Sony Alpha ZV-E10',
    category: 'Cameras',
    price: 54990,
    rating: 4.4,
    image: '📷',
    description:
      'The Sony ZV-E10 is a vlogging-focused APS-C mirrorless camera with a side-flip LCD screen and directional three-capsule microphone. Its interchangeable lens mount opens up a vast ecosystem of Sony E-mount lenses.'
  },
  {
    id: 12,
    name: 'Nikon Z30',
    category: 'Cameras',
    price: 59999,
    rating: 4.3,
    image: '📷',
    description:
      'The Nikon Z30 is a lightweight mirrorless camera designed for video creators, offering 4K 30p recording and a tilting touchscreen. The 20.9 MP sensor and Eye AF make it easy to get sharp, flattering footage.'
  },

  // Audio
  {
    id: 13,
    name: 'Sony WH-1000XM5',
    category: 'Audio',
    price: 29990,
    rating: 4.8,
    image: '🎧',
    description:
      'The WH-1000XM5 sets the benchmark in wireless noise cancellation with eight microphones and two processors working in tandem. Up to 30 hours of battery life and multipoint Bluetooth connection keep you in your audio world all day.'
  },
  {
    id: 14,
    name: 'JBL Flip 6',
    category: 'Audio',
    price: 11999,
    rating: 4.5,
    image: '🎧',
    description:
      'The JBL Flip 6 is a portable Bluetooth speaker with IP67 waterproofing, making it perfect for outdoor adventures. Its racetrack-shaped driver and dual passive radiators produce powerful, well-balanced sound.'
  },
  {
    id: 15,
    name: 'Apple AirPods Pro',
    category: 'Audio',
    price: 24900,
    rating: 4.7,
    image: '🎧',
    description:
      'AirPods Pro feature Active Noise Cancellation and Transparency mode, letting you switch between full immersion and hearing the world around you. The H2 chip delivers Personalised Spatial Audio for a truly immersive listening experience.'
  },

  // Gaming
  {
    id: 16,
    name: 'PS5 Console',
    category: 'Gaming',
    price: 54990,
    rating: 4.8,
    image: '🎮',
    description:
      'The PlayStation 5 features a custom SSD that virtually eliminates load times and ray tracing support for stunning visuals. The DualSense controller\'s adaptive triggers and haptic feedback bring games to life like never before.'
  },
  {
    id: 17,
    name: 'Xbox Series X',
    category: 'Gaming',
    price: 52990,
    rating: 4.7,
    image: '🎮',
    description:
      'Xbox Series X is Microsoft\'s most powerful console, delivering 12 teraflops of GPU performance and 4K gaming at up to 120 fps. Quick Resume lets you switch between multiple games in seconds without losing your place.'
  },
  {
    id: 18,
    name: 'Nintendo Switch OLED',
    category: 'Gaming',
    price: 44999,
    rating: 4.6,
    image: '🎮',
    description:
      'The Nintendo Switch OLED model features a vibrant 7-inch OLED screen and enhanced audio for immersive handheld play. It converts seamlessly between handheld, tabletop, and TV modes to suit any situation.'
  }
];

// ============================================================
// App State
// ============================================================

let activeCategory = 'All';
let searchQuery = '';
let cart = [];

// ============================================================
// Utility — Requirement 1.2
// ============================================================

function scrollToCatalog() {
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// Filter Bar — Requirements 1.3, 3.1, 3.2, 3.3
// ============================================================

// Derive unique categories from the products array
const categories = ['All', ...new Set(products.map(p => p.category))];

function renderFilters() {
  const filterBar = document.getElementById('filter-bar');
  filterBar.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.textContent = cat;
    btn.className = 'filter-btn' + (cat === activeCategory ? ' active' : '');
    btn.addEventListener('click', () => setCategory(cat));
    filterBar.appendChild(btn);
  });
}

function setCategory(category) {
  activeCategory = category;
  renderFilters();          // re-render to update active highlight
  renderCatalog(activeCategory, searchQuery);
}

// ============================================================
// Catalog — Requirements 1.4, 2.2, 3.4, 4.3
// ============================================================

function renderCatalog(category, query) {
  const catalog = document.getElementById('catalog');
  const q = (query || '').toLowerCase().trim();

  const filtered = products.filter(p => {
    const matchesCategory = category === 'All' || p.category === category;
    const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  catalog.innerHTML = '';

  if (filtered.length === 0) {
    catalog.innerHTML = '<p class="empty-msg">No products found.</p>';
    return;
  }

  filtered.forEach(product => {
    catalog.appendChild(createProductCard(product));
  });
}

function createProductCard(product) {
  const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
  const article = document.createElement('article');
  article.className = 'product-card';
  article.tabIndex = 0;
  article.setAttribute('role', 'button');
  article.setAttribute('aria-label', `View ${product.name} details`);
  article.innerHTML = `
    <div class="card-image">${product.image}</div>
    <div class="card-body">
      <span class="card-category">${product.category}</span>
      <h3 class="card-name">${product.name}</h3>
      <div class="card-rating" aria-label="Rating: ${product.rating} out of 5">${stars} <span class="rating-value">${product.rating}</span></div>
      <div class="card-price">₹${product.price.toLocaleString('en-IN')}</div>
    </div>
  `;
  article.addEventListener('click', () => openModal(product));
  article.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openModal(product);
    }
  });
  return article;
}

// ============================================================
// Search — Requirements 4.1, 4.2
// ============================================================

function handleSearch(event) {
  searchQuery = event.target.value;
  renderCatalog(activeCategory, searchQuery);
}

// ============================================================
// Product Detail Modal — Requirements 5.1, 5.2, 5.3
// ============================================================

function openModal(product) {
  const modalBody = document.getElementById('modal-body');
  const stars = '★'.repeat(Math.round(product.rating)) + '☆'.repeat(5 - Math.round(product.rating));
  modalBody.innerHTML = `
    <div class="modal-image">${product.image}</div>
    <span class="modal-category">${product.category}</span>
    <h2 class="modal-name" id="modal-title">${product.name}</h2>
    <div class="modal-rating" aria-label="Rating: ${product.rating} out of 5">${stars} <span>${product.rating} / 5</span></div>
    <p class="modal-description">${product.description}</p>
    <div class="modal-price">₹${product.price.toLocaleString('en-IN')}</div>
    <button class="add-to-cart-btn">🛒 Add to Cart</button>
  `;
  modalBody.querySelector('.add-to-cart-btn').addEventListener('click', () => addToCart(product));
  document.getElementById('modal-overlay').classList.add('visible');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('visible');
  document.body.style.overflow = '';
}

// ===== Cart =====

function addToCart(product) {
  cart.push({ id: product.id, name: product.name, price: product.price, image: product.image });
  saveCart();
  updateCartBadge();
  showToast(`${product.name} added to cart!`);
  closeModal();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  document.getElementById('cart-badge').textContent = cart.length;
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const cartTotal = document.getElementById('cart-total');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
    cartTotal.innerHTML = '';
    return;
  }

  cartItems.innerHTML = '';
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <span class="cart-item-image">${item.image}</span>
      <div class="cart-item-details">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</span>
      </div>
      <button class="cart-item-remove" aria-label="Remove ${item.name}">✕</button>
    `;
    div.querySelector('.cart-item-remove').addEventListener('click', () => removeFromCart(index));
    cartItems.appendChild(div);
  });

  cartTotal.innerHTML = `<div class="cart-total-row"><span>Total</span><span class="cart-total-price">₹${total.toLocaleString('en-IN')}</span></div>`;
}

function saveCart() {
  try {
    localStorage.setItem('palmaan-electronics-cart', JSON.stringify(cart));
  } catch (e) {
    // localStorage unavailable (e.g. private mode); cart still works in-memory
  }
}

function loadCart() {
  try {
    const stored = localStorage.getItem('palmaan-electronics-cart');
    if (stored) {
      cart = JSON.parse(stored);
    }
  } catch (e) {
    cart = [];
  }
}

// ============================================================
// Cart Sidebar — Requirement 6.2
// ============================================================

function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('cart-overlay');
  const isOpen = sidebar.classList.contains('open');
  if (isOpen) {
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
  } else {
    renderCart();
    sidebar.classList.add('open');
    sidebar.setAttribute('aria-hidden', 'false');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }
}

// ============================================================
// Toast Notification — Requirement 6.1
// ============================================================

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  setTimeout(() => toast.classList.remove('visible'), 2500);
}

// ============================================================
// Initialisation
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('current-year').textContent = new Date().getFullYear();
  loadCart();
  updateCartBadge();
  renderFilters();
  renderCatalog(activeCategory, searchQuery);
  document.getElementById('search-input').addEventListener('input', handleSearch);

  document.getElementById('cart-btn').addEventListener('click', toggleCart);
  document.getElementById('cart-overlay').addEventListener('click', toggleCart);
  const cartClose = document.getElementById('cart-close');
  if (cartClose) cartClose.addEventListener('click', toggleCart);

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      const sidebar = document.getElementById('cart-sidebar');
      if (sidebar.classList.contains('open')) toggleCart();
    }
  });
});

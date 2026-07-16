let cart = JSON.parse(localStorage.getItem('HideAway_cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileMenu();
    initCart();
    initScrollReveal();
    updateCartUI();

    const page = document.body.dataset.page;
    if (page === 'home') initHomePage();
    if (page === 'menu') initMenuPage();
    if (page === 'contact') initContactPage();
});

function initHeader() {
    const header = document.querySelector('.header');
    if (!header) return;

    const onScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', onScroll);
    onScroll();
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach((el, i) => {
        el.style.transitionDelay = `${i * 0.08}s`;
        observer.observe(el);
    });
}

function initCart() {
    const cartBtn = document.querySelector('.cart-btn');
    const cartOverlay = document.querySelector('.cart-overlay');
    const cartPanel = document.querySelector('.cart-panel');
    const cartClose = document.querySelector('.cart-close');

    if (cartBtn) {
        cartBtn.addEventListener('click', () => openCart());
    }

    if (cartOverlay) {
        cartOverlay.addEventListener('click', () => closeCart());
    }

    if (cartClose) {
        cartClose.addEventListener('click', () => closeCart());
    }
}

function openCart() {
    const overlay = document.querySelector('.cart-overlay');
    const panel = document.querySelector('.cart-panel');
    if (overlay) overlay.classList.add('open');
    if (panel) panel.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderCartItems();
}

function closeCart() {
    const overlay = document.querySelector('.cart-overlay');
    const panel = document.querySelector('.cart-panel');
    if (overlay) overlay.classList.remove('open');
    if (panel) panel.classList.remove('open');
    document.body.style.overflow = '';
}

function addToCart(dishId) {
    const dish = menuData.find(d => d.id === dishId);
    if (!dish) return;

    const existing = cart.find(item => item.id === dishId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...dish, qty: 1 });
    }

    saveCart();
    updateCartUI();
    showToast(`${dish.name} added to cart!`);

    const btn = document.querySelector(`[data-dish-id="${dishId}"]`);
    if (btn) {
        btn.classList.add('added');
        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        setTimeout(() => {
            btn.classList.remove('added');
            btn.innerHTML = '<i class="fa-solid fa-plus"></i>';
        }, 1500);
    }
}

function removeFromCart(dishId) {
    cart = cart.filter(item => item.id !== dishId);
    saveCart();
    updateCartUI();
    renderCartItems();
}

function updateQty(dishId, delta) {
    const item = cart.find(i => i.id === dishId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(dishId);
        return;
    }

    saveCart();
    updateCartUI();
    renderCartItems();
}

function saveCart() {
    localStorage.setItem('hideaway_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const countEl = document.querySelector('.cart-count');
    if (!countEl) return;

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = totalItems;

    if (totalItems > 0) {
        countEl.classList.add('show');
    } else {
        countEl.classList.remove('show');
    }
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function renderCartItems() {
    const container = document.querySelector('.cart-items');
    const totalEl = document.querySelector('.cart-total-amount');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-cart-shopping cart-empty-icon"></i>
        <p>Your cart is empty</p>
        <p style="font-size: 0.82rem; margin-top: 8px; color: var(--clr-text-muted);">
          Add some delicious dishes from our menu!
        </p>
      </div>
    `;
    } else {
        container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
        </div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">GH₵${(item.price * item.qty).toFixed(2)}</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQty(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
          <span class="cart-item-qty">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
    `).join('');
    }

    if (totalEl) {
        totalEl.textContent = `GH₵${getCartTotal().toFixed(2)}`;
    }
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
    <i class="fa-solid fa-circle-check toast-icon"></i>
    <span class="toast-text">${message}</span>
  `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 2500);
}

function initHomePage() {
    renderFeaturedDishes();
}

function renderFeaturedDishes() {
    const container = document.getElementById('featured-dishes');
    if (!container) return;

    const featured = menuData.filter(d =>
        d.tags.includes('popular') || d.tags.includes("chef's pick")
    ).slice(0, 8);

    container.innerHTML = featured.map(dish => createDishCard(dish)).join('');
}

function initMenuPage() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.querySelector('.search-bar input');

    let activeFilter = 'all';
    let searchQuery = '';

    function renderMenu() {
        const container = document.getElementById('menu-grid');
        if (!container) return;

        let filtered = menuData;

        if (activeFilter !== 'all') {
            filtered = filtered.filter(d => d.cuisine === activeFilter);
        }

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(d =>
                d.name.toLowerCase().includes(q) ||
                d.description.toLowerCase().includes(q) ||
                d.cuisine.toLowerCase().includes(q)
            );
        }

        if (filtered.length === 0) {
            container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--clr-text-muted);">
          <i class="fa-solid fa-magnifying-glass" style="font-size: 3rem; display: block; margin-bottom: 16px;"></i>
          <p style="font-size: 1.1rem;">No dishes found</p>
          <p style="font-size: 0.88rem; margin-top: 8px;">Try a different filter or search term.</p>
        </div>
      `;
        } else {
            container.innerHTML = filtered.map(dish => createDishCard(dish)).join('');
        }

        const cards = container.querySelectorAll('.dish-card');
        cards.forEach((card, i) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = `all 0.4s ease ${i * 0.06}s`;
            requestAnimationFrame(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeFilter = btn.dataset.filter;
            renderMenu();
        });
    });

    if (searchInput) {
        let debounce;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounce);
            debounce = setTimeout(() => {
                searchQuery = e.target.value;
                renderMenu();
            }, 300);
        });
    }

    renderMenu();
}

function createDishCard(dish) {
    const tagLabel = dish.tags[0] || '';
    return `
    <div class="dish-card">
      <div class="dish-card-image">
        <img src="${dish.image}" alt="${dish.name}" loading="lazy">
        ${tagLabel ? `<span class="dish-tag">${tagLabel}</span>` : ''}
      </div>
      <div class="dish-card-body">
        <h3 class="dish-card-title">${dish.name}</h3>
        <p class="dish-card-cuisine">${dish.cuisine} cuisine</p>
        <p class="dish-card-desc">${dish.description}</p>
        <div class="dish-card-footer">
          <span class="dish-price">GH₵${dish.price.toFixed(2)}</span>
          <button class="add-to-cart-btn" data-dish-id="${dish.id}" onclick="addToCart(${dish.id})">
            <i class="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>
    </div>
  `;
}

function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Message sent successfully! We\'ll get back to you soon.');
        form.reset();
    });
}

function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty! Add some dishes first.');
        return;
    }
    showToast(`Order placed! Total: GH₵${getCartTotal().toFixed(2)}`);
    cart = [];
    saveCart();
    updateCartUI();
    renderCartItems();
    setTimeout(() => closeCart(), 1500);
}

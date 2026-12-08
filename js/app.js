/* ==========================================================================
   KAVVA ROASTERY — Application Logic
   ========================================================================== */

(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 750;
  const SHIPPING_FEE = 59;
  const STORAGE_KEYS = {
    CART: 'kavva_cart_v1',
    FAVS: 'kavva_favs_v1',
    COOKIE: 'kavva_cookie_v1',
    LANG: 'kavva_lang_v1'
  };

  const state = {
    category: 'all',
    roast: 'all',
    search: '',
    sort: 'featured',
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || 'tr',
    cart: loadJSON(STORAGE_KEYS.CART, []),
    favorites: loadJSON(STORAGE_KEYS.FAVS, []),
    promoApplied: false,
    brew: {
      method: 'v60',
      cups: 2,
      strength: 'balanced',
      timerSeconds: 0,
      timerRunning: false,
      intervalId: null
    },
    subscription: {
      profile: 'Meyvemsi & Çiçeksi',
      freq: '2 Haftada Bir',
      size: '2 x 250g',
      price: 640
    }
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.FAVS, JSON.stringify(state.favorites));
    localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
  }

  function formatTRY(amount) {
    return `${Math.round(amount).toLocaleString('tr-TR')} ₺`;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Product Catalog
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = state.category === 'all' || p.category === state.category;
      const matchRoast = state.roast === 'all' || p.roast === state.roast;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.notes.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return matchCat && matchRoast && matchSearch;
    });

    if (state.sort === 'price-asc') list = [...list].sort((a, b) => a.basePrice - b.basePrice);
    if (state.sort === 'price-desc') list = [...list].sort((a, b) => b.basePrice - a.basePrice);
    if (state.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }

  function renderRoastDots(count) {
    let html = '<span class="roast-dots" aria-label="Kavrum Derecesi">';
    for (let i = 1; i <= 5; i += 1) {
      html += `<span class="roast-dot ${i <= count ? 'filled' : ''}"></span>`;
    }
    html += '</span>';
    return html;
  }

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    const items = getFilteredProducts();

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="cart-empty" style="grid-column: 1 / -1;">
          <p>Aradığınız kriterlere uygun ürün bulunamadı.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-filters-btn">Filtreleri Temizle</button>
        </div>`;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'all';
          state.roast = 'all';
          state.search = '';
          document.getElementById('catalog-search').value = '';
          syncFilterUI();
          renderProducts();
        });
      }
      return;
    }

    grid.innerHTML = items
      .map((p) => {
        const isFav = state.favorites.includes(p.id);
        const weightSelect = p.isEquipment
          ? `<select class="mini-select weight-select" disabled><option value="std">Standart</option></select>`
          : `<select class="mini-select weight-select" aria-label="Gramaj Seçimi">
              ${WEIGHT_OPTIONS.map((w) => `<option value="${w.id}">${w.label}</option>`).join('')}
            </select>`;

        const grindSelect = p.isEquipment
          ? `<select class="mini-select grind-select" disabled><option value="Standart">Standart</option></select>`
          : `<select class="mini-select grind-select" aria-label="Öğütme Seçimi">
              ${GRIND_OPTIONS.map((g) => `<option value="${g}">${g}</option>`).join('')}
            </select>`;

        return `
          <article class="product-card" data-id="${p.id}">
            <div class="product-media">
              <img src="${p.image}" alt="${p.name}" loading="lazy">
              <span class="product-badge">${p.badge}</span>
              <button type="button" class="fav-toggle ${isFav ? 'active' : ''}" data-fav-id="${p.id}" aria-label="Favorilere Ekle">
                &#10084;
              </button>
            </div>
            <div class="product-body">
              <div class="product-top-meta">
                <span>${p.origin}</span>
                ${renderRoastDots(p.roastDots)}
              </div>
              <h3 class="product-title">${p.name}</h3>
              <p class="product-notes">${state.lang === 'en' ? p.notesEn : p.notes}</p>
              <div class="product-options">
                ${weightSelect}
                ${grindSelect}
              </div>
              <div class="product-footer">
                <span class="product-price" data-base="${p.basePrice}">${formatTRY(p.basePrice)}</span>
                <div class="product-actions">
                  <button type="button" class="btn btn-outline btn-sm quick-view-btn" data-id="${p.id}">İncele</button>
                  <button type="button" class="btn btn-primary btn-sm add-cart-btn" data-id="${p.id}">Ekle</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function syncFilterUI() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.category === state.category;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.roast-filters .pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.roast === state.roast);
    });
  }

  /* ------------------------------------------------------------------------
     Cart & Favorites
     ------------------------------------------------------------------------ */
  function addToCart(item) {
    const existing = state.cart.find(
      (c) => c.id === item.id && c.weight === item.weight && c.grind === item.grind
    );
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...item, qty: 1 });
    }
    saveState();
    renderCart();
    showToast(`${item.name} sepete eklendi.`);
  }

  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = state.promoApplied ? subtotal * 0.1 : 0;
    const afterDiscount = subtotal - discount;
    const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    const total = afterDiscount + shipping;
    return { subtotal, discount, shipping, total, afterDiscount };
  }

  function renderCart() {
    const container = document.getElementById('cart-items-container');
    const countEl = document.getElementById('cart-count');
    const totalQty = state.cart.reduce((s, i) => s + i.qty, 0);
    if (countEl) countEl.textContent = String(totalQty);

    const { subtotal, discount, shipping, total, afterDiscount } = getCartTotals();

    const progressText = document.getElementById('shipping-progress-text');
    const progressBar = document.getElementById('shipping-progress-bar');
    if (progressText && progressBar) {
      const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
      const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);
      progressBar.style.width = `${pct}%`;
      progressText.innerHTML =
        remaining === 0 && afterDiscount > 0
          ? 'Tebrikler! <strong>Ücretsiz Kargo</strong> kazandınız.'
          : `Ücretsiz kargo için <strong>${formatTRY(remaining)}</strong> kaldı.`;
    }

    if (!container) return;
    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <p>Sepetiniz şu an boş.</p>
          <p style="font-size:0.86rem;">Taze kavrulmuş çekirdeklerimizi keşfetmeye başlayın.</p>
        </div>`;
    } else {
      container.innerHTML = state.cart
        .map(
          (item, idx) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div>
              <h4 class="cart-item-title">${item.name}</h4>
              <p class="cart-item-meta">${item.weight} &bull; ${item.grind}</p>
              <div class="qty-control">
                <button type="button" data-cart-dec="${idx}" aria-label="Azalt">-</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${idx}" aria-label="Artır">+</button>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-family:var(--font-mono);font-weight:700;">${formatTRY(item.price * item.qty)}</div>
              <button type="button" class="remove-item-btn" data-cart-del="${idx}">Kaldır</button>
            </div>
          </div>`
        )
        .join('');
    }

    document.getElementById('cart-subtotal').textContent = formatTRY(subtotal);
    const discRow = document.getElementById('cart-discount-row');
    if (discRow) {
      discRow.hidden = !state.promoApplied || subtotal === 0;
      document.getElementById('cart-discount').textContent = `-${formatTRY(discount)}`;
    }
    document.getElementById('cart-shipping').textContent = shipping === 0 ? 'Ücretsiz' : formatTRY(shipping);
    document.getElementById('cart-total').textContent = formatTRY(total);
    const coTotal = document.getElementById('checkout-total-display');
    if (coTotal) coTotal.textContent = formatTRY(total);
    document.getElementById('checkout-open-btn').disabled = state.cart.length === 0;
  }

  function updateFavoritesUI() {
    const badge = document.getElementById('favorites-count');
    if (badge) {
      badge.textContent = String(state.favorites.length);
      badge.hidden = state.favorites.length === 0;
    }
    document.querySelectorAll('.fav-toggle').forEach((btn) => {
      btn.classList.toggle('active', state.favorites.includes(btn.dataset.favId));
    });
  }

  function renderFavoritesModal() {
    const body = document.getElementById('favorites-body');
    if (!body) return;
    if (state.favorites.length === 0) {
      body.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px 0;">Henüz favori ürün eklemediniz.</p>';
      return;
    }
    body.innerHTML = state.favorites
      .map((id) => {
        const p = PRODUCTS.find((item) => item.id === id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}">
            <div>
              <h4 class="cart-item-title">${p.name}</h4>
              <p class="cart-item-meta">${p.notes}</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-fav-add="${p.id}">Sepete Ekle</button>
          </div>`;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     Brew Assistant & Timer
     ------------------------------------------------------------------------ */
  function updateBrewCalculation() {
    const m = BREW_METHODS[state.brew.method];
    const cups = state.brew.cups;
    const strengthFactor = state.brew.strength === 'light' ? 0.9 : state.brew.strength === 'strong' ? 1.12 : 1;

    const water = m.cupMl * cups;
    const coffee = Math.round((water / m.ratio) * strengthFactor);

    document.getElementById('cup-display').textContent = `${cups} Fincan`;
    document.getElementById('calc-coffee').textContent = `${coffee} g`;
    document.getElementById('calc-water').textContent = `${water} ml`;
    document.getElementById('calc-temp').textContent = `${m.temp} °C`;
    document.getElementById('calc-grind').textContent = m.grind;
    document.getElementById('brew-tip-text').textContent = m.tip;

    const mins = String(Math.floor(m.seconds / 60)).padStart(2, '0');
    const secs = String(m.seconds % 60).padStart(2, '0');
    document.getElementById('calc-time').textContent = `${mins}:${secs}`;
  }

  function updateTimerDisplay() {
    const mins = String(Math.floor(state.brew.timerSeconds / 60)).padStart(2, '0');
    const secs = String(state.brew.timerSeconds % 60).padStart(2, '0');
    document.getElementById('timer-display').textContent = `${mins}:${secs}`;

    const m = BREW_METHODS[state.brew.method];
    const cueEl = document.getElementById('timer-cue');
    const activeCue = [...m.cues].reverse().find((c) => state.brew.timerSeconds >= c.at);
    if (activeCue && cueEl) {
      cueEl.textContent = activeCue.text;
    }
  }

  function toggleTimer() {
    const startBtn = document.getElementById('timer-start-btn');
    if (state.brew.timerRunning) {
      clearInterval(state.brew.intervalId);
      state.brew.timerRunning = false;
      startBtn.textContent = 'Devam Et';
    } else {
      state.brew.timerRunning = true;
      startBtn.textContent = 'Duraklat';
      updateTimerDisplay();
      state.brew.intervalId = setInterval(() => {
        state.brew.timerSeconds += 1;
        updateTimerDisplay();
      }, 1000);
    }
  }

  function resetTimer() {
    clearInterval(state.brew.intervalId);
    state.brew.timerRunning = false;
    state.brew.timerSeconds = 0;
    document.getElementById('timer-start-btn').textContent = 'Başlat';
    document.getElementById('timer-display').textContent = '00:00';
    document.getElementById('timer-cue').textContent = "Başlat'a basarak adım adım demleme rehberini takip edin.";
  }

  /* ------------------------------------------------------------------------
     Drawers & Modals Helpers
     ------------------------------------------------------------------------ */
  function openCart() {
    document.getElementById('cart-backdrop').hidden = false;
    document.getElementById('cart-drawer').hidden = false;
    document.getElementById('cart-open-btn').setAttribute('aria-expanded', 'true');
  }

  function closeCart() {
    document.getElementById('cart-backdrop').hidden = true;
    document.getElementById('cart-drawer').hidden = true;
    document.getElementById('cart-open-btn').setAttribute('aria-expanded', 'false');
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop').forEach((m) => {
      m.hidden = true;
    });
    closeCart();
  }

  function openQuickView(productId) {
    const p = PRODUCTS.find((item) => item.id === productId);
    if (!p) return;
    const body = document.getElementById('modal-product-body');
    body.innerHTML = `
      <img src="${p.image}" alt="${p.name}">
      <div>
        <span class="section-kicker">${p.origin} &bull; ${p.process}</span>
        <h2 id="modal-product-title" style="font-family:var(--font-serif);font-size:2rem;margin:6px 0 10px;">${p.name}</h2>
        <p style="color:var(--text-muted);margin-bottom:14px;">${p.description}</p>
        <p><strong>Tadım Notları:</strong> ${p.notes}</p>
        <p><strong>Puan:</strong> &#9733; ${p.rating} / 5.0</p>
        <div style="font-family:var(--font-mono);font-size:1.5rem;font-weight:700;margin:18px 0;">${formatTRY(p.basePrice)}</div>
        <button type="button" class="btn btn-primary btn-full" id="qv-add-btn">Sepete Ekle</button>
      </div>
    `;
    document.getElementById('qv-add-btn').addEventListener('click', () => {
      addToCart({
        id: p.id,
        name: p.name,
        price: p.basePrice,
        weight: p.isEquipment ? 'Standart' : '250g',
        grind: p.isEquipment ? 'Standart' : 'Çekirdek (Öğütülmemiş)',
        image: p.image
      });
      closeAllModals();
      openCart();
    });
    openModal('product-modal');
  }

  /* ------------------------------------------------------------------------
     Language Switcher
     ------------------------------------------------------------------------ */
  function applyLanguage() {
    const dict = I18N[state.lang] || I18N.tr;
    document.documentElement.lang = state.lang;
    document.getElementById('lang-toggle').textContent = state.lang.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
    renderProducts();
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Mobile Nav
    const menuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.getElementById('main-nav');
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => nav.classList.remove('open'));
    });

    // Language Toggle
    document.getElementById('lang-toggle').addEventListener('click', () => {
      state.lang = state.lang === 'tr' ? 'en' : 'tr';
      saveState();
      applyLanguage();
    });

    // Category & Roast Filters
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category;
        syncFilterUI();
        renderProducts();
      });
    });

    document.querySelectorAll('.roast-filters .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.roast = btn.dataset.roast;
        syncFilterUI();
        renderProducts();
      });
    });

    document.getElementById('catalog-search').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    document.getElementById('catalog-sort').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    // Product Grid Delegation
    const grid = document.getElementById('product-grid');
    grid.addEventListener('change', (e) => {
      if (e.target.classList.contains('weight-select')) {
        const card = e.target.closest('.product-card');
        const priceEl = card.querySelector('.product-price');
        const base = Number(priceEl.dataset.base);
        const w = WEIGHT_OPTIONS.find((opt) => opt.id === e.target.value) || WEIGHT_OPTIONS[0];
        priceEl.textContent = formatTRY(base * w.multiplier);
      }
    });

    grid.addEventListener('click', (e) => {
      const favBtn = e.target.closest('.fav-toggle');
      if (favBtn) {
        const id = favBtn.dataset.favId;
        if (state.favorites.includes(id)) {
          state.favorites = state.favorites.filter((x) => x !== id);
          showToast('Favorilerden çıkarıldı.');
        } else {
          state.favorites.push(id);
          showToast('Favorilere eklendi.');
        }
        saveState();
        updateFavoritesUI();
        return;
      }

      const qvBtn = e.target.closest('.quick-view-btn');
      if (qvBtn) {
        openQuickView(qvBtn.dataset.id);
        return;
      }

      const addBtn = e.target.closest('.add-cart-btn');
      if (addBtn) {
        const card = addBtn.closest('.product-card');
        const p = PRODUCTS.find((item) => item.id === addBtn.dataset.id);
        const weightVal = card.querySelector('.weight-select').value;
        const grindVal = card.querySelector('.grind-select').value;
        const wObj = WEIGHT_OPTIONS.find((opt) => opt.id === weightVal);
        const finalPrice = p.isEquipment ? p.basePrice : Math.round(p.basePrice * (wObj ? wObj.multiplier : 1));
        addToCart({
          id: p.id,
          name: p.name,
          price: finalPrice,
          weight: p.isEquipment ? 'Standart' : weightVal,
          grind: grindVal,
          image: p.image
        });
      }
    });

    // Cart Drawer Events
    document.getElementById('cart-open-btn').addEventListener('click', openCart);
    document.getElementById('cart-close-btn').addEventListener('click', closeCart);
    document.getElementById('cart-backdrop').addEventListener('click', closeCart);

    document.getElementById('cart-items-container').addEventListener('click', (e) => {
      if (e.target.dataset.cartInc !== undefined) {
        state.cart[Number(e.target.dataset.cartInc)].qty += 1;
      } else if (e.target.dataset.cartDec !== undefined) {
        const idx = Number(e.target.dataset.cartDec);
        if (state.cart[idx].qty > 1) state.cart[idx].qty -= 1;
        else state.cart.splice(idx, 1);
      } else if (e.target.dataset.cartDel !== undefined) {
        state.cart.splice(Number(e.target.dataset.cartDel), 1);
      } else {
        return;
      }
      saveState();
      renderCart();
    });

    document.getElementById('promo-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('promo-input').value.trim().toUpperCase();
      if (code === 'KAVVA10') {
        state.promoApplied = true;
        renderCart();
        showToast('KAVVA10 kodu ile %10 indirim uygulandı!');
      } else {
        showToast('Geçersiz indirim kodu. (Deneyin: KAVVA10)');
      }
    });

    // Favorites Modal
    document.getElementById('favorites-btn').addEventListener('click', () => {
      renderFavoritesModal();
      openModal('favorites-modal');
    });
    document.getElementById('favorites-body').addEventListener('click', (e) => {
      const id = e.target.dataset.favAdd;
      if (!id) return;
      const p = PRODUCTS.find((item) => item.id === id);
      if (p) {
        addToCart({
          id: p.id,
          name: p.name,
          price: p.basePrice,
          weight: p.isEquipment ? 'Standart' : '250g',
          grind: p.isEquipment ? 'Standart' : 'Çekirdek (Öğütülmemiş)',
          image: p.image
        });
        closeAllModals();
        openCart();
      }
    });

    // Checkout Modal
    document.getElementById('checkout-open-btn').addEventListener('click', () => {
      closeCart();
      openModal('checkout-modal');
    });

    document.getElementById('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('co-name').value.trim();
      const phone = document.getElementById('co-phone').value.trim();
      const email = document.getElementById('co-email').value.trim();
      const address = document.getElementById('co-address').value.trim();
      const agreed = document.getElementById('co-legal-agree').checked;

      if (!name || !phone || !email.includes('@') || !address || !agreed) {
        showToast('Lütfen tüm zorunlu alanları doldurun ve sözleşmeyi onaylayın.');
        return;
      }

      const orderNo = `KV-${Math.floor(100000 + Math.random() * 900000)}`;
      state.cart = [];
      state.promoApplied = false;
      saveState();
      renderCart();
      closeAllModals();
      e.target.reset();
      showToast(`Siparişiniz alındı (${orderNo})! Kavrum sırasına eklendi.`);
    });

    // Brew Assistant
    document.getElementById('brew-methods').addEventListener('click', (e) => {
      const btn = e.target.closest('.method-btn');
      if (!btn) return;
      document.querySelectorAll('.method-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.brew.method = btn.dataset.method;
      resetTimer();
      updateBrewCalculation();
    });

    document.getElementById('cup-slider').addEventListener('input', (e) => {
      state.brew.cups = Number(e.target.value);
      updateBrewCalculation();
    });

    document.getElementById('strength-select').addEventListener('change', (e) => {
      state.brew.strength = e.target.value;
      updateBrewCalculation();
    });

    document.getElementById('timer-start-btn').addEventListener('click', toggleTimer);
    document.getElementById('timer-reset-btn').addEventListener('click', resetTimer);

    // Subscription Builder
    document.querySelectorAll('.sub-steps .pill-group').forEach((group) => {
      group.addEventListener('click', (e) => {
        const btn = e.target.closest('.pill-btn');
        if (!btn) return;
        group.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const type = group.dataset.subGroup;
        if (type === 'profile') state.subscription.profile = btn.dataset.val;
        if (type === 'freq') state.subscription.freq = btn.dataset.val;
        if (type === 'size') {
          state.subscription.size = btn.dataset.val;
          state.subscription.price = Number(btn.dataset.price);
        }

        document.getElementById('sub-sum-profile').textContent = state.subscription.profile;
        document.getElementById('sub-sum-freq').textContent = state.subscription.freq;
        document.getElementById('sub-sum-size').textContent = state.subscription.size;
        document.getElementById('sub-old-price').textContent = formatTRY(state.subscription.price / 0.85);
        document.getElementById('sub-new-price').textContent = formatTRY(state.subscription.price);
      });
    });

    document.getElementById('add-sub-btn').addEventListener('click', () => {
      addToCart({
        id: `sub-${Date.now()}`,
        name: `Kahve Aboneliği (${state.subscription.profile})`,
        price: state.subscription.price,
        weight: state.subscription.size,
        grind: state.subscription.freq,
        image: 'assets/images/beans-ethiopia.svg'
      });
      openCart();
    });

    // Newsletter
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('nl-email').value.trim();
      const kvkk = document.getElementById('nl-kvkk').checked;
      if (!email.includes('@') || !kvkk) {
        showToast('Lütfen geçerli bir e-posta girin ve KVKK onayını işaretleyin.');
        return;
      }
      e.target.reset();
      showToast('Tadım bültenine kaydınız tamamlandı!');
    });

    // Legal Modals & Close Handlers
    document.addEventListener('click', (e) => {
      const legalBtn = e.target.closest('.legal-trigger');
      if (legalBtn) {
        const doc = LEGAL_TEXTS[legalBtn.dataset.legal];
        if (doc) {
          document.getElementById('legal-modal-title').textContent = doc.title;
          document.getElementById('legal-modal-body').innerHTML = doc.html;
          openModal('legal-modal');
        }
      }
      if (e.target.classList.contains('modal-close') || e.target.classList.contains('modal-backdrop')) {
        closeAllModals();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });

    // Cookie Consent
    const cookieBanner = document.getElementById('cookie-banner');
    if (!localStorage.getItem(STORAGE_KEYS.COOKIE)) {
      cookieBanner.hidden = false;
    }
    document.getElementById('cookie-accept-btn').addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEYS.COOKIE, 'all');
      cookieBanner.hidden = true;
      showToast('Çerez tercihleriniz kaydedildi.');
    });
    document.getElementById('cookie-essential-btn').addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEYS.COOKIE, 'essential');
      cookieBanner.hidden = true;
      showToast('Yalnızca zorunlu çerezler aktif edildi.');
    });
    document.getElementById('open-cookie-prefs').addEventListener('click', () => {
      cookieBanner.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    bindEvents();
    applyLanguage();
    renderCart();
    updateFavoritesUI();
    updateBrewCalculation();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

/* Renft landing — shared interactions */
(() => {
  'use strict';

  const CART_KEY = 'renft-cart-v1';
  const THEME_KEY = 'renft-theme';

  const PRODUCTS = [
    {
      id: 'samba', name: 'Samba OG', category: 'Originals', price: 429,
      image: 'product-samba.png', largeImage: 'product-samba-lg.png', badge: 'NEW',
      outOfStock: ['36', '45'],
      description: 'Футбольная классика 1950-х, которая стала главной парой улиц. Кожаный верх, замшевые вставки и резиновая подошва.',
      material: 'Кожа, замша, текстильная подкладка, резиновая подошва.'
    },
    {
      id: 'gazelle', name: 'Gazelle', category: 'Originals', price: 369,
      image: 'product-gazelle.png', largeImage: 'product-gazelle-lg.png', badge: 'SALE',
      outOfStock: ['36', '44', '45'],
      description: 'Тренировочная модель 1960-х с мягким замшевым верхом. Городская классика, которая работает с любым образом.',
      material: 'Замша, текстильная подкладка, резиновая подошва.'
    },
    {
      id: 'stan-smith', name: 'Stan Smith', category: 'Originals', price: 329,
      image: 'product-stan.png', largeImage: 'product-stan-lg.png', badge: 'LAST PAIR',
      outOfStock: ['36', '37', '45'],
      description: 'Минималистичная пара с перфорацией и фирменным язычком. Чистая классика на каждый день.',
      material: 'Кожа, текстильная подкладка, резиновая подошва.'
    },
    {
      id: 'superstar', name: 'Superstar', category: 'Originals', price: 379,
      image: 'product-superstar.png', largeImage: 'product-superstar-lg.png', badge: 'NEW',
      outOfStock: ['45'],
      description: 'Баскетбольная классика с резиновым мыском. Плотная кожа и узнаваемый силуэт.',
      material: 'Кожа, текстильная подкладка, резиновая подошва.'
    },
    {
      id: 'samba-cream', name: 'Samba OG · Cream', category: 'Originals', price: 529,
      image: 'product-c1.png', largeImage: 'product-samba-lg.png', badge: 'NEW',
      outOfStock: ['36', '44'],
      description: 'Та же футбольная классика в кремовом исполнении. Кожаный верх, замшевые вставки и резиновая подошва.',
      material: 'Кожа, замша, текстильная подкладка, резиновая подошва.'
    },
    {
      id: 'gazelle-grey', name: 'Gazelle · Grey', category: 'Originals', price: 459,
      image: 'product-c2.png', largeImage: 'product-gazelle-lg.png', badge: 'SALE',
      outOfStock: ['36', '45'],
      description: 'Замшевая Gazelle в сером цвете. Мягкая посадка и спокойный городской силуэт.',
      material: 'Замша, текстильная подкладка, резиновая подошва.'
    },
    {
      id: 'stan-green', name: 'Stan Smith · Green', category: 'Sport', price: 409,
      image: 'product-c3.png', largeImage: 'product-stan-lg.png', badge: 'LAST PAIR',
      outOfStock: ['36', '37', '45'],
      description: 'Stan Smith с зелёными акцентами. Минималистичный верх из кожи и прочная подошва.',
      material: 'Кожа, текстильная подкладка, резиновая подошва.'
    },
    {
      id: 'superstar-black', name: 'Superstar · Black', category: 'Running', price: 399,
      image: 'product-c4.png', largeImage: 'product-superstar-lg.png', badge: 'NEW',
      outOfStock: ['44', '45'],
      description: 'Чёрная версия баскетбольной классики с резиновым мыском и плотной кожей.',
      material: 'Кожа, текстильная подкладка, резиновая подошва.'
    }
  ];

  const formatPrice = (value) => `${new Intl.NumberFormat('ru-RU').format(value)} Br`;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* ---------- Theme ---------- */
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
    $$('[data-theme-toggle]').forEach((btn) => {
      const label = $('.theme-label', btn);
      if (label) label.textContent = theme === 'dark' ? 'Светлая' : 'Тёмная';
      btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      btn.setAttribute('aria-label', 'Переключить тему');
      btn.setAttribute('title', 'Переключить тему');
    });
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved || 'light');
    $$('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
      });
    });
  }

  /* ---------- Mobile menu ---------- */
  function initMenu() {
    const toggle = $('[data-menu-toggle]');
    if (!toggle) return;
    const close = () => {
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('.mobile-menu a').forEach((link) => link.addEventListener('click', close));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
  }

  /* ---------- Active nav ---------- */
  function initNav() {
    const file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    $$('.main-nav a, .mobile-menu a').forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      const isHome = file === 'index.html' && (href === 'index.html' || href === './' || href === '/');
      const isProductCatalog = file === 'product.html' && href === 'catalog.html';
      if (isHome || isProductCatalog || href === file) {
        link.setAttribute('aria-current', 'page');
      }
    });
    const cartLink = $('[data-cart-link]');
    if (cartLink && file === 'cart.html') cartLink.setAttribute('aria-current', 'page');
  }

  /* ---------- Cart storage ---------- */
  function readCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(raw)
        ? raw.filter((item) => item && item.id && item.qty > 0)
          .map((item) => ({ id: item.id, qty: item.qty, size: String(item.size || '42') }))
        : [];
    } catch { return []; }
  }
  function writeCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
  }
  function ensureSeedCart() {
    if (localStorage.getItem(CART_KEY) === null) writeCart([{ id: 'samba', qty: 1, size: '42' }]);
  }
  function addToCart(id, qty = 1, size = '42') {
    const cart = readCart();
    const chosenSize = String(size || '42');
    const item = cart.find((entry) => entry.id === id && entry.size === chosenSize);
    if (item) item.qty += qty;
    else cart.push({ id, qty, size: chosenSize });
    writeCart(cart);
    const product = PRODUCTS.find((entry) => entry.id === id);
    toast(`${product ? product.name : 'Товар'} · ${chosenSize} — в корзине`);
  }
  function changeQty(id, delta, size) {
    const cart = readCart();
    const item = cart.find((entry) => entry.id === id && entry.size === String(size));
    if (!item) return;
    item.qty += delta;
    writeCart(cart.filter((entry) => entry.qty > 0));
  }
  function removeFromCart(id, size) {
    writeCart(readCart().filter((entry) => !(entry.id === id && entry.size === String(size))));
  }
  function cartCount() { return readCart().reduce((sum, item) => sum + item.qty, 0); }
  function updateCartCount() {
    const count = cartCount();
    $$('[data-cart-count]').forEach((el) => { el.textContent = count; });
    const link = $('[data-cart-link]');
    if (link) link.setAttribute('aria-label', `Корзина, товаров: ${count}`);
  }

  /* ---------- Product card ---------- */
  function productCard(product) {
    return `
      <article class="product-card" data-product="${product.id}">
        <a class="product-media" href="product.html?id=${product.id}" aria-label="${product.name}">
          <img src="assets/images/${product.image}" alt="${product.name}">
        </a>
        <h3 class="product-name"><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <p class="product-cat">${product.category}</p>
        <div class="product-price">${formatPrice(product.price)}</div>
        <div class="product-actions">
          <a class="btn btn-ghost btn-small" href="product.html?id=${product.id}">Выбрать размер</a>
        </div>
      </article>`;
  }

  /* ---------- Marquee ---------- */
  function initMarquee() {
    const track = $('[data-marquee-track]');
    if (!track || !track.children.length) return;
    const original = track.children[0];

    const measure = () => {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const unit = original.getBoundingClientRect().width + gap;
      if (!unit) return;
      let guard = 0;
      while (track.scrollWidth - unit < window.innerWidth + 2 && guard < 20) {
        const copy = original.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        track.appendChild(copy);
        guard += 1;
      }
      track.style.setProperty('--marquee-shift', `-${unit.toFixed(2)}px`);
      track.style.setProperty('--marquee-duration', `${Math.max(18, unit / 30).toFixed(2)}s`);
    };

    measure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(measure, 150);
    });
  }

  /* ---------- Home slider ---------- */
  function initSlider() {
    const track = $('[data-slider-track]');
    if (!track) return;
    const products = PRODUCTS.slice(0, 8);
    track.innerHTML = products.map(productCard).join('');
    const dots = $('[data-slider-dots]');
    const prev = $('[data-slider-prev]');
    const next = $('[data-slider-next]');
    const visible = () => window.innerWidth >= 1280 ? 4 : window.innerWidth >= 768 ? 3 : 1;
    const pages = () => Math.max(1, Math.ceil(products.length / visible()));
    const pageWidth = () => track.clientWidth;

    function syncDots() {
      if (!dots) return;
      dots.innerHTML = '';
      for (let i = 0; i < pages(); i += 1) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'dot' + (i === Math.round(track.scrollLeft / pageWidth()) ? ' active' : '');
        dot.setAttribute('aria-label', `Слайд ${i + 1}`);
        dot.addEventListener('click', () => track.scrollTo({ left: i * pageWidth(), behavior: 'smooth' }));
        dots.appendChild(dot);
      }
    }

    const scrollPage = (direction) => {
      const target = track.scrollLeft + direction * pageWidth();
      track.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
    };
    prev?.addEventListener('click', () => scrollPage(-1));
    next?.addEventListener('click', () => scrollPage(1));
    track.addEventListener('scroll', syncDots, { passive: true });
    window.addEventListener('resize', syncDots);
    syncDots();
  }

  /* ---------- Catalog ---------- */
  function initCatalog() {
    const grid = $('[data-catalog-grid]');
    if (!grid) return;
    let filter = 'all';
    let sort = 'popular';
    const chips = $$('[data-filter]');
    const select = $('[data-sort]');
    const countEl = $('[data-count]');

    function render() {
      let items = PRODUCTS.slice();
      if (filter !== 'all') items = items.filter((item) => item.category === filter);
      if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
      if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
      grid.innerHTML = items.length ? items.map(productCard).join('') : '<div class="empty-state"><h2>Ничего не найдено</h2><p>Попробуйте другой фильтр.</p></div>';
      if (countEl) countEl.textContent = `Найдено: ${items.length}`;
      chips.forEach((chip) => {
        const active = chip.dataset.filter === filter;
        chip.classList.toggle('active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    chips.forEach((chip) => chip.addEventListener('click', () => { filter = chip.dataset.filter; render(); }));
    select?.addEventListener('change', () => { sort = select.value; render(); });
    render();
  }

  /* ---------- Product page ---------- */
  function initProductPage() {
    const root = $('[data-product-page]');
    if (!root) return;

    const params = new URLSearchParams(location.search);
    const product = PRODUCTS.find((item) => item.id === params.get('id')) || PRODUCTS[0];
    const sizes = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45'];
    let selectedSize = '';
    let qty = 1;
    let resetTimer;

    const setText = (selector, text) => {
      const el = $(selector, root);
      if (el) el.textContent = text;
    };

    setText('[data-product-name]', product.name);
    setText('[data-product-crumb]', product.name);
    setText('[data-product-cat]', product.category);
    setText('[data-product-price]', formatPrice(product.price));
    setText('[data-product-badge]', product.badge);
    setText('[data-product-desc]', product.description);
    setText('[data-product-material]', product.material);

    const image = $('[data-product-image]', root);
    if (image) {
      image.src = `assets/images/${product.largeImage}`;
      image.alt = product.name;
    }
    document.title = `${product.name} — RENFT`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', `${product.name} — оригинальные кроссовки RENFT. Размеры 36–45, доставка по Беларуси.`);

    const sizeGrid = $('[data-size-grid]', root);
    const hint = $('[data-size-hint]', root);
    const addButton = $('[data-product-add]', root);
    const qtyValue = $('[data-product-qty]', root);

    function renderSizes() {
      if (!sizeGrid) return;
      sizeGrid.innerHTML = sizes.map((size) => {
        const disabled = product.outOfStock.includes(size);
        const selected = size === selectedSize;
        return `<button class="size-btn${selected ? ' selected' : ''}" type="button" data-size="${size}"${disabled ? ' disabled aria-label="Размер ' + size + ' — нет в наличии"' : ` aria-pressed="${selected}" aria-label="Размер ${size}"`}>${size}</button>`;
      }).join('');
    }

    sizeGrid?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-size]');
      if (!button || button.disabled) return;
      selectedSize = button.dataset.size;
      if (hint) {
        hint.textContent = `Размер ${selectedSize} · в наличии`;
        hint.classList.remove('error');
      }
      if (addButton) {
        addButton.disabled = false;
        addButton.textContent = 'В корзину';
      }
      renderSizes();
    });

    $('[data-qty-minus]', root)?.addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      if (qtyValue) qtyValue.textContent = qty;
    });
    $('[data-qty-plus]', root)?.addEventListener('click', () => {
      qty = Math.min(9, qty + 1);
      if (qtyValue) qtyValue.textContent = qty;
    });

    addButton?.addEventListener('click', () => {
      if (!selectedSize) {
        if (hint) {
          hint.textContent = 'Сначала выберите размер';
          hint.classList.add('error');
        }
        return;
      }
      addToCart(product.id, qty, selectedSize);
      addButton.textContent = 'Добавлено ✓';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { addButton.textContent = 'В корзину'; }, 1600);
    });

    renderSizes();

    const related = $('[data-related]', root);
    if (related) {
      related.innerHTML = PRODUCTS.filter((item) => item.id !== product.id).slice(0, 4).map(productCard).join('');
    }
  }

  /* ---------- Cart page ---------- */
  function initCartPage() {
    const root = $('[data-cart-page]');
    if (!root) return;
    const list = $('[data-cart-items]');
    const summary = $('[data-cart-summary]');
    const empty = $('[data-cart-empty]');
    const totalEls = $$('[data-cart-total]');
    const modal = $('[data-checkout-modal]');
    const form = $('[data-checkout-form]');
    const formView = $('[data-checkout-form-view]');
    const successView = $('[data-checkout-success]');
    let lastFocus = null;
    let lastTotal = 0;

    function currentLines() {
      return readCart().map((entry) => {
        const product = PRODUCTS.find((item) => item.id === entry.id);
        return product ? { ...entry, product } : null;
      }).filter(Boolean);
    }

    function render() {
      const cart = readCart();
      root.classList.toggle('is-empty', cart.length === 0);
      updateCartCount();
      if (!cart.length) {
        if (list) list.innerHTML = '';
        if (empty) empty.hidden = false;
        if (summary) summary.hidden = true;
        return;
      }
      if (empty) empty.hidden = true;
      if (summary) summary.hidden = false;
      const lines = currentLines();
      list.innerHTML = lines.map(({ product, qty, size }) => `
        <article class="cart-item" data-id="${product.id}" data-size="${size}">
          <img src="assets/images/${product.image}" alt="${product.name}">
          <div>
            <h3>${product.name}</h3>
            <p>${product.category} · Размер ${size} · ${formatPrice(product.price)}</p>
            <div class="qty" aria-label="Количество ${product.name}, размер ${size}">
              <button type="button" data-qty="-1" aria-label="Уменьшить">−</button>
              <span>${qty}</span>
              <button type="button" data-qty="1" aria-label="Увеличить">+</button>
            </div>
          </div>
          <div class="cart-item-right">
            <strong>${formatPrice(product.price * qty)}</strong>
            <button class="link-btn" type="button" data-remove>Удалить</button>
          </div>
        </article>`).join('');
      const total = lines.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
      totalEls.forEach((el) => { el.textContent = formatPrice(total); });
    }

    list?.addEventListener('click', (event) => {
      const item = event.target.closest('.cart-item');
      if (!item) return;
      const id = item.dataset.id;
      const size = item.dataset.size;
      const qtyButton = event.target.closest('[data-qty]');
      if (qtyButton) { changeQty(id, Number(qtyButton.dataset.qty), size); render(); }
      if (event.target.closest('[data-remove]')) { removeFromCart(id, size); render(); }
    });

    function clearCheckoutErrors() {
      $$('.field', form).forEach((field) => field.classList.remove('error'));
      $$('.field-error', form).forEach((el) => { el.textContent = ''; });
      $$('input', form).forEach((input) => input.removeAttribute('aria-invalid'));
    }

    function setFieldError(input, message) {
      const field = input.closest('.field');
      field.classList.add('error');
      input.setAttribute('aria-invalid', 'true');
      $('.field-error', field).textContent = message;
    }

    function openCheckout() {
      const lines = currentLines();
      if (!lines.length) { toast('Корзина пуста'); return; }
      lastFocus = document.activeElement;
      lastTotal = lines.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
      $('[data-checkout-summary]').innerHTML = lines.map(({ product, qty, size }) => `
        <div class="checkout-line"><span>${product.name} · ${size} × ${qty}</span><strong>${formatPrice(product.price * qty)}</strong></div>`).join('') + `
        <div class="checkout-line checkout-line-total"><span>Итого</span><strong>${formatPrice(lastTotal)}</strong></div>`;
      form.reset();
      clearCheckoutErrors();
      formView.hidden = false;
      successView.hidden = true;
      modal.hidden = false;
      document.body.classList.add('checkout-open');
      $('#co-name', form)?.focus();
    }

    function closeCheckout() {
      modal.hidden = true;
      document.body.classList.remove('checkout-open');
      formView.hidden = false;
      successView.hidden = true;
      form.reset();
      clearCheckoutErrors();
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    if (modal && form) {
      $('[data-checkout]')?.addEventListener('click', openCheckout);
      $$('[data-checkout-close]', modal).forEach((el) => el.addEventListener('click', closeCheckout));

      function formatPhone(value) {
        let digits = String(value).replace(/\D/g, '');
        if (!digits) return value.includes('+') ? '+' : '';
        if (digits === '8') return '8';
        if (digits.startsWith('37580')) digits = '375' + digits.slice(5);
        else if (digits.startsWith('80')) digits = '375' + digits.slice(2);
        else if (!digits.startsWith('375')) {
          if (digits.length < 3 && '375'.startsWith(digits)) return '+' + digits;
          digits = '375' + digits;
        }
        digits = digits.slice(0, 12);
        const rest = digits.slice(3);
        let out = '+375';
        if (rest.length) out += ' (' + rest.slice(0, 2);
        if (rest.length >= 2) out += ')';
        if (rest.length > 2) out += ' ' + rest.slice(2, 5);
        if (rest.length > 5) out += '-' + rest.slice(5, 7);
        if (rest.length > 7) out += '-' + rest.slice(7, 9);
        return out;
      }

      const phoneInput = $('#co-phone', form);
      phoneInput?.addEventListener('input', () => {
        phoneInput.value = formatPhone(phoneInput.value);
      });

      form.addEventListener('input', (event) => {
        const field = event.target.closest('.field');
        if (!field) return;
        field.classList.remove('error');
        event.target.removeAttribute('aria-invalid');
        const error = $('.field-error', field);
        if (error) error.textContent = '';
      });

      modal.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') { event.preventDefault(); closeCheckout(); return; }
        if (event.key !== 'Tab') return;
        const focusables = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])', modal)
          .filter((el) => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        clearCheckoutErrors();
        const name = $('#co-name', form).value.trim();
        const phoneInput = $('#co-phone', form);
        const phone = phoneInput.value.trim();
        const address = $('#co-address', form).value.trim();
        const digits = phone.replace(/\D/g, '');
        const nameWords = name.split(/\s+/).filter(Boolean);
        let valid = true;

        if (nameWords.length < 2 || !/^[A-Za-zА-Яа-яЁёІіЎў\s-]+$/.test(name)) {
          valid = false;
          setFieldError($('#co-name', form), 'Введите имя и фамилию');
        }
        if (!(digits.length === 12 && digits.startsWith('375') && ['25', '29', '33', '44'].includes(digits.slice(3, 5)))) {
          valid = false;
          setFieldError(phoneInput, 'Введите номер в формате +375 (29) 123-45-67');
        }
        if (address.length < 8 || !/\d/.test(address)) {
          valid = false;
          setFieldError($('#co-address', form), 'Укажите город, улицу и номер дома');
        }
        if (!valid) {
          $('.field.error input', form)?.focus();
          return;
        }

        const orderId = 'RN-' + Date.now().toString(36).slice(-4).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();
        const order = {
          id: orderId,
          total: lastTotal,
          items: readCart(),
          customer: { name, phone, address, pay: form.querySelector('input[name="pay"]:checked')?.value || 'card' },
          createdAt: new Date().toISOString()
        };
        try { localStorage.setItem('renft-last-order', JSON.stringify(order)); } catch { /* storage unavailable */ }

        $('[data-order-id]', successView).textContent = orderId;
        $('[data-order-total]', successView).textContent = formatPrice(lastTotal);
        formView.hidden = true;
        successView.hidden = false;
        writeCart([]);
        render();
        successView.querySelector('a')?.focus();
      });
    }

    render();
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    $$('.faq-item').forEach((item) => {
      const button = $('.faq-button', item);
      if (!button) return;
      button.addEventListener('click', () => {
        const open = item.classList.toggle('open');
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
        const icon = $('span:last-child', button);
        if (icon) icon.textContent = open ? '−' : '+';
      });
    });
  }

  /* ---------- Login ---------- */
  function initLogin() {
    const form = $('[data-login-form]');
    if (!form) return;
    const email = $('#email', form);
    const password = $('#password', form);
    const success = $('[data-login-success]', form);

    const setError = (input, message) => {
      const field = input.closest('.field');
      field.classList.add('error');
      input.setAttribute('aria-invalid', 'true');
      $('.field-error', field).textContent = message;
    };

    form.addEventListener('input', (event) => {
      const field = event.target.closest('.field');
      if (!field) return;
      field.classList.remove('error');
      event.target.removeAttribute('aria-invalid');
      const error = $('.field-error', field);
      if (error) error.textContent = '';
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;
      $$('.field', form).forEach((field) => field.classList.remove('error'));
      $$('.field-error', form).forEach((el) => { el.textContent = ''; });
      $$('input', form).forEach((input) => input.removeAttribute('aria-invalid'));
      if (!email.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        valid = false;
        setError(email, 'Введите корректный email');
      }
      if (!password.value || password.value.length < 6) {
        valid = false;
        setError(password, 'Минимум 6 символов');
      }
      if (!valid) {
        $('.field.error input', form)?.focus();
        return;
      }
      success?.classList.add('show');
      form.reset();
    });
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(message) {
    let el = $('.toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function initYear() {
    $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMenu();
    initNav();
    ensureSeedCart();
    updateCartCount();
    initSlider();
    initMarquee();
    initCatalog();
    initProductPage();
    initCartPage();
    initFaq();
    initLogin();
    initYear();
  });

  window.Renft = { products: PRODUCTS, addToCart, readCart };
})();

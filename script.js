
    // --- Cart State (pre-seeded with 2 items so badge starts at 2) ---
    let cart = [
      {
        id: 'brot',
        name: 'Bauernbrot (Sauerteig)',
        price: 4.90,
        qty: 1,
        img: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=200&q=70'
      },
      {
        id: 'croissant',
        name: 'Butter-Croissant',
        price: 2.50,
        qty: 1,
        img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=200&q=70'
      }
    ];

    let currentLang = 'de';

    const i18n = {
      de: {
        hours: 'Mo–Fr 7–18 Uhr  |  Sa 7–14 Uhr',
        logoSub: 'Bäckerei · Seit 1998',
        navStart: 'Start',
        navProducts: 'Unsere Produkte',
        navAbout: 'Über uns',
        navJournal: 'Tagebuch',
        navContact: 'Kontakt',
        ctaOrder: 'Jetzt bestellen',
        heroEyebrow: 'Handwerk · Tradition · Liebe',
        heroTitle: 'Frisch gebacken,',
        heroScript: 'jeden Tag',
        heroSubtitle: 'Echtes Handwerk, ehrliche Zutaten und der Duft von frischem Brot – jeden Morgen für Sie gebacken.',
        heroSecondaryCta: 'Unsere Produkte entdecken',
        feat1Title: '100% Handgemacht',
        feat1Sub: 'Ohne Zusatzstoffe',
        feat2Title: 'Regionale Zutaten',
        feat2Sub: 'Aus Berlin & Brandenburg',
        feat3Title: 'Seit 1998',
        feat3Sub: 'Familienbetrieb',
        sealTop: 'Aus eigener',
        sealMain: 'Backstube',
        prodEyebrow: 'Unsere Spezialitäten',
        prodTitle: 'Frisch aus dem Ofen',
        prodSubtitle: 'Wählen Sie Ihre Favoriten – täglich frisch für Sie gebacken.',
        prodViewAll: 'Alle Produkte ansehen',
        badgeBestseller: 'Bestseller',
        badgeFresh: 'Frisch & Buttrig',
        badgeSeasonal: 'Saison & Hausgemacht',
        p1Name: 'Brot',
        p1Desc: 'Sauerteig aus eigener Herstellung, knusprig & aromatisch.',
        p2Name: 'Croissant',
        p2Desc: 'Zart, goldgelb und handgerollt mit bester Butter.',
        p3Name: 'Kuchen',
        p3Desc: 'Handgefertigt, saftig und mit Liebe gebacken.',
        priceFrom: 'ab',
        bannerScript: 'Jeden Morgen frisch',
        bannerTitle: 'Genießen Sie echten Geschmack.',
        bannerText: 'Ob fürs Frühstück oder die Kaffeepause – unsere Backwaren machen jeden Moment besonders.',
        bannerBtn: 'Mehr erfahren',
        bIcon1: 'Eigener Sauerteig',
        bIcon2: 'Täglich frisch',
        bIcon3: 'Mit Liebe gemacht',
        footerHours: 'Öffnungszeiten',
        footerMade: 'Mit',
        footerCity: 'gebacken in Berlin',
        cartTitle: 'Ihr Warenkorb',
        cartTotal: 'Gesamt',
        cartCheckout: 'Zur Kasse gehen →',
      },
      en: {
        hours: 'Mon–Fri 7am–6pm  |  Sat 7am–2pm',
        logoSub: 'Bakery · Since 1998',
        navStart: 'Home',
        navProducts: 'Our Products',
        navAbout: 'About Us',
        navJournal: 'Journal',
        navContact: 'Contact',
        ctaOrder: 'Order Now',
        heroEyebrow: 'Craft · Tradition · Love',
        heroTitle: 'Freshly baked,',
        heroScript: 'every day',
        heroSubtitle: 'True craftsmanship, honest ingredients, and the aroma of fresh bread – baked for you every morning.',
        heroSecondaryCta: 'Explore our products',
        feat1Title: '100% Handmade',
        feat1Sub: 'No additives',
        feat2Title: 'Local Ingredients',
        feat2Sub: 'From Berlin & Brandenburg',
        feat3Title: 'Since 1998',
        feat3Sub: 'Family bakery',
        sealTop: 'From our own',
        sealMain: 'Bakehouse',
        prodEyebrow: 'Our Specialties',
        prodTitle: 'Fresh from the Oven',
        prodSubtitle: 'Choose your favorites – baked fresh for you daily.',
        prodViewAll: 'View all products',
        badgeBestseller: 'Bestseller',
        badgeFresh: 'Fresh & Buttery',
        badgeSeasonal: 'Seasonal & Homemade',
        p1Name: 'Bread',
        p1Desc: 'House-made sourdough, crispy crust & aromatic.',
        p2Name: 'Croissant',
        p2Desc: 'Tender, golden, and hand-rolled with the finest butter.',
        p3Name: 'Cake',
        p3Desc: 'Handcrafted, moist, and baked with love.',
        priceFrom: 'from',
        bannerScript: 'Fresh every morning',
        bannerTitle: 'Enjoy authentic taste.',
        bannerText: 'Whether for breakfast or an afternoon coffee break – our baked goods make every moment special.',
        bannerBtn: 'Learn more',
        bIcon1: 'Own Sourdough',
        bIcon2: 'Daily Fresh',
        bIcon3: 'Made with Love',
        footerHours: 'Opening Hours',
        footerMade: 'Baked with',
        footerCity: 'in Berlin',
        cartTitle: 'Your Basket',
        cartTotal: 'Total',
        cartCheckout: 'Proceed to Checkout →',
      }
    };

    function formatEuro(num) {
      return num.toFixed(2).replace('.', ',') + ' €';
    }

    function setLanguage(lang) {
      currentLang = lang;
      document.getElementById('lang-de').className = lang === 'de' ? 'text-gold-light font-semibold cursor-pointer' : 'text-cream-100/70 hover:text-cream-100 cursor-pointer';
      document.getElementById('lang-en').className = lang === 'en' ? 'text-gold-light font-semibold cursor-pointer' : 'text-cream-100/70 hover:text-cream-100 cursor-pointer';
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang][key]) el.textContent = i18n[lang][key];
      });
      renderCart();
    }

    function renderCart() {
      const container = document.getElementById('cart-items');
      const badge = document.getElementById('cart-badge');
      const totalEl = document.getElementById('cart-total');
      const subtitle = document.getElementById('cart-subtitle');

      const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
      const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

      badge.textContent = totalQty;
      badge.style.display = totalQty > 0 ? 'flex' : 'none';
      totalEl.textContent = formatEuro(totalPrice);
      subtitle.textContent = currentLang === 'de'
        ? `${totalQty} ${totalQty === 1 ? 'Artikel' : 'Artikel'} ausgewählt`
        : `${totalQty} ${totalQty === 1 ? 'item' : 'items'} selected`;

      if (cart.length === 0) {
        container.innerHTML = `<div class="text-center py-12 text-espresso-light text-sm">${currentLang === 'de' ? 'Ihr Warenkorb ist noch leer.' : 'Your basket is empty.'}</div>`;
        return;
      }

      container.innerHTML = cart.map(item => `
        <div class="flex items-center gap-4 bg-white p-3.5 rounded-xl border border-cream-200 shadow-sm">
          <img src="${item.img}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover shrink-0" />
          <div class="flex-1 min-w-0">
            <h4 class="font-serif font-bold text-espresso text-sm truncate">${item.name}</h4>
            <p class="text-xs text-gold font-semibold mt-0.5">${formatEuro(item.price)}</p>
            <div class="flex items-center gap-2 mt-2">
              <button onclick="updateQty('${item.id}', -1)" class="w-6 h-6 rounded-full bg-cream-200 hover:bg-cream-300 text-espresso text-xs font-bold flex items-center justify-center">-</button>
              <span class="text-xs font-semibold w-5 text-center">${item.qty}</span>
              <button onclick="updateQty('${item.id}', 1)" class="w-6 h-6 rounded-full bg-cream-200 hover:bg-cream-300 text-espresso text-xs font-bold flex items-center justify-center">+</button>
            </div>
          </div>
          <button onclick="removeItem('${item.id}')" aria-label="Remove" class="text-espresso-light/50 hover:text-espresso p-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>
            </svg>
          </button>
        </div>
      `).join('');
    }

    function addToCart(id, name, price, img) {
      const existing = cart.find(i => i.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1, img });
      }
      renderCart();
      showToast(currentLang === 'de' ? `${name} wurde in den Warenkorb gelegt.` : `${name} added to basket.`);
    }

    function updateQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
      }
      renderCart();
    }

    function removeItem(id) {
      cart = cart.filter(i => i.id !== id);
      renderCart();
    }

    function toggleCart(open) {
      const overlay = document.getElementById('cart-overlay');
      const drawer = document.getElementById('cart-drawer');
      if (open) {
        overlay.classList.remove('hidden');
        drawer.classList.remove('translate-x-full');
      } else {
        overlay.classList.add('hidden');
        drawer.classList.add('translate-x-full');
      }
    }

    function checkout() {
      if (cart.length === 0) return;
      showToast(currentLang === 'de' ? 'Vielen Dank! Ihre Bestellung wird frisch vorbereitet. ♥' : 'Thank you! Your order is being freshly prepared. ♥');
      cart = [];
      renderCart();
      toggleCart(false);
    }

    function toggleSearchModal() {
      const modal = document.getElementById('search-modal');
      modal.classList.toggle('hidden');
      if (!modal.classList.contains('hidden')) {
        setTimeout(() => document.getElementById('search-input').focus(), 50);
      }
    }

    function toggleMobileMenu() {
      document.getElementById('mobile-menu').classList.toggle('hidden');
    }

    function showToast(message) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'toast-anim bg-espresso text-cream-50 text-xs sm:text-sm font-medium px-5 py-3 rounded-full shadow-xl border border-gold/40 whitespace-nowrap';
      toast.textContent = message;
      container.innerHTML = '';
      container.appendChild(toast);
      setTimeout(() => toast.remove(), 2800);
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.getElementById('search-modal').classList.add('hidden');
        toggleCart(false);
      }
    });
    renderCart();
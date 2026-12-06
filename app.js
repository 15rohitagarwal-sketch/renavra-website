/* ==========================================================================
   RENAVRA — B2B Commerce & Electronics Trading Landing Page Script
   ========================================================================== */

const DEVICES = [
  {
    id: 'iphone-18-pro',
    brand: 'APPLE',
    name: 'iPhone 18 Pro',
    category: 'smartphones',
    spec: 'Sky Silver · 256 GB · B2B Supply & Intake',
    grades: ['Flawless', 'Minor', 'Major'],
    image: 'assets/images/cat-smartphones.png',
    highlights: [
      '50+ point hardware & display diagnostics completed',
      'Clean provenance & IMEI verification',
      'Traded across Flawless, Minor & Major grades'
    ]
  },
  {
    id: 'macbook-air-m5',
    brand: 'APPLE',
    name: 'MacBook Air M5',
    category: 'laptops',
    spec: '16 GB Unified · 512 GB SSD · Enterprise Grade',
    grades: ['Flawless', 'Minor', 'Major'],
    image: 'assets/images/cat-laptops.png',
    highlights: [
      'Keyboard, trackpad, ports & thermal check passed',
      'SSD health & battery cycle count documented',
      'Available for B2B sales & corporate purchase'
    ]
  },
  {
    id: 'ipad-pro',
    brand: 'APPLE',
    name: 'iPad',
    category: 'tablets',
    spec: '256 GB · Wi-Fi / 5G · Retail & Enterprise Lots',
    grades: ['Flawless', 'Minor'],
    image: 'assets/images/cat-tablets.png',
    highlights: [
      'Display uniformity & port connectivity verified',
      'Ideal for corporate deployments and trade desks',
      'Available in Flawless & Minor grades'
    ]
  },
  {
    id: 'samsung-flip-7',
    brand: 'SAMSUNG',
    name: 'Samsung Flip 7',
    category: 'smartphones',
    spec: '256 GB · Foldable AMOLED · Trade Ready',
    grades: ['Flawless', 'Minor'],
    image: 'assets/images/prod-galaxy.jpg',
    highlights: [
      'Foldable hinge smoothness & dual display verified',
      'Available for bulk dealer orders & trade intake',
      'Sorted into Flawless & Minor Signs of Usage'
    ]
  },
  {
    id: 'iphone-duo',
    brand: 'APPLE',
    name: 'iPhone Duo',
    category: 'smartphones',
    spec: 'Dual-Display Architecture · Unlocked',
    grades: ['Flawless', 'Minor'],
    image: 'assets/images/cat-smartphones.png',
    highlights: [
      'Dual-display calibration & sensors verified',
      'Clean provenance & commercial documentation',
      'Available in Flawless & Minor grades'
    ]
  },
  {
    id: 'airpods',
    brand: 'APPLE',
    name: 'AirPods',
    category: 'audio',
    spec: 'Active Noise Canceling · MagSafe Case',
    grades: ['Flawless', 'Minor'],
    image: 'assets/images/cat-audio.png',
    highlights: [
      'Acoustic balance & charging case verified',
      'Sanitized & inspected for commercial distribution',
      'Available in Flawless & Minor grades'
    ]
  },
  {
    id: 'smartwatch',
    brand: 'APPLE',
    name: 'Apple Watch',
    category: 'wearables',
    spec: 'Starlight Case · Sport Band · GPS + Cellular',
    grades: ['Flawless', 'Minor', 'Major'],
    image: 'assets/images/cat-smartwatches.png',
    highlights: [
      'Sensors, GPS & Digital Crown responsiveness tested',
      'Available for wholesale & partner trade orders',
      'Graded across Flawless, Minor & Major'
    ]
  },
  {
    id: 'ps5-console',
    brand: 'PLAYSTATION',
    name: 'PlayStation 5 (PS5)',
    category: 'gaming',
    spec: '825 GB / 1 TB SSD · DualSense Controller',
    grades: ['Flawless', 'Minor'],
    image: 'assets/images/cat-gaming.jpg',
    highlights: [
      '4K HDMI output, thermal fan & SSD speed verified',
      'DualSense haptics & triggers tested',
      'Available for retail & B2B gaming channels'
    ]
  },
  {
    id: 'smart-electronics-hub',
    brand: 'LG / SMART TV',
    name: 'Smart TVs & Electronics',
    category: 'electronics',
    spec: '4K Display & Connected Home Lots',
    grades: ['Flawless', 'Minor'],
    image: 'assets/images/cat-electronics.png',
    highlights: [
      'Panel, connectivity, power & firmware verified',
      'Curated consumer electronics lots for trade',
      'Available in Flawless & Minor grades'
    ]
  },
  {
    id: 'fitness-band-pro',
    brand: 'FITNESS',
    name: 'Woven Fitness Band',
    category: 'fitness',
    spec: 'Sport Loop · Heart Rate · Activity Tracking',
    grades: ['Flawless', 'Minor'],
    image: 'assets/images/cat-fitness.png',
    highlights: [
      'Optical HR sensor & strap integrity tested',
      'Sanitized bands & charging pins verified',
      'Ready for corporate wellness & retail orders'
    ]
  },
  {
    id: 'gan-power-kit',
    brand: 'APPLE',
    name: 'MagSafe Battery Pack',
    category: 'accessories',
    spec: 'Compact Magnetic Power · Tested Output',
    grades: ['Flawless'],
    image: 'assets/images/cat-accessories.png',
    highlights: [
      'Voltage stability & fast-charge output tested',
      'Bulk packaging available for trade partners',
      'Supplied in Flawless condition'
    ]
  }
];

const CATEGORY_LABELS = {
  all: 'All',
  smartphones: 'Smartphones',
  laptops: 'Laptops',
  tablets: 'Tablets',
  audio: 'Audio',
  electronics: 'Electronics',
  gaming: 'Gaming',
  accessories: 'Accessories',
  fitness: 'Fitness Bands',
  wearables: 'Wearables'
};

const state = {
  activeCategory: 'all'
};

const els = {
  productCarousel: document.getElementById('productCarousel'),
  activeFilterLabel: document.getElementById('activeFilterLabel'),
  resetFilterBtn: document.getElementById('resetFilterBtn'),
  sheetBackdrop: document.getElementById('sheetBackdrop'),
  sheetTitle: document.getElementById('sheetTitle'),
  sheetBody: document.getElementById('sheetBody'),
  sheetCloseBtn: document.getElementById('sheetCloseBtn')
};

function renderDeviceCarousel() {
  const list = state.activeCategory === 'all'
    ? DEVICES
    : DEVICES.filter((d) => d.category === state.activeCategory);

  if (state.activeCategory === 'all') {
    els.activeFilterLabel.textContent = 'Available across Flawless, Minor & Major grades';
    els.resetFilterBtn.hidden = true;
  } else {
    els.activeFilterLabel.textContent = `${CATEGORY_LABELS[state.activeCategory] || state.activeCategory} (${list.length})`;
    els.resetFilterBtn.hidden = false;
  }

  els.productCarousel.innerHTML = list.map((d) => `
    <article class="product-card">
      <div class="product-media">
        <span class="grade-pill-badge">VERIFIED</span>
        <img src="${d.image}" alt="${d.brand} ${d.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <span class="product-brand">${d.brand}</span>
        <h3 class="product-name">${d.name}</h3>
        <p class="product-spec">${d.spec}</p>
        <p class="product-grades-line">${d.grades.join(' · ')}</p>
        <button type="button" class="view-details-btn" data-detail-id="${d.id}">
          <span>View Specs</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  `).join('');
}

function selectCategory(catKey, scrollToDevices = false) {
  state.activeCategory = catKey;
  renderDeviceCarousel();

  if (scrollToDevices) {
    const target = document.getElementById('devicesSection');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openDeviceSpecs(deviceId) {
  const d = DEVICES.find((item) => item.id === deviceId);
  if (!d) return;

  els.sheetTitle.textContent = 'Trade & Device Overview';
  els.sheetBody.innerHTML = `
    <div class="pdp-hero-box">
      <img src="${d.image}" alt="${d.brand} ${d.name}" />
    </div>
    <div>
      <span class="product-brand">${d.brand}</span>
      <h4 style="margin:4px 0; font-family:var(--font-heading); font-size:18px; color:var(--text-primary);">${d.name}</h4>
      <p style="margin:0; font-size:12.5px; color:var(--text-secondary);">${d.spec}</p>
    </div>
    <div>
      <div style="font-size:11.5px; font-weight:600; color:var(--text-primary); margin-bottom:6px;">Available Condition Categories</div>
      <div class="grade-pills">
        ${d.grades.map((g) => `<span>${g}</span>`).join('')}
      </div>
    </div>
    <div>
      <div style="font-size:11.5px; font-weight:600; color:var(--text-primary); margin-bottom:6px;">Quality &amp; Trade Verification</div>
      <ul style="margin:0; padding-left:18px; display:flex; flex-direction:column; gap:5px; font-size:12.5px;">
        ${d.highlights.map((h) => `<li>${h}</li>`).join('')}
      </ul>
    </div>
    <a href="tel:+918755380679" class="primary-gold-btn">B2B Desk · 8755380679</a>
  `;
  els.sheetBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeSheet() {
  els.sheetBackdrop.hidden = true;
  document.body.style.overflow = '';
}

function setActiveBottomNav(navKey) {
  document.querySelectorAll('.bottom-nav-item').forEach((item) => {
    item.classList.toggle('is-active', item.dataset.nav === navKey);
  });
}

function bindEvents() {
  els.resetFilterBtn.addEventListener('click', () => selectCategory('all', false));

  document.querySelectorAll('[data-filter-cat]').forEach((btn) => {
    btn.addEventListener('click', () => selectCategory(btn.dataset.filterCat, true));
  });

  document.querySelectorAll('[data-scroll-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.scrollTarget;
      if (btn.dataset.nav) setActiveBottomNav(btn.dataset.nav);
      if (targetId === 'topHeader') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  document.getElementById('faqList').addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.faq-item');
    const isOpen = item.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    const icon = trigger.querySelector('.faq-icon');
    if (icon) icon.textContent = isOpen ? '−' : '+';
  });

  document.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('[data-detail-id]');
    if (detailBtn) {
      openDeviceSpecs(detailBtn.dataset.detailId);
    }
  });

  els.sheetCloseBtn.addEventListener('click', closeSheet);
  els.sheetBackdrop.addEventListener('click', (e) => {
    if (e.target === els.sheetBackdrop) closeSheet();
  });
}

renderDeviceCarousel();
bindEvents();

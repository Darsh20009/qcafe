document.addEventListener('DOMContentLoaded', () => {
  initSplash();
  initNavbar();
  initNavToggle();
  loadMenu();
  setupTabs();
  setupContactForm();
  initScrollAnimations();
});

function initSplash() {
  const splash = document.getElementById('splash');
  setTimeout(() => {
    splash.classList.add('hidden');
  }, 2400);
}

function initNavbar() {
  const nav = document.getElementById('navbar');
  const onScroll = () => {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initNavToggle() {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

async function loadMenu() {
  const grid = document.getElementById('menuGrid');
  try {
    const res = await fetch('/api/menu');
    const items = await res.json();
    window._menuItems = items;
    renderMenu(items);
  } catch {
    grid.innerHTML = '<p class="loading">Unable to load menu right now.</p>';
  }
}

function renderMenu(items) {
  const grid = document.getElementById('menuGrid');
  if (!items.length) {
    grid.innerHTML = '<p class="loading">No items in this category.</p>';
    return;
  }
  grid.innerHTML = items.map(item => `
    <div class="menu-card">
      <span class="menu-card-icon">${item.icon}</span>
      <div class="menu-card-name">${item.name}</div>
      <div class="menu-card-description">${item.description}</div>
      <div class="menu-card-footer">
        <span class="menu-card-price">$${item.price.toFixed(2)}</span>
        <span class="menu-card-tag">${getCatLabel(item.category)}</span>
      </div>
    </div>
  `).join('');
}

function getCatLabel(cat) {
  if (cat === 'hot') return 'Hot';
  if (cat === 'cold') return 'Cold';
  return 'Food';
}

function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;
      const items = window._menuItems || [];
      renderMenu(cat === 'all' ? items : items.filter(i => i.category === cat));
    });
  });
}

function setupContactForm() {
  const form = document.getElementById('contactForm');
  const msg  = document.getElementById('formSuccess');
  form.addEventListener('submit', e => {
    e.preventDefault();
    msg.style.display = 'block';
    form.reset();
    setTimeout(() => { msg.style.display = 'none'; }, 5000);
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  const targets = document.querySelectorAll(
    '.feature-card, .menu-card, .contact-item, .footer-col'
  );

  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
    observer.observe(el);
  });
}

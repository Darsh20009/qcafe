document.addEventListener('DOMContentLoaded', () => {
  loadMenu();
  setupTabs();
  setupContactForm();
  setupNavHighlight();
});

async function loadMenu() {
  const grid = document.getElementById('menuGrid');
  try {
    const res = await fetch('/api/menu');
    const items = await res.json();
    window._menuItems = items;
    renderMenu(items);
  } catch (err) {
    grid.innerHTML = '<p class="loading">Failed to load menu. Please try again.</p>';
  }
}

function renderMenu(items) {
  const grid = document.getElementById('menuGrid');
  if (items.length === 0) {
    grid.innerHTML = '<p class="loading">No items in this category.</p>';
    return;
  }
  grid.innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="menu-card-icon">${item.icon}</div>
      <div class="menu-card-name">${item.name}</div>
      <div class="menu-card-description">${item.description}</div>
      <div class="menu-card-footer">
        <span class="menu-card-price">$${item.price.toFixed(2)}</span>
        <span class="menu-card-tag">${item.category === 'hot' ? 'Hot' : item.category === 'cold' ? 'Cold' : 'Food'}</span>
      </div>
    </div>
  `).join('');
}

function setupTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const category = tab.dataset.category;
      const items = window._menuItems || [];
      const filtered = category === 'all' ? items : items.filter(i => i.category === category);
      renderMenu(filtered);
    });
  });
}

function setupContactForm() {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    success.style.display = 'block';
    form.reset();
    setTimeout(() => { success.style.display = 'none'; }, 4000);
  });
}

function setupNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = '#6b3f1f';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
}

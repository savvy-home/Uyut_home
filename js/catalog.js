function renderProducts(category = 'all') {
  const container = document.getElementById('products');
  if (!container) return;

  const filtered = category === 'all'
    ? products
    : products.filter(p => p.category === category);

  container.innerHTML = filtered.length
    ? filtered.map(product => `
    <a href="product.html?id=${product.id}" class="product-card">
      <div class="product-card__image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.style.background='#eee'">
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${product.name}</h3>
        <span class="product-card__link">Смотреть →</span>
      </div>
    </a>
  `).join('')
    : '<p class="products__empty">В этой категории пока нет товаров.</p>';
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  const filters = document.getElementById('filters');
  if (filters) {
    filters.addEventListener('click', (e) => {
      if (!e.target.classList.contains('filter')) return;

      document.querySelectorAll('.filter').forEach(f => f.classList.remove('active'));
      e.target.classList.add('active');

      renderProducts(e.target.dataset.category);
    });
  }
});
function renderProduct() {
  const container = document.getElementById('productContent');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const product = products.find(p => p.id === id);

  if (!product) {
    container.innerHTML = `
      <div class="not-found">
        <h2>Товар не найден</h2>
        <p>Возможно, ссылка устарела.</p>
      </div>
    `;
    return;
  }

  const categoryNames = {
    sofa: 'Диваны',
    chair: 'Стулья/Столы',
    table: 'Кухни',
    bedroom: 'Спальни',
    wardrobe: 'Шкафы',
    living: 'Гостиные',
    hallway: 'Прихожие',
    garden: 'Садовая мебель'
  };

  const specsHTML = product.specs
    ? Object.entries(product.specs).map(([label, value]) => `
        <div class="spec">
          <span class="spec__label">${label}</span>
          <span>${value}</span>
        </div>
      `).join('')
    : '';

  container.innerHTML = `
    <div class="product-view">
      <div class="product-view__image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-view__info">
        <span class="product-view__category">${categoryNames[product.category] || ''}</span>
        <h1 class="product-view__title">${product.name}</h1>
        <p class="product-view__desc">${product.description || ''}</p>
        <div class="product-view__divider"></div>
        ${specsHTML ? `<div class="product-view__specs">${specsHTML}</div>` : ''}
      </div>
    </div>
  `;

  document.title = `${product.name} — Уют Home`;
}

document.addEventListener('DOMContentLoaded', renderProduct);
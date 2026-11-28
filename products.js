const filters = document.querySelector('.catalog-filters');
const buttons = [...filters.querySelectorAll('button')];
const products = [...document.querySelectorAll('.catalog-item')];
const count = document.querySelector('#catalog-count');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let visible = 0;
    for (const product of products) {
      product.hidden =
        category !== 'all' && product.dataset.category !== category;
      if (!product.hidden) visible++;
    }
    for (const option of buttons) {
      option.setAttribute('aria-pressed', option === button);
    }
    count.textContent = `${visible} products`;
  });
}
filters.hidden = false;

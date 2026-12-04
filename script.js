
// =====================================
// REGAL SHOP JAVASCRIPT
// =====================================

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const productGrid = $('#productGrid');
const products = $$('.product-card');

const priceRange = $('#priceRange');
const priceValue = $('#priceValue');
const filterCount = $('#filterCount');
const resultCount = $('#resultCount');
const emptyResult = $('#emptyResult');

const searchInput = $('#searchInput');
const brandSearch = $('#brandSearch');

const availableFilter = $('#availableFilter');
const discountFilter = $('#discountFilter');

const cartCount = $('#cartCount');


// Save original product order
products.forEach((product, index) => {
  product.dataset.originalIndex = index;
});


// Persian number formatter
function persianNumber(number) {
  return Number(number).toLocaleString('fa-IR');
}


// =====================================
// FILTER PRODUCTS
// =====================================

function filterProducts() {

  const selectedCategories = $$('.category-filter:checked')
    .map(input => input.value);

  const selectedBrands = $$('.brand-filter:checked')
    .map(input => input.value);

  const maxPrice = Number(priceRange.value);

  const searchTerm = searchInput.value.trim().toLowerCase();

  const onlyAvailable = availableFilter.checked;
  const onlyDiscount = discountFilter.checked;

  let visibleCount = 0;

  products.forEach(product => {

    const category = product.dataset.category;
    const brand = product.dataset.brand;
    const price = Number(product.dataset.price);
    const stock = product.dataset.stock;
    const discount = product.dataset.discount;

    const productText = product.textContent.toLowerCase();

    // Category
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(category);

    // Brand
    const brandMatch =
      selectedBrands.length === 0 ||
      selectedBrands.includes(brand);

    // Price
    const priceMatch = price <= maxPrice;

    // Availability
    const stockMatch =
      !onlyAvailable || stock === 'yes';

    // Discount
    const discountMatch =
      !onlyDiscount || discount === 'yes';

    // Search
    const searchMatch =
      productText.includes(searchTerm);

    // Final result
    const showProduct =
      categoryMatch &&
      brandMatch &&
      priceMatch &&
      stockMatch &&
      discountMatch &&
      searchMatch;

    product.style.display = showProduct ? '' : 'none';

    if (showProduct) {
      visibleCount++;
    }

  });


  // Result counter
  resultCount.textContent =
    persianNumber(visibleCount) + ' محصول';

  // Empty products message
  emptyResult.style.display =
    visibleCount === 0 ? 'block' : 'none';

  updateFilterCount();

}


// =====================================
// FILTER COUNT
// =====================================

function updateFilterCount() {

  let count = 0;

  count += $$('.category-filter:checked').length;
  count += $$('.brand-filter:checked').length;

  if (Number(priceRange.value) < Number(priceRange.max)) {
    count++;
  }

  if (availableFilter.checked) count++;

  if (discountFilter.checked) count++;

  filterCount.textContent =
    persianNumber(count) + ' فیلتر فعال';

}


// =====================================
// PRICE RANGE
// =====================================

function updatePrice() {

  priceValue.textContent =
    persianNumber(priceRange.value) + ' تومان';

  filterProducts();

}

priceRange.addEventListener('input', updatePrice);


// =====================================
// CHECKBOX FILTERS
// =====================================

$$('.category-filter, .brand-filter').forEach(input => {

  input.addEventListener('change', filterProducts);

});

availableFilter.addEventListener('change', filterProducts);

discountFilter.addEventListener('change', filterProducts);


// =====================================
// BRAND SEARCH
// =====================================

brandSearch.addEventListener('input', () => {

  const value = brandSearch.value.toLowerCase();

  $$('.brand-list .check-item').forEach(item => {

    const brandName = item.textContent.toLowerCase();

    item.style.display =
      brandName.includes(value) ? 'flex' : 'none';

  });

});


// =====================================
// PRODUCT SEARCH
// =====================================

searchInput.addEventListener('input', filterProducts);

$('#searchButton').addEventListener('click', () => {

  filterProducts();

  $('#products').scrollIntoView({
    behavior: 'smooth'
  });

});

searchInput.addEventListener('keydown', event => {

  if (event.key === 'Enter') {

    filterProducts();

    $('#products').scrollIntoView({
      behavior: 'smooth'
    });

  }

});


// =====================================
// SORT PRODUCTS
// =====================================

$('#sortProducts').addEventListener('change', event => {

  const sortType = event.target.value;

  const sortedProducts = [...products];

  if (sortType === 'low') {

    sortedProducts.sort((a, b) => {
      return Number(a.dataset.price) -
             Number(b.dataset.price);
    });

  }

  else if (sortType === 'high') {

    sortedProducts.sort((a, b) => {
      return Number(b.dataset.price) -
             Number(a.dataset.price);
    });

  }

  else {

    sortedProducts.sort((a, b) => {
      return Number(a.dataset.originalIndex) -
             Number(b.dataset.originalIndex);
    });

  }

  sortedProducts.forEach(product => {
    productGrid.appendChild(product);
  });

});


// =====================================
// RESET FILTERS
// =====================================

$('#resetBtn').addEventListener('click', () => {

  // Reset categories
  $$('.category-filter').forEach(input => {
    input.checked = false;
  });

  // Reset brands
  $$('.brand-filter').forEach(input => {
    input.checked = false;
  });

  // Reset price
  priceRange.value = priceRange.max;

  // Reset availability
  availableFilter.checked = false;
  discountFilter.checked = false;

  // Reset searches
  searchInput.value = '';
  brandSearch.value = '';

  // Show brands
  $$('.brand-list .check-item').forEach(item => {
    item.style.display = 'flex';
  });

  // Reset sorting
  $('#sortProducts').value = 'default';

  const originalOrder = [...products].sort((a, b) => {
    return Number(a.dataset.originalIndex) -
           Number(b.dataset.originalIndex);
  });

  originalOrder.forEach(product => {
    productGrid.appendChild(product);
  });

  updatePrice();

});


// =====================================
// APPLY FILTERS BUTTON
// =====================================

$('#applyBtn').addEventListener('click', () => {

  filterProducts();

  // Close mobile sidebar after applying
  $('#sidebar').classList.remove('open');

  $('#products').scrollIntoView({
    behavior: 'smooth'
  });

});


// =====================================
// ACCORDION SIDEBAR
// =====================================

$$('.filter-section').forEach(section => {

  const title = section.querySelector('.section-title');

  title.addEventListener('click', () => {

    section.classList.toggle('closed');

  });

});


// =====================================
// MOBILE NAVIGATION
// =====================================

$('#menuToggle').addEventListener('click', () => {

  $('#navMenu').classList.toggle('show');

});


// =====================================
// MOBILE SIDEBAR
// =====================================

$('#sidebarToggle').addEventListener('click', () => {

  $('#sidebar').classList.toggle('open');

});


// =====================================
// SHOPPING CART
// =====================================

let cartItems = 0;

$$('.add-cart:not(:disabled)').forEach(button => {

  button.addEventListener('click', () => {

    cartItems++;

    cartCount.textContent = persianNumber(cartItems);

    const oldText = button.textContent;

    button.textContent = 'به سبد اضافه شد ✓';

    button.classList.add('added');

    setTimeout(() => {

      button.textContent = oldText;

      button.classList.remove('added');

    }, 1200);

  });

});


// =====================================
// FAVORITES
// =====================================

$$('.favorite-btn').forEach(button => {

  button.addEventListener('click', () => {

    button.classList.toggle('active');

    button.textContent =
      button.classList.contains('active') ? '♥' : '♡';

  });

});


// =====================================
// NEWSLETTER
// =====================================

$('#newsletterForm').addEventListener('submit', event => {

  event.preventDefault();

  alert('درخواست عضویت شما ثبت شد.');

  event.target.reset();

});


// =====================================
// INITIALIZE
// =====================================

updatePrice();

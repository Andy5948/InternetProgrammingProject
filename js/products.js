$(document).ready(function () {

  let products = [];
  let page = 1;
  const perPage = 25;
  const categoryImages = {}; 

  /* ======= CART FUNCTIONS ======= */
  const $cartCount = $("#cart-count");

  function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function updateCartCount() {
    $cartCount.text(getCart().length);
  }

  function addToCart(product) {
    const cart = getCart();
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart!`);
  }

  // Update cart on page load
  updateCartCount();

  /* ======= LOAD PRODUCTS ======= */
  $.getJSON("../data/products.json", function (data) {
    products = data;
    products.forEach(p => {
      if (!categoryImages[p.category]) {
        const seed = encodeURIComponent(p.category);
        categoryImages[p.category] = `https://picsum.photos/seed/${seed}/200/300`;
      }
    });

    render();
  });

  /* ======= FILTERS ======= */
  $("#category-filter, #price-sort").on("change", function () {
    page = 1;
    render();
  });

  $("#price-range").on("input", function () {
    $("#price-value").text(this.value);
    page = 1;
    render();
  });

  /* ======= RENDER PRODUCTS ======= */
  function render() {
    const category = $("#category-filter").val();
    const maxPrice = parseFloat($("#price-range").val());
    const sort = $("#price-sort").val();

    let filtered = products.filter(p =>
      (category === "All Categories" || p.category === category) &&
      p.price <= maxPrice
    );

    if (sort === "Low to High") filtered.sort((a, b) => a.price - b.price);
    if (sort === "High to Low") filtered.sort((a, b) => b.price - a.price);

    $("#product-list").empty();

    const start = (page - 1) * perPage;
    const end = start + perPage;

    filtered.slice(start, end).forEach(p => {
      const catImage = categoryImages[p.category];

      const $card = $(`
        <div class="product-card">
          <img src="${catImage}" alt="${p.name}" />
          <h3>${p.name}</h3>
          <p>${p.category}</p>
          <p>$${p.price.toFixed(2)}</p>
          <a href="product.html?id=${p.id}">View Product</a>
          <button class="add-to-cart">Add to Cart</button>
        </div>
      `);

      // Add to cart button functionality
      $card.find(".add-to-cart").on("click", () => {
        addToCart(p);
      });

      // Optional: clicking image or title navigates to product page
      $card.find("img, h3").on("click", () => {
        location.href = `product.html?id=${p.id}`;
      });

      $("#product-list").append($card);
    });

    renderPagination(filtered.length);
  }

  /* ======= PAGINATION ======= */
  function renderPagination(totalItems) {
    $("#pagination").empty();
    const totalPages = Math.ceil(totalItems / perPage);
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
      const $btn = $(`<button>${i}</button>`);
      if (i === page) $btn.addClass("active");
      $btn.on("click", () => {
        page = i;
        render();
      });
      $("#pagination").append($btn);
    }
  }

});

$(document).ready(function () {
  let products = [];
  let page = 1;
  const perPage = 20;
  const categoryImages = {};

  const $cartCount = $("#cart-count");

  // Cookie helpers
  function setCookie(name, value, days = 7) {
    const d = new Date();
    d.setTime(d.getTime() + days*24*60*60*1000);
    document.cookie = name + "=" + encodeURIComponent(JSON.stringify(value)) + ";expires=" + d.toUTCString() + ";path=/";
  }

  function getCookie(name) {
    const cname = name + "=";
    const decoded = decodeURIComponent(document.cookie);
    const ca = decoded.split(';');
    for (let c of ca) {
      c = c.trim();
      if (c.indexOf(cname) === 0) return JSON.parse(c.substring(cname.length));
    }
    return [];
  }

  function getCart() {
    return getCookie("cart") || [];
  }

  function saveCart(cart) {
    setCookie("cart", cart, 7);
    updateCartCount();
  }

  function updateCartCount() {
    const count = getCart().reduce((sum, item) => sum + Number(item.qty || 1), 0);
    $cartCount.text(count);
  }

  function addToCart(product) {
    let cart = getCart();
    const found = cart.find(item => String(item.id) === String(product.id));

    if (found) {
      found.qty = Number(found.qty) + 1;
    } else {
      cart.push({
        id: String(product.id),
        name: product.name,
        price: Number(product.price),
        qty: 1
      });
    }

    saveCart(cart);
    alert(`${product.name} added to cart!`);
  }

  updateCartCount();

  const urlParams = new URLSearchParams(window.location.search);
  const categoryFromURL = urlParams.get("category");

  // Load products
  $.getJSON("../data/products.json", function (data) {
    products = data;

    products.forEach(p => {
      if (!categoryImages[p.category]) {
        const seed = encodeURIComponent(p.category);
        categoryImages[p.category] = `https://picsum.photos/seed/${seed}/200/300`;
      }
    });

    if (categoryFromURL) $("#category-filter").val(categoryFromURL);

    render();
  });

  // Filters
  $("#category-filter, #price-sort").on("change", function () {
    page = 1;
    render();
  });

  $("#price-range").on("input", function () {
    $("#price-value").text(this.value);
    page = 1;
    render();
  });

  // Render products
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

      // Unified click handler for image, title, or View Product button
      $card.find("img, h3, a").on("click", function(e) {
        e.preventDefault();
        const productData = { ...p, image: catImage };
        localStorage.setItem("selectedProduct", JSON.stringify(productData));
        location.href = `product.html?id=${p.id}`;
      });

      // Add to cart
      $card.find(".add-to-cart").on("click", () => addToCart(p));

      $("#product-list").append($card);
    });

    renderPagination(filtered.length);
  }

  // Pagination
  function renderPagination(totalItems) {
    $("#pagination").empty();
    const totalPages = Math.ceil(totalItems / perPage);
    if (totalPages <= 1) return;

    let visiblePages = 5;
    let startPage = Math.max(1, page - Math.floor(visiblePages / 2));
    let endPage = Math.min(totalPages, startPage + visiblePages - 1);
    startPage = Math.max(1, endPage - visiblePages + 1);

    if (startPage > 1) {
      const $first = $(`<button>1</button>`);
      $first.on("click", () => { page = 1; render(); });
      $("#pagination").append($first);
      if (startPage > 2) $("#pagination").append("<span>...</span>");
    }

    for (let i = startPage; i <= endPage; i++) {
      const $btn = $(`<button>${i}</button>`);
      if (i === page) $btn.addClass("active");
      $btn.on("click", () => { page = i; render(); });
      $("#pagination").append($btn);
    }

    if (endPage < totalPages) {
      if (endPage < totalPages - 1) $("#pagination").append("<span>...</span>");
      const $last = $(`<button>${totalPages}</button>`);
      $last.on("click", () => { page = totalPages; render(); });
      $("#pagination").append($last);
    }
  }
});

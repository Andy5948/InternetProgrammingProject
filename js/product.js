$(document).ready(function () {

  // CONSTANTS
  const COOKIE_CART_NAME = "cart";
  const COOKIE_EXPIRY_DAYS = 7;

  // URL PARAMS
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  let currentProduct = null;

  // COOKIE HELPERS
  function setCookie(name, value, days = COOKIE_EXPIRY_DAYS) {
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; expires=${expires}; path=/`;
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

  // CART FUNCTIONS
  function loadCart() {
    return getCookie(COOKIE_CART_NAME) || [];
  }

  function saveCart(cart) {
    setCookie(COOKIE_CART_NAME, cart);
    updateCartCount();
  }

  function updateCartCount() {
    const cart = loadCart();
    const count = cart.reduce((sum, item) => sum + Number(item.qty || 1), 0);
    $("#cart-count").text(count);
  }

  updateCartCount();

  // LOAD PRODUCT DATA
  $.getJSON("../data/products.json", function (products) {
    window.productsData = products;

    // Try to get the last selected product from cookie fallback (if desired)
    currentProduct = JSON.parse(localStorage.getItem("selectedProduct"));

    if (!currentProduct || String(currentProduct.id) !== String(productId)) {
      currentProduct = products.find(p => String(p.id) === String(productId));
      if (!currentProduct) {
        $("#product-name").text("Product not found");
        return;
      }
      currentProduct.image = `https://picsum.photos/seed/${currentProduct.id}/400/400`;
    }

    showProduct(currentProduct, products);
  });

  // DISPLAY PRODUCT
  function showProduct(product, products) {
    $("#product-name").text(product.name);
    $("#product-category").text(product.category);
    $("#product-price").text(product.price.toFixed(2));
    $("#product-sku").text(`SKU-${product.id}`);
    $("#product-availability").text("In Stock");
    $("#product-description").text(product.description || "No description available.");
    $("#product-image").attr("src", product.image || `https://picsum.photos/seed/${product.id}/400/400`);

    if (products) {
      renderRelated(products, product);
    }

    renderReviews();
  }

  // ADD TO CART
  $("#add-to-cart").on("click", function () {
    const qty = parseInt($("#quantity").val()) || 1;
    if (!currentProduct) return;

    let cart = loadCart();
    let found = cart.find(item => String(item.id) === String(currentProduct.id));

    if (found) {
      found.qty = Number(found.qty) + qty;
    } else {
      cart.push({
        id: String(currentProduct.id),
        name: currentProduct.name,
        price: Number(currentProduct.price),
        qty: qty
      });
    }

    saveCart(cart);
    alert(`${currentProduct.name} added to cart!`);
  });

  // RENDER RELATED PRODUCTS
  function renderRelated(products, currentProduct) {
    const related = products
      .filter(p => p.category === currentProduct.category && String(p.id) !== String(currentProduct.id))
      .slice(0, 3);

    const $container = $("#related-products");
    $container.empty();

    related.forEach(p => {
      const catSeed = encodeURIComponent(p.category);
      const catImage = `https://picsum.photos/seed/${catSeed}/200/200`;

      const $card = $(`
        <div class="related-card" style="
          width:200px;
          background:#2a2a40;
          border-radius:12px;
          padding:12px;
          text-align:center;
          cursor:pointer;
          margin:10px;
        ">
          <img src="${catImage}" alt="${p.name}" style="width:100%; border-radius:8px; margin-bottom:10px;">
          <h4 style="margin-bottom:5px;">${p.name}</h4>
          <p>$${p.price.toFixed(2)}</p>
        </div>
      `);

      $card.on("click", () => {
        const productData = { ...p, image: `https://picsum.photos/seed/${catSeed}/400/400` };
        localStorage.setItem("selectedProduct", JSON.stringify(productData));
        window.location.href = `product.html?id=${p.id}`;
      });

      $container.append($card);
    });
  }

  // RENDER REVIEWS
  function renderReviews() {
    const reviews = [
      { user: "Alex", rating: 5, text: "Excellent quality!" },
      { user: "Jamie", rating: 4, text: "Very good, would buy again." },
      { user: "Sam", rating: 3, text: "Decent for the price." }
    ];

    const $reviews = $("#reviews");
    $reviews.empty();

    reviews.forEach(r => {
      const stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
      const $review = $(`
        <article style="margin-bottom:12px;">
          <strong>${r.user}</strong>
          <p>${stars}</p>
          <p>${r.text}</p>
        </article>
      `);
      $reviews.append($review);
    });
  }

});

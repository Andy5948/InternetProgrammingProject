$(document).ready(function () {

  let params = new URLSearchParams(window.location.search);
  let productId = params.get("id");
  let currentProduct = null;
  const $cartCount = $("#cart-count"); // Cart badge

  /* ======= LOAD CART ======= */
  function loadCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }

  function updateCartCount() {
    if ($cartCount.length) $cartCount.text(loadCart().reduce((sum, item) => sum + item.qty, 0));
  }

  // Update badge on page load
  updateCartCount();

  /* ======= LOAD PRODUCT ======= */
  $.getJSON("../data/products.json", function (products) {
    currentProduct = products.find(p => p.id == productId);

    if (!currentProduct) {
      $("#product-name").text("Product not found");
      return;
    }

    $("#product-name").text(currentProduct.name);
    $("#product-category").text(currentProduct.category);
    $("#product-price").text(currentProduct.price.toFixed(2));
    $("#product-sku").text(currentProduct.id);
    $("#product-availability").text("In Stock");
    $("#product-description").text(currentProduct.description || "No description available.");
  });

  /* ======= ADD TO CART ======= */
  $("#add-to-cart").on("click", function () {
    let qty = parseInt($("#quantity").val()) || 1;
    if (!currentProduct) return;

    let cart = loadCart();
    let found = cart.find(item => item.id == currentProduct.id);

    if (found) {
      found.qty += qty;
    } else {
      cart.push({
        id: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        qty: qty
      });
    }

    saveCart(cart);
    alert(`${qty} x ${currentProduct.name} added to cart!`);
  });

});

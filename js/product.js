$(document).ready(function () {

  let params = new URLSearchParams(window.location.search);
  let productId = params.get("id");
  let currentProduct = null;

  $.getJSON("../data/products.json", function (products) {

    for (let i = 0; i < products.length; i++) {
      if (products[i].id == productId) {
        currentProduct = products[i];
        break;
      }
    }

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

  $("#add-to-cart").on("click", function () {
    let qty = parseInt($("#quantity").val());
    let cart = loadCart();
    let found = false;

    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id == currentProduct.id) {
        cart[i].qty += qty;
        found = true;
        break;
      }
    }

    if (!found) {
      cart.push({
        id: currentProduct.id,
        name: currentProduct.name,
        price: currentProduct.price,
        qty: qty
      });
    }

    saveCart(cart);
    alert("Added to cart!");
  });

  function loadCart() {
    let cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
      if (cookies[i].startsWith("cart=")) {
        return JSON.parse(decodeURIComponent(cookies[i].split("=")[1]));
      }
    }

    return [];
  }

  function saveCart(cart) {
    document.cookie =
      "cart=" + encodeURIComponent(JSON.stringify(cart)) +
      "; path=/";
  }

});

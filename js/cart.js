$(document).ready(function () {

  let cart = [];
  loadCart();
  renderCart();

  function loadCart() {
    let cookies = document.cookie.split("; ");

    for (let i = 0; i < cookies.length; i++) {
      if (cookies[i].startsWith("cart=")) {
        let value = cookies[i].split("=")[1];
        cart = JSON.parse(decodeURIComponent(value));
        return;
      }
    }

    cart = [];
  }

  function renderCart() {
    $("#cart-items").html("");

    if (cart.length === 0) {
      $("#cart-items").html("<p>Your cart is empty.</p>");
      updateTotals(0);
      return;
    }

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
      let item = cart[i];
      subtotal += item.price * item.qty;

      $("#cart-items").append(
        `<div>
          <h3>${item.name}</h3>
          <p>Price: $${item.price}</p>
          <p>Quantity: ${item.qty}</p>
          <hr>
        </div>`
      );
    }

    updateTotals(subtotal);
  }

  function updateTotals(subtotal) {
    let tax = subtotal * 0.15;
    let total = subtotal + tax;

    $("#subtotal").text(subtotal.toFixed(2));
    $("#tax").text(tax.toFixed(2));
    $("#total").text(total.toFixed(2));
  }

});

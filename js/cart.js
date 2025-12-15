$(document).ready(function () {

  // COOKIE HELPERS
  function setCookie(name, value, days = 7) {
    const d = new Date();
    d.setTime(d.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))};expires=${d.toUTCString()};path=/`;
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

  // CART STATE
  let cart = getCookie("cart") || [];

  //Save cart to cookie and update cart count
  function saveCart() {
    setCookie("cart", cart, 7);
    renderCartCount();
  }

  function addToCart(product, qty = 1) {
    const existing = cart.find(item => String(item.id) === String(product.id));
    if (existing) {
      existing.qty = Number(existing.qty) + qty;
    } else {
      cart.push({ ...product, qty });
    }
    saveCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter(item => String(item.id) !== String(productId));
    saveCart();
  }

  function updateCartQty(productId, qty) {
    const item = cart.find(i => String(i.id) === String(productId));
    if (item) {
      item.qty = qty < 1 ? 1 : qty;
      saveCart();
    }
  }

  // CART DISPLAY
  //Render the total number of items in the header
  function renderCartCount() {
    const count = cart.reduce((sum, item) => sum + Number(item.qty || 1), 0);
    $("#cart-count").text(count);
  }

  function renderCartTable() {
    const $tbody = $("#cart-items");
    if (!$tbody.length) return;

    $tbody.empty();

    if (cart.length === 0) {
      $tbody.append('<tr><td colspan="4">Your cart is empty.</td></tr>');
      updateTotals(0);
      return;
    }

    let subtotal = 0;

    cart.forEach(item => {
      subtotal += item.price * item.qty;
      $tbody.append(`
        <tr>
          <td>
            <div class="cart-product">
              <img src="${item.image || 'https://picsum.photos/seed/' + item.id + '/100/100'}" alt="${item.name}">
              <span>${item.name}</span>
            </div>
          </td>
          <td>$${item.price.toFixed(2)}</td>
          <td>
            <input type="number" min="1" value="${item.qty}" data-id="${item.id}">
          </td>
          <td>
            <button data-id="${item.id}">Remove</button>
          </td>
        </tr>
      `);
    });

    updateTotals(subtotal);
  }

  function updateTotals(subtotal) {
    const tax = subtotal * 0.15;
    const total = subtotal + tax;

    $("#subtotal").text(subtotal.toFixed(2));
    $("#tax").text(tax.toFixed(2));
    $("#total").text(total.toFixed(2));
  }

  // EVENT LISTENERS
  // Update quantity when number input changes
  $("#cart-items").on("input", "input[type='number']", function() {
    const productId = $(this).data("id");
    const qty = parseInt($(this).val()) || 1;
    updateCartQty(productId, qty);
    renderCartTable();
  });

  // Remove item when remove button clicked
  $("#cart-items").on("click", "button", function() {
    const productId = $(this).data("id");
    removeFromCart(productId);
    renderCartTable();
  });

  // INITIAL RENDER
  renderCartCount();
  renderCartTable();

  // GLOBAL ACCESS (Optional)
  window.GlobalCart = {
    addToCart,
    removeFromCart,
    updateCartQty,
    getCart: () => cart
  };

});

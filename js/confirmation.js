$(document).ready(function () {

  // COOKIE HELPERS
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

  function deleteCookie(name) {
    document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/";
  }

  // LOAD CART FROM COOKIE
  const cart = getCookie("cart"); // Retrieve cart items

  // GENERATE ORDER NUMBER
  const orderNumber = Math.floor(Math.random() * 900000) + 100000;
  $("#order-number").html(`<strong>Order Number:</strong> ${orderNumber}`);

  // DISPLAY ORDER SUMMARY
  const $summary = $("#order-summary");
  $summary.empty();
  $summary.append("<h2>Order Details</h2>");

  if (!cart || cart.length === 0) {
    $summary.append("<p>Your cart was empty.</p>");
  } else {
    let subtotal = 0;

    // Create a table for the order summary
    const $table = $(`
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    `);

    // Populate table rows for each cart item
    cart.forEach(item => {
      const price = Number(item.price) || 0;
      const qty = Number(item.qty) || 1;
      const itemTotal = price * qty;
      subtotal += itemTotal;

      $table.find("tbody").append(`
        <tr>
          <td>${item.name}</td>
          <td>${qty}</td>
          <td>$${price.toFixed(2)}</td>
          <td>$${itemTotal.toFixed(2)}</td>
        </tr>
      `);
    });

    $summary.append($table);

    // Calculate tax and total
    const tax = subtotal * 0.15;
    const total = subtotal + tax;

    // Display totals
    $summary.append(`<p id="summary-subtotal">Subtotal: $${subtotal.toFixed(2)}</p>`);
    $summary.append(`<p id="summary-tax">Tax (15%): $${tax.toFixed(2)}</p>`);
    $summary.append(`<p id="summary-total"><strong>Total Paid: $${total.toFixed(2)}</strong></p>`);
  }

  // CLEAR CART AND UPDATE HEADER
  deleteCookie("cart");// Clear the cart cookie
  $("#cart-count").text(0);// Reset header cart count

});

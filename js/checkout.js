$(document).ready(function () {

  // CONSTANTS
  const TAX_RATE = 0.15; // Tax percentage

  function getCookie(name) {
    const cname = name + "=";
    const decoded = decodeURIComponent(document.cookie);
    const ca = decoded.split(';');

    for (let c of ca) {
      c = c.trim();
      if (c.indexOf(cname) === 0) {
        return JSON.parse(c.substring(cname.length));
      }
    }

    return null;
  }

  // CART MANAGEMENT
  let cart = getCookie("cart") || []; // Load cart from cookie

  // DISPLAY ORDER SUMMARY
  const $summary = $("#order-summary");
  $summary.empty();
  $summary.append("<h2>Order Summary</h2>");

  if (cart.length === 0) {
    $summary.append("<p>Your cart is empty.</p>");
  } else {
    let subtotal = 0;

    // List each product in the cart
    cart.forEach(item => {
      const price = Number(item.price) || 0;
      const qty = Number(item.qty) || 1;
      const itemTotal = price * qty;
      subtotal += itemTotal;

      $summary.append(`<p>${item.name} x${qty} - $${itemTotal.toFixed(2)}</p>`);
    });

    // Calculate tax and total
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    // Display totals
    $summary.append(`<p>Subtotal: $${subtotal.toFixed(2)}</p>`);
    $summary.append(`<p>Tax (15%): $${tax.toFixed(2)}</p>`);
    $summary.append(`<p><strong>Total: $${total.toFixed(2)}</strong></p>`);
  }

  // FORM VALIDATION
  $("form").on("submit", function (e) {
    e.preventDefault();

    // Collect form values
    const name = $("input[type=text]").val().trim();
    const email = $("input[type=email]").val().trim();
    const phone = $("input[type=tel]").val().trim();
    const address = $("input[placeholder*='address']").val().trim();
    const delivery = $("select").val();

    // Validate inputs
    let errors = [];
    if (!name) errors.push("Name is required");
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) errors.push("Valid email is required");
    if (!phone || !/^\+?\d{7,15}$/.test(phone)) errors.push("Valid phone number is required");
    if (!address) errors.push("Shipping address is required");
    if (!delivery) errors.push("Please select a delivery option");

    // Remove previous error messages
    $(".error-message").remove();

    // Display errors if any
    if (errors.length > 0) {
      errors.forEach(err => {
        $("form").prepend(`<p class="error-message" style="color:#e74c3c; text-align:left;">${err}</p>`);
      });
      return; // Stop form submission
    }

    // If all valid, redirect to confirmation page
    window.location.href = "confirmation.html";
  });

});

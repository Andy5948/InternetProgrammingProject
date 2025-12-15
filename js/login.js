$(document).ready(function () {

  $("#login-form").on("submit", function (e) {
    e.preventDefault();

    let email = $("#email").val().trim();
    let password = $("#password").val().trim();

    if (email === "" || password === "") {
      $("#login-message").text("Please fill in all fields.");
      return;
    }

    // Get registered user (from register page)
    let savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      $("#login-message").text("No registered account found.");
      return;
    }

    // Check credentials 
    if (email === savedUser.email && password === savedUser.password) {

      // Save auth token
      document.cookie = "token=mock-login-token; path=/";

      window.location.href = "products.html";

    } else {
      $("#login-message").text("Invalid email or password.");
    }
  });

});

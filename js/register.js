$(document).ready(function () {

  $("#register-form").on("submit", function (e) {
    e.preventDefault();

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let password = $("#password").val().trim();
    let confirm = $("#confirm-password").val().trim();

    // Basic validation
    if (name === "" || email === "" || password === "" || confirm === "") {
      $("#register-message").text("Please fill in all fields.");
      return;
    }

    if (password !== confirm) {
      $("#register-message").text("Passwords do not match.");
      return;
    }

    // Save user (front-end mock)
    let user = {
      name: name,
      email: email,
      password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    $("#register-message").text("Registration successful!");

    // Redirect to login
    setTimeout(function () {
      window.location.href = "login.html";
    }, 500);
  });

});

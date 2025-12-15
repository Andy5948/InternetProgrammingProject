$(document).ready(function () {

  // AUTHENTICATION CHECK
  // Redirect to login if token cookie does not exist
  if (!document.cookie.includes("token=")) {
    window.location.href = "login.html";
    return;
  }

  // Redirect to login if no user data in localStorage
  const storedUser = localStorage.getItem("user");
  if (!storedUser) {
    window.location.href = "login.html";
    return;
  }

  // Parse stored user data
  let user = JSON.parse(storedUser);

  // LOAD PROFILE DATA
  $("#profile-name-text").text(user.name);
  $("#profile-email").text(user.email);
  $("#profile-phone-text").text(user.phone || "(555) 123-4567");

  // EDIT PROFILE
  $("#edit-profile").on("click", function () {
    // Show input fields prefilled with current values
    $("#profile-name-input").val(user.name).show();
    $("#profile-phone-input").val(user.phone || "").show();

    // Hide static text and edit button
    $("#profile-name-text, #profile-phone-text").hide();
    $("#edit-profile").hide();

    // Show save button
    $("#save-profile").show();
  });

  // SAVE PROFILE
  $("#save-profile").on("click", function () {
    // Update user object with new values
    user.name = $("#profile-name-input").val().trim();
    user.phone = $("#profile-phone-input").val().trim();

    // Save updated user to localStorage
    localStorage.setItem("user", JSON.stringify(user));

    // Update UI to reflect saved values
    $("#profile-name-text").text(user.name).show();
    $("#profile-phone-text")
      .text(user.phone || "(555) 123-4567")
      .show();

    // Hide input fields and save button, show edit button
    $("#profile-name-input, #profile-phone-input").hide();
    $("#save-profile").hide();
    $("#edit-profile").show();

    // Display confirmation message
    $("#profile-message").text("Profile updated successfully!");
  });

  // LOGOUT
  $("#logout-btn").on("click", function () {
    // Delete token cookie to log out
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC";

    // Redirect to login page
    window.location.href = "login.html";
  });

});

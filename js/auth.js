$(document).ready(function () {

  const isLoggedIn =
    document.cookie.includes("token=") &&
    localStorage.getItem("user");

  if (document.body.dataset.protected === "true" && !isLoggedIn) {
    window.location.href = "login.html";
    return;
  }

  const $accountLink = $("#account-link");

  if ($accountLink.length) {
    if (isLoggedIn) {
      $accountLink.attr("href", "profile.html");
    } else {
      $accountLink.attr("href", "login.html");
    }
  }

});

$(document).ready(function () {

  let products = [];
  let page = 1;
  let perPage = 10;

  $.getJSON("data/products.json", function (data) {
    products = data;
    render();
  });

  $("#category-filter, #price-sort").on("change", function () {
    page = 1;
    render();
  });

  $("#price-range").on("input", function () {
    $("#price-value").text(this.value);
    page = 1;
    render();
  });

  function render() {
    let category = $("#category-filter").val();
    let maxPrice = $("#price-range").val();
    let sort = $("#price-sort").val();

    let list = products.filter(function (p) {
      return (
        (category === "All Categories" || p.category === category) &&
        p.price <= maxPrice
      );
    });

    if (sort === "Low to High") {
      list.sort(function (a, b) { return a.price - b.price; });
    }
    if (sort === "High to Low") {
      list.sort(function (a, b) { return b.price - a.price; });
    }

    $("#product-list").html("");

    let start = (page - 1) * perPage;
    for (let i = start; i < start + perPage && i < list.length; i++) {
      let p = list[i];
      $("#product-list").append(
        `<div>
          <h3>${p.name}</h3>
          <p>${p.category}</p>
          <p>$${p.price}</p>
          <a href="product.html">View Product</a>
          <hr>
        </div>`
      );
    }

    $("#pagination").html("");
    let pages = Math.ceil(list.length / perPage);
    for (let i = 1; i <= pages; i++) {
      $("#pagination").append(
        `<button onclick="goToPage(${i})">${i}</button>`
      );
    }

    window.goToPage = function (p) {
      page = p;
      render();
    };
  }

});

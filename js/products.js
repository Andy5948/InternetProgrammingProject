$(document).ready(function () {

  let products = [];
  let page = 1;
  const perPage = 25;
  const categoryImages = {}; // category -> image

  $.getJSON("../data/products.json", function (data) {
    products = data;

    // Assign a unique placeholder image per category
    const usedPicsum = {};
    products.forEach(p => {
      if (!categoryImages[p.category]) {
        // create a random placeholder image with a consistent seed per category
        const seed = encodeURIComponent(p.category);
        categoryImages[p.category] = `https://picsum.photos/seed/${seed}/200/300`;
      }
    });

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
    const category = $("#category-filter").val();
    const maxPrice = parseFloat($("#price-range").val());
    const sort = $("#price-sort").val();

    let filtered = products.filter(p =>
      (category === "All Categories" || p.category === category) &&
      p.price <= maxPrice
    );

    if (sort === "Low to High") filtered.sort((a, b) => a.price - b.price);
    if (sort === "High to Low") filtered.sort((a, b) => b.price - a.price);

    $("#product-list").empty();

    const start = (page - 1) * perPage;
    const end = start + perPage;

    filtered.slice(start, end).forEach(p => {
      const catImage = categoryImages[p.category];

      $("#product-list").append(`
        <div class="product-card">
          <img src="${catImage}" alt="${p.name}" />
          <h3>${p.name}</h3>
          <p>${p.category}</p>
          <p>$${p.price.toFixed(2)}</p>
          <a href="product.html?id=${p.id}">View Product</a>
        </div>
      `);
    });

    renderPagination(filtered.length);
  }

  function renderPagination(totalItems) {
    $("#pagination").empty();
    const totalPages = Math.ceil(totalItems / perPage);
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
      const $btn = $(`<button>${i}</button>`);
      if (i === page) $btn.addClass("active");
      $btn.on("click", () => {
        page = i;
        render();
      });
      $("#pagination").append($btn);
    }
  }

});
